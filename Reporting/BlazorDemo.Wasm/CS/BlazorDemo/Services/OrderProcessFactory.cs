using System;
using BlazorDemo.Data;

namespace BlazorDemo.Services;

public class OrderProcessFactory {
    public static PurchaseOrderProcess Create(string? processId = null) =>
        new() {
            Id = processId ?? $"po-flow-{Guid.NewGuid():N}",
            Status = PurchaseOrderProcessStatus.Running,
            Message = "Preparing purchase order.",
            Stage = PurchaseOrderStage.Requisition
        };

    public static PurchaseOrder CreateDraft(Requisition requisition, VendorInfo vendor) {
        return new(
        vendor.VendorId,
        vendor.VendorName,
        requisition.Office,
        requisition.GlAccount,
        requisition.CostCenter,
        vendor.DeliveryEstimate,
        [new() {
            ProductId = requisition.ProductId,
            Item = requisition.Item,
            Quantity = requisition.Quantity,
            UnitPrice = requisition.UnitPrice
        }]);
    }

    public static string FormatMoney(decimal value) => value.ToString("C");
}
