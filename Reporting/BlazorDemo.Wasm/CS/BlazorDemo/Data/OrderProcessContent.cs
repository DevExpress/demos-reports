using Microsoft.Extensions.AI;

namespace BlazorDemo.Data;

sealed class OrderProcessContent(PurchaseOrderProcess process) : AIContent {
    public PurchaseOrderProcess Process { get; } = process;
}
