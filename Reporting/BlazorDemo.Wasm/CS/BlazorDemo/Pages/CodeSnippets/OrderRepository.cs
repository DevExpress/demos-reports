using System;
using System.Collections.Generic;
using System.ComponentModel;
using System.Linq;
using BlazorDemo.Data;
using BlazorDemo.DataProviders;
using BlazorDemo.Services;
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.Caching.Memory;

public sealed class OrderRepository(
    IHttpContextAccessor accessor,
    IMemoryCache memoryCache,
    IAGUIOrderDataProvider orderDataProvider
) : IOrderRepository {

    List<OrderDetails> GetConversationOrders() {
        var conversationKey = $"OrderState_{accessor.HttpContext?.Session.GetString("ConversationId") ?? "default"}";
        return memoryCache.GetOrCreate(conversationKey, entry => {
            entry.SlidingExpiration = TimeSpan.FromHours(1);
            return new List<OrderDetails>(orderDataProvider.GetData());
        })!;
    }

    void SetConversationOrders(List<OrderDetails> orders) {
        var conversationKey = $"OrderState_{accessor.HttpContext?.Session.GetString("ConversationId") ?? "default"}";
        memoryCache.Set(conversationKey, orders, new MemoryCacheEntryOptions {
            SlidingExpiration = TimeSpan.FromHours(1)
        });
    }

    [Description("Returns a compact list of open sales orders.")]
    public IReadOnlyList<OrderSummary> GetOrders() {
        var orders = GetConversationOrders();
        return orders.Select(o => new OrderSummary(
        o.OrderId,
        o.Customer,
        o.Status,
        o.OrderDate,
        o.Total)).ToList();
    }

    [Description("Returns detailed information for a specific sales order.")]
    public OrderDetails? GetOrderDetails([Description("The sales order id, for example PO-238630.")] string orderId) {
        var orders = GetConversationOrders();
        return orders.FirstOrDefault(o =>
            string.Equals(o.OrderId, orderId, StringComparison.OrdinalIgnoreCase));
    }

    [Description("Deletes a sales order after human approval.")]
    public DeletedOrderResult DeleteOrder([Description("The sales order id, for example PO-238630.")] string orderId) {
        var orders = GetConversationOrders();
        OrderDetails? order = orders.FirstOrDefault(o =>
            string.Equals(o.OrderId, orderId, StringComparison.OrdinalIgnoreCase));

        if(order is null)
            return new DeletedOrderResult(orderId, null, false, $"Order {orderId} was not found.");

        orders.Remove(order);
        SetConversationOrders(orders);
        return new DeletedOrderResult(orderId, order, true, $"Order {order.OrderId} was deleted.");
    }
}
