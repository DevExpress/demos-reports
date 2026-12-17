using System;
using System.ComponentModel;
using BlazorDemo.Data;

namespace BlazorDemo.Services;

public class HITLOrderRepository {
    public const decimal Budget = 18500.00m;

    int purchaseOrderSequence = 7390;

    public Requisition CurrentRequisition { get; } = new(
    "REQ-2026-0618",
    "LA",
    "Contoso Office Supplies",
    "DesktopLED 21",
    "P-0010",
    40,
    175.00m,
    "Support",
    "6400");

    [Description("Returns the active requisition selected in the purchasing screen.")]
    public Requisition GetCurrentRequisition() => CurrentRequisition;

    [Description("Looks up an approved vendor by name for purchase-order drafting.")]
    public VendorInfo LookupVendor([Description("The vendor name to find, for example Contoso Office Supplies.")] string vendorName) =>
        new("V-2041", "Contoso Office Supplies", "15 business days");

    [Description("Issues a purchase order after human approval.")]
    public PurchaseOrder CreatePurchaseOrder(
        [Description("The approved vendor id, for example V-2041.")] string vendorId,
        [Description("The approved vendor name, for example Contoso Office Supplies.")] string vendorName,
        [Description("The destination office, for example LA.")] string office,
        [Description("The general ledger account, for example 6400.")] string glAccount,
        [Description("The cost center, for example Support.")] string costCenter,
        [Description("The item product id, for example P-0001.")] string productId,
        [Description("The item description.")] string item,
        [Description("The approved quantity.")] int quantity,
        [Description("The approved unit price.")] decimal unitPrice,
        [Description("The expected delivery window.")] string deliveryEstimate
    ) {
        var poNumber = $"PO-{++purchaseOrderSequence}";

        return new(
        vendorId,
        vendorName,
        office,
        glAccount,
        costCenter,
        deliveryEstimate,
        [new() {
            ProductId = productId,
            Item = item,
            Quantity = quantity,
            UnitPrice = unitPrice
        }]) {
            Number = poNumber,
            Message = $"{poNumber} was issued to {vendorName} for {quantity} x {item}."
        };
    }
}


