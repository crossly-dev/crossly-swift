# OrdersAPI

All URIs are relative to *https://crossly.net/api*

Method | HTTP request | Description
------------- | ------------- | -------------
[**createLiveShipmentLabel**](OrdersAPI.md#createliveshipmentlabel) | **POST** /v1/live-shipments/{id}/label | Buy ONE label for a show box, rated for all its orders packed together; every order takes its tracking and the buyer’s extra postage is refunded.
[**createLiveShipmentShip**](OrdersAPI.md#createliveshipmentship) | **POST** /v1/live-shipments/{id}/ship | Ship a show box with your own label: every order is marked shipped with this tracking and the buyer’s extra postage is refunded.
[**createOrderBulkCancel**](OrdersAPI.md#createorderbulkcancel) | **POST** /v1/orders/bulk-cancel | Check (confirm false, the default) or cancel (confirm true) up to 100 orders. Answers eligible and ineligible orders with the reason; on confirm only the eligible ones are cancelled. Crossly-marketplace orders refund the buyer and also need orders:refund.
[**createOrderBulkDelete**](OrdersAPI.md#createorderbulkdelete) | **POST** /v1/orders/bulk-delete | Bulk soft- or hard-delete orders by id.
[**createOrderBulkExport**](OrdersAPI.md#createorderbulkexport) | **POST** /v1/orders/bulk-export | Bulk export selected orders as CSV.
[**createOrderBulkMarkCompleted**](OrdersAPI.md#createorderbulkmarkcompleted) | **POST** /v1/orders/bulk-mark-completed | Mark orders completed. Per-order results; closed or unshipped orders (other than local pickup) are skipped with the reason.
[**createOrderBulkMarkDelivered**](OrdersAPI.md#createorderbulkmarkdelivered) | **POST** /v1/orders/bulk-mark-delivered | Mark shipped orders delivered (fires order.delivered once each). Per-order results; closed or unshipped orders are skipped with the reason.
[**createOrderBulkMarkDisputed**](OrdersAPI.md#createorderbulkmarkdisputed) | **POST** /v1/orders/bulk-mark-disputed | Bulk mark orders as disputed with a shared reason.
[**createOrderBulkMarkShipped**](OrdersAPI.md#createorderbulkmarkshipped) | **POST** /v1/orders/bulk-mark-shipped | Bulk flip status&#x3D;shipped, clear the reserved-stock marker, and notify each platform.
[**createOrderBulkMessage**](OrdersAPI.md#createorderbulkmessage) | **POST** /v1/orders/bulk-message | Message the buyers of up to 100 orders: one body or saved reply (templateId), {buyer} {item} {price} {tracking} filled per order, sent on each order&#39;s channel or its existing conversation. Per-order results.
[**createOrderBulkPackingSlip**](OrdersAPI.md#createorderbulkpackingslip) | **POST** /v1/orders/bulk-packing-slips | Bulk packing slips PDF.
[**createOrderBulkReprintLabel**](OrdersAPI.md#createorderbulkreprintlabel) | **POST** /v1/orders/bulk-reprint-labels | One PDF of the selected orders&#39; existing shipping labels in one paper size (4x6, letter, a4, native). Buys nothing.
[**createOrderCancel**](OrdersAPI.md#createordercancel) | **POST** /v1/orders/{id}/cancel | Cancel an order before it ships. Crossly-marketplace orders refund the buyer (also needs orders:refund) and restock; crossposted orders go to the marketplace, or fail not_supported_on_platform (recordOnly: true records a cancel made on the marketplace). Fires order.cancelled.
[**createOrderCancelRequestRespond**](OrdersAPI.md#createordercancelrequestrespond) | **POST** /v1/orders/{id}/cancel-request/respond | Approve or decline the buyer&#39;s cancel request. Approve cancels the order on the marketplace (Crossly-marketplace orders refund the buyer: also needs orders:refund) and restocks; decline is recorded and nextStep says to decline it on the marketplace, which Crossly cannot do there yet.
[**createOrderCorrectTracking**](OrdersAPI.md#createordercorrecttracking) | **POST** /v1/orders/{id}/correct-tracking | Correct a wrong tracking number the marketplace already holds.
[**createOrderDispute**](OrdersAPI.md#createorderdispute) | **POST** /v1/orders/{id}/dispute | Flag an order as disputed.
[**createOrderImport**](OrdersAPI.md#createorderimport) | **POST** /v1/orders/import | Manually (re-)pull one or more connected platforms&#39; order history for a day-window.
[**createOrderLabel**](OrdersAPI.md#createorderlabel) | **POST** /v1/orders/{id}/label | Purchase a Crossly Shipping label. An order that already has a label answers 409 label_exists unless allowSecondLabel is true.
[**createOrderLabelPrint**](OrdersAPI.md#createorderlabelprint) | **POST** /v1/orders/{id}/label/print | Send the label to your print agent: mode agent (jobId), pdf (url, reason no_agent | offline | not_capable) or skipped (already_printed; pass reprint true to print again).
[**createOrderLabelVoid**](OrdersAPI.md#createorderlabelvoid) | **POST** /v1/orders/{id}/label/void | Void a Crossly Shipping label and refund it to the shipping wallet.
[**createOrderLinkListing**](OrdersAPI.md#createorderlinklisting) | **POST** /v1/orders/{id}/link-listing | Link an unmatched sale to one of your listings (marks it sold, delists it elsewhere).
[**createOrderMessage**](OrdersAPI.md#createordermessage) | **POST** /v1/orders/{id}/message | Message the order&#39;s buyer on the marketplace.
[**createOrderOrderChat**](OrdersAPI.md#createorderorderchat) | **POST** /v1/orders/{id}/order-chat | Send a message to the order&#39;s buyer chat on the marketplace. Mirrored into the Crossly inbox.
[**createOrderPackScan**](OrdersAPI.md#createorderpackscan) | **POST** /v1/orders/{id}/pack-scan | Check a scanned item against the order being packed (a SKU, custom label, item id, unit serial or passport code; a matching unit is attached to the order): ok true with matchedBy (sku | custom_label | item_id | serial | passport), expectedQuantity and, for a unit, unit { unitId, serial, passportCode, unitsPacked }; or ok false, a blocking refusal, with reason (wrong_item | no_item | unit_unavailable | order_complete) and the expected item.
[**createOrderPickup**](OrdersAPI.md#createorderpickup) | **POST** /v1/orders/pickups | Book a carrier pickup for labelled orders (one carrier per pickup; window at least an hour, up to 14 days ahead).
[**createOrderPickupLabel**](OrdersAPI.md#createorderpickuplabel) | **POST** /v1/orders/{id}/pickup-label | Buy the carrier label for a Crossly order the buyer collects from a pickup point (debits your shipping wallet). 402 when the wallet is short. An order that already has a label answers 409 label_exists unless allowSecondLabel is true.
[**createOrderPlatformLabelPackage**](OrdersAPI.md#createorderplatformlabelpackage) | **POST** /v1/orders/{id}/platform-label/package | Save the package (weight oz, box inches) the marketplace prices the label from.
[**createOrderPlatformLabelPackageQuote**](OrdersAPI.md#createorderplatformlabelpackagequote) | **POST** /v1/orders/{id}/platform-label/package/quote | Quote what a change to the marketplace shipment&#39;s package costs (cents).
[**createOrderPlatformLabelPull**](OrdersAPI.md#createorderplatformlabelpull) | **POST** /v1/orders/{id}/platform-label/pull | Pull the marketplace&#39;s prepaid label into Crossly (every platform with a label descriptor).
[**createOrderPlatformLabelPurchase**](OrdersAPI.md#createorderplatformlabelpurchase) | **POST** /v1/orders/{id}/platform-label/purchase | Buy a replacement / extra marketplace label, or have the marketplace generate it, and record it.
[**createOrderPlatformLabelQuote**](OrdersAPI.md#createorderplatformlabelquote) | **POST** /v1/orders/{id}/platform-label/quote | Quote what buying a marketplace label costs, before you are charged.
[**createOrderPullPlatformLabel**](OrdersAPI.md#createorderpullplatformlabel) | **POST** /v1/orders/{id}/pull-platform-label | Pull a pre-paid label from cookie platforms (Poshmark/Mercari).
[**createOrderRate**](OrdersAPI.md#createorderrate) | **POST** /v1/orders/{id}/rates | Crossly Shipping rate quote for an order.
[**createOrderRefund**](OrdersAPI.md#createorderrefund) | **POST** /v1/orders/{id}/refund | DEPRECATED: use POST /v1/orders/{id}/refunds. Full or partial refund (amount in dollars). Same idempotency and cap as /refunds: the same request twice refunds once (Idempotency-Key, else the body), never past what the buyer paid.
[**createOrderRefundById**](OrdersAPI.md#createorderrefundbyid) | **POST** /v1/orders/{id}/refunds | Refund an order, in full or in part. &#x60;amount&#x60; is dollars; omit it for everything left (or the line items&#39; value). Crossly-marketplace orders refund the buyer&#39;s card; crossposted orders refund through the marketplace, or fail not_supported_on_platform. Never refunds past the order (refund_exceeds_remaining). The same request twice refunds once: send an Idempotency-Key (without one, the body is the key). A partial refund keeps the order&#39;s status. What the platform takes (full/partial, its own reason keys, a comment) is GET /v1/orders/{id}/refund-options; a request outside it fails partial_refund_unsupported, invalid_refund_reason or refund_exceeds_item_amount. Fires order.refunded.
[**createOrderRefundResolve**](OrdersAPI.md#createorderrefundresolve) | **POST** /v1/orders/{id}/refunds/{refundId}/resolve | Settle an &#x60;unverified&#x60; refund (one Crossly could not confirm with the marketplace after its request was interrupted) once you have checked the marketplace: succeeded (with the amount actually refunded, dollars) or failed (nothing moved; the same Idempotency-Key can then try again). Crossly-marketplace refunds are confirmed by support instead.
[**createOrderScanForm**](OrdersAPI.md#createorderscanform) | **POST** /v1/orders/scan-forms | Create SCAN forms (one per carrier account and ship-from address) for labels the carrier has not scanned yet.
[**createOrderShipGroupLabel**](OrdersAPI.md#createordershipgrouplabel) | **POST** /v1/orders/ship-groups/{key}/label | Buy ONE label for a ship-together group (rateId from POST /v1/orders/{leadOrderId}/rates) and put its tracking on every member, telling each member&#39;s marketplace. refundShipping refunds Crossly buyers the shipping the combined label did not use (needs orders:refund).
[**createOrderTracking**](OrdersAPI.md#createordertracking) | **POST** /v1/orders/{id}/tracking | Submit tracking number + carrier and notify the platform.
[**createOrderWhatnotLabel**](OrdersAPI.md#createorderwhatnotlabel) | **POST** /v1/orders/{id}/whatnot/label | Generate the Whatnot shipping label and record it on the order.
[**createOrderWhatnotPackage**](OrdersAPI.md#createorderwhatnotpackage) | **POST** /v1/orders/{id}/whatnot/package | Save a Whatnot shipment package (weight oz, box inches).
[**createOrderWhatnotPackageQuote**](OrdersAPI.md#createorderwhatnotpackagequote) | **POST** /v1/orders/{id}/whatnot/package/quote | Quote what a Whatnot package change costs (cents).
[**createRentalApprove**](OrdersAPI.md#createrentalapprove) | **POST** /v1/rentals/{id}/approve | Approve a requested rental (offers with requireApproval): the renter’s held card is charged.
[**createRentalCancel**](OrdersAPI.md#createrentalcancel) | **POST** /v1/rentals/{id}/cancel | Cancel a booked rental that has not shipped: the renter is refunded in full.
[**createRentalClaim**](OrdersAPI.md#createrentalclaim) | **POST** /v1/rentals/{id}/claim | Claim part or all of the deposit (cents, a note, photo URLs): within 3 days of the return, or 14 days after the end if it never came back.
[**createRentalDecline**](OrdersAPI.md#createrentaldecline) | **POST** /v1/rentals/{id}/decline | Decline a requested rental: the hold on the renter’s card is released.
[**createRentalDelivered**](OrdersAPI.md#createrentaldelivered) | **POST** /v1/rentals/{id}/delivered | Mark a rental delivered to the renter.
[**createRentalExtensionDecide**](OrdersAPI.md#createrentalextensiondecide) | **POST** /v1/rentals/{id}/extensions/{extensionId}/decide | Approve or decline a renter’s request for more days.
[**createRentalInspect**](OrdersAPI.md#createrentalinspect) | **POST** /v1/rentals/{id}/inspect | Record the return inspection: the checklist, photos, and optionally release the deposit.
[**createRentalLabel**](OrdersAPI.md#createrentallabel) | **POST** /v1/rentals/{id}/labels | Buy both labels for a booked rental: outbound to the renter, and the return label they use.
[**createRentalNotReturned**](OrdersAPI.md#createrentalnotreturned) | **POST** /v1/rentals/{id}/not-returned | Report a rental not returned (14 days past due): the deposit goes to you.
[**createRentalReleaseDeposit**](OrdersAPI.md#createrentalreleasedeposit) | **POST** /v1/rentals/{id}/release-deposit | Release the deposit now, without a claim.
[**createRentalReturned**](OrdersAPI.md#createrentalreturned) | **POST** /v1/rentals/{id}/returned | Mark a rental back with you. You then have 3 days to claim damage before the deposit goes back.
[**createRentalShipped**](OrdersAPI.md#createrentalshipped) | **POST** /v1/rentals/{id}/shipped | Mark a booked rental shipped, with at least 2 photos of its condition as it leaves (URLs you uploaded) — the evidence any later claim is judged against.
[**getDeviceScale**](OrdersAPI.md#getdevicescale) | **GET** /v1/devices/scale | Read your USB postal scale: ok true with weightOz and stable, or ok false with reason (no_agent | not_capable | offline | failed | timeout).
[**getOrder**](OrdersAPI.md#getorder) | **GET** /v1/orders/{id} | Get one order, with its sale price, fees, SKU and line items.
[**getOrderCancelEligibility**](OrdersAPI.md#getordercanceleligibility) | **GET** /v1/orders/{id}/cancel-eligibility | Whether this order can be cancelled, and which reason codes the marketplace accepts.
[**getOrderCancelRequest**](OrdersAPI.md#getordercancelrequest) | **GET** /v1/orders/{id}/cancel-request | The buyer&#39;s cancel request on this order (state, deadline to answer, what the buyer gets back), or null.
[**getOrderCount**](OrdersAPI.md#getordercount) | **GET** /v1/orders/counts | Tab badge counts by status.
[**getOrderDeliveryPhoto**](OrdersAPI.md#getorderdeliveryphoto) | **GET** /v1/orders/{id}/delivery-photo | The courier&#39;s delivery photo for this order, pulled automatically, with where it came from.
[**getOrderEvidence**](OrdersAPI.md#getorderevidence) | **GET** /v1/orders/{id}/evidence | Everything recorded about how this order was packed and how it arrived.
[**getOrderLabelPrint**](OrdersAPI.md#getorderlabelprint) | **GET** /v1/orders/{id}/label/print | The order&#39;s shipping label as a PDF sized for printing (cropped, upright, fitted).
[**getOrderOrderChat**](OrdersAPI.md#getorderorderchat) | **GET** /v1/orders/{id}/order-chat | The order&#39;s buyer chat thread on the marketplace (separate from listing comments): { orderId, platform, messages: [{ id, sender (buyer|seller|platform), body, sentAt, attachments? }], canSend }, oldest message first.
[**getOrderPackingSlip**](OrdersAPI.md#getorderpackingslip) | **GET** /v1/orders/{id}/packing-slip | Single-order packing slip PDF.
[**getOrderPickList**](OrdersAPI.md#getorderpicklist) | **GET** /v1/orders/pick-list | The items to pull for a batch of orders, grouped by storage bin: groups[{bin, lines[{orderId, orderNumber, platform, title, sku, quantity, buyer}]}], orderCount, itemCount. orderIds (comma list, at most 500) or every order still to ship; storefrontId for one store; format&#x3D;pdf for the printable list.
[**getOrderPlatformLabelOption**](OrdersAPI.md#getorderplatformlabeloption) | **GET** /v1/orders/{id}/platform-label/options | What buying a marketplace label offers for this order (weight tiers, mailbox state).
[**getOrderPlatformLabelPackingSlip**](OrdersAPI.md#getorderplatformlabelpackingslip) | **GET** /v1/orders/{id}/platform-label/packing-slip | A fresh link to the marketplace&#39;s own packing slip PDF.
[**getOrderPlatformLabelState**](OrdersAPI.md#getorderplatformlabelstate) | **GET** /v1/orders/{id}/platform-label/state | The marketplace&#39;s shipment for an order (package, label, tracking). Records a label found on it.
[**getOrderPlatformLabelUrl**](OrdersAPI.md#getorderplatformlabelurl) | **GET** /v1/orders/{id}/platform-label/url | A fresh, short-lived link to the marketplace&#39;s label sheet. Never stored.
[**getOrderProofOfDelivery**](OrdersAPI.md#getorderproofofdelivery) | **GET** /v1/orders/{id}/proof-of-delivery | Proof-of-delivery evidence from the carrier&#39;s scan record (PDF, or JSON).
[**getOrderRefundOption**](OrdersAPI.md#getorderrefundoption) | **GET** /v1/orders/{id}/refund-options | What a refund on this order may be, from the platform&#39;s declared capability: whether Crossly can refund it at all, full and/or partial, what a partial is measured against (total &#x3D; what the buyer paid, item &#x3D; the item price only), whether it may precede shipment, the platform&#39;s own reason keys (when listed, a refund&#39;s reason must be one of them), whether a comment is sent, whether the refund IS cancelling the sale (cancelsSale: Mercari, full only), whether the window closes when the order completes (untilCompleted; windowClosed &#x3D; it has) and a one-line note on what the platform does not allow.
[**getOrderSalesTax**](OrdersAPI.md#getordersalestax) | **GET** /v1/orders/{id}/sales-tax | Who collected sales tax on one Crossly marketplace order, where, and the seller notice.
[**getOrderScanForm**](OrdersAPI.md#getorderscanform) | **GET** /v1/orders/scan-forms/{id} | One SCAN form; a queued form is re-read from the carrier and its PDF appears once built.
[**getOrderShipGroup**](OrdersAPI.md#getordershipgroup) | **GET** /v1/orders/ship-groups/{key} | One ship-together group. 404 once a member shipped or was cancelled.
[**getOrderShipment**](OrdersAPI.md#getordershipment) | **GET** /v1/orders/{id}/shipments | List the parcels an order shipped in.
[**getOrderShippingProtection**](OrdersAPI.md#getordershippingprotection) | **GET** /v1/orders/{id}/shipping-protection | Insurance, signature and customs starting values for a Crossly Shipping label.
[**getOrderSuggestedParcel**](OrdersAPI.md#getordersuggestedparcel) | **GET** /v1/orders/{id}/suggested-parcel | The suggested parcel for this order: source (learned | box | item | none), presetId, presetName, lengthIn, widthIn, heightIn, weightOz, sampleSize.
[**getOrderWhatnotPackingSlip**](OrdersAPI.md#getorderwhatnotpackingslip) | **GET** /v1/orders/{id}/whatnot/packing-slip | A fresh link to Whatnot&#39;s packing slip PDF.
[**getOrderWhatnotShipment**](OrdersAPI.md#getorderwhatnotshipment) | **GET** /v1/orders/{id}/whatnot/shipment | Whatnot shipment for an order (package, label, tracking). Records a label found on it.
[**getRental**](OrdersAPI.md#getrental) | **GET** /v1/rentals/{id} | One rental: its timeline, both sides’ condition photos, payments, extensions and what can be done next.
[**getRentalCalendar**](OrdersAPI.md#getrentalcalendar) | **GET** /v1/rentals/calendar | Every rentable item’s bookings (per unit), turnaround buffers and blackouts between two dates (≤ 93 days).
[**getRentalInventory**](OrdersAPI.md#getrentalinventory) | **GET** /v1/rentals/inventory/{inventoryItemId} | An inventory item’s rentals: units out with a renter now (reserved on the item), upcoming bookings and returns waiting for inspection.
[**listLayaways**](OrdersAPI.md#listlayaways) | **GET** /v1/layaways | Your items on layaway (active and paid off). Do not ship an active one: its order moves to needs_fulfillment when paid in full.
[**listLiveShipments**](OrdersAPI.md#listliveshipments) | **GET** /v1/live-shipments | Your show boxes: every buyer’s orders from one live show, to ship together.
[**listLiveStreamVaultFulfilment**](OrdersAPI.md#listlivestreamvaultfulfilment) | **GET** /v1/live-streams/{id}/vault-fulfilment | A show’s sales the Crossly vault ships, oldest first: each order, whether the vault is shipping it, waits for its ship fee or shipped it, and the tracking.
[**listOrderCancelRequests**](OrdersAPI.md#listordercancelrequests) | **GET** /v1/orders/cancel-requests | Buyer cancel requests still waiting on you, newest first.
[**listOrderPickupReady**](OrdersAPI.md#listorderpickupready) | **GET** /v1/orders/pickup-ready | Orders with a purchased Crossly Shipping label a courier can collect or a SCAN form can cover, grouped by carrier.
[**listOrderPickups**](OrdersAPI.md#listorderpickups) | **GET** /v1/orders/pickups | Booked carrier pickups, newest first.
[**listOrderRefunds**](OrdersAPI.md#listorderrefunds) | **GET** /v1/orders/{id}/refunds | Every refund requested on this order through the API or a cancel, newest first (amounts in dollars).
[**listOrderScanForms**](OrdersAPI.md#listorderscanforms) | **GET** /v1/orders/scan-forms | SCAN forms, newest first.
[**listOrderShipGroups**](OrdersAPI.md#listordershipgroups) | **GET** /v1/orders/ship-groups | Unshipped orders that go to the same buyer at the same address (any marketplace), grouped so they can ship as one parcel with one label. Biggest group first.
[**listOrderUnits**](OrdersAPI.md#listorderunits) | **GET** /v1/orders/{id}/units | List the identified units that shipped on an order.
[**listOrders**](OrdersAPI.md#listorders) | **GET** /v1/orders | List orders, each with its sale price, fees, SKU and line items.
[**listRentalHistory**](OrdersAPI.md#listrentalhistory) | **GET** /v1/rentals/history | Active rentals and history, filtered by view, status, dates, item or a search.
[**listRentals**](OrdersAPI.md#listrentals) | **GET** /v1/rentals | Rentals of your items, with the ship-to and the outbound label.
[**updateOrder**](OrdersAPI.md#updateorder) | **PATCH** /v1/orders/{id} | Update order (status, notes, tracking).
[**updateOrderAssignee**](OrdersAPI.md#updateorderassignee) | **PATCH** /v1/orders/assignee | Assign many orders to a teammate, round robin across several, or unassign them (null).
[**updateOrderAssigneeById**](OrdersAPI.md#updateorderassigneebyid) | **PATCH** /v1/orders/{id}/assignee | Assign one order to a teammate, or unassign it (null).


# **createLiveShipmentLabel**
```swift
    open class func createLiveShipmentLabel(id: String, completion: @escaping (_ data: CreateLiveShipmentShipResponse?, _ error: Error?) -> Void)
```

Buy ONE label for a show box, rated for all its orders packed together; every order takes its tracking and the buyer’s extra postage is refunded.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Buy ONE label for a show box, rated for all its orders packed together; every order takes its tracking and the buyer’s extra postage is refunded.
OrdersAPI.createLiveShipmentLabel(id: id) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **String** |  | 

### Return type

**CreateLiveShipmentShipResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createLiveShipmentShip**
```swift
    open class func createLiveShipmentShip(id: String, createLiveShipmentShipRequest: CreateLiveShipmentShipRequest, completion: @escaping (_ data: CreateLiveShipmentShipResponse?, _ error: Error?) -> Void)
```

Ship a show box with your own label: every order is marked shipped with this tracking and the buyer’s extra postage is refunded.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let createLiveShipmentShipRequest = CreateLiveShipmentShipRequest(trackingNumber: "trackingNumber_example", carrier: "carrier_example") // CreateLiveShipmentShipRequest | 

// Ship a show box with your own label: every order is marked shipped with this tracking and the buyer’s extra postage is refunded.
OrdersAPI.createLiveShipmentShip(id: id, createLiveShipmentShipRequest: createLiveShipmentShipRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **String** |  | 
 **createLiveShipmentShipRequest** | **CreateLiveShipmentShipRequest** |  | 

### Return type

**CreateLiveShipmentShipResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createOrderBulkCancel**
```swift
    open class func createOrderBulkCancel(createOrderBulkCancelRequest: CreateOrderBulkCancelRequest, completion: @escaping (_ data: CreateOrderBulkCancelResponse?, _ error: Error?) -> Void)
```

Check (confirm false, the default) or cancel (confirm true) up to 100 orders. Answers eligible and ineligible orders with the reason; on confirm only the eligible ones are cancelled. Crossly-marketplace orders refund the buyer and also need orders:refund.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createOrderBulkCancelRequest = CreateOrderBulkCancelRequest(orderIds: ["orderIds_example"], reason: "reason_example", refund: false, confirm: false) // CreateOrderBulkCancelRequest | 

// Check (confirm false, the default) or cancel (confirm true) up to 100 orders. Answers eligible and ineligible orders with the reason; on confirm only the eligible ones are cancelled. Crossly-marketplace orders refund the buyer and also need orders:refund.
OrdersAPI.createOrderBulkCancel(createOrderBulkCancelRequest: createOrderBulkCancelRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **createOrderBulkCancelRequest** | **CreateOrderBulkCancelRequest** |  | 

### Return type

**CreateOrderBulkCancelResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createOrderBulkDelete**
```swift
    open class func createOrderBulkDelete(createOrderBulkDeleteRequest: CreateOrderBulkDeleteRequest, completion: @escaping (_ data: CreateOrderBulkDeleteResponse?, _ error: Error?) -> Void)
```

Bulk soft- or hard-delete orders by id.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createOrderBulkDeleteRequest = CreateOrderBulkDeleteRequest(orderIds: ["orderIds_example"], hardDelete: false) // CreateOrderBulkDeleteRequest | 

// Bulk soft- or hard-delete orders by id.
OrdersAPI.createOrderBulkDelete(createOrderBulkDeleteRequest: createOrderBulkDeleteRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **createOrderBulkDeleteRequest** | **CreateOrderBulkDeleteRequest** |  | 

### Return type

**CreateOrderBulkDeleteResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createOrderBulkExport**
```swift
    open class func createOrderBulkExport(createOrderBulkExportRequest: CreateOrderBulkExportRequest, completion: @escaping (_ data: String?, _ error: Error?) -> Void)
```

Bulk export selected orders as CSV.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createOrderBulkExportRequest = CreateOrderBulkExportRequest(orderIds: ["orderIds_example"]) // CreateOrderBulkExportRequest | 

// Bulk export selected orders as CSV.
OrdersAPI.createOrderBulkExport(createOrderBulkExportRequest: createOrderBulkExportRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **createOrderBulkExportRequest** | **CreateOrderBulkExportRequest** |  | 

### Return type

**String**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: text/csv, application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createOrderBulkMarkCompleted**
```swift
    open class func createOrderBulkMarkCompleted(createOrderBulkExportRequest: CreateOrderBulkExportRequest, completion: @escaping (_ data: CreateOrderBulkMarkCompletedResponse?, _ error: Error?) -> Void)
```

Mark orders completed. Per-order results; closed or unshipped orders (other than local pickup) are skipped with the reason.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createOrderBulkExportRequest = CreateOrderBulkExportRequest(orderIds: ["orderIds_example"]) // CreateOrderBulkExportRequest | 

// Mark orders completed. Per-order results; closed or unshipped orders (other than local pickup) are skipped with the reason.
OrdersAPI.createOrderBulkMarkCompleted(createOrderBulkExportRequest: createOrderBulkExportRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **createOrderBulkExportRequest** | **CreateOrderBulkExportRequest** |  | 

### Return type

**CreateOrderBulkMarkCompletedResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createOrderBulkMarkDelivered**
```swift
    open class func createOrderBulkMarkDelivered(createOrderBulkExportRequest: CreateOrderBulkExportRequest, completion: @escaping (_ data: CreateOrderBulkMarkCompletedResponse?, _ error: Error?) -> Void)
```

Mark shipped orders delivered (fires order.delivered once each). Per-order results; closed or unshipped orders are skipped with the reason.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createOrderBulkExportRequest = CreateOrderBulkExportRequest(orderIds: ["orderIds_example"]) // CreateOrderBulkExportRequest | 

// Mark shipped orders delivered (fires order.delivered once each). Per-order results; closed or unshipped orders are skipped with the reason.
OrdersAPI.createOrderBulkMarkDelivered(createOrderBulkExportRequest: createOrderBulkExportRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **createOrderBulkExportRequest** | **CreateOrderBulkExportRequest** |  | 

### Return type

**CreateOrderBulkMarkCompletedResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createOrderBulkMarkDisputed**
```swift
    open class func createOrderBulkMarkDisputed(createOrderBulkMarkDisputedRequest: CreateOrderBulkMarkDisputedRequest, completion: @escaping (_ data: UpdatedResponse?, _ error: Error?) -> Void)
```

Bulk mark orders as disputed with a shared reason.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createOrderBulkMarkDisputedRequest = CreateOrderBulkMarkDisputedRequest(orderIds: ["orderIds_example"], reason: "reason_example") // CreateOrderBulkMarkDisputedRequest | 

// Bulk mark orders as disputed with a shared reason.
OrdersAPI.createOrderBulkMarkDisputed(createOrderBulkMarkDisputedRequest: createOrderBulkMarkDisputedRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **createOrderBulkMarkDisputedRequest** | **CreateOrderBulkMarkDisputedRequest** |  | 

### Return type

**UpdatedResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createOrderBulkMarkShipped**
```swift
    open class func createOrderBulkMarkShipped(createOrderBulkMarkShippedRequest: CreateOrderBulkMarkShippedRequest, completion: @escaping (_ data: CreateOrderBulkMarkShippedResponse?, _ error: Error?) -> Void)
```

Bulk flip status=shipped, clear the reserved-stock marker, and notify each platform.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createOrderBulkMarkShippedRequest = CreateOrderBulkMarkShippedRequest(orderIds: ["orderIds_example"], trackingNumber: "trackingNumber_example", carrier: "carrier_example") // CreateOrderBulkMarkShippedRequest | 

// Bulk flip status=shipped, clear the reserved-stock marker, and notify each platform.
OrdersAPI.createOrderBulkMarkShipped(createOrderBulkMarkShippedRequest: createOrderBulkMarkShippedRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **createOrderBulkMarkShippedRequest** | **CreateOrderBulkMarkShippedRequest** |  | 

### Return type

**CreateOrderBulkMarkShippedResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createOrderBulkMessage**
```swift
    open class func createOrderBulkMessage(createOrderBulkMessageRequest: CreateOrderBulkMessageRequest, completion: @escaping (_ data: CreateOrderBulkMessageResponse?, _ error: Error?) -> Void)
```

Message the buyers of up to 100 orders: one body or saved reply (templateId), {buyer} {item} {price} {tracking} filled per order, sent on each order's channel or its existing conversation. Per-order results.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createOrderBulkMessageRequest = CreateOrderBulkMessageRequest(orderIds: ["orderIds_example"], body: "body_example", templateId: "templateId_example", subject: "subject_example") // CreateOrderBulkMessageRequest | 

// Message the buyers of up to 100 orders: one body or saved reply (templateId), {buyer} {item} {price} {tracking} filled per order, sent on each order's channel or its existing conversation. Per-order results.
OrdersAPI.createOrderBulkMessage(createOrderBulkMessageRequest: createOrderBulkMessageRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **createOrderBulkMessageRequest** | **CreateOrderBulkMessageRequest** |  | 

### Return type

**CreateOrderBulkMessageResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createOrderBulkPackingSlip**
```swift
    open class func createOrderBulkPackingSlip(createOrderBulkExportRequest: CreateOrderBulkExportRequest, completion: @escaping (_ data: URL?, _ error: Error?) -> Void)
```

Bulk packing slips PDF.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createOrderBulkExportRequest = CreateOrderBulkExportRequest(orderIds: ["orderIds_example"]) // CreateOrderBulkExportRequest | 

// Bulk packing slips PDF.
OrdersAPI.createOrderBulkPackingSlip(createOrderBulkExportRequest: createOrderBulkExportRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **createOrderBulkExportRequest** | **CreateOrderBulkExportRequest** |  | 

### Return type

**URL**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/pdf, application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createOrderBulkReprintLabel**
```swift
    open class func createOrderBulkReprintLabel(createOrderBulkReprintLabelRequest: CreateOrderBulkReprintLabelRequest, completion: @escaping (_ data: URL?, _ error: Error?) -> Void)
```

One PDF of the selected orders' existing shipping labels in one paper size (4x6, letter, a4, native). Buys nothing.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createOrderBulkReprintLabelRequest = CreateOrderBulkReprintLabelRequest(orderIds: ["orderIds_example"], size: "size_example", flip: false) // CreateOrderBulkReprintLabelRequest | 

// One PDF of the selected orders' existing shipping labels in one paper size (4x6, letter, a4, native). Buys nothing.
OrdersAPI.createOrderBulkReprintLabel(createOrderBulkReprintLabelRequest: createOrderBulkReprintLabelRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **createOrderBulkReprintLabelRequest** | **CreateOrderBulkReprintLabelRequest** |  | 

### Return type

**URL**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/pdf, application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createOrderCancel**
```swift
    open class func createOrderCancel(id: UUID, createOrderCancelRequest: CreateOrderCancelRequest? = nil, completion: @escaping (_ data: CreateOrderCancelResponse?, _ error: Error?) -> Void)
```

Cancel an order before it ships. Crossly-marketplace orders refund the buyer (also needs orders:refund) and restock; crossposted orders go to the marketplace, or fail not_supported_on_platform (recordOnly: true records a cancel made on the marketplace). Fires order.cancelled.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let createOrderCancelRequest = CreateOrderCancelRequest(reason: "reason_example", recordOnly: false) // CreateOrderCancelRequest |  (optional)

// Cancel an order before it ships. Crossly-marketplace orders refund the buyer (also needs orders:refund) and restock; crossposted orders go to the marketplace, or fail not_supported_on_platform (recordOnly: true records a cancel made on the marketplace). Fires order.cancelled.
OrdersAPI.createOrderCancel(id: id, createOrderCancelRequest: createOrderCancelRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **UUID** |  | 
 **createOrderCancelRequest** | **CreateOrderCancelRequest** |  | [optional] 

### Return type

**CreateOrderCancelResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createOrderCancelRequestRespond**
```swift
    open class func createOrderCancelRequestRespond(id: UUID, createOrderCancelRequestRespondRequest: CreateOrderCancelRequestRespondRequest? = nil, completion: @escaping (_ data: CreateOrderCancelRequestRespondResponse?, _ error: Error?) -> Void)
```

Approve or decline the buyer's cancel request. Approve cancels the order on the marketplace (Crossly-marketplace orders refund the buyer: also needs orders:refund) and restocks; decline is recorded and nextStep says to decline it on the marketplace, which Crossly cannot do there yet.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let createOrderCancelRequestRespondRequest = CreateOrderCancelRequestRespondRequest(decision: "decision_example", reason: "reason_example", recordOnly: false) // CreateOrderCancelRequestRespondRequest |  (optional)

// Approve or decline the buyer's cancel request. Approve cancels the order on the marketplace (Crossly-marketplace orders refund the buyer: also needs orders:refund) and restocks; decline is recorded and nextStep says to decline it on the marketplace, which Crossly cannot do there yet.
OrdersAPI.createOrderCancelRequestRespond(id: id, createOrderCancelRequestRespondRequest: createOrderCancelRequestRespondRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **UUID** |  | 
 **createOrderCancelRequestRespondRequest** | **CreateOrderCancelRequestRespondRequest** |  | [optional] 

### Return type

**CreateOrderCancelRequestRespondResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createOrderCorrectTracking**
```swift
    open class func createOrderCorrectTracking(id: UUID, createOrderCorrectTrackingRequest: CreateOrderCorrectTrackingRequest? = nil, completion: @escaping (_ data: CreateOrderCorrectTrackingResponse?, _ error: Error?) -> Void)
```

Correct a wrong tracking number the marketplace already holds.

Replaces the order's tracking number with `trackingNumber`, on Crossly and on the marketplace, where the platform can change tracking it already has (its trackingCorrection capability): `correction` is replace (overwritten), remove_then_submit (the old number removed, then the new one sent) or submit (the platform held none). Refused with validation_error where the platform cannot change it (update it there), when the order has no tracking, its tracking came with a label (void the label instead), or it is closed or delivered; conflict while the previous tracking update is still in flight.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let createOrderCorrectTrackingRequest = CreateOrderCorrectTrackingRequest(trackingNumber: "trackingNumber_example", carrier: "carrier_example", confirm: false) // CreateOrderCorrectTrackingRequest |  (optional)

// Correct a wrong tracking number the marketplace already holds.
OrdersAPI.createOrderCorrectTracking(id: id, createOrderCorrectTrackingRequest: createOrderCorrectTrackingRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **UUID** |  | 
 **createOrderCorrectTrackingRequest** | **CreateOrderCorrectTrackingRequest** |  | [optional] 

### Return type

**CreateOrderCorrectTrackingResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createOrderDispute**
```swift
    open class func createOrderDispute(id: UUID, createOrderDisputeRequest: CreateOrderDisputeRequest, completion: @escaping (_ data: CreateOrderDisputeResponse?, _ error: Error?) -> Void)
```

Flag an order as disputed.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let createOrderDisputeRequest = CreateOrderDisputeRequest(reason: "reason_example", platformCaseId: "platformCaseId_example") // CreateOrderDisputeRequest | 

// Flag an order as disputed.
OrdersAPI.createOrderDispute(id: id, createOrderDisputeRequest: createOrderDisputeRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **UUID** |  | 
 **createOrderDisputeRequest** | **CreateOrderDisputeRequest** |  | 

### Return type

**CreateOrderDisputeResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createOrderImport**
```swift
    open class func createOrderImport(createOrderImportRequest: CreateOrderImportRequest, completion: @escaping (_ data: CreateOrderImportResponse?, _ error: Error?) -> Void)
```

Manually (re-)pull one or more connected platforms' order history for a day-window.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createOrderImportRequest = CreateOrderImportRequest(days: 123, platform: "platform_example", platforms: ["platforms_example"]) // CreateOrderImportRequest | 

// Manually (re-)pull one or more connected platforms' order history for a day-window.
OrdersAPI.createOrderImport(createOrderImportRequest: createOrderImportRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **createOrderImportRequest** | **CreateOrderImportRequest** |  | 

### Return type

**CreateOrderImportResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createOrderLabel**
```swift
    open class func createOrderLabel(id: UUID, createOrderLabelRequest: CreateOrderLabelRequest, completion: @escaping (_ data: CreateOrderLabelResponse?, _ error: Error?) -> Void)
```

Purchase a Crossly Shipping label. An order that already has a label answers 409 label_exists unless allowSecondLabel is true.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let createOrderLabelRequest = CreateOrderLabelRequest(rateId: "rateId_example", weightOz: 123, labelSize: "labelSize_example", acceptDrift: false, allowSecondLabel: false) // CreateOrderLabelRequest | 

// Purchase a Crossly Shipping label. An order that already has a label answers 409 label_exists unless allowSecondLabel is true.
OrdersAPI.createOrderLabel(id: id, createOrderLabelRequest: createOrderLabelRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **UUID** |  | 
 **createOrderLabelRequest** | **CreateOrderLabelRequest** |  | 

### Return type

**CreateOrderLabelResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createOrderLabelPrint**
```swift
    open class func createOrderLabelPrint(id: UUID, createOrderLabelPrintRequest: CreateOrderLabelPrintRequest? = nil, completion: @escaping (_ data: CreateOrderLabelPrintResponse?, _ error: Error?) -> Void)
```

Send the label to your print agent: mode agent (jobId), pdf (url, reason no_agent | offline | not_capable) or skipped (already_printed; pass reprint true to print again).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let createOrderLabelPrintRequest = CreateOrderLabelPrintRequest(parcelId: "parcelId_example", size: "size_example", agentId: "agentId_example", printerName: "printerName_example", copies: 123, reprint: false) // CreateOrderLabelPrintRequest |  (optional)

// Send the label to your print agent: mode agent (jobId), pdf (url, reason no_agent | offline | not_capable) or skipped (already_printed; pass reprint true to print again).
OrdersAPI.createOrderLabelPrint(id: id, createOrderLabelPrintRequest: createOrderLabelPrintRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **UUID** |  | 
 **createOrderLabelPrintRequest** | **CreateOrderLabelPrintRequest** |  | [optional] 

### Return type

**CreateOrderLabelPrintResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createOrderLabelVoid**
```swift
    open class func createOrderLabelVoid(id: UUID, completion: @escaping (_ data: CreateOrderLabelVoidResponse?, _ error: Error?) -> Void)
```

Void a Crossly Shipping label and refund it to the shipping wallet.

Voids the order's unused label, owes the wallet charge back in full (markup included) and sets the order back to needs_fulfillment. The refund is held as pending (`refundPendingCents`; `refundedCents` stays 0) and is credited to the shipping wallet when Crossly releases held credits. Only while the carrier has not scanned the parcel and within 30 days of purchase. `tracking.outcome` says what happens to tracking already sent to the marketplace: not_submitted, removal_queued, replace_on_next_label, or update_manually (with `platformOrderUrl`). Repeating the call returns the same result with `alreadyVoided: true` and refunds nothing again.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// Void a Crossly Shipping label and refund it to the shipping wallet.
OrdersAPI.createOrderLabelVoid(id: id) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **UUID** |  | 

### Return type

**CreateOrderLabelVoidResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createOrderLinkListing**
```swift
    open class func createOrderLinkListing(id: UUID, createOrderLinkListingRequest: CreateOrderLinkListingRequest, completion: @escaping (_ data: CreateOrderLinkListingResponse?, _ error: Error?) -> Void)
```

Link an unmatched sale to one of your listings (marks it sold, delists it elsewhere).

For an order whose listing is an auto-created external-sale stub. Body: { listingId, platformListingId? }. Moves the sale onto the listing's row on the order's platform (or moves the stub's row under the listing when it has none), decrements its stock like a detected sale, archives the stub, and delists the item from every other marketplace once no unit is left. 409 when the order is already linked.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let createOrderLinkListingRequest = CreateOrderLinkListingRequest(listingId: "listingId_example", platformListingId: "platformListingId_example") // CreateOrderLinkListingRequest | 

// Link an unmatched sale to one of your listings (marks it sold, delists it elsewhere).
OrdersAPI.createOrderLinkListing(id: id, createOrderLinkListingRequest: createOrderLinkListingRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **UUID** |  | 
 **createOrderLinkListingRequest** | **CreateOrderLinkListingRequest** |  | 

### Return type

**CreateOrderLinkListingResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createOrderMessage**
```swift
    open class func createOrderMessage(id: UUID, createOrderMessageRequest: CreateOrderMessageRequest, completion: @escaping (_ data: CreateOrderMessageResponse?, _ error: Error?) -> Void)
```

Message the order's buyer on the marketplace.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let createOrderMessageRequest = CreateOrderMessageRequest(body: "body_example", subject: "subject_example") // CreateOrderMessageRequest | 

// Message the order's buyer on the marketplace.
OrdersAPI.createOrderMessage(id: id, createOrderMessageRequest: createOrderMessageRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **UUID** |  | 
 **createOrderMessageRequest** | **CreateOrderMessageRequest** |  | 

### Return type

**CreateOrderMessageResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createOrderOrderChat**
```swift
    open class func createOrderOrderChat(id: UUID, createOrderOrderChatRequest: CreateOrderOrderChatRequest, completion: @escaping (_ data: OkResponse?, _ error: Error?) -> Void)
```

Send a message to the order's buyer chat on the marketplace. Mirrored into the Crossly inbox.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let createOrderOrderChatRequest = CreateOrderOrderChatRequest(body: "body_example") // CreateOrderOrderChatRequest | 

// Send a message to the order's buyer chat on the marketplace. Mirrored into the Crossly inbox.
OrdersAPI.createOrderOrderChat(id: id, createOrderOrderChatRequest: createOrderOrderChatRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **UUID** |  | 
 **createOrderOrderChatRequest** | **CreateOrderOrderChatRequest** |  | 

### Return type

**OkResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createOrderPackScan**
```swift
    open class func createOrderPackScan(id: UUID, createOrderPackScanRequest: CreateOrderPackScanRequest? = nil, completion: @escaping (_ data: CreateOrderPackScanResponse?, _ error: Error?) -> Void)
```

Check a scanned item against the order being packed (a SKU, custom label, item id, unit serial or passport code; a matching unit is attached to the order): ok true with matchedBy (sku | custom_label | item_id | serial | passport), expectedQuantity and, for a unit, unit { unitId, serial, passportCode, unitsPacked }; or ok false, a blocking refusal, with reason (wrong_item | no_item | unit_unavailable | order_complete) and the expected item.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let createOrderPackScanRequest = CreateOrderPackScanRequest(code: "code_example") // CreateOrderPackScanRequest |  (optional)

// Check a scanned item against the order being packed (a SKU, custom label, item id, unit serial or passport code; a matching unit is attached to the order): ok true with matchedBy (sku | custom_label | item_id | serial | passport), expectedQuantity and, for a unit, unit { unitId, serial, passportCode, unitsPacked }; or ok false, a blocking refusal, with reason (wrong_item | no_item | unit_unavailable | order_complete) and the expected item.
OrdersAPI.createOrderPackScan(id: id, createOrderPackScanRequest: createOrderPackScanRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **UUID** |  | 
 **createOrderPackScanRequest** | **CreateOrderPackScanRequest** |  | [optional] 

### Return type

**CreateOrderPackScanResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createOrderPickup**
```swift
    open class func createOrderPickup(createOrderPickupRequest: CreateOrderPickupRequest, completion: @escaping (_ data: CreateOrderPickupResponse?, _ error: Error?) -> Void)
```

Book a carrier pickup for labelled orders (one carrier per pickup; window at least an hour, up to 14 days ahead).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createOrderPickupRequest = CreateOrderPickupRequest(orderIds: ["orderIds_example"], date: "date_example", minTime: "minTime_example", maxTime: "maxTime_example", address: CreateOrderPickupRequestAddress(street1: "street1_example", city: "city_example", state: "state_example", zip: "zip_example", country: "country_example"), instructions: "instructions_example") // CreateOrderPickupRequest | 

// Book a carrier pickup for labelled orders (one carrier per pickup; window at least an hour, up to 14 days ahead).
OrdersAPI.createOrderPickup(createOrderPickupRequest: createOrderPickupRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **createOrderPickupRequest** | **CreateOrderPickupRequest** |  | 

### Return type

**CreateOrderPickupResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createOrderPickupLabel**
```swift
    open class func createOrderPickupLabel(id: String, createOrderPickupLabelRequest: CreateOrderPickupLabelRequest? = nil, completion: @escaping (_ data: CreateOrderPickupLabelResponse?, _ error: Error?) -> Void)
```

Buy the carrier label for a Crossly order the buyer collects from a pickup point (debits your shipping wallet). 402 when the wallet is short. An order that already has a label answers 409 label_exists unless allowSecondLabel is true.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let createOrderPickupLabelRequest = CreateOrderPickupLabelRequest(allowSecondLabel: false) // CreateOrderPickupLabelRequest |  (optional)

// Buy the carrier label for a Crossly order the buyer collects from a pickup point (debits your shipping wallet). 402 when the wallet is short. An order that already has a label answers 409 label_exists unless allowSecondLabel is true.
OrdersAPI.createOrderPickupLabel(id: id, createOrderPickupLabelRequest: createOrderPickupLabelRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **String** |  | 
 **createOrderPickupLabelRequest** | **CreateOrderPickupLabelRequest** |  | [optional] 

### Return type

**CreateOrderPickupLabelResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createOrderPlatformLabelPackage**
```swift
    open class func createOrderPlatformLabelPackage(id: UUID, completion: @escaping (_ data: GetOrderWhatnotShipmentResponse?, _ error: Error?) -> Void)
```

Save the package (weight oz, box inches) the marketplace prices the label from.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// Save the package (weight oz, box inches) the marketplace prices the label from.
OrdersAPI.createOrderPlatformLabelPackage(id: id) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **UUID** |  | 

### Return type

**GetOrderWhatnotShipmentResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createOrderPlatformLabelPackageQuote**
```swift
    open class func createOrderPlatformLabelPackageQuote(id: UUID, completion: @escaping (_ data: CreateOrderWhatnotPackageQuoteResponse?, _ error: Error?) -> Void)
```

Quote what a change to the marketplace shipment's package costs (cents).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// Quote what a change to the marketplace shipment's package costs (cents).
OrdersAPI.createOrderPlatformLabelPackageQuote(id: id) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **UUID** |  | 

### Return type

**CreateOrderWhatnotPackageQuoteResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createOrderPlatformLabelPull**
```swift
    open class func createOrderPlatformLabelPull(id: UUID, completion: @escaping (_ data: CreateOrderPlatformLabelPullResponse?, _ error: Error?) -> Void)
```

Pull the marketplace's prepaid label into Crossly (every platform with a label descriptor).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// Pull the marketplace's prepaid label into Crossly (every platform with a label descriptor).
OrdersAPI.createOrderPlatformLabelPull(id: id) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **UUID** |  | 

### Return type

**CreateOrderPlatformLabelPullResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createOrderPlatformLabelPurchase**
```swift
    open class func createOrderPlatformLabelPurchase(id: UUID, completion: @escaping (_ data: CreateOrderPlatformLabelPurchaseResponse?, _ error: Error?) -> Void)
```

Buy a replacement / extra marketplace label, or have the marketplace generate it, and record it.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// Buy a replacement / extra marketplace label, or have the marketplace generate it, and record it.
OrdersAPI.createOrderPlatformLabelPurchase(id: id) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **UUID** |  | 

### Return type

**CreateOrderPlatformLabelPurchaseResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createOrderPlatformLabelQuote**
```swift
    open class func createOrderPlatformLabelQuote(id: UUID, completion: @escaping (_ data: CreateOrderPlatformLabelQuoteResponse?, _ error: Error?) -> Void)
```

Quote what buying a marketplace label costs, before you are charged.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// Quote what buying a marketplace label costs, before you are charged.
OrdersAPI.createOrderPlatformLabelQuote(id: id) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **UUID** |  | 

### Return type

**CreateOrderPlatformLabelQuoteResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createOrderPullPlatformLabel**
```swift
    open class func createOrderPullPlatformLabel(id: UUID, completion: @escaping (_ data: CreateOrderPullPlatformLabelResponse?, _ error: Error?) -> Void)
```

Pull a pre-paid label from cookie platforms (Poshmark/Mercari).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// Pull a pre-paid label from cookie platforms (Poshmark/Mercari).
OrdersAPI.createOrderPullPlatformLabel(id: id) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **UUID** |  | 

### Return type

**CreateOrderPullPlatformLabelResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createOrderRate**
```swift
    open class func createOrderRate(id: UUID, createOrderRateRequest: CreateOrderRateRequest, completion: @escaping (_ data: CreateOrderRateResponse?, _ error: Error?) -> Void)
```

Crossly Shipping rate quote for an order.

Optional add-ons, priced into every quoted rate and carried by the label bought from one: `insurance` ({ amountCents }, null = none), `signature` (none | standard | adult) and, for a label that crosses a border, `customs` ({ contentsType, items[{ description, quantity, valueCents, hsCode?, originCountry, weightOz? }], eelPfc? }). Omitted fields follow the store’s rules; GET /v1/orders/{id}/shipping-protection returns the starting values.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let createOrderRateRequest = CreateOrderRateRequest(weightOz: 123, insurance: CreateOrderRateRequestInsurance(amountCents: 123), signature: "signature_example", customs: CreateOrderRateRequestCustoms(items: [CreateOrderRateRequestCustomsItems(description: "description_example", quantity: 123, valueCents: 123, originCountry: "originCountry_example", weightOz: 123, hsCode: "hsCode_example")], contentsType: "contentsType_example", contentsExplanation: "contentsExplanation_example", eelPfc: "eelPfc_example"), presetId: "presetId_example", lengthIn: 123, widthIn: 123, heightIn: 123) // CreateOrderRateRequest | 

// Crossly Shipping rate quote for an order.
OrdersAPI.createOrderRate(id: id, createOrderRateRequest: createOrderRateRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **UUID** |  | 
 **createOrderRateRequest** | **CreateOrderRateRequest** |  | 

### Return type

**CreateOrderRateResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createOrderRefund**
```swift
    open class func createOrderRefund(id: UUID, createOrderRefundRequest: CreateOrderRefundRequest? = nil, completion: @escaping (_ data: CreateOrderRefundResponse?, _ error: Error?) -> Void)
```

DEPRECATED: use POST /v1/orders/{id}/refunds. Full or partial refund (amount in dollars). Same idempotency and cap as /refunds: the same request twice refunds once (Idempotency-Key, else the body), never past what the buyer paid.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let createOrderRefundRequest = CreateOrderRefundRequest(amount: 123, reason: "reason_example") // CreateOrderRefundRequest |  (optional)

// DEPRECATED: use POST /v1/orders/{id}/refunds. Full or partial refund (amount in dollars). Same idempotency and cap as /refunds: the same request twice refunds once (Idempotency-Key, else the body), never past what the buyer paid.
OrdersAPI.createOrderRefund(id: id, createOrderRefundRequest: createOrderRefundRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **UUID** |  | 
 **createOrderRefundRequest** | **CreateOrderRefundRequest** |  | [optional] 

### Return type

**CreateOrderRefundResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createOrderRefundById**
```swift
    open class func createOrderRefundById(id: UUID, createOrderRefundByIdRequest: CreateOrderRefundByIdRequest? = nil, completion: @escaping (_ data: CreateOrderRefundByIdResponse?, _ error: Error?) -> Void)
```

Refund an order, in full or in part. `amount` is dollars; omit it for everything left (or the line items' value). Crossly-marketplace orders refund the buyer's card; crossposted orders refund through the marketplace, or fail not_supported_on_platform. Never refunds past the order (refund_exceeds_remaining). The same request twice refunds once: send an Idempotency-Key (without one, the body is the key). A partial refund keeps the order's status. What the platform takes (full/partial, its own reason keys, a comment) is GET /v1/orders/{id}/refund-options; a request outside it fails partial_refund_unsupported, invalid_refund_reason or refund_exceeds_item_amount. Fires order.refunded.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let createOrderRefundByIdRequest = CreateOrderRefundByIdRequest(reason: "reason_example", amount: 123, comment: "comment_example", lineItems: [CreateOrderRefundByIdRequestLineItems(quantity: 123, orderId: "orderId_example", amount: 123)]) // CreateOrderRefundByIdRequest |  (optional)

// Refund an order, in full or in part. `amount` is dollars; omit it for everything left (or the line items' value). Crossly-marketplace orders refund the buyer's card; crossposted orders refund through the marketplace, or fail not_supported_on_platform. Never refunds past the order (refund_exceeds_remaining). The same request twice refunds once: send an Idempotency-Key (without one, the body is the key). A partial refund keeps the order's status. What the platform takes (full/partial, its own reason keys, a comment) is GET /v1/orders/{id}/refund-options; a request outside it fails partial_refund_unsupported, invalid_refund_reason or refund_exceeds_item_amount. Fires order.refunded.
OrdersAPI.createOrderRefundById(id: id, createOrderRefundByIdRequest: createOrderRefundByIdRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **UUID** |  | 
 **createOrderRefundByIdRequest** | **CreateOrderRefundByIdRequest** |  | [optional] 

### Return type

**CreateOrderRefundByIdResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createOrderRefundResolve**
```swift
    open class func createOrderRefundResolve(id: UUID, refundId: UUID, createOrderRefundResolveRequest: CreateOrderRefundResolveRequest? = nil, completion: @escaping (_ data: ListOrderRefundsItem?, _ error: Error?) -> Void)
```

Settle an `unverified` refund (one Crossly could not confirm with the marketplace after its request was interrupted) once you have checked the marketplace: succeeded (with the amount actually refunded, dollars) or failed (nothing moved; the same Idempotency-Key can then try again). Crossly-marketplace refunds are confirmed by support instead.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let refundId = 987 // UUID | 
let createOrderRefundResolveRequest = CreateOrderRefundResolveRequest(outcome: "outcome_example", amount: 123, platformRefundId: "platformRefundId_example") // CreateOrderRefundResolveRequest |  (optional)

// Settle an `unverified` refund (one Crossly could not confirm with the marketplace after its request was interrupted) once you have checked the marketplace: succeeded (with the amount actually refunded, dollars) or failed (nothing moved; the same Idempotency-Key can then try again). Crossly-marketplace refunds are confirmed by support instead.
OrdersAPI.createOrderRefundResolve(id: id, refundId: refundId, createOrderRefundResolveRequest: createOrderRefundResolveRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **UUID** |  | 
 **refundId** | **UUID** |  | 
 **createOrderRefundResolveRequest** | **CreateOrderRefundResolveRequest** |  | [optional] 

### Return type

**ListOrderRefundsItem**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createOrderScanForm**
```swift
    open class func createOrderScanForm(createOrderScanFormRequest: CreateOrderScanFormRequest? = nil, completion: @escaping (_ data: CreateOrderScanFormResponse?, _ error: Error?) -> Void)
```

Create SCAN forms (one per carrier account and ship-from address) for labels the carrier has not scanned yet.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createOrderScanFormRequest = CreateOrderScanFormRequest(orderIds: ["orderIds_example"], shipDate: "shipDate_example") // CreateOrderScanFormRequest |  (optional)

// Create SCAN forms (one per carrier account and ship-from address) for labels the carrier has not scanned yet.
OrdersAPI.createOrderScanForm(createOrderScanFormRequest: createOrderScanFormRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **createOrderScanFormRequest** | **CreateOrderScanFormRequest** |  | [optional] 

### Return type

**CreateOrderScanFormResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createOrderShipGroupLabel**
```swift
    open class func createOrderShipGroupLabel(key: String, createOrderShipGroupLabelRequest: CreateOrderShipGroupLabelRequest? = nil, completion: @escaping (_ data: CreateOrderShipGroupLabelResponse?, _ error: Error?) -> Void)
```

Buy ONE label for a ship-together group (rateId from POST /v1/orders/{leadOrderId}/rates) and put its tracking on every member, telling each member's marketplace. refundShipping refunds Crossly buyers the shipping the combined label did not use (needs orders:refund).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let key = "key_example" // String | The group key from GET /v1/orders/ship-groups (a-… or b-…).
let createOrderShipGroupLabelRequest = CreateOrderShipGroupLabelRequest(rateId: "rateId_example", labelSize: "labelSize_example", leadOrderId: "leadOrderId_example", refundShipping: false) // CreateOrderShipGroupLabelRequest |  (optional)

// Buy ONE label for a ship-together group (rateId from POST /v1/orders/{leadOrderId}/rates) and put its tracking on every member, telling each member's marketplace. refundShipping refunds Crossly buyers the shipping the combined label did not use (needs orders:refund).
OrdersAPI.createOrderShipGroupLabel(key: key, createOrderShipGroupLabelRequest: createOrderShipGroupLabelRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **key** | **String** | The group key from GET /v1/orders/ship-groups (a-… or b-…). | 
 **createOrderShipGroupLabelRequest** | **CreateOrderShipGroupLabelRequest** |  | [optional] 

### Return type

**CreateOrderShipGroupLabelResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createOrderTracking**
```swift
    open class func createOrderTracking(id: UUID, createOrderTrackingRequest: CreateOrderTrackingRequest, completion: @escaping (_ data: CreateOrderTrackingResponse?, _ error: Error?) -> Void)
```

Submit tracking number + carrier and notify the platform.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let createOrderTrackingRequest = CreateOrderTrackingRequest(trackingNumber: "trackingNumber_example", carrier: "carrier_example", labelCost: 123) // CreateOrderTrackingRequest | 

// Submit tracking number + carrier and notify the platform.
OrdersAPI.createOrderTracking(id: id, createOrderTrackingRequest: createOrderTrackingRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **UUID** |  | 
 **createOrderTrackingRequest** | **CreateOrderTrackingRequest** |  | 

### Return type

**CreateOrderTrackingResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createOrderWhatnotLabel**
```swift
    open class func createOrderWhatnotLabel(id: UUID, createOrderWhatnotLabelRequest: CreateOrderWhatnotLabelRequest? = nil, completion: @escaping (_ data: CreateOrderWhatnotLabelResponse?, _ error: Error?) -> Void)
```

Generate the Whatnot shipping label and record it on the order.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let createOrderWhatnotLabelRequest = CreateOrderWhatnotLabelRequest(acceptSurchargeCents: 123) // CreateOrderWhatnotLabelRequest |  (optional)

// Generate the Whatnot shipping label and record it on the order.
OrdersAPI.createOrderWhatnotLabel(id: id, createOrderWhatnotLabelRequest: createOrderWhatnotLabelRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **UUID** |  | 
 **createOrderWhatnotLabelRequest** | **CreateOrderWhatnotLabelRequest** |  | [optional] 

### Return type

**CreateOrderWhatnotLabelResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createOrderWhatnotPackage**
```swift
    open class func createOrderWhatnotPackage(id: UUID, createOrderWhatnotPackageRequest: CreateOrderWhatnotPackageRequest, completion: @escaping (_ data: GetOrderWhatnotShipmentResponse?, _ error: Error?) -> Void)
```

Save a Whatnot shipment package (weight oz, box inches).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let createOrderWhatnotPackageRequest = CreateOrderWhatnotPackageRequest(weightOz: 123, lengthIn: 123, widthIn: 123, heightIn: 123, acceptCostCents: 123) // CreateOrderWhatnotPackageRequest | 

// Save a Whatnot shipment package (weight oz, box inches).
OrdersAPI.createOrderWhatnotPackage(id: id, createOrderWhatnotPackageRequest: createOrderWhatnotPackageRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **UUID** |  | 
 **createOrderWhatnotPackageRequest** | **CreateOrderWhatnotPackageRequest** |  | 

### Return type

**GetOrderWhatnotShipmentResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createOrderWhatnotPackageQuote**
```swift
    open class func createOrderWhatnotPackageQuote(id: UUID, createOrderWhatnotPackageRequest: CreateOrderWhatnotPackageRequest, completion: @escaping (_ data: CreateOrderWhatnotPackageQuoteResponse?, _ error: Error?) -> Void)
```

Quote what a Whatnot package change costs (cents).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let createOrderWhatnotPackageRequest = CreateOrderWhatnotPackageRequest(weightOz: 123, lengthIn: 123, widthIn: 123, heightIn: 123, acceptCostCents: 123) // CreateOrderWhatnotPackageRequest | 

// Quote what a Whatnot package change costs (cents).
OrdersAPI.createOrderWhatnotPackageQuote(id: id, createOrderWhatnotPackageRequest: createOrderWhatnotPackageRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **UUID** |  | 
 **createOrderWhatnotPackageRequest** | **CreateOrderWhatnotPackageRequest** |  | 

### Return type

**CreateOrderWhatnotPackageQuoteResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createRentalApprove**
```swift
    open class func createRentalApprove(id: String, completion: @escaping (_ data: RentalResponse?, _ error: Error?) -> Void)
```

Approve a requested rental (offers with requireApproval): the renter’s held card is charged.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Approve a requested rental (offers with requireApproval): the renter’s held card is charged.
OrdersAPI.createRentalApprove(id: id) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **String** |  | 

### Return type

**RentalResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createRentalCancel**
```swift
    open class func createRentalCancel(id: String, completion: @escaping (_ data: RentalResponse?, _ error: Error?) -> Void)
```

Cancel a booked rental that has not shipped: the renter is refunded in full.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Cancel a booked rental that has not shipped: the renter is refunded in full.
OrdersAPI.createRentalCancel(id: id) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **String** |  | 

### Return type

**RentalResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createRentalClaim**
```swift
    open class func createRentalClaim(id: String, createRentalClaimRequest: CreateRentalClaimRequest, completion: @escaping (_ data: RentalResponse?, _ error: Error?) -> Void)
```

Claim part or all of the deposit (cents, a note, photo URLs): within 3 days of the return, or 14 days after the end if it never came back.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let createRentalClaimRequest = CreateRentalClaimRequest(cents: 123, note: "note_example", photos: ["photos_example"]) // CreateRentalClaimRequest | 

// Claim part or all of the deposit (cents, a note, photo URLs): within 3 days of the return, or 14 days after the end if it never came back.
OrdersAPI.createRentalClaim(id: id, createRentalClaimRequest: createRentalClaimRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **String** |  | 
 **createRentalClaimRequest** | **CreateRentalClaimRequest** |  | 

### Return type

**RentalResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createRentalDecline**
```swift
    open class func createRentalDecline(id: String, completion: @escaping (_ data: RentalResponse?, _ error: Error?) -> Void)
```

Decline a requested rental: the hold on the renter’s card is released.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Decline a requested rental: the hold on the renter’s card is released.
OrdersAPI.createRentalDecline(id: id) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **String** |  | 

### Return type

**RentalResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createRentalDelivered**
```swift
    open class func createRentalDelivered(id: String, completion: @escaping (_ data: RentalResponse?, _ error: Error?) -> Void)
```

Mark a rental delivered to the renter.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Mark a rental delivered to the renter.
OrdersAPI.createRentalDelivered(id: id) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **String** |  | 

### Return type

**RentalResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createRentalExtensionDecide**
```swift
    open class func createRentalExtensionDecide(id: String, extensionId: String, createRentalExtensionDecideRequest: CreateRentalExtensionDecideRequest, completion: @escaping (_ data: CreateRentalExtensionDecideResponse?, _ error: Error?) -> Void)
```

Approve or decline a renter’s request for more days.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let extensionId = "extensionId_example" // String | 
let createRentalExtensionDecideRequest = CreateRentalExtensionDecideRequest(approve: false) // CreateRentalExtensionDecideRequest | 

// Approve or decline a renter’s request for more days.
OrdersAPI.createRentalExtensionDecide(id: id, extensionId: extensionId, createRentalExtensionDecideRequest: createRentalExtensionDecideRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **String** |  | 
 **extensionId** | **String** |  | 
 **createRentalExtensionDecideRequest** | **CreateRentalExtensionDecideRequest** |  | 

### Return type

**CreateRentalExtensionDecideResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createRentalInspect**
```swift
    open class func createRentalInspect(id: String, createRentalInspectRequest: CreateRentalInspectRequest? = nil, completion: @escaping (_ data: RentalResponse?, _ error: Error?) -> Void)
```

Record the return inspection: the checklist, photos, and optionally release the deposit.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let createRentalInspectRequest = CreateRentalInspectRequest(checklist: [ItemOk(item: "item_example", ok: false)], photos: ["photos_example"], release: false) // CreateRentalInspectRequest |  (optional)

// Record the return inspection: the checklist, photos, and optionally release the deposit.
OrdersAPI.createRentalInspect(id: id, createRentalInspectRequest: createRentalInspectRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **String** |  | 
 **createRentalInspectRequest** | **CreateRentalInspectRequest** |  | [optional] 

### Return type

**RentalResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createRentalLabel**
```swift
    open class func createRentalLabel(id: String, completion: @escaping (_ data: RentalResponse?, _ error: Error?) -> Void)
```

Buy both labels for a booked rental: outbound to the renter, and the return label they use.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Buy both labels for a booked rental: outbound to the renter, and the return label they use.
OrdersAPI.createRentalLabel(id: id) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **String** |  | 

### Return type

**RentalResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createRentalNotReturned**
```swift
    open class func createRentalNotReturned(id: String, completion: @escaping (_ data: RentalResponse?, _ error: Error?) -> Void)
```

Report a rental not returned (14 days past due): the deposit goes to you.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Report a rental not returned (14 days past due): the deposit goes to you.
OrdersAPI.createRentalNotReturned(id: id) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **String** |  | 

### Return type

**RentalResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createRentalReleaseDeposit**
```swift
    open class func createRentalReleaseDeposit(id: String, completion: @escaping (_ data: RentalResponse?, _ error: Error?) -> Void)
```

Release the deposit now, without a claim.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Release the deposit now, without a claim.
OrdersAPI.createRentalReleaseDeposit(id: id) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **String** |  | 

### Return type

**RentalResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createRentalReturned**
```swift
    open class func createRentalReturned(id: String, completion: @escaping (_ data: RentalResponse?, _ error: Error?) -> Void)
```

Mark a rental back with you. You then have 3 days to claim damage before the deposit goes back.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Mark a rental back with you. You then have 3 days to claim damage before the deposit goes back.
OrdersAPI.createRentalReturned(id: id) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **String** |  | 

### Return type

**RentalResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createRentalShipped**
```swift
    open class func createRentalShipped(id: String, createRentalShippedRequest: CreateRentalShippedRequest? = nil, completion: @escaping (_ data: RentalResponse?, _ error: Error?) -> Void)
```

Mark a booked rental shipped, with at least 2 photos of its condition as it leaves (URLs you uploaded) — the evidence any later claim is judged against.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let createRentalShippedRequest = CreateRentalShippedRequest(photos: ["photos_example"]) // CreateRentalShippedRequest |  (optional)

// Mark a booked rental shipped, with at least 2 photos of its condition as it leaves (URLs you uploaded) — the evidence any later claim is judged against.
OrdersAPI.createRentalShipped(id: id, createRentalShippedRequest: createRentalShippedRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **String** |  | 
 **createRentalShippedRequest** | **CreateRentalShippedRequest** |  | [optional] 

### Return type

**RentalResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getDeviceScale**
```swift
    open class func getDeviceScale(agentId: UUID? = nil, timeoutMs: Int? = nil, completion: @escaping (_ data: GetDeviceScaleResponse?, _ error: Error?) -> Void)
```

Read your USB postal scale: ok true with weightOz and stable, or ok false with reason (no_agent | not_capable | offline | failed | timeout).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let agentId = 987 // UUID |  (optional)
let timeoutMs = 987 // Int |  (optional)

// Read your USB postal scale: ok true with weightOz and stable, or ok false with reason (no_agent | not_capable | offline | failed | timeout).
OrdersAPI.getDeviceScale(agentId: agentId, timeoutMs: timeoutMs) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **agentId** | **UUID** |  | [optional] 
 **timeoutMs** | **Int** |  | [optional] 

### Return type

**GetDeviceScaleResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getOrder**
```swift
    open class func getOrder(id: UUID, completion: @escaping (_ data: GetOrderResponse?, _ error: Error?) -> Void)
```

Get one order, with its sale price, fees, SKU and line items.

Each order carries its sale exactly as the order.created webhook sent it: salePrice, platformFee, taxCollected and shippingCharged in DOLLARS as JSON numbers (not decimal strings), feeSource (\"exact\" = the fee the marketplace charged, \"estimated\"), sku (the SKU of the listing), quantity (units), and lineItems: one entry per order row {lineKey, listingId, inventoryItemId, platformListingId (the MARKETPLACE listing id), sku (variant SKU, else the listing SKU), variantId, quantity, unitPrice (dollars per unit, rounded to the cent), total (dollars)}. A multi-item marketplace order is one order row per line sharing platformOrderId, each with its own lineKey. detailsPending: true (the sale was recorded before its price and buyer loaded), an order with no sale, or a sale with no listing behind it has null money and lineItems [] (sku and quantity are still given when known). channel is the business channel that sold it (retail, wholesale, auction, live, world, pos), purchaseOrderRef the buyer's PO number, and trade the on-account invoice behind a wholesale order {invoiceId, invoiceNumber, invoiceStatus (open, partial, overdue, paid, void), netDays, dueAt, totalCents, amountPaidCents, balanceCents} or null, and buyerCompany the trade buyer's business {id, name}: their company (id set), else their verified business name (id null), or null on a consumer order. orderNumber is the readable order number of a Crossly sale (NNN-NNNNNNN-NNNNNNN, the same number the buyer sees); null on other platforms, whose platformOrderId is readable. Show orderNumber ?? platformOrderId; platformOrderId stays the payment reference of a Crossly sale.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// Get one order, with its sale price, fees, SKU and line items.
OrdersAPI.getOrder(id: id) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **UUID** |  | 

### Return type

**GetOrderResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getOrderCancelEligibility**
```swift
    open class func getOrderCancelEligibility(id: UUID, completion: @escaping (_ data: GetOrderCancelEligibilityResponse?, _ error: Error?) -> Void)
```

Whether this order can be cancelled, and which reason codes the marketplace accepts.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// Whether this order can be cancelled, and which reason codes the marketplace accepts.
OrdersAPI.getOrderCancelEligibility(id: id) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **UUID** |  | 

### Return type

**GetOrderCancelEligibilityResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getOrderCancelRequest**
```swift
    open class func getOrderCancelRequest(id: UUID, completion: @escaping (_ data: GetOrderCancelRequestResponse?, _ error: Error?) -> Void)
```

The buyer's cancel request on this order (state, deadline to answer, what the buyer gets back), or null.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// The buyer's cancel request on this order (state, deadline to answer, what the buyer gets back), or null.
OrdersAPI.getOrderCancelRequest(id: id) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **UUID** |  | 

### Return type

**GetOrderCancelRequestResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getOrderCount**
```swift
    open class func getOrderCount(completion: @escaping (_ data: [String: Double]?, _ error: Error?) -> Void)
```

Tab badge counts by status.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Tab badge counts by status.
OrdersAPI.getOrderCount() { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters
This endpoint does not need any parameter.

### Return type

**[String: Double]**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getOrderDeliveryPhoto**
```swift
    open class func getOrderDeliveryPhoto(id: String, completion: @escaping (_ data: GetOrderDeliveryPhotoResponse?, _ error: Error?) -> Void)
```

The courier's delivery photo for this order, pulled automatically, with where it came from.

Crossly pulls the doorstep photo from whoever has it (the carrier API, e.g. UPS; Trackified when its tracking carries one; the marketplace when its payload does) and stores it on the order. state is found | none | not_delivered; source / sourceLabel say where it came from (\"From UPS\", \"Added by you\"); checked lists who was asked when there is none. Carriers often attach the photo hours after delivery.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// The courier's delivery photo for this order, pulled automatically, with where it came from.
OrdersAPI.getOrderDeliveryPhoto(id: id) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **String** |  | 

### Return type

**GetOrderDeliveryPhotoResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getOrderEvidence**
```swift
    open class func getOrderEvidence(id: String, completion: @escaping (_ data: GetOrderEvidenceResponse?, _ error: Error?) -> Void)
```

Everything recorded about how this order was packed and how it arrived.

Returns the packing capture and its attestation verdict, the seal comparison (dispatch vs arrival), the buyer's arrival-condition state, and the identified units that shipped. Absence is reported as absence — an empty section means nothing was recorded, never that nothing happened.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Everything recorded about how this order was packed and how it arrived.
OrdersAPI.getOrderEvidence(id: id) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **String** |  | 

### Return type

**GetOrderEvidenceResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getOrderLabelPrint**
```swift
    open class func getOrderLabelPrint(id: UUID, size: Size_getOrderLabelPrint? = nil, flip: Flip_getOrderLabelPrint? = nil, parcelId: UUID? = nil, completion: @escaping (_ data: URL?, _ error: Error?) -> Void)
```

The order's shipping label as a PDF sized for printing (cropped, upright, fitted).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let size = "size_example" // String | Paper. Default 4x6. (optional)
let flip = "flip_example" // String | Turn the label a half turn. (optional)
let parcelId = 987 // UUID | A specific parcel's label; default the order's primary. (optional)

// The order's shipping label as a PDF sized for printing (cropped, upright, fitted).
OrdersAPI.getOrderLabelPrint(id: id, size: size, flip: flip, parcelId: parcelId) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **UUID** |  | 
 **size** | **String** | Paper. Default 4x6. | [optional] 
 **flip** | **String** | Turn the label a half turn. | [optional] 
 **parcelId** | **UUID** | A specific parcel&#39;s label; default the order&#39;s primary. | [optional] 

### Return type

**URL**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/pdf, application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getOrderOrderChat**
```swift
    open class func getOrderOrderChat(id: UUID, completion: @escaping (_ data: GetOrderOrderChatResponse?, _ error: Error?) -> Void)
```

The order's buyer chat thread on the marketplace (separate from listing comments): { orderId, platform, messages: [{ id, sender (buyer|seller|platform), body, sentAt, attachments? }], canSend }, oldest message first.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// The order's buyer chat thread on the marketplace (separate from listing comments): { orderId, platform, messages: [{ id, sender (buyer|seller|platform), body, sentAt, attachments? }], canSend }, oldest message first.
OrdersAPI.getOrderOrderChat(id: id) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **UUID** |  | 

### Return type

**GetOrderOrderChatResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getOrderPackingSlip**
```swift
    open class func getOrderPackingSlip(id: UUID, completion: @escaping (_ data: URL?, _ error: Error?) -> Void)
```

Single-order packing slip PDF.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// Single-order packing slip PDF.
OrdersAPI.getOrderPackingSlip(id: id) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **UUID** |  | 

### Return type

**URL**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/pdf, application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getOrderPickList**
```swift
    open class func getOrderPickList(orderIds: String? = nil, format: Format_getOrderPickList? = nil, storefrontId: UUID? = nil, completion: @escaping (_ data: GetOrderPickListResponse?, _ error: Error?) -> Void)
```

The items to pull for a batch of orders, grouped by storage bin: groups[{bin, lines[{orderId, orderNumber, platform, title, sku, quantity, buyer}]}], orderCount, itemCount. orderIds (comma list, at most 500) or every order still to ship; storefrontId for one store; format=pdf for the printable list.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let orderIds = "orderIds_example" // String |  (optional)
let format = "format_example" // String |  (optional)
let storefrontId = 987 // UUID |  (optional)

// The items to pull for a batch of orders, grouped by storage bin: groups[{bin, lines[{orderId, orderNumber, platform, title, sku, quantity, buyer}]}], orderCount, itemCount. orderIds (comma list, at most 500) or every order still to ship; storefrontId for one store; format=pdf for the printable list.
OrdersAPI.getOrderPickList(orderIds: orderIds, format: format, storefrontId: storefrontId) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orderIds** | **String** |  | [optional] 
 **format** | **String** |  | [optional] 
 **storefrontId** | **UUID** |  | [optional] 

### Return type

**GetOrderPickListResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getOrderPlatformLabelOption**
```swift
    open class func getOrderPlatformLabelOption(id: UUID, completion: @escaping (_ data: GetOrderPlatformLabelOptionResponse?, _ error: Error?) -> Void)
```

What buying a marketplace label offers for this order (weight tiers, mailbox state).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// What buying a marketplace label offers for this order (weight tiers, mailbox state).
OrdersAPI.getOrderPlatformLabelOption(id: id) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **UUID** |  | 

### Return type

**GetOrderPlatformLabelOptionResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getOrderPlatformLabelPackingSlip**
```swift
    open class func getOrderPlatformLabelPackingSlip(id: UUID, completion: @escaping (_ data: UrlExpiresInSecondsResponse?, _ error: Error?) -> Void)
```

A fresh link to the marketplace's own packing slip PDF.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// A fresh link to the marketplace's own packing slip PDF.
OrdersAPI.getOrderPlatformLabelPackingSlip(id: id) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **UUID** |  | 

### Return type

**UrlExpiresInSecondsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getOrderPlatformLabelState**
```swift
    open class func getOrderPlatformLabelState(id: UUID, completion: @escaping (_ data: GetOrderWhatnotShipmentResponse?, _ error: Error?) -> Void)
```

The marketplace's shipment for an order (package, label, tracking). Records a label found on it.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// The marketplace's shipment for an order (package, label, tracking). Records a label found on it.
OrdersAPI.getOrderPlatformLabelState(id: id) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **UUID** |  | 

### Return type

**GetOrderWhatnotShipmentResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getOrderPlatformLabelUrl**
```swift
    open class func getOrderPlatformLabelUrl(id: UUID, completion: @escaping (_ data: UrlExpiresInSecondsResponse?, _ error: Error?) -> Void)
```

A fresh, short-lived link to the marketplace's label sheet. Never stored.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// A fresh, short-lived link to the marketplace's label sheet. Never stored.
OrdersAPI.getOrderPlatformLabelUrl(id: id) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **UUID** |  | 

### Return type

**UrlExpiresInSecondsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getOrderProofOfDelivery**
```swift
    open class func getOrderProofOfDelivery(id: UUID, completion: @escaping (_ data: GetOrderProofOfDeliveryResponse?, _ error: Error?) -> Void)
```

Proof-of-delivery evidence from the carrier's scan record (PDF, or JSON).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// Proof-of-delivery evidence from the carrier's scan record (PDF, or JSON).
OrdersAPI.getOrderProofOfDelivery(id: id) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **UUID** |  | 

### Return type

**GetOrderProofOfDeliveryResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getOrderRefundOption**
```swift
    open class func getOrderRefundOption(id: UUID, completion: @escaping (_ data: GetOrderRefundOptionResponse?, _ error: Error?) -> Void)
```

What a refund on this order may be, from the platform's declared capability: whether Crossly can refund it at all, full and/or partial, what a partial is measured against (total = what the buyer paid, item = the item price only), whether it may precede shipment, the platform's own reason keys (when listed, a refund's reason must be one of them), whether a comment is sent, whether the refund IS cancelling the sale (cancelsSale: Mercari, full only), whether the window closes when the order completes (untilCompleted; windowClosed = it has) and a one-line note on what the platform does not allow.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// What a refund on this order may be, from the platform's declared capability: whether Crossly can refund it at all, full and/or partial, what a partial is measured against (total = what the buyer paid, item = the item price only), whether it may precede shipment, the platform's own reason keys (when listed, a refund's reason must be one of them), whether a comment is sent, whether the refund IS cancelling the sale (cancelsSale: Mercari, full only), whether the window closes when the order completes (untilCompleted; windowClosed = it has) and a one-line note on what the platform does not allow.
OrdersAPI.getOrderRefundOption(id: id) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **UUID** |  | 

### Return type

**GetOrderRefundOptionResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getOrderSalesTax**
```swift
    open class func getOrderSalesTax(id: UUID, completion: @escaping (_ data: GetOrderSalesTaxResponse?, _ error: Error?) -> Void)
```

Who collected sales tax on one Crossly marketplace order, where, and the seller notice.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// Who collected sales tax on one Crossly marketplace order, where, and the seller notice.
OrdersAPI.getOrderSalesTax(id: id) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **UUID** |  | 

### Return type

**GetOrderSalesTaxResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getOrderScanForm**
```swift
    open class func getOrderScanForm(id: String, completion: @escaping (_ data: GetOrderScanFormResponse?, _ error: Error?) -> Void)
```

One SCAN form; a queued form is re-read from the carrier and its PDF appears once built.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// One SCAN form; a queued form is re-read from the carrier and its PDF appears once built.
OrdersAPI.getOrderScanForm(id: id) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **String** |  | 

### Return type

**GetOrderScanFormResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getOrderShipGroup**
```swift
    open class func getOrderShipGroup(key: String, completion: @escaping (_ data: GetOrderShipGroupResponse?, _ error: Error?) -> Void)
```

One ship-together group. 404 once a member shipped or was cancelled.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let key = "key_example" // String | The group key from GET /v1/orders/ship-groups (a-… or b-…).

// One ship-together group. 404 once a member shipped or was cancelled.
OrdersAPI.getOrderShipGroup(key: key) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **key** | **String** | The group key from GET /v1/orders/ship-groups (a-… or b-…). | 

### Return type

**GetOrderShipGroupResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getOrderShipment**
```swift
    open class func getOrderShipment(id: UUID, completion: @escaping (_ data: GetOrderShipmentResponse?, _ error: Error?) -> Void)
```

List the parcels an order shipped in.

An order can ship in more than one box: eBay allows a second label, Poshmark sells up to ten additional ones, and a bundle can need two. The order record carries only the PRIMARY parcel, so this is the only place the rest are visible. totalLabelCostCents sums every non-voided parcel — reading label cost off the order understates a multi-parcel order by a whole label.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// List the parcels an order shipped in.
OrdersAPI.getOrderShipment(id: id) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **UUID** |  | 

### Return type

**GetOrderShipmentResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getOrderShippingProtection**
```swift
    open class func getOrderShippingProtection(id: UUID, completion: @escaping (_ data: GetOrderShippingProtectionResponse?, _ error: Error?) -> Void)
```

Insurance, signature and customs starting values for a Crossly Shipping label.

The store’s protection rules (insure orders over an amount, require a signature over an amount) applied to this order’s total, whether the label crosses a border and, when it does, the order’s lines as customs items. Send any of insurance / signature / customs on POST /v1/orders/{id}/rates to change them; the quoted rates include the add-on cost and the label bought from one carries them.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// Insurance, signature and customs starting values for a Crossly Shipping label.
OrdersAPI.getOrderShippingProtection(id: id) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **UUID** |  | 

### Return type

**GetOrderShippingProtectionResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getOrderSuggestedParcel**
```swift
    open class func getOrderSuggestedParcel(id: UUID, completion: @escaping (_ data: GetOrderSuggestedParcelResponse?, _ error: Error?) -> Void)
```

The suggested parcel for this order: source (learned | box | item | none), presetId, presetName, lengthIn, widthIn, heightIn, weightOz, sampleSize.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// The suggested parcel for this order: source (learned | box | item | none), presetId, presetName, lengthIn, widthIn, heightIn, weightOz, sampleSize.
OrdersAPI.getOrderSuggestedParcel(id: id) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **UUID** |  | 

### Return type

**GetOrderSuggestedParcelResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getOrderWhatnotPackingSlip**
```swift
    open class func getOrderWhatnotPackingSlip(id: UUID, completion: @escaping (_ data: UrlExpiresInSecondsResponse?, _ error: Error?) -> Void)
```

A fresh link to Whatnot's packing slip PDF.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// A fresh link to Whatnot's packing slip PDF.
OrdersAPI.getOrderWhatnotPackingSlip(id: id) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **UUID** |  | 

### Return type

**UrlExpiresInSecondsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getOrderWhatnotShipment**
```swift
    open class func getOrderWhatnotShipment(id: UUID, completion: @escaping (_ data: GetOrderWhatnotShipmentResponse?, _ error: Error?) -> Void)
```

Whatnot shipment for an order (package, label, tracking). Records a label found on it.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// Whatnot shipment for an order (package, label, tracking). Records a label found on it.
OrdersAPI.getOrderWhatnotShipment(id: id) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **UUID** |  | 

### Return type

**GetOrderWhatnotShipmentResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getRental**
```swift
    open class func getRental(id: String, completion: @escaping (_ data: GetRentalResponse?, _ error: Error?) -> Void)
```

One rental: its timeline, both sides’ condition photos, payments, extensions and what can be done next.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// One rental: its timeline, both sides’ condition photos, payments, extensions and what can be done next.
OrdersAPI.getRental(id: id) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **String** |  | 

### Return type

**GetRentalResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getRentalCalendar**
```swift
    open class func getRentalCalendar(from: String, to: String, platformListingId: String? = nil, completion: @escaping (_ data: GetRentalCalendarResponse?, _ error: Error?) -> Void)
```

Every rentable item’s bookings (per unit), turnaround buffers and blackouts between two dates (≤ 93 days).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let from = "from_example" // String | 
let to = "to_example" // String | 
let platformListingId = "platformListingId_example" // String |  (optional)

// Every rentable item’s bookings (per unit), turnaround buffers and blackouts between two dates (≤ 93 days).
OrdersAPI.getRentalCalendar(from: from, to: to, platformListingId: platformListingId) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **from** | **String** |  | 
 **to** | **String** |  | 
 **platformListingId** | **String** |  | [optional] 

### Return type

**GetRentalCalendarResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getRentalInventory**
```swift
    open class func getRentalInventory(inventoryItemId: String, completion: @escaping (_ data: GetRentalInventoryResponse?, _ error: Error?) -> Void)
```

An inventory item’s rentals: units out with a renter now (reserved on the item), upcoming bookings and returns waiting for inspection.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let inventoryItemId = "inventoryItemId_example" // String | 

// An inventory item’s rentals: units out with a renter now (reserved on the item), upcoming bookings and returns waiting for inspection.
OrdersAPI.getRentalInventory(inventoryItemId: inventoryItemId) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **inventoryItemId** | **String** |  | 

### Return type

**GetRentalInventoryResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listLayaways**
```swift
    open class func listLayaways(completion: @escaping (_ data: ListLayawaysResponse?, _ error: Error?) -> Void)
```

Your items on layaway (active and paid off). Do not ship an active one: its order moves to needs_fulfillment when paid in full.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Your items on layaway (active and paid off). Do not ship an active one: its order moves to needs_fulfillment when paid in full.
OrdersAPI.listLayaways() { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters
This endpoint does not need any parameter.

### Return type

**ListLayawaysResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listLiveShipments**
```swift
    open class func listLiveShipments(streamId: String? = nil, status: Status_listLiveShipments? = nil, completion: @escaping (_ data: ListLiveShipmentsResponse?, _ error: Error?) -> Void)
```

Your show boxes: every buyer’s orders from one live show, to ship together.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let streamId = "streamId_example" // String |  (optional)
let status = "status_example" // String |  (optional)

// Your show boxes: every buyer’s orders from one live show, to ship together.
OrdersAPI.listLiveShipments(streamId: streamId, status: status) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **streamId** | **String** |  | [optional] 
 **status** | **String** |  | [optional] 

### Return type

**ListLiveShipmentsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listLiveStreamVaultFulfilment**
```swift
    open class func listLiveStreamVaultFulfilment(id: String, completion: @escaping (_ data: ListLiveStreamVaultFulfilmentResponse?, _ error: Error?) -> Void)
```

A show’s sales the Crossly vault ships, oldest first: each order, whether the vault is shipping it, waits for its ship fee or shipped it, and the tracking.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// A show’s sales the Crossly vault ships, oldest first: each order, whether the vault is shipping it, waits for its ship fee or shipped it, and the tracking.
OrdersAPI.listLiveStreamVaultFulfilment(id: id) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **String** |  | 

### Return type

**ListLiveStreamVaultFulfilmentResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listOrderCancelRequests**
```swift
    open class func listOrderCancelRequests(completion: @escaping (_ data: ListOrderCancelRequestsResponse?, _ error: Error?) -> Void)
```

Buyer cancel requests still waiting on you, newest first.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Buyer cancel requests still waiting on you, newest first.
OrdersAPI.listOrderCancelRequests() { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters
This endpoint does not need any parameter.

### Return type

**ListOrderCancelRequestsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listOrderPickupReady**
```swift
    open class func listOrderPickupReady(completion: @escaping (_ data: ListOrderPickupReadyResponse?, _ error: Error?) -> Void)
```

Orders with a purchased Crossly Shipping label a courier can collect or a SCAN form can cover, grouped by carrier.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Orders with a purchased Crossly Shipping label a courier can collect or a SCAN form can cover, grouped by carrier.
OrdersAPI.listOrderPickupReady() { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters
This endpoint does not need any parameter.

### Return type

**ListOrderPickupReadyResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listOrderPickups**
```swift
    open class func listOrderPickups(completion: @escaping (_ data: ListOrderPickupsResponse?, _ error: Error?) -> Void)
```

Booked carrier pickups, newest first.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Booked carrier pickups, newest first.
OrdersAPI.listOrderPickups() { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters
This endpoint does not need any parameter.

### Return type

**ListOrderPickupsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listOrderRefunds**
```swift
    open class func listOrderRefunds(id: UUID, completion: @escaping (_ data: ListOrderRefundsResponse?, _ error: Error?) -> Void)
```

Every refund requested on this order through the API or a cancel, newest first (amounts in dollars).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// Every refund requested on this order through the API or a cancel, newest first (amounts in dollars).
OrdersAPI.listOrderRefunds(id: id) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **UUID** |  | 

### Return type

**ListOrderRefundsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listOrderScanForms**
```swift
    open class func listOrderScanForms(completion: @escaping (_ data: ListOrderScanFormsResponse?, _ error: Error?) -> Void)
```

SCAN forms, newest first.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// SCAN forms, newest first.
OrdersAPI.listOrderScanForms() { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters
This endpoint does not need any parameter.

### Return type

**ListOrderScanFormsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listOrderShipGroups**
```swift
    open class func listOrderShipGroups(completion: @escaping (_ data: ListOrderShipGroupsResponse?, _ error: Error?) -> Void)
```

Unshipped orders that go to the same buyer at the same address (any marketplace), grouped so they can ship as one parcel with one label. Biggest group first.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Unshipped orders that go to the same buyer at the same address (any marketplace), grouped so they can ship as one parcel with one label. Biggest group first.
OrdersAPI.listOrderShipGroups() { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters
This endpoint does not need any parameter.

### Return type

**ListOrderShipGroupsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listOrderUnits**
```swift
    open class func listOrderUnits(id: String, completion: @escaping (_ data: ListOrderUnitsResponse?, _ error: Error?) -> Void)
```

List the identified units that shipped on an order.

The dispute-time read: what physically went out. An empty list means no identity was recorded, which is not the same as the order having no units.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// List the identified units that shipped on an order.
OrdersAPI.listOrderUnits(id: id) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **String** |  | 

### Return type

**ListOrderUnitsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listOrders**
```swift
    open class func listOrders(page: Int? = nil, limit: Int? = nil, status: String? = nil, platform: String? = nil, channel: Channel_listOrders? = nil, details: Details_listOrders? = nil, unlinked: Unlinked_listOrders? = nil, orderNumber: String? = nil, updatedSince: Date? = nil, assignee: String? = nil, completion: @escaping (_ data: ListOrdersResponse?, _ error: Error?) -> Void)
```

List orders, each with its sale price, fees, SKU and line items.

Each order carries its sale exactly as the order.created webhook sent it: salePrice, platformFee, taxCollected and shippingCharged in DOLLARS as JSON numbers (not decimal strings), feeSource (\"exact\" = the fee the marketplace charged, \"estimated\"), sku (the SKU of the listing), quantity (units), and lineItems: one entry per order row {lineKey, listingId, inventoryItemId, platformListingId (the MARKETPLACE listing id), sku (variant SKU, else the listing SKU), variantId, quantity, unitPrice (dollars per unit, rounded to the cent), total (dollars)}. A multi-item marketplace order is one order row per line sharing platformOrderId, each with its own lineKey. detailsPending: true (the sale was recorded before its price and buyer loaded), an order with no sale, or a sale with no listing behind it has null money and lineItems [] (sku and quantity are still given when known). channel is the business channel that sold it (retail, wholesale, auction, live, world, pos), purchaseOrderRef the buyer's PO number, and trade the on-account invoice behind a wholesale order {invoiceId, invoiceNumber, invoiceStatus (open, partial, overdue, paid, void), netDays, dueAt, totalCents, amountPaidCents, balanceCents} or null, and buyerCompany the trade buyer's business {id, name}: their company (id set), else their verified business name (id null), or null on a consumer order. orderNumber is the readable order number of a Crossly sale (NNN-NNNNNNN-NNNNNNN, the same number the buyer sees); null on other platforms, whose platformOrderId is readable. Show orderNumber ?? platformOrderId; platformOrderId stays the payment reference of a Crossly sale.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let page = 987 // Int |  (optional) (default to 1)
let limit = 987 // Int |  (optional) (default to 25)
let status = "status_example" // String |  (optional)
let platform = "platform_example" // String |  (optional)
let channel = "channel_example" // String | Only orders sold through this business channel (e.g. wholesale). (optional)
let details = "details_example" // String | pending = only orders whose sale details (price, buyer) have not loaded yet. (optional)
let unlinked = "unlinked_example" // String | 1 or true = only orders whose sale is not linked to any listing (an orphan sale). (optional)
let orderNumber = "orderNumber_example" // String | Find an order by the number the buyer quotes: a Crossly order number (NNN-NNNNNNN-NNNNNNN, also accepted without dashes or with a leading #) or a marketplace order id (exact match on platformOrderId). (optional)
let updatedSince = Date() // Date | Only orders created or changed at or after this time (ISO 8601): poll with the time of your last call to catch new orders and status/tracking changes. (optional)
let assignee = "assignee_example" // String | Work assignment: 'me' (your own seat), 'none' (unassigned), 'any' (assigned to someone) or a team member id. (optional)

// List orders, each with its sale price, fees, SKU and line items.
OrdersAPI.listOrders(page: page, limit: limit, status: status, platform: platform, channel: channel, details: details, unlinked: unlinked, orderNumber: orderNumber, updatedSince: updatedSince, assignee: assignee) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **page** | **Int** |  | [optional] [default to 1]
 **limit** | **Int** |  | [optional] [default to 25]
 **status** | **String** |  | [optional] 
 **platform** | **String** |  | [optional] 
 **channel** | **String** | Only orders sold through this business channel (e.g. wholesale). | [optional] 
 **details** | **String** | pending &#x3D; only orders whose sale details (price, buyer) have not loaded yet. | [optional] 
 **unlinked** | **String** | 1 or true &#x3D; only orders whose sale is not linked to any listing (an orphan sale). | [optional] 
 **orderNumber** | **String** | Find an order by the number the buyer quotes: a Crossly order number (NNN-NNNNNNN-NNNNNNN, also accepted without dashes or with a leading #) or a marketplace order id (exact match on platformOrderId). | [optional] 
 **updatedSince** | **Date** | Only orders created or changed at or after this time (ISO 8601): poll with the time of your last call to catch new orders and status/tracking changes. | [optional] 
 **assignee** | **String** | Work assignment: &#39;me&#39; (your own seat), &#39;none&#39; (unassigned), &#39;any&#39; (assigned to someone) or a team member id. | [optional] 

### Return type

**ListOrdersResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listRentalHistory**
```swift
    open class func listRentalHistory(view: View_listRentalHistory? = nil, status: [String]? = nil, q: String? = nil, from: String? = nil, to: String? = nil, platformListingId: String? = nil, limit: Double? = nil, offset: Double? = nil, completion: @escaping (_ data: ListRentalHistoryResponse?, _ error: Error?) -> Void)
```

Active rentals and history, filtered by view, status, dates, item or a search.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let view = "view_example" // String |  (optional)
let status = ["inner_example"] // [String] |  (optional)
let q = "q_example" // String |  (optional)
let from = "from_example" // String |  (optional)
let to = "to_example" // String |  (optional)
let platformListingId = "platformListingId_example" // String |  (optional)
let limit = 987 // Double |  (optional)
let offset = 987 // Double |  (optional)

// Active rentals and history, filtered by view, status, dates, item or a search.
OrdersAPI.listRentalHistory(view: view, status: status, q: q, from: from, to: to, platformListingId: platformListingId, limit: limit, offset: offset) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **view** | **String** |  | [optional] 
 **status** | [**[String]**](String.md) |  | [optional] 
 **q** | **String** |  | [optional] 
 **from** | **String** |  | [optional] 
 **to** | **String** |  | [optional] 
 **platformListingId** | **String** |  | [optional] 
 **limit** | **Double** |  | [optional] 
 **offset** | **Double** |  | [optional] 

### Return type

**ListRentalHistoryResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listRentals**
```swift
    open class func listRentals(completion: @escaping (_ data: ListRentalsResponse?, _ error: Error?) -> Void)
```

Rentals of your items, with the ship-to and the outbound label.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Rentals of your items, with the ship-to and the outbound label.
OrdersAPI.listRentals() { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters
This endpoint does not need any parameter.

### Return type

**ListRentalsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateOrder**
```swift
    open class func updateOrder(id: UUID, updateOrderRequest: UpdateOrderRequest, completion: @escaping (_ data: UpdateOrderResponse?, _ error: Error?) -> Void)
```

Update order (status, notes, tracking).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let updateOrderRequest = UpdateOrderRequest(notes: "notes_example", trackingNumber: "trackingNumber_example", carrier: "carrier_example", status: "status_example", labelCost: 123) // UpdateOrderRequest | 

// Update order (status, notes, tracking).
OrdersAPI.updateOrder(id: id, updateOrderRequest: updateOrderRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **UUID** |  | 
 **updateOrderRequest** | **UpdateOrderRequest** |  | 

### Return type

**UpdateOrderResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateOrderAssignee**
```swift
    open class func updateOrderAssignee(completion: @escaping (_ data: UpdateOrderAssigneeResponse?, _ error: Error?) -> Void)
```

Assign many orders to a teammate, round robin across several, or unassign them (null).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Assign many orders to a teammate, round robin across several, or unassign them (null).
OrdersAPI.updateOrderAssignee() { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters
This endpoint does not need any parameter.

### Return type

**UpdateOrderAssigneeResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateOrderAssigneeById**
```swift
    open class func updateOrderAssigneeById(id: String, completion: @escaping (_ data: UpdateOrderAssigneeByIdResponse?, _ error: Error?) -> Void)
```

Assign one order to a teammate, or unassign it (null).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Assign one order to a teammate, or unassign it (null).
OrdersAPI.updateOrderAssigneeById(id: id) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **String** |  | 

### Return type

**UpdateOrderAssigneeByIdResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

