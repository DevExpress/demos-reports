using System.Collections.Generic;
using System.Linq;
using System.Text.Json;
using AGUI.Abstractions;
using BlazorDemo.Data;
using Microsoft.Extensions.AI;

namespace BlazorDemo.Agents.Orders;

public class OrderWorkflowMessages {
    const string ActivityType = "PURCHASE_ORDER_FLOW";
    public const string PurchaseOrderIssuedEventName = "purchase-order-issued";
    public const string PurchaseOrderRejectedEventName = "purchase-order-rejected";

    static readonly JsonSerializerOptions JsonOptions = new(JsonSerializerDefaults.Web);

    static readonly JsonElement ApprovalResponseSchema = JsonDocument.Parse(
    """
    {
      "type": "object",
      "properties": {
        "action": { "type": "string", "enum": ["approve", "reject"] },
        "purchaseProcessId": { "type": "string" },
        "purchaseOrder": { "type": "object" }
      },
      "required": ["action", "purchaseProcessId"]
    }
    """).RootElement.Clone();

    public static ChatResponseUpdate ProcessUpdate(PurchaseOrderProcess process) =>
        new() {
            Role = ChatRole.Assistant,
            RawRepresentation = new ActivitySnapshotEvent {
                MessageId = process.Id,
                ActivityType = ActivityType,
                Replace = true,
                Content = JsonSerializer.SerializeToElement(process, JsonOptions)
            }
        };

    public static ChatResponseUpdate ApprovalRequest(string processId, PurchaseOrder purchaseOrder) =>
        new() {
            Role = ChatRole.Assistant,
            Contents = [
                new InterruptRequestContent($"approve-{processId}") {
                    Reason = InterruptReasons.Confirmation,
                    Message = "Approve or reject the purchase order draft.",
                    Metadata = JsonSerializer.SerializeToElement(new PurchaseOrderApprovalRequest(processId, purchaseOrder), JsonOptions),
                    ResponseSchema = ApprovalResponseSchema
                }
            ]
        };

    public static ChatResponseUpdate Text(string text) =>
        new() {
            Role = ChatRole.Assistant,
            Contents = [new TextContent(text)]
        };

    public static ChatResponseUpdate IssuedPurchaseOrder(PurchaseOrder purchaseOrder) =>
        new() {
            Role = ChatRole.Assistant,
            RawRepresentation = new CustomEvent {
                Name = PurchaseOrderIssuedEventName,
                Value = JsonSerializer.SerializeToElement(purchaseOrder, JsonOptions)
            }
        };

    public static bool TryReadApprovalDecision(IEnumerable<ChatMessage> messages, out ApprovalDecision? decision) {
        decision = null;
        InterruptResponseContent? response = messages
                                             .SelectMany(message => message.Contents)
                                             .OfType<InterruptResponseContent>()
                                             .LastOrDefault();

        if(response?.Payload is not { ValueKind: JsonValueKind.Object } payload)
            return false;

        decision = payload.Deserialize<ApprovalDecision>(JsonOptions);
        return decision is not null;
    }
}
