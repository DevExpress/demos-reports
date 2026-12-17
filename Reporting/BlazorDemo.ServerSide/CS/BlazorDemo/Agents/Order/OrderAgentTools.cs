using System.Collections.Generic;
using BlazorDemo.Services;
using Microsoft.Extensions.AI;

namespace BlazorDemo.Agents.Orders;

public class OrderAgentTools(IOrderRepository repository) {
    public const string GetOrdersToolName = "get_orders";
    public const string GetOrderDetailsToolName = "get_order_details";
    public const string DeleteOrderToolName = "delete_order";

    readonly IList<AITool> tools = [
        AIFunctionFactory.Create(
        repository.GetOrders,
        new() {
            Name = GetOrdersToolName,
            Description = "Returns a compact list of open sales orders."
        }),
        AIFunctionFactory.Create(
        repository.GetOrderDetails,
        new() {
            Name = GetOrderDetailsToolName,
            Description = "Returns detailed information for a specific sales order."
        }),
        AIFunctionFactory.Create(
        repository.DeleteOrder,
        new() {
            Name = DeleteOrderToolName,
            Description = "Deletes a sales order."
        })
    ];

    public IList<AITool> GetOrdersTools() => tools;
}
