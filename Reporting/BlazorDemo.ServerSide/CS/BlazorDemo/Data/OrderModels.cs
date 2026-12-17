using System;
using System.Collections.Generic;
using System.Linq;

namespace BlazorDemo.Data;

public sealed class PurchaseOrderLine {
    public string ProductId { get; init; }
    public string Item { get; init; }

    public int Quantity {
        get;
        set => field = Math.Max(value, 1);
    }

    public decimal UnitPrice { get; init; }
    public decimal Amount => decimal.Round(Quantity * UnitPrice, 2);
}

public sealed class PurchaseOrderProcess {
    public string Id { get; init; } = string.Empty;
    public PurchaseOrderProcessStatus Status { get; set; }
    public string Message { get; set; } = string.Empty;
    public PurchaseOrderStage Stage { get; set; }
}

public sealed record PurchaseOrder(
    string VendorId,
    string VendorName,
    string Office,
    string GlAccount,
    string CostCenter,
    string DeliveryEstimate,
    IReadOnlyList<PurchaseOrderLine> Lines
) {
    public string? Number { get; init; }
    public string? Message { get; init; }
    public decimal Total => decimal.Round(Lines.Sum(line => line.Amount), 2);
}

public sealed record PurchaseOrderApprovalRequest(
    string PurchaseProcessId,
    PurchaseOrder PurchaseOrder
);

public sealed record ApprovalDecision(
    string Action,
    string PurchaseProcessId,
    PurchaseOrder? PurchaseOrder
);

public enum PurchaseOrderProcessStatus {
    Running,
    AwaitingApproval,
    Rechecking,
    Completed,
    Rejected,
    Failed
}

public enum PurchaseOrderStage {
    Requisition,
    Vendor,
    Draft,
    Approval,
    Issue
}

public sealed record Requisition(
    string RequisitionId,
    string Office,
    string VendorName,
    string Item,
    string ProductId,
    int Quantity,
    decimal UnitPrice,
    string CostCenter,
    string GlAccount
);

public sealed record VendorInfo(
    string VendorId,
    string VendorName,
    string DeliveryEstimate
);

public sealed record OrderSummary(
    string OrderId,
    string Customer,
    string Status,
    DateOnly OrderDate,
    decimal Total
);

public sealed record OrderDetails(
    string OrderId,
    string Customer,
    string Status,
    string Priority,
    DateOnly OrderDate,
    DateOnly? EstimatedDelivery,
    string ShipTo,
    decimal Total,
    string Notes,
    IReadOnlyList<OrderLine> Lines
);

public sealed class OrderLine(string productId, string product, int quantity, decimal unitPrice) {
    public string ProductId { get; init; } = productId;
    public string Product { get; init; } = product;
    public int Quantity { get; init; } = quantity;
    public decimal UnitPrice { get; init; } = unitPrice;
    public decimal Amount => Quantity * UnitPrice;
}

public sealed record DeletedOrderResult(string OrderId, OrderDetails Order, bool Deleted, string Message);
