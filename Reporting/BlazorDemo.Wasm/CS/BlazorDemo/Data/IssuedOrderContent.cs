using Microsoft.Extensions.AI;

namespace BlazorDemo.Data;

sealed class IssuedOrderContent(PurchaseOrder order) : AIContent {
    public PurchaseOrder PurchaseOrder { get; } = order;
}
