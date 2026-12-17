using System;
using System.Collections.Generic;
using System.Runtime.CompilerServices;
using System.Threading;
using System.Threading.Tasks;
using BlazorDemo.Data;
using BlazorDemo.Services;
using Microsoft.Extensions.AI;

namespace BlazorDemo.Agents.Orders;

public class OrderWorkflowRunner(HITLOrderRepository repository) {

    public async IAsyncEnumerable<ChatResponseUpdate> StartAsync([EnumeratorCancellation] CancellationToken cancellationToken = default) {
        var process = OrderProcessFactory.Create();

        // Step 1: Load the requisition
        yield return MoveToStage(process, PurchaseOrderStage.Requisition, "Loading the selected requisition.");
        var requisition = await LoadRequisitionAsync(cancellationToken).ConfigureAwait(false);

        // Step 2: Load the vendor
        yield return MoveToStage(process, PurchaseOrderStage.Vendor, $"{requisition.RequisitionId} loaded. Loading vendor.");
        var vendor = await LookupVendorAsync(requisition.VendorName, cancellationToken).ConfigureAwait(false);

        // Step 3: Create the purchase order draft
        yield return MoveToStage(process, PurchaseOrderStage.Draft, "Creating purchase order draft.");
        var purchaseOrder = OrderProcessFactory.CreateDraft(requisition, vendor);
        yield return MoveToStage(
            process,
            PurchaseOrderStage.Approval,
            $"Purchase order draft is ready for review: {OrderProcessFactory.FormatMoney(purchaseOrder.Total)} total.",
            PurchaseOrderProcessStatus.AwaitingApproval);

        yield return OrderWorkflowMessages.ApprovalRequest(process.Id, purchaseOrder);
    }

    public async IAsyncEnumerable<ChatResponseUpdate> ContinueAsync(
        ApprovalDecision decision,
        [EnumeratorCancellation] CancellationToken cancellationToken = default
    ) {
        if(decision.PurchaseOrder is null) {
            yield return OrderWorkflowMessages.Text("The approval response did not include a purchase-order draft. No purchase order was issued.");
            yield break;
        }

        var purchaseOrder = decision.PurchaseOrder;
        var process = CreateResumeProcess(decision.PurchaseProcessId);

        if(IsRejected(decision)) {
            yield return MoveToStage(process, PurchaseOrderStage.Approval, "Purchase order draft rejected.", PurchaseOrderProcessStatus.Rejected);
            yield return OrderWorkflowMessages.Text("Purchase order draft rejected. No purchase order was issued.");
            yield break;
        }

        yield return MoveToStage(process, PurchaseOrderStage.Issue, "Issuing purchase order.", PurchaseOrderProcessStatus.Rechecking);
        var issued = await IssuePurchaseOrderAsync(purchaseOrder, cancellationToken).ConfigureAwait(false);
        yield return MoveToStage(process, PurchaseOrderStage.Issue, issued.Message ?? "Purchase order issued.", PurchaseOrderProcessStatus.Completed);
        yield return OrderWorkflowMessages.IssuedPurchaseOrder(issued);
    }

     async Task<Requisition> LoadRequisitionAsync(CancellationToken cancellationToken) {
         await Task.Delay(650, cancellationToken).ConfigureAwait(false);
         return repository.GetCurrentRequisition();
     }

     async Task<VendorInfo> LookupVendorAsync(string vendorName, CancellationToken cancellationToken) {
         await Task.Delay(1000, cancellationToken).ConfigureAwait(false);
         return repository.LookupVendor(vendorName);
     }

     async Task<PurchaseOrder> IssuePurchaseOrderAsync(
         PurchaseOrder purchaseOrder,
         CancellationToken cancellationToken
     ) {
         await Task.Delay(1000, cancellationToken).ConfigureAwait(false);

         var line = purchaseOrder.Lines[0];
         return repository.CreatePurchaseOrder(
         purchaseOrder.VendorId,
         purchaseOrder.VendorName,
         purchaseOrder.Office,
         purchaseOrder.GlAccount,
         purchaseOrder.CostCenter,
         line.ProductId,
         line.Item,
         line.Quantity,
         line.UnitPrice,
         purchaseOrder.DeliveryEstimate);
     }

     static PurchaseOrderProcess CreateResumeProcess(string processId) =>
         OrderProcessFactory.Create(processId);

     static ChatResponseUpdate MoveToStage(
         PurchaseOrderProcess process,
         PurchaseOrderStage stage,
         string message,
         PurchaseOrderProcessStatus status = PurchaseOrderProcessStatus.Running
     ) {
         process.Stage = stage;
         process.Status = status;
         process.Message = message;
         return OrderWorkflowMessages.ProcessUpdate(process);
     }

     static bool IsRejected(ApprovalDecision decision) =>
         decision.Action.Equals("reject", StringComparison.OrdinalIgnoreCase);
}
