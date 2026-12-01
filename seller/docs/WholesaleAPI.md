# WholesaleAPI

All URIs are relative to *https://crossly.net/api*

Method | HTTP request | Description
------------- | ------------- | -------------
[**createWholesaleBuyerInvite**](WholesaleAPI.md#createwholesalebuyerinvite) | **POST** /v1/wholesale/buyers/invite | Invite a buyer by email to one or more of your catalogs. Binds to their account now if they have one, or when they sign up.
[**createWholesaleBuyerRemove**](WholesaleAPI.md#createwholesalebuyerremove) | **POST** /v1/wholesale/buyers/remove | Revoke every catalog grant a buyer (or invited email) has with you. Their terms and invoices are kept.
[**createWholesaleCatalog**](WholesaleAPI.md#createwholesalecatalog) | **POST** /v1/wholesale/catalogs | Create a catalog. visibility public | public_prices_private (prices for approved buyers) | private_discoverable (listed, opened on approval) | link (anyone with the URL) | invite (named buyers only; \&quot;private\&quot; is accepted as invite); autoApprove never | verified | all; the cascade terms (minOrderQuantity, casePack, leadTimeDays, verifiedOnly, priceVisibility, maxPerOrder, backorder, restockEta, preset ids) default every item; listed advertises a public catalog in the wholesale directory (never its prices).
[**createWholesaleCatalogAccessResend**](WholesaleAPI.md#createwholesalecatalogaccessresend) | **POST** /v1/wholesale/catalogs/{id}/access/{grantId}/resend | Email a pending catalog invite again (an invited address with no Crossly account yet). One send per invite every 15 minutes: 429 with Retry-After inside that window. grantId is the catalogs[].grantId of GET /wholesale/buyers. Uses the X-Storefront-Id store.
[**createWholesaleCatalogItem**](WholesaleAPI.md#createwholesalecatalogitem) | **POST** /v1/wholesale/catalogs/{id}/items | Add your Crossly listings to a catalog (up to 500), each with an optional wholesalePriceCents, minOrderQuantity and casePack. Items already in the catalog have their terms updated.
[**createWholesaleDrop**](WholesaleAPI.md#createwholesaledrop) | **POST** /v1/wholesale/drops | Create a draft trade drop: name, dropAt (ISO; when it opens), audience trade|catalog (+ audienceCatalogId), kind release|prebook. A pre-book needs depositBps (100-9900) and shipBy (YYYY-MM-DD), and takes balanceNetDays (0-90) for the balance invoice. listingIds are your listing ids, each on Crossly. A pre-book makes its listings pre-orders, so buyers pay the deposit at checkout. Schedule it with PATCH status \&quot;scheduled\&quot;.
[**createWholesaleDropRelease**](WholesaleAPI.md#createwholesaledroprelease) | **POST** /v1/wholesale/drops/{id}/release | Release a live pre-book: every reserved balance becomes an invoice on account to its buyer (due in the drop balanceNetDays), emailed, and the drop ends. Safe to retry: only balances not yet invoiced are invoiced. Returns { invoiced, balanceCents, invoiceIds }.
[**createWholesaleFreightRequestAnswer**](WholesaleAPI.md#createwholesalefreightrequestanswer) | **POST** /v1/wholesale/freight-requests/{id}/answer | Answer an open freight request with a figure in CENTS (and an optional note).
[**createWholesaleGroup**](WholesaleAPI.md#createwholesalegroup) | **POST** /v1/wholesale/groups | Create a customer group with a discount in basis points (up to 9000). A buyer in several groups gets the best rate, never a stacked one.
[**createWholesaleGroupMember**](WholesaleAPI.md#createwholesalegroupmember) | **POST** /v1/wholesale/groups/{id}/members | Add a buyer to a group by account id or by the email of an existing Crossly account.
[**createWholesaleInvoiceCreditNote**](WholesaleAPI.md#createwholesaleinvoicecreditnote) | **POST** /v1/wholesale/invoices/{id}/credit-notes | Issue a credit note on an on-account invoice (short shipment, damaged, pricing error, returned, goodwill, other): at most the balance due. Numbered &lt;invoice&gt;-CN&lt;n&gt;; settling the rest closes the invoice paid. Not a refund.
[**createWholesaleInvoiceLateFee**](WholesaleAPI.md#createwholesaleinvoicelatefee) | **POST** /v1/wholesale/invoices/{id}/late-fee | Add your late fee (invoice settings lateFeeBps) to an invoice by hand, once. The hourly sweep adds it automatically when an invoice goes overdue.
[**createWholesaleInvoiceMarkPaid**](WholesaleAPI.md#createwholesaleinvoicemarkpaid) | **POST** /v1/wholesale/invoices/{id}/mark-paid | Record a payment the buyer made to you directly: method ach | check | wire | card | other, a reference, and amountCents (omit for the whole balance). When the invoice is settled, Crossly&#39;s fee and the tax it remits are charged to your billing card.
[**createWholesaleInvoiceSend**](WholesaleAPI.md#createwholesaleinvoicesend) | **POST** /v1/wholesale/invoices/{id}/send | Email the invoice to the buyer again (an overdue one goes as an overdue notice), with the link to pay it.
[**createWholesaleInvoiceVoid**](WholesaleAPI.md#createwholesaleinvoicevoid) | **POST** /v1/wholesale/invoices/{id}/void | Void an invoice nobody has paid anything on (e.g. the order was cancelled). It stops counting against the buyer&#39;s credit limit.
[**createWholesaleInvoiceWriteOff**](WholesaleAPI.md#createwholesaleinvoicewriteoff) | **POST** /v1/wholesale/invoices/{id}/write-off | Write off what is left on an invoice (bad debt): it closes as written_off and stops counting against the buyer&#39;s credit.
[**createWholesaleProfileShipsFromValidate**](WholesaleAPI.md#createwholesaleprofileshipsfromvalidate) | **POST** /v1/wholesale/profile/ships-from/validate | Check a ships-from origin ({ postalCode, country, city?, region? }) with the shipping validator without saving it. 400 invalid_ships_from with the issues; 422 for an embargoed origin.
[**createWholesaleQuoteAnswer**](WholesaleAPI.md#createwholesalequoteanswer) | **POST** /v1/wholesale/quotes/{id}/answer | Answer (or revise) a quote: a unit price in CENTS per item you quote, an expiresAt (ISO, at most 90 days out) and an optional note. Items left out are not quoted. The buyer is notified and can accept until expiry.
[**createWholesaleQuoteDecline**](WholesaleAPI.md#createwholesalequotedecline) | **POST** /v1/wholesale/quotes/{id}/decline | Decline a quote request, with an optional reason the buyer sees.
[**createWholesaleRequestDecide**](WholesaleAPI.md#createwholesalerequestdecide) | **POST** /v1/wholesale/requests/{id}/decide | Approve (grants access to that catalog; optional groupId adds the buyer to a customer group) or decline (optional reason) an access request.
[**createWholesaleTierBulk**](WholesaleAPI.md#createwholesaletierbulk) | **POST** /v1/wholesale/tiers/bulk | One ladder for many listings: breaks as [{ minQuantity, discountBps }] off each listing&#39;s own price. Returns how many were updated and which were skipped and why.
[**deleteWholesaleBuyerTerm**](WholesaleAPI.md#deletewholesalebuyerterm) | **DELETE** /v1/wholesale/buyers/{buyerUserId}/terms | Switch a buyer&#39;s account terms off. Invoices already issued are unaffected.
[**deleteWholesaleCatalog**](WholesaleAPI.md#deletewholesalecatalog) | **DELETE** /v1/wholesale/catalogs/{id} | Delete a catalog with its items, grants and access requests. Orders and invoices are untouched.
[**deleteWholesaleCatalogAccess**](WholesaleAPI.md#deletewholesalecatalogaccess) | **DELETE** /v1/wholesale/catalogs/{id}/access/{grantId} | Revoke one buyer&#39;s (or invited address&#39;s) access to this ONE catalog; their other catalogs, terms, groups and invoices are kept. /wholesale/buyers/remove revokes every catalog. Uses the X-Storefront-Id store.
[**deleteWholesaleCatalogItem**](WholesaleAPI.md#deletewholesalecatalogitem) | **DELETE** /v1/wholesale/catalogs/{id}/items/{platformListingId} | Take an item out of a catalog. The listing itself is untouched.
[**deleteWholesaleGroup**](WholesaleAPI.md#deletewholesalegroup) | **DELETE** /v1/wholesale/groups/{id} | Delete a customer group. Its members keep any other group or account rate.
[**deleteWholesaleGroupMember**](WholesaleAPI.md#deletewholesalegroupmember) | **DELETE** /v1/wholesale/groups/{id}/members/{buyerUserId} | Take a buyer out of a group.
[**getWholesaleCatalogLineSheet**](WholesaleAPI.md#getwholesalecataloglinesheet) | **GET** /v1/wholesale/catalogs/{id}/line-sheet | The catalog&#39;s line sheet: your company details and terms, then every item with retail and trade price, minimum, case pack and quantity breaks.
[**getWholesaleCatalogShare**](WholesaleAPI.md#getwholesalecatalogshare) | **GET** /v1/wholesale/catalogs/{id}/share | The catalog&#39;s buyer link (null until you have a shop username), to share or print as a QR code.
[**getWholesaleCategory**](WholesaleAPI.md#getwholesalecategory) | **GET** /v1/wholesale/categories | The wholesale category taxonomy (id, label, group). A catalog or trade profile takes up to 12 ids, or \&quot;other:&lt;words&gt;\&quot;.
[**getWholesaleDrop**](WholesaleAPI.md#getwholesaledrop) | **GET** /v1/wholesale/drops/{id} | One trade drop with its listings and, for a pre-book, every reservation: buyer, item, quantity, deposit, balance, status and the balance invoice once released.
[**getWholesaleInvoice**](WholesaleAPI.md#getwholesaleinvoice) | **GET** /v1/wholesale/invoices/{id} | One invoice with its lines, PO reference, payments and whether Crossly dues on it are collected.
[**getWholesaleOverview**](WholesaleAPI.md#getwholesaleoverview) | **GET** /v1/wholesale/overview | Your wholesale store at a glance: the setup checklist, 30-day wholesale revenue, open orders, outstanding invoices, active buyers and pending access requests.
[**getWholesaleProfile**](WholesaleAPI.md#getwholesaleprofile) | **GET** /v1/wholesale/profile | A store&#39;s trade profile (X-Storefront-Id; default store when omitted): company, tagline, logo and banner, contact, ships-from origin, lead time, order minimums (opening, first order, reorder), the default MOQ / case pack / max per order / backorder / price visibility, return, payment and shipping preset ids, invoicing and its settings, buyer requirements and the directory defaults.
[**getWholesaleQuote**](WholesaleAPI.md#getwholesalequote) | **GET** /v1/wholesale/quotes/{id} | One quote request.
[**getWholesaleReserve**](WholesaleAPI.md#getwholesalereserve) | **GET** /v1/wholesale/reserve/{inventoryItemId} | How many units of an inventory item are held back for wholesale, and what retail channels advertise.
[**getWholesaleTermPreview**](WholesaleAPI.md#getwholesaletermpreview) | **GET** /v1/wholesale/terms/preview | The trade terms that apply to a catalog item (?catalogId&amp;platformListingId), a catalog (?catalogId) or the trade profile alone, each with its source (item, catalog, profile, default), plus the return, payment and shipping policies they resolve to.
[**listWholesaleBuyers**](WholesaleAPI.md#listwholesalebuyers) | **GET** /v1/wholesale/buyers | Your trade buyers: catalogs they can open, customer groups, account terms, outstanding balance, wholesale spend, business verification and resale-certificate status (read-only — Crossly reviews those).
[**listWholesaleCatalogItems**](WholesaleAPI.md#listwholesalecatalogitems) | **GET** /v1/wholesale/catalogs/{id}/items | A catalog&#39;s items in merchandising order, each with its retail price, trade price, minimum order quantity, case pack and quantity breaks.
[**listWholesaleCatalogs**](WholesaleAPI.md#listwholesalecatalogs) | **GET** /v1/wholesale/catalogs | Your wholesale catalogs with item, buyer-grant and pending-request counts.
[**listWholesaleDrops**](WholesaleAPI.md#listwholesaledrops) | **GET** /v1/wholesale/drops | Your trade drops and pre-books: audience (trade &#x3D; your approved trade buyers, catalog &#x3D; whoever can open audienceCatalogId), kind (release | prebook), deposit, ship date, status, and for a pre-book its reservation totals (buyers, units, deposits taken, balances still to invoice).
[**listWholesaleFreightRequests**](WholesaleAPI.md#listwholesalefreightrequests) | **GET** /v1/wholesale/freight-requests | Freight (LTL) quote requests from buyers whose order is over your pallet threshold.
[**listWholesaleGroups**](WholesaleAPI.md#listwholesalegroups) | **GET** /v1/wholesale/groups | Your customer groups with their discount and members.
[**listWholesaleInvoices**](WholesaleAPI.md#listwholesaleinvoices) | **GET** /v1/wholesale/invoices | On-account invoices, newest first, with balance due. ?status&#x3D;unpaid for open, partial and overdue together.
[**listWholesaleOrders**](WholesaleAPI.md#listwholesaleorders) | **GET** /v1/wholesale/orders | Wholesale orders: Crossly orders priced through your trade terms (catalog price, quantity break or account rate) or placed on account. Fulfil them like any order.
[**listWholesaleQuotes**](WholesaleAPI.md#listwholesalequotes) | **GET** /v1/wholesale/quotes | Quote requests (RFQ) from trade buyers: items with quantity and target price, your quoted prices and expiry. ?status&#x3D;open lists the ones waiting on you or the buyer.
[**listWholesaleRequests**](WholesaleAPI.md#listwholesalerequests) | **GET** /v1/wholesale/requests | Requests from buyers to open your private or trade-only catalogs, with each buyer&#39;s business-verification and tax-exempt status. ?status&#x3D;all includes decided ones.
[**listWholesaleSetupSteps**](WholesaleAPI.md#listwholesalesetupsteps) | **GET** /v1/wholesale/setup-steps | The wholesale setup checklist for a store: profile, ships-from, payment, returns, a catalog with items, visibility chosen, live. Each step is done because the thing exists.
[**updateWholesaleBuyerTerm**](WholesaleAPI.md#updatewholesalebuyerterm) | **PUT** /v1/wholesale/buyers/{buyerUserId}/terms | Set a buyer&#39;s account terms: netDays (0-120) for paying on account, creditLimitCents (the most they may owe you at once; null &#x3D; no limit) and discountPercentBps (their negotiated rate).
[**updateWholesaleCatalog**](WholesaleAPI.md#updatewholesalecatalog) | **PATCH** /v1/wholesale/catalogs/{id} | Edit a catalog: name, slug, description, cover image, visibility, opening-order minimum, trade gate, directory listing, active.
[**updateWholesaleCatalogItem**](WholesaleAPI.md#updatewholesalecatalogitem) | **PATCH** /v1/wholesale/catalogs/{id}/items | Change many catalog items at once: items[] sets each row (trade price, MOQ, case pack, lead time, max per order, backorder, restock date, verified-only, price visibility, preset ids); or platformListingIds + set applies the same values to each, set.pctOffRetailBps pricing each from its retail price.
[**updateWholesaleCatalogItemByPlatformListingId**](WholesaleAPI.md#updatewholesalecatalogitembyplatformlistingid) | **PATCH** /v1/wholesale/catalogs/{id}/items/{platformListingId} | Change one item&#39;s trade price and its own trade terms in this catalog (MOQ, case pack, lead time, max per order, backorder, restock date, verified-only, price visibility, preset ids). null clears &#x3D; inherit from the catalog.
[**updateWholesaleCatalogItemOrder**](WholesaleAPI.md#updatewholesalecatalogitemorder) | **PUT** /v1/wholesale/catalogs/{id}/items/order | Set the merchandising order: platform listing ids, first to last. Items left out keep their relative order after these.
[**updateWholesaleDrop**](WholesaleAPI.md#updatewholesaledrop) | **PATCH** /v1/wholesale/drops/{id} | Edit a trade drop (any create field but kind), schedule it (status \&quot;scheduled\&quot;, with dropAt in the future) or cancel it. A live drop can only be cancelled or have endsAt / perCustomerLimit changed.
[**updateWholesaleGroup**](WholesaleAPI.md#updatewholesalegroup) | **PATCH** /v1/wholesale/groups/{id} | Rename a group, change its discount, or pause it (active&#x3D;false).
[**updateWholesaleListingTier**](WholesaleAPI.md#updatewholesalelistingtier) | **PUT** /v1/wholesale/listings/{platformListingId}/tiers | Replace one listing&#39;s quantity breaks: [{ minQuantity ≥ 2, unitPriceCents }], each cheaper than the last and than the list price. An empty list removes them. Applies to every buyer at checkout.
[**updateWholesaleProfile**](WholesaleAPI.md#updatewholesaleprofile) | **PUT** /v1/wholesale/profile | Save a store&#39;s trade profile. Omitted fields are unchanged; null clears. shipsFrom is checked by the shipping validator (400 invalid_ships_from). The profile is the bottom of the trade-terms cascade: catalogs and items that leave a term empty inherit it — saving never rewrites catalogs. Preset ids must be your own presets of that kind.
[**updateWholesaleReserve**](WholesaleAPI.md#updatewholesalereserve) | **PUT** /v1/wholesale/reserve/{inventoryItemId} | Reserve N units of an inventory item for wholesale: retail channels advertise the rest and come down when only the reserve is left. 0 clears it.


# **createWholesaleBuyerInvite**
```swift
    open class func createWholesaleBuyerInvite(createWholesaleBuyerInviteRequest: CreateWholesaleBuyerInviteRequest? = nil, completion: @escaping (_ data: CreateWholesaleBuyerInviteResponse?, _ error: Error?) -> Void)
```

Invite a buyer by email to one or more of your catalogs. Binds to their account now if they have one, or when they sign up.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createWholesaleBuyerInviteRequest = CreateWholesaleBuyerInviteRequest(email: "email_example", catalogIds: ["catalogIds_example"]) // CreateWholesaleBuyerInviteRequest |  (optional)

// Invite a buyer by email to one or more of your catalogs. Binds to their account now if they have one, or when they sign up.
WholesaleAPI.createWholesaleBuyerInvite(createWholesaleBuyerInviteRequest: createWholesaleBuyerInviteRequest) { (response, error) in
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
 **createWholesaleBuyerInviteRequest** | **CreateWholesaleBuyerInviteRequest** |  | [optional] 

### Return type

**CreateWholesaleBuyerInviteResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createWholesaleBuyerRemove**
```swift
    open class func createWholesaleBuyerRemove(createWholesaleBuyerRemoveRequest: CreateWholesaleBuyerRemoveRequest? = nil, completion: @escaping (_ data: CreateWholesaleBuyerRemoveResponse?, _ error: Error?) -> Void)
```

Revoke every catalog grant a buyer (or invited email) has with you. Their terms and invoices are kept.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createWholesaleBuyerRemoveRequest = CreateWholesaleBuyerRemoveRequest(buyerUserId: "buyerUserId_example", email: "email_example") // CreateWholesaleBuyerRemoveRequest |  (optional)

// Revoke every catalog grant a buyer (or invited email) has with you. Their terms and invoices are kept.
WholesaleAPI.createWholesaleBuyerRemove(createWholesaleBuyerRemoveRequest: createWholesaleBuyerRemoveRequest) { (response, error) in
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
 **createWholesaleBuyerRemoveRequest** | **CreateWholesaleBuyerRemoveRequest** |  | [optional] 

### Return type

**CreateWholesaleBuyerRemoveResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createWholesaleCatalog**
```swift
    open class func createWholesaleCatalog(createWholesaleCatalogRequest: CreateWholesaleCatalogRequest? = nil, completion: @escaping (_ data: CreateWholesaleCatalogResponse?, _ error: Error?) -> Void)
```

Create a catalog. visibility public | public_prices_private (prices for approved buyers) | private_discoverable (listed, opened on approval) | link (anyone with the URL) | invite (named buyers only; \"private\" is accepted as invite); autoApprove never | verified | all; the cascade terms (minOrderQuantity, casePack, leadTimeDays, verifiedOnly, priceVisibility, maxPerOrder, backorder, restockEta, preset ids) default every item; listed advertises a public catalog in the wholesale directory (never its prices).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createWholesaleCatalogRequest = CreateWholesaleCatalogRequest(name: "name_example", minOrderQuantity: 123, casePack: 123, restockEta: "restockEta_example", leadTimeDays: 123, verifiedOnly: false, priceVisibility: "priceVisibility_example", returnPresetId: "returnPresetId_example", paymentPresetId: "paymentPresetId_example", shippingPresetId: "shippingPresetId_example", maxPerOrder: 123, backorder: "backorder_example", slug: "slug_example", description: "description_example", visibility: "visibility_example", autoApprove: "autoApprove_example", minOrderCents: 123, requiresBusinessVerification: false, coverImageUrl: "coverImageUrl_example", listed: false, directoryCategories: ["directoryCategories_example"], shipsFromRegion: "shipsFromRegion_example", directoryBlurb: "directoryBlurb_example") // CreateWholesaleCatalogRequest |  (optional)

// Create a catalog. visibility public | public_prices_private (prices for approved buyers) | private_discoverable (listed, opened on approval) | link (anyone with the URL) | invite (named buyers only; \"private\" is accepted as invite); autoApprove never | verified | all; the cascade terms (minOrderQuantity, casePack, leadTimeDays, verifiedOnly, priceVisibility, maxPerOrder, backorder, restockEta, preset ids) default every item; listed advertises a public catalog in the wholesale directory (never its prices).
WholesaleAPI.createWholesaleCatalog(createWholesaleCatalogRequest: createWholesaleCatalogRequest) { (response, error) in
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
 **createWholesaleCatalogRequest** | **CreateWholesaleCatalogRequest** |  | [optional] 

### Return type

**CreateWholesaleCatalogResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createWholesaleCatalogAccessResend**
```swift
    open class func createWholesaleCatalogAccessResend(id: String, grantId: String, completion: @escaping (_ data: CreateWholesaleCatalogAccessResendResponse?, _ error: Error?) -> Void)
```

Email a pending catalog invite again (an invited address with no Crossly account yet). One send per invite every 15 minutes: 429 with Retry-After inside that window. grantId is the catalogs[].grantId of GET /wholesale/buyers. Uses the X-Storefront-Id store.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let grantId = "grantId_example" // String | 

// Email a pending catalog invite again (an invited address with no Crossly account yet). One send per invite every 15 minutes: 429 with Retry-After inside that window. grantId is the catalogs[].grantId of GET /wholesale/buyers. Uses the X-Storefront-Id store.
WholesaleAPI.createWholesaleCatalogAccessResend(id: id, grantId: grantId) { (response, error) in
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
 **grantId** | **String** |  | 

### Return type

**CreateWholesaleCatalogAccessResendResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createWholesaleCatalogItem**
```swift
    open class func createWholesaleCatalogItem(id: String, createWholesaleCatalogItemRequest: CreateWholesaleCatalogItemRequest? = nil, completion: @escaping (_ data: CreateWholesaleCatalogItemResponse?, _ error: Error?) -> Void)
```

Add your Crossly listings to a catalog (up to 500), each with an optional wholesalePriceCents, minOrderQuantity and casePack. Items already in the catalog have their terms updated.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let createWholesaleCatalogItemRequest = CreateWholesaleCatalogItemRequest(items: [CreateWholesaleCatalogItemRequestItems(platformListingId: "platformListingId_example", restockEta: "restockEta_example", leadTimeDays: 123, verifiedOnly: false, priceVisibility: "priceVisibility_example", returnPresetId: "returnPresetId_example", paymentPresetId: "paymentPresetId_example", shippingPresetId: "shippingPresetId_example", maxPerOrder: 123, backorder: "backorder_example", wholesalePriceCents: 123, minOrderQuantity: 123, casePack: 123, source: "source_example")]) // CreateWholesaleCatalogItemRequest |  (optional)

// Add your Crossly listings to a catalog (up to 500), each with an optional wholesalePriceCents, minOrderQuantity and casePack. Items already in the catalog have their terms updated.
WholesaleAPI.createWholesaleCatalogItem(id: id, createWholesaleCatalogItemRequest: createWholesaleCatalogItemRequest) { (response, error) in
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
 **createWholesaleCatalogItemRequest** | **CreateWholesaleCatalogItemRequest** |  | [optional] 

### Return type

**CreateWholesaleCatalogItemResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createWholesaleDrop**
```swift
    open class func createWholesaleDrop(createWholesaleDropRequest: CreateWholesaleDropRequest? = nil, completion: @escaping (_ data: CreateWholesaleDropResponse?, _ error: Error?) -> Void)
```

Create a draft trade drop: name, dropAt (ISO; when it opens), audience trade|catalog (+ audienceCatalogId), kind release|prebook. A pre-book needs depositBps (100-9900) and shipBy (YYYY-MM-DD), and takes balanceNetDays (0-90) for the balance invoice. listingIds are your listing ids, each on Crossly. A pre-book makes its listings pre-orders, so buyers pay the deposit at checkout. Schedule it with PATCH status \"scheduled\".

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createWholesaleDropRequest = CreateWholesaleDropRequest(name: "name_example", dropAt: "dropAt_example", audience: "audience_example", kind: "kind_example", description: "description_example", coverImageUrl: "coverImageUrl_example", endsAt: "endsAt_example", audienceCatalogId: "audienceCatalogId_example", depositBps: 123, shipBy: "shipBy_example", balanceNetDays: 123, perCustomerLimit: 123, listingIds: ["listingIds_example"], platformListingIds: ["platformListingIds_example"]) // CreateWholesaleDropRequest |  (optional)

// Create a draft trade drop: name, dropAt (ISO; when it opens), audience trade|catalog (+ audienceCatalogId), kind release|prebook. A pre-book needs depositBps (100-9900) and shipBy (YYYY-MM-DD), and takes balanceNetDays (0-90) for the balance invoice. listingIds are your listing ids, each on Crossly. A pre-book makes its listings pre-orders, so buyers pay the deposit at checkout. Schedule it with PATCH status \"scheduled\".
WholesaleAPI.createWholesaleDrop(createWholesaleDropRequest: createWholesaleDropRequest) { (response, error) in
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
 **createWholesaleDropRequest** | **CreateWholesaleDropRequest** |  | [optional] 

### Return type

**CreateWholesaleDropResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createWholesaleDropRelease**
```swift
    open class func createWholesaleDropRelease(id: String, completion: @escaping (_ data: CreateWholesaleDropReleaseResponse?, _ error: Error?) -> Void)
```

Release a live pre-book: every reserved balance becomes an invoice on account to its buyer (due in the drop balanceNetDays), emailed, and the drop ends. Safe to retry: only balances not yet invoiced are invoiced. Returns { invoiced, balanceCents, invoiceIds }.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Release a live pre-book: every reserved balance becomes an invoice on account to its buyer (due in the drop balanceNetDays), emailed, and the drop ends. Safe to retry: only balances not yet invoiced are invoiced. Returns { invoiced, balanceCents, invoiceIds }.
WholesaleAPI.createWholesaleDropRelease(id: id) { (response, error) in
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

**CreateWholesaleDropReleaseResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createWholesaleFreightRequestAnswer**
```swift
    open class func createWholesaleFreightRequestAnswer(id: String, createWholesaleFreightRequestAnswerRequest: CreateWholesaleFreightRequestAnswerRequest? = nil, completion: @escaping (_ data: CreateWholesaleFreightRequestAnswerResponse?, _ error: Error?) -> Void)
```

Answer an open freight request with a figure in CENTS (and an optional note).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let createWholesaleFreightRequestAnswerRequest = CreateWholesaleFreightRequestAnswerRequest(quotedCents: 123, note: "note_example") // CreateWholesaleFreightRequestAnswerRequest |  (optional)

// Answer an open freight request with a figure in CENTS (and an optional note).
WholesaleAPI.createWholesaleFreightRequestAnswer(id: id, createWholesaleFreightRequestAnswerRequest: createWholesaleFreightRequestAnswerRequest) { (response, error) in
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
 **createWholesaleFreightRequestAnswerRequest** | **CreateWholesaleFreightRequestAnswerRequest** |  | [optional] 

### Return type

**CreateWholesaleFreightRequestAnswerResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createWholesaleGroup**
```swift
    open class func createWholesaleGroup(createWholesaleGroupRequest: CreateWholesaleGroupRequest? = nil, completion: @escaping (_ data: CreateWholesaleGroupResponse?, _ error: Error?) -> Void)
```

Create a customer group with a discount in basis points (up to 9000). A buyer in several groups gets the best rate, never a stacked one.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createWholesaleGroupRequest = CreateWholesaleGroupRequest(name: "name_example", discountPercentBps: 123) // CreateWholesaleGroupRequest |  (optional)

// Create a customer group with a discount in basis points (up to 9000). A buyer in several groups gets the best rate, never a stacked one.
WholesaleAPI.createWholesaleGroup(createWholesaleGroupRequest: createWholesaleGroupRequest) { (response, error) in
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
 **createWholesaleGroupRequest** | **CreateWholesaleGroupRequest** |  | [optional] 

### Return type

**CreateWholesaleGroupResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createWholesaleGroupMember**
```swift
    open class func createWholesaleGroupMember(id: String, createWholesaleBuyerRemoveRequest: CreateWholesaleBuyerRemoveRequest? = nil, completion: @escaping (_ data: CreateWholesaleGroupMemberResponse?, _ error: Error?) -> Void)
```

Add a buyer to a group by account id or by the email of an existing Crossly account.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let createWholesaleBuyerRemoveRequest = CreateWholesaleBuyerRemoveRequest(buyerUserId: "buyerUserId_example", email: "email_example") // CreateWholesaleBuyerRemoveRequest |  (optional)

// Add a buyer to a group by account id or by the email of an existing Crossly account.
WholesaleAPI.createWholesaleGroupMember(id: id, createWholesaleBuyerRemoveRequest: createWholesaleBuyerRemoveRequest) { (response, error) in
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
 **createWholesaleBuyerRemoveRequest** | **CreateWholesaleBuyerRemoveRequest** |  | [optional] 

### Return type

**CreateWholesaleGroupMemberResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createWholesaleInvoiceCreditNote**
```swift
    open class func createWholesaleInvoiceCreditNote(id: String, createWholesaleInvoiceCreditNoteRequest: CreateWholesaleInvoiceCreditNoteRequest? = nil, completion: @escaping (_ data: CreateWholesaleInvoiceCreditNoteResponse?, _ error: Error?) -> Void)
```

Issue a credit note on an on-account invoice (short shipment, damaged, pricing error, returned, goodwill, other): at most the balance due. Numbered <invoice>-CN<n>; settling the rest closes the invoice paid. Not a refund.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let createWholesaleInvoiceCreditNoteRequest = CreateWholesaleInvoiceCreditNoteRequest(amountCents: 123, reason: "reason_example", note: "note_example") // CreateWholesaleInvoiceCreditNoteRequest |  (optional)

// Issue a credit note on an on-account invoice (short shipment, damaged, pricing error, returned, goodwill, other): at most the balance due. Numbered <invoice>-CN<n>; settling the rest closes the invoice paid. Not a refund.
WholesaleAPI.createWholesaleInvoiceCreditNote(id: id, createWholesaleInvoiceCreditNoteRequest: createWholesaleInvoiceCreditNoteRequest) { (response, error) in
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
 **createWholesaleInvoiceCreditNoteRequest** | **CreateWholesaleInvoiceCreditNoteRequest** |  | [optional] 

### Return type

**CreateWholesaleInvoiceCreditNoteResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createWholesaleInvoiceLateFee**
```swift
    open class func createWholesaleInvoiceLateFee(id: String, completion: @escaping (_ data: WholesaleInvoiceResponse?, _ error: Error?) -> Void)
```

Add your late fee (invoice settings lateFeeBps) to an invoice by hand, once. The hourly sweep adds it automatically when an invoice goes overdue.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Add your late fee (invoice settings lateFeeBps) to an invoice by hand, once. The hourly sweep adds it automatically when an invoice goes overdue.
WholesaleAPI.createWholesaleInvoiceLateFee(id: id) { (response, error) in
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

**WholesaleInvoiceResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createWholesaleInvoiceMarkPaid**
```swift
    open class func createWholesaleInvoiceMarkPaid(id: String, createWholesaleInvoiceMarkPaidRequest: CreateWholesaleInvoiceMarkPaidRequest? = nil, completion: @escaping (_ data: WholesaleInvoiceResponse?, _ error: Error?) -> Void)
```

Record a payment the buyer made to you directly: method ach | check | wire | card | other, a reference, and amountCents (omit for the whole balance). When the invoice is settled, Crossly's fee and the tax it remits are charged to your billing card.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let createWholesaleInvoiceMarkPaidRequest = CreateWholesaleInvoiceMarkPaidRequest(method: "method_example", reference: "reference_example", amountCents: 123) // CreateWholesaleInvoiceMarkPaidRequest |  (optional)

// Record a payment the buyer made to you directly: method ach | check | wire | card | other, a reference, and amountCents (omit for the whole balance). When the invoice is settled, Crossly's fee and the tax it remits are charged to your billing card.
WholesaleAPI.createWholesaleInvoiceMarkPaid(id: id, createWholesaleInvoiceMarkPaidRequest: createWholesaleInvoiceMarkPaidRequest) { (response, error) in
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
 **createWholesaleInvoiceMarkPaidRequest** | **CreateWholesaleInvoiceMarkPaidRequest** |  | [optional] 

### Return type

**WholesaleInvoiceResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createWholesaleInvoiceSend**
```swift
    open class func createWholesaleInvoiceSend(id: String, completion: @escaping (_ data: CreateWholesaleInvoiceSendResponse?, _ error: Error?) -> Void)
```

Email the invoice to the buyer again (an overdue one goes as an overdue notice), with the link to pay it.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Email the invoice to the buyer again (an overdue one goes as an overdue notice), with the link to pay it.
WholesaleAPI.createWholesaleInvoiceSend(id: id) { (response, error) in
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

**CreateWholesaleInvoiceSendResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createWholesaleInvoiceVoid**
```swift
    open class func createWholesaleInvoiceVoid(id: String, completion: @escaping (_ data: WholesaleInvoiceResponse?, _ error: Error?) -> Void)
```

Void an invoice nobody has paid anything on (e.g. the order was cancelled). It stops counting against the buyer's credit limit.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Void an invoice nobody has paid anything on (e.g. the order was cancelled). It stops counting against the buyer's credit limit.
WholesaleAPI.createWholesaleInvoiceVoid(id: id) { (response, error) in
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

**WholesaleInvoiceResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createWholesaleInvoiceWriteOff**
```swift
    open class func createWholesaleInvoiceWriteOff(id: String, noteRequest: NoteRequest? = nil, completion: @escaping (_ data: WholesaleInvoiceResponse?, _ error: Error?) -> Void)
```

Write off what is left on an invoice (bad debt): it closes as written_off and stops counting against the buyer's credit.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let noteRequest = NoteRequest(note: "note_example") // NoteRequest |  (optional)

// Write off what is left on an invoice (bad debt): it closes as written_off and stops counting against the buyer's credit.
WholesaleAPI.createWholesaleInvoiceWriteOff(id: id, noteRequest: noteRequest) { (response, error) in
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
 **noteRequest** | **NoteRequest** |  | [optional] 

### Return type

**WholesaleInvoiceResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createWholesaleProfileShipsFromValidate**
```swift
    open class func createWholesaleProfileShipsFromValidate(createWholesaleProfileShipsFromValidateRequest: CreateWholesaleProfileShipsFromValidateRequest? = nil, completion: @escaping (_ data: CreateWholesaleProfileShipsFromValidateResponse?, _ error: Error?) -> Void)
```

Check a ships-from origin ({ postalCode, country, city?, region? }) with the shipping validator without saving it. 400 invalid_ships_from with the issues; 422 for an embargoed origin.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createWholesaleProfileShipsFromValidateRequest = CreateWholesaleProfileShipsFromValidateRequest(postalCode: "postalCode_example", country: "country_example", city: "city_example", region: "region_example") // CreateWholesaleProfileShipsFromValidateRequest |  (optional)

// Check a ships-from origin ({ postalCode, country, city?, region? }) with the shipping validator without saving it. 400 invalid_ships_from with the issues; 422 for an embargoed origin.
WholesaleAPI.createWholesaleProfileShipsFromValidate(createWholesaleProfileShipsFromValidateRequest: createWholesaleProfileShipsFromValidateRequest) { (response, error) in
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
 **createWholesaleProfileShipsFromValidateRequest** | **CreateWholesaleProfileShipsFromValidateRequest** |  | [optional] 

### Return type

**CreateWholesaleProfileShipsFromValidateResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createWholesaleQuoteAnswer**
```swift
    open class func createWholesaleQuoteAnswer(id: String, createWholesaleQuoteAnswerRequest: CreateWholesaleQuoteAnswerRequest? = nil, completion: @escaping (_ data: WholesaleQuoteResponse?, _ error: Error?) -> Void)
```

Answer (or revise) a quote: a unit price in CENTS per item you quote, an expiresAt (ISO, at most 90 days out) and an optional note. Items left out are not quoted. The buyer is notified and can accept until expiry.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let createWholesaleQuoteAnswerRequest = CreateWholesaleQuoteAnswerRequest(items: [CreateWholesaleQuoteAnswerRequestItems(itemId: "itemId_example", unitPriceCents: 123)], expiresAt: "expiresAt_example", note: "note_example") // CreateWholesaleQuoteAnswerRequest |  (optional)

// Answer (or revise) a quote: a unit price in CENTS per item you quote, an expiresAt (ISO, at most 90 days out) and an optional note. Items left out are not quoted. The buyer is notified and can accept until expiry.
WholesaleAPI.createWholesaleQuoteAnswer(id: id, createWholesaleQuoteAnswerRequest: createWholesaleQuoteAnswerRequest) { (response, error) in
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
 **createWholesaleQuoteAnswerRequest** | **CreateWholesaleQuoteAnswerRequest** |  | [optional] 

### Return type

**WholesaleQuoteResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createWholesaleQuoteDecline**
```swift
    open class func createWholesaleQuoteDecline(id: String, reasonRequest2: ReasonRequest2? = nil, completion: @escaping (_ data: WholesaleQuoteResponse?, _ error: Error?) -> Void)
```

Decline a quote request, with an optional reason the buyer sees.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let reasonRequest2 = ReasonRequest2(reason: "reason_example") // ReasonRequest2 |  (optional)

// Decline a quote request, with an optional reason the buyer sees.
WholesaleAPI.createWholesaleQuoteDecline(id: id, reasonRequest2: reasonRequest2) { (response, error) in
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
 **reasonRequest2** | **ReasonRequest2** |  | [optional] 

### Return type

**WholesaleQuoteResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createWholesaleRequestDecide**
```swift
    open class func createWholesaleRequestDecide(id: String, createWholesaleRequestDecideRequest: CreateWholesaleRequestDecideRequest? = nil, completion: @escaping (_ data: CreateWholesaleRequestDecideResponse?, _ error: Error?) -> Void)
```

Approve (grants access to that catalog; optional groupId adds the buyer to a customer group) or decline (optional reason) an access request.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let createWholesaleRequestDecideRequest = CreateWholesaleRequestDecideRequest(decision: "decision_example", declineReason: "declineReason_example", groupId: "groupId_example", catalogIds: ["catalogIds_example"]) // CreateWholesaleRequestDecideRequest |  (optional)

// Approve (grants access to that catalog; optional groupId adds the buyer to a customer group) or decline (optional reason) an access request.
WholesaleAPI.createWholesaleRequestDecide(id: id, createWholesaleRequestDecideRequest: createWholesaleRequestDecideRequest) { (response, error) in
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
 **createWholesaleRequestDecideRequest** | **CreateWholesaleRequestDecideRequest** |  | [optional] 

### Return type

**CreateWholesaleRequestDecideResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createWholesaleTierBulk**
```swift
    open class func createWholesaleTierBulk(createWholesaleTierBulkRequest: CreateWholesaleTierBulkRequest? = nil, completion: @escaping (_ data: CreateWholesaleTierBulkResponse?, _ error: Error?) -> Void)
```

One ladder for many listings: breaks as [{ minQuantity, discountBps }] off each listing's own price. Returns how many were updated and which were skipped and why.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createWholesaleTierBulkRequest = CreateWholesaleTierBulkRequest(platformListingIds: ["platformListingIds_example"], breaks: [CreateWholesaleTierBulkRequestBreaks(minQuantity: 123, discountBps: 123)]) // CreateWholesaleTierBulkRequest |  (optional)

// One ladder for many listings: breaks as [{ minQuantity, discountBps }] off each listing's own price. Returns how many were updated and which were skipped and why.
WholesaleAPI.createWholesaleTierBulk(createWholesaleTierBulkRequest: createWholesaleTierBulkRequest) { (response, error) in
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
 **createWholesaleTierBulkRequest** | **CreateWholesaleTierBulkRequest** |  | [optional] 

### Return type

**CreateWholesaleTierBulkResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deleteWholesaleBuyerTerm**
```swift
    open class func deleteWholesaleBuyerTerm(buyerUserId: String, completion: @escaping (_ data: DeleteLiveClipResponse?, _ error: Error?) -> Void)
```

Switch a buyer's account terms off. Invoices already issued are unaffected.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let buyerUserId = "buyerUserId_example" // String | 

// Switch a buyer's account terms off. Invoices already issued are unaffected.
WholesaleAPI.deleteWholesaleBuyerTerm(buyerUserId: buyerUserId) { (response, error) in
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
 **buyerUserId** | **String** |  | 

### Return type

**DeleteLiveClipResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deleteWholesaleCatalog**
```swift
    open class func deleteWholesaleCatalog(id: String, completion: @escaping (_ data: DeleteLiveClipResponse?, _ error: Error?) -> Void)
```

Delete a catalog with its items, grants and access requests. Orders and invoices are untouched.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Delete a catalog with its items, grants and access requests. Orders and invoices are untouched.
WholesaleAPI.deleteWholesaleCatalog(id: id) { (response, error) in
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

**DeleteLiveClipResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deleteWholesaleCatalogAccess**
```swift
    open class func deleteWholesaleCatalogAccess(id: String, grantId: String, completion: @escaping (_ data: DeleteWholesaleCatalogAccessResponse?, _ error: Error?) -> Void)
```

Revoke one buyer's (or invited address's) access to this ONE catalog; their other catalogs, terms, groups and invoices are kept. /wholesale/buyers/remove revokes every catalog. Uses the X-Storefront-Id store.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let grantId = "grantId_example" // String | 

// Revoke one buyer's (or invited address's) access to this ONE catalog; their other catalogs, terms, groups and invoices are kept. /wholesale/buyers/remove revokes every catalog. Uses the X-Storefront-Id store.
WholesaleAPI.deleteWholesaleCatalogAccess(id: id, grantId: grantId) { (response, error) in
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
 **grantId** | **String** |  | 

### Return type

**DeleteWholesaleCatalogAccessResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deleteWholesaleCatalogItem**
```swift
    open class func deleteWholesaleCatalogItem(id: String, platformListingId: String, completion: @escaping (_ data: DeleteLiveClipResponse?, _ error: Error?) -> Void)
```

Take an item out of a catalog. The listing itself is untouched.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let platformListingId = "platformListingId_example" // String | 

// Take an item out of a catalog. The listing itself is untouched.
WholesaleAPI.deleteWholesaleCatalogItem(id: id, platformListingId: platformListingId) { (response, error) in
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
 **platformListingId** | **String** |  | 

### Return type

**DeleteLiveClipResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deleteWholesaleGroup**
```swift
    open class func deleteWholesaleGroup(id: String, completion: @escaping (_ data: DeleteLiveClipResponse?, _ error: Error?) -> Void)
```

Delete a customer group. Its members keep any other group or account rate.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Delete a customer group. Its members keep any other group or account rate.
WholesaleAPI.deleteWholesaleGroup(id: id) { (response, error) in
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

**DeleteLiveClipResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deleteWholesaleGroupMember**
```swift
    open class func deleteWholesaleGroupMember(id: String, buyerUserId: String, completion: @escaping (_ data: DeleteLiveClipResponse?, _ error: Error?) -> Void)
```

Take a buyer out of a group.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let buyerUserId = "buyerUserId_example" // String | 

// Take a buyer out of a group.
WholesaleAPI.deleteWholesaleGroupMember(id: id, buyerUserId: buyerUserId) { (response, error) in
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
 **buyerUserId** | **String** |  | 

### Return type

**DeleteLiveClipResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getWholesaleCatalogLineSheet**
```swift
    open class func getWholesaleCatalogLineSheet(id: String, completion: @escaping (_ data: GetWholesaleCatalogLineSheetResponse?, _ error: Error?) -> Void)
```

The catalog's line sheet: your company details and terms, then every item with retail and trade price, minimum, case pack and quantity breaks.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// The catalog's line sheet: your company details and terms, then every item with retail and trade price, minimum, case pack and quantity breaks.
WholesaleAPI.getWholesaleCatalogLineSheet(id: id) { (response, error) in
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

**GetWholesaleCatalogLineSheetResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getWholesaleCatalogShare**
```swift
    open class func getWholesaleCatalogShare(id: String, completion: @escaping (_ data: GetWholesaleCatalogShareResponse?, _ error: Error?) -> Void)
```

The catalog's buyer link (null until you have a shop username), to share or print as a QR code.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// The catalog's buyer link (null until you have a shop username), to share or print as a QR code.
WholesaleAPI.getWholesaleCatalogShare(id: id) { (response, error) in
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

**GetWholesaleCatalogShareResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getWholesaleCategory**
```swift
    open class func getWholesaleCategory(completion: @escaping (_ data: GetWholesaleCategoryResponse?, _ error: Error?) -> Void)
```

The wholesale category taxonomy (id, label, group). A catalog or trade profile takes up to 12 ids, or \"other:<words>\".

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// The wholesale category taxonomy (id, label, group). A catalog or trade profile takes up to 12 ids, or \"other:<words>\".
WholesaleAPI.getWholesaleCategory() { (response, error) in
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

**GetWholesaleCategoryResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getWholesaleDrop**
```swift
    open class func getWholesaleDrop(id: String, completion: @escaping (_ data: GetWholesaleDropResponse?, _ error: Error?) -> Void)
```

One trade drop with its listings and, for a pre-book, every reservation: buyer, item, quantity, deposit, balance, status and the balance invoice once released.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// One trade drop with its listings and, for a pre-book, every reservation: buyer, item, quantity, deposit, balance, status and the balance invoice once released.
WholesaleAPI.getWholesaleDrop(id: id) { (response, error) in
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

**GetWholesaleDropResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getWholesaleInvoice**
```swift
    open class func getWholesaleInvoice(id: String, completion: @escaping (_ data: WholesaleInvoiceResponse?, _ error: Error?) -> Void)
```

One invoice with its lines, PO reference, payments and whether Crossly dues on it are collected.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// One invoice with its lines, PO reference, payments and whether Crossly dues on it are collected.
WholesaleAPI.getWholesaleInvoice(id: id) { (response, error) in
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

**WholesaleInvoiceResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getWholesaleOverview**
```swift
    open class func getWholesaleOverview(completion: @escaping (_ data: GetWholesaleOverviewResponse?, _ error: Error?) -> Void)
```

Your wholesale store at a glance: the setup checklist, 30-day wholesale revenue, open orders, outstanding invoices, active buyers and pending access requests.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Your wholesale store at a glance: the setup checklist, 30-day wholesale revenue, open orders, outstanding invoices, active buyers and pending access requests.
WholesaleAPI.getWholesaleOverview() { (response, error) in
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

**GetWholesaleOverviewResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getWholesaleProfile**
```swift
    open class func getWholesaleProfile(completion: @escaping (_ data: GetWholesaleProfileResponse?, _ error: Error?) -> Void)
```

A store's trade profile (X-Storefront-Id; default store when omitted): company, tagline, logo and banner, contact, ships-from origin, lead time, order minimums (opening, first order, reorder), the default MOQ / case pack / max per order / backorder / price visibility, return, payment and shipping preset ids, invoicing and its settings, buyer requirements and the directory defaults.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// A store's trade profile (X-Storefront-Id; default store when omitted): company, tagline, logo and banner, contact, ships-from origin, lead time, order minimums (opening, first order, reorder), the default MOQ / case pack / max per order / backorder / price visibility, return, payment and shipping preset ids, invoicing and its settings, buyer requirements and the directory defaults.
WholesaleAPI.getWholesaleProfile() { (response, error) in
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

**GetWholesaleProfileResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getWholesaleQuote**
```swift
    open class func getWholesaleQuote(id: String, completion: @escaping (_ data: WholesaleQuoteResponse?, _ error: Error?) -> Void)
```

One quote request.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// One quote request.
WholesaleAPI.getWholesaleQuote(id: id) { (response, error) in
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

**WholesaleQuoteResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getWholesaleReserve**
```swift
    open class func getWholesaleReserve(inventoryItemId: String, completion: @escaping (_ data: GetWholesaleReserveResponse?, _ error: Error?) -> Void)
```

How many units of an inventory item are held back for wholesale, and what retail channels advertise.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let inventoryItemId = "inventoryItemId_example" // String | 

// How many units of an inventory item are held back for wholesale, and what retail channels advertise.
WholesaleAPI.getWholesaleReserve(inventoryItemId: inventoryItemId) { (response, error) in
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

**GetWholesaleReserveResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getWholesaleTermPreview**
```swift
    open class func getWholesaleTermPreview(catalogId: String? = nil, platformListingId: String? = nil, storefrontId: String? = nil, completion: @escaping (_ data: GetWholesaleTermPreviewResponse?, _ error: Error?) -> Void)
```

The trade terms that apply to a catalog item (?catalogId&platformListingId), a catalog (?catalogId) or the trade profile alone, each with its source (item, catalog, profile, default), plus the return, payment and shipping policies they resolve to.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let catalogId = "catalogId_example" // String |  (optional)
let platformListingId = "platformListingId_example" // String |  (optional)
let storefrontId = "storefrontId_example" // String |  (optional)

// The trade terms that apply to a catalog item (?catalogId&platformListingId), a catalog (?catalogId) or the trade profile alone, each with its source (item, catalog, profile, default), plus the return, payment and shipping policies they resolve to.
WholesaleAPI.getWholesaleTermPreview(catalogId: catalogId, platformListingId: platformListingId, storefrontId: storefrontId) { (response, error) in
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
 **catalogId** | **String** |  | [optional] 
 **platformListingId** | **String** |  | [optional] 
 **storefrontId** | **String** |  | [optional] 

### Return type

**GetWholesaleTermPreviewResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listWholesaleBuyers**
```swift
    open class func listWholesaleBuyers(completion: @escaping (_ data: ListWholesaleBuyersResponse?, _ error: Error?) -> Void)
```

Your trade buyers: catalogs they can open, customer groups, account terms, outstanding balance, wholesale spend, business verification and resale-certificate status (read-only — Crossly reviews those).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Your trade buyers: catalogs they can open, customer groups, account terms, outstanding balance, wholesale spend, business verification and resale-certificate status (read-only — Crossly reviews those).
WholesaleAPI.listWholesaleBuyers() { (response, error) in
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

**ListWholesaleBuyersResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listWholesaleCatalogItems**
```swift
    open class func listWholesaleCatalogItems(id: String, completion: @escaping (_ data: ListWholesaleCatalogItemsResponse?, _ error: Error?) -> Void)
```

A catalog's items in merchandising order, each with its retail price, trade price, minimum order quantity, case pack and quantity breaks.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// A catalog's items in merchandising order, each with its retail price, trade price, minimum order quantity, case pack and quantity breaks.
WholesaleAPI.listWholesaleCatalogItems(id: id) { (response, error) in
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

**ListWholesaleCatalogItemsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listWholesaleCatalogs**
```swift
    open class func listWholesaleCatalogs(completion: @escaping (_ data: ListWholesaleCatalogsResponse?, _ error: Error?) -> Void)
```

Your wholesale catalogs with item, buyer-grant and pending-request counts.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Your wholesale catalogs with item, buyer-grant and pending-request counts.
WholesaleAPI.listWholesaleCatalogs() { (response, error) in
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

**ListWholesaleCatalogsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listWholesaleDrops**
```swift
    open class func listWholesaleDrops(status: Status_listWholesaleDrops? = nil, completion: @escaping (_ data: ListWholesaleDropsResponse?, _ error: Error?) -> Void)
```

Your trade drops and pre-books: audience (trade = your approved trade buyers, catalog = whoever can open audienceCatalogId), kind (release | prebook), deposit, ship date, status, and for a pre-book its reservation totals (buyers, units, deposits taken, balances still to invoice).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let status = "status_example" // String |  (optional)

// Your trade drops and pre-books: audience (trade = your approved trade buyers, catalog = whoever can open audienceCatalogId), kind (release | prebook), deposit, ship date, status, and for a pre-book its reservation totals (buyers, units, deposits taken, balances still to invoice).
WholesaleAPI.listWholesaleDrops(status: status) { (response, error) in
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
 **status** | **String** |  | [optional] 

### Return type

**ListWholesaleDropsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listWholesaleFreightRequests**
```swift
    open class func listWholesaleFreightRequests(completion: @escaping (_ data: ListWholesaleFreightRequestsResponse?, _ error: Error?) -> Void)
```

Freight (LTL) quote requests from buyers whose order is over your pallet threshold.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Freight (LTL) quote requests from buyers whose order is over your pallet threshold.
WholesaleAPI.listWholesaleFreightRequests() { (response, error) in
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

**ListWholesaleFreightRequestsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listWholesaleGroups**
```swift
    open class func listWholesaleGroups(completion: @escaping (_ data: ListWholesaleGroupsResponse?, _ error: Error?) -> Void)
```

Your customer groups with their discount and members.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Your customer groups with their discount and members.
WholesaleAPI.listWholesaleGroups() { (response, error) in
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

**ListWholesaleGroupsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listWholesaleInvoices**
```swift
    open class func listWholesaleInvoices(status: Status_listWholesaleInvoices? = nil, buyerUserId: String? = nil, limit: Double? = nil, completion: @escaping (_ data: ListWholesaleInvoicesResponse?, _ error: Error?) -> Void)
```

On-account invoices, newest first, with balance due. ?status=unpaid for open, partial and overdue together.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let status = "status_example" // String |  (optional)
let buyerUserId = "buyerUserId_example" // String |  (optional)
let limit = 987 // Double |  (optional)

// On-account invoices, newest first, with balance due. ?status=unpaid for open, partial and overdue together.
WholesaleAPI.listWholesaleInvoices(status: status, buyerUserId: buyerUserId, limit: limit) { (response, error) in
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
 **status** | **String** |  | [optional] 
 **buyerUserId** | **String** |  | [optional] 
 **limit** | **Double** |  | [optional] 

### Return type

**ListWholesaleInvoicesResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listWholesaleOrders**
```swift
    open class func listWholesaleOrders(completion: @escaping (_ data: ListWholesaleOrdersResponse?, _ error: Error?) -> Void)
```

Wholesale orders: Crossly orders priced through your trade terms (catalog price, quantity break or account rate) or placed on account. Fulfil them like any order.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Wholesale orders: Crossly orders priced through your trade terms (catalog price, quantity break or account rate) or placed on account. Fulfil them like any order.
WholesaleAPI.listWholesaleOrders() { (response, error) in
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

**ListWholesaleOrdersResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listWholesaleQuotes**
```swift
    open class func listWholesaleQuotes(status: Status_listWholesaleQuotes? = nil, completion: @escaping (_ data: ListWholesaleQuotesResponse?, _ error: Error?) -> Void)
```

Quote requests (RFQ) from trade buyers: items with quantity and target price, your quoted prices and expiry. ?status=open lists the ones waiting on you or the buyer.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let status = "status_example" // String |  (optional)

// Quote requests (RFQ) from trade buyers: items with quantity and target price, your quoted prices and expiry. ?status=open lists the ones waiting on you or the buyer.
WholesaleAPI.listWholesaleQuotes(status: status) { (response, error) in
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
 **status** | **String** |  | [optional] 

### Return type

**ListWholesaleQuotesResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listWholesaleRequests**
```swift
    open class func listWholesaleRequests(completion: @escaping (_ data: ListWholesaleRequestsResponse?, _ error: Error?) -> Void)
```

Requests from buyers to open your private or trade-only catalogs, with each buyer's business-verification and tax-exempt status. ?status=all includes decided ones.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Requests from buyers to open your private or trade-only catalogs, with each buyer's business-verification and tax-exempt status. ?status=all includes decided ones.
WholesaleAPI.listWholesaleRequests() { (response, error) in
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

**ListWholesaleRequestsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listWholesaleSetupSteps**
```swift
    open class func listWholesaleSetupSteps(completion: @escaping (_ data: ListWholesaleSetupStepsResponse?, _ error: Error?) -> Void)
```

The wholesale setup checklist for a store: profile, ships-from, payment, returns, a catalog with items, visibility chosen, live. Each step is done because the thing exists.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// The wholesale setup checklist for a store: profile, ships-from, payment, returns, a catalog with items, visibility chosen, live. Each step is done because the thing exists.
WholesaleAPI.listWholesaleSetupSteps() { (response, error) in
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

**ListWholesaleSetupStepsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateWholesaleBuyerTerm**
```swift
    open class func updateWholesaleBuyerTerm(buyerUserId: String, updateWholesaleBuyerTermRequest: UpdateWholesaleBuyerTermRequest? = nil, completion: @escaping (_ data: UpdateWholesaleBuyerTermResponse?, _ error: Error?) -> Void)
```

Set a buyer's account terms: netDays (0-120) for paying on account, creditLimitCents (the most they may owe you at once; null = no limit) and discountPercentBps (their negotiated rate).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let buyerUserId = "buyerUserId_example" // String | 
let updateWholesaleBuyerTermRequest = UpdateWholesaleBuyerTermRequest(netDays: 123, creditLimitCents: 123, discountPercentBps: 123, active: false) // UpdateWholesaleBuyerTermRequest |  (optional)

// Set a buyer's account terms: netDays (0-120) for paying on account, creditLimitCents (the most they may owe you at once; null = no limit) and discountPercentBps (their negotiated rate).
WholesaleAPI.updateWholesaleBuyerTerm(buyerUserId: buyerUserId, updateWholesaleBuyerTermRequest: updateWholesaleBuyerTermRequest) { (response, error) in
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
 **buyerUserId** | **String** |  | 
 **updateWholesaleBuyerTermRequest** | **UpdateWholesaleBuyerTermRequest** |  | [optional] 

### Return type

**UpdateWholesaleBuyerTermResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateWholesaleCatalog**
```swift
    open class func updateWholesaleCatalog(id: String, updateWholesaleCatalogRequest: UpdateWholesaleCatalogRequest? = nil, completion: @escaping (_ data: CreateWholesaleCatalogResponse?, _ error: Error?) -> Void)
```

Edit a catalog: name, slug, description, cover image, visibility, opening-order minimum, trade gate, directory listing, active.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let updateWholesaleCatalogRequest = UpdateWholesaleCatalogRequest(minOrderQuantity: 123, casePack: 123, restockEta: "restockEta_example", leadTimeDays: 123, verifiedOnly: false, priceVisibility: "priceVisibility_example", returnPresetId: "returnPresetId_example", paymentPresetId: "paymentPresetId_example", shippingPresetId: "shippingPresetId_example", maxPerOrder: 123, backorder: "backorder_example", name: "name_example", slug: "slug_example", description: "description_example", autoApprove: "autoApprove_example", requiresBusinessVerification: false, coverImageUrl: "coverImageUrl_example", listed: false, directoryCategories: ["directoryCategories_example"], shipsFromRegion: "shipsFromRegion_example", directoryBlurb: "directoryBlurb_example", active: false, minOrderCents: 123, visibility: "visibility_example") // UpdateWholesaleCatalogRequest |  (optional)

// Edit a catalog: name, slug, description, cover image, visibility, opening-order minimum, trade gate, directory listing, active.
WholesaleAPI.updateWholesaleCatalog(id: id, updateWholesaleCatalogRequest: updateWholesaleCatalogRequest) { (response, error) in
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
 **updateWholesaleCatalogRequest** | **UpdateWholesaleCatalogRequest** |  | [optional] 

### Return type

**CreateWholesaleCatalogResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateWholesaleCatalogItem**
```swift
    open class func updateWholesaleCatalogItem(id: String, updateWholesaleCatalogItemRequest: UpdateWholesaleCatalogItemRequest? = nil, completion: @escaping (_ data: UpdateWholesaleCatalogItemResponse?, _ error: Error?) -> Void)
```

Change many catalog items at once: items[] sets each row (trade price, MOQ, case pack, lead time, max per order, backorder, restock date, verified-only, price visibility, preset ids); or platformListingIds + set applies the same values to each, set.pctOffRetailBps pricing each from its retail price.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let updateWholesaleCatalogItemRequest = UpdateWholesaleCatalogItemRequest(items: [UpdateWholesaleCatalogItemRequestItems(platformListingId: "platformListingId_example", restockEta: "restockEta_example", leadTimeDays: 123, verifiedOnly: false, priceVisibility: "priceVisibility_example", returnPresetId: "returnPresetId_example", paymentPresetId: "paymentPresetId_example", shippingPresetId: "shippingPresetId_example", maxPerOrder: 123, backorder: "backorder_example", wholesalePriceCents: 123, minOrderQuantity: 123, casePack: 123)], platformListingIds: ["platformListingIds_example"], _set: UpdateWholesaleCatalogItemRequestSet(pctOffRetailBps: 123, restockEta: "restockEta_example", leadTimeDays: 123, verifiedOnly: false, priceVisibility: "priceVisibility_example", returnPresetId: "returnPresetId_example", paymentPresetId: "paymentPresetId_example", shippingPresetId: "shippingPresetId_example", maxPerOrder: 123, backorder: "backorder_example", wholesalePriceCents: 123, minOrderQuantity: 123, casePack: 123)) // UpdateWholesaleCatalogItemRequest |  (optional)

// Change many catalog items at once: items[] sets each row (trade price, MOQ, case pack, lead time, max per order, backorder, restock date, verified-only, price visibility, preset ids); or platformListingIds + set applies the same values to each, set.pctOffRetailBps pricing each from its retail price.
WholesaleAPI.updateWholesaleCatalogItem(id: id, updateWholesaleCatalogItemRequest: updateWholesaleCatalogItemRequest) { (response, error) in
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
 **updateWholesaleCatalogItemRequest** | **UpdateWholesaleCatalogItemRequest** |  | [optional] 

### Return type

**UpdateWholesaleCatalogItemResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateWholesaleCatalogItemByPlatformListingId**
```swift
    open class func updateWholesaleCatalogItemByPlatformListingId(id: String, platformListingId: String, updateWholesaleCatalogItemByPlatformListingIdRequest: UpdateWholesaleCatalogItemByPlatformListingIdRequest? = nil, completion: @escaping (_ data: DeleteLiveClipResponse?, _ error: Error?) -> Void)
```

Change one item's trade price and its own trade terms in this catalog (MOQ, case pack, lead time, max per order, backorder, restock date, verified-only, price visibility, preset ids). null clears = inherit from the catalog.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let platformListingId = "platformListingId_example" // String | 
let updateWholesaleCatalogItemByPlatformListingIdRequest = UpdateWholesaleCatalogItemByPlatformListingIdRequest(restockEta: "restockEta_example", leadTimeDays: 123, verifiedOnly: false, priceVisibility: "priceVisibility_example", returnPresetId: "returnPresetId_example", paymentPresetId: "paymentPresetId_example", shippingPresetId: "shippingPresetId_example", maxPerOrder: 123, backorder: "backorder_example", wholesalePriceCents: 123, minOrderQuantity: 123, casePack: 123) // UpdateWholesaleCatalogItemByPlatformListingIdRequest |  (optional)

// Change one item's trade price and its own trade terms in this catalog (MOQ, case pack, lead time, max per order, backorder, restock date, verified-only, price visibility, preset ids). null clears = inherit from the catalog.
WholesaleAPI.updateWholesaleCatalogItemByPlatformListingId(id: id, platformListingId: platformListingId, updateWholesaleCatalogItemByPlatformListingIdRequest: updateWholesaleCatalogItemByPlatformListingIdRequest) { (response, error) in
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
 **platformListingId** | **String** |  | 
 **updateWholesaleCatalogItemByPlatformListingIdRequest** | **UpdateWholesaleCatalogItemByPlatformListingIdRequest** |  | [optional] 

### Return type

**DeleteLiveClipResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateWholesaleCatalogItemOrder**
```swift
    open class func updateWholesaleCatalogItemOrder(id: String, createSponsoredAdBoostRemoveRequest: CreateSponsoredAdBoostRemoveRequest? = nil, completion: @escaping (_ data: ListWholesaleCatalogItemsResponse?, _ error: Error?) -> Void)
```

Set the merchandising order: platform listing ids, first to last. Items left out keep their relative order after these.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let createSponsoredAdBoostRemoveRequest = CreateSponsoredAdBoostRemoveRequest(platformListingIds: ["platformListingIds_example"]) // CreateSponsoredAdBoostRemoveRequest |  (optional)

// Set the merchandising order: platform listing ids, first to last. Items left out keep their relative order after these.
WholesaleAPI.updateWholesaleCatalogItemOrder(id: id, createSponsoredAdBoostRemoveRequest: createSponsoredAdBoostRemoveRequest) { (response, error) in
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
 **createSponsoredAdBoostRemoveRequest** | **CreateSponsoredAdBoostRemoveRequest** |  | [optional] 

### Return type

**ListWholesaleCatalogItemsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateWholesaleDrop**
```swift
    open class func updateWholesaleDrop(id: String, updateWholesaleDropRequest: UpdateWholesaleDropRequest? = nil, completion: @escaping (_ data: CreateWholesaleDropResponse?, _ error: Error?) -> Void)
```

Edit a trade drop (any create field but kind), schedule it (status \"scheduled\", with dropAt in the future) or cancel it. A live drop can only be cancelled or have endsAt / perCustomerLimit changed.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let updateWholesaleDropRequest = UpdateWholesaleDropRequest(status: "status_example", name: "name_example", description: "description_example", coverImageUrl: "coverImageUrl_example", dropAt: "dropAt_example", endsAt: "endsAt_example", audience: "audience_example", audienceCatalogId: "audienceCatalogId_example", depositBps: 123, shipBy: "shipBy_example", balanceNetDays: 123, perCustomerLimit: 123, listingIds: ["listingIds_example"], platformListingIds: ["platformListingIds_example"]) // UpdateWholesaleDropRequest |  (optional)

// Edit a trade drop (any create field but kind), schedule it (status \"scheduled\", with dropAt in the future) or cancel it. A live drop can only be cancelled or have endsAt / perCustomerLimit changed.
WholesaleAPI.updateWholesaleDrop(id: id, updateWholesaleDropRequest: updateWholesaleDropRequest) { (response, error) in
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
 **updateWholesaleDropRequest** | **UpdateWholesaleDropRequest** |  | [optional] 

### Return type

**CreateWholesaleDropResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateWholesaleGroup**
```swift
    open class func updateWholesaleGroup(id: String, updateWholesaleGroupRequest: UpdateWholesaleGroupRequest? = nil, completion: @escaping (_ data: CreateWholesaleGroupResponse?, _ error: Error?) -> Void)
```

Rename a group, change its discount, or pause it (active=false).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let updateWholesaleGroupRequest = UpdateWholesaleGroupRequest(name: "name_example", discountPercentBps: 123, active: false) // UpdateWholesaleGroupRequest |  (optional)

// Rename a group, change its discount, or pause it (active=false).
WholesaleAPI.updateWholesaleGroup(id: id, updateWholesaleGroupRequest: updateWholesaleGroupRequest) { (response, error) in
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
 **updateWholesaleGroupRequest** | **UpdateWholesaleGroupRequest** |  | [optional] 

### Return type

**CreateWholesaleGroupResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateWholesaleListingTier**
```swift
    open class func updateWholesaleListingTier(platformListingId: String, updateWholesaleListingTierRequest: UpdateWholesaleListingTierRequest? = nil, completion: @escaping (_ data: UpdateWholesaleListingTierResponse?, _ error: Error?) -> Void)
```

Replace one listing's quantity breaks: [{ minQuantity ≥ 2, unitPriceCents }], each cheaper than the last and than the list price. An empty list removes them. Applies to every buyer at checkout.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let platformListingId = "platformListingId_example" // String | 
let updateWholesaleListingTierRequest = UpdateWholesaleListingTierRequest(tiers: [UpdateWholesaleListingTierItem(minQuantity: 123, unitPriceCents: 123)]) // UpdateWholesaleListingTierRequest |  (optional)

// Replace one listing's quantity breaks: [{ minQuantity ≥ 2, unitPriceCents }], each cheaper than the last and than the list price. An empty list removes them. Applies to every buyer at checkout.
WholesaleAPI.updateWholesaleListingTier(platformListingId: platformListingId, updateWholesaleListingTierRequest: updateWholesaleListingTierRequest) { (response, error) in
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
 **platformListingId** | **String** |  | 
 **updateWholesaleListingTierRequest** | **UpdateWholesaleListingTierRequest** |  | [optional] 

### Return type

**UpdateWholesaleListingTierResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateWholesaleProfile**
```swift
    open class func updateWholesaleProfile(updateWholesaleProfileRequest: UpdateWholesaleProfileRequest? = nil, completion: @escaping (_ data: UpdateWholesaleProfileResponse?, _ error: Error?) -> Void)
```

Save a store's trade profile. Omitted fields are unchanged; null clears. shipsFrom is checked by the shipping validator (400 invalid_ships_from). The profile is the bottom of the trade-terms cascade: catalogs and items that leave a term empty inherit it — saving never rewrites catalogs. Preset ids must be your own presets of that kind.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let updateWholesaleProfileRequest = UpdateWholesaleProfileRequest(companyName: "companyName_example", tagline: "tagline_example", logoUrl: "logoUrl_example", bannerUrl: "bannerUrl_example", contactEmail: "contactEmail_example", yearFounded: 123, brandsCarried: ["brandsCarried_example"], shipsFrom: CreateStorefrontSitePreviewResponseDataTradeTermsShipsFrom(city: "city_example", region: "region_example", country: "country_example", postalCode: "postalCode_example"), shipsFromRegion: "shipsFromRegion_example", leadTimeDays: 123, minOrderCents: 123, minFirstOrderCents: 123, minReorderCents: 123, tradeRewardsBps: 123, minOrderQuantity: 123, casePack: 123, maxPerOrder: 123, backorder: "backorder_example", priceVisibility: "priceVisibility_example", returnPresetId: "returnPresetId_example", paymentPresetId: "paymentPresetId_example", shippingPresetId: "shippingPresetId_example", paymentTermsOffered: [UpdateWholesaleProfileRequestPaymentTermsOfferedItem()], returnPolicy: "returnPolicy_example", invoicingEnabled: false, invoiceSettings: UpdateWholesaleProfileRequestInvoiceSettings(_prefix: "_prefix_example", nextNumber: 123, autoSend: false, reminderDays: [123], lateFeeBps: 123, statementDay: 123, defaultNetDays: 123, ccEmails: ["ccEmails_example"], earlyPayDiscountBps: 123, earlyPayDays: 123), directoryListed: false, directoryCategories: ["directoryCategories_example"], directoryBlurb: "directoryBlurb_example", requiresBusinessVerification: false, buyerRequirements: UpdateWholesaleProfileRequestBuyerRequirements(requireResaleCert: false, certStates: ["certStates_example"], requireTaxId: false, questions: [UpdateWholesaleProfileRequestBuyerRequirementsQuestions(id: "id_example", label: "label_example", type: "type_example", options: ["options_example"], _required: false)]), acceptsFunding: false) // UpdateWholesaleProfileRequest |  (optional)

// Save a store's trade profile. Omitted fields are unchanged; null clears. shipsFrom is checked by the shipping validator (400 invalid_ships_from). The profile is the bottom of the trade-terms cascade: catalogs and items that leave a term empty inherit it — saving never rewrites catalogs. Preset ids must be your own presets of that kind.
WholesaleAPI.updateWholesaleProfile(updateWholesaleProfileRequest: updateWholesaleProfileRequest) { (response, error) in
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
 **updateWholesaleProfileRequest** | **UpdateWholesaleProfileRequest** |  | [optional] 

### Return type

**UpdateWholesaleProfileResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateWholesaleReserve**
```swift
    open class func updateWholesaleReserve(inventoryItemId: String, updateWholesaleReserveRequest: UpdateWholesaleReserveRequest? = nil, completion: @escaping (_ data: GetWholesaleReserveResponse?, _ error: Error?) -> Void)
```

Reserve N units of an inventory item for wholesale: retail channels advertise the rest and come down when only the reserve is left. 0 clears it.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let inventoryItemId = "inventoryItemId_example" // String | 
let updateWholesaleReserveRequest = UpdateWholesaleReserveRequest(units: 123) // UpdateWholesaleReserveRequest |  (optional)

// Reserve N units of an inventory item for wholesale: retail channels advertise the rest and come down when only the reserve is left. 0 clears it.
WholesaleAPI.updateWholesaleReserve(inventoryItemId: inventoryItemId, updateWholesaleReserveRequest: updateWholesaleReserveRequest) { (response, error) in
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
 **updateWholesaleReserveRequest** | **UpdateWholesaleReserveRequest** |  | [optional] 

### Return type

**GetWholesaleReserveResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

