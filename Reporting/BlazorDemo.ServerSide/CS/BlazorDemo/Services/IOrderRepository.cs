using System.Collections.Generic;
using BlazorDemo.Data;

namespace BlazorDemo.Services;

public interface IOrderRepository {
    IReadOnlyList<OrderSummary> GetOrders();
    OrderDetails? GetOrderDetails(string orderId);
    DeletedOrderResult DeleteOrder(string orderId);
}
