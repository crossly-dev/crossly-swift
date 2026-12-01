# DiscountsAPI

All URIs are relative to *https://crossly.net/api*

Method | HTTP request | Description
------------- | ------------- | -------------
[**createAutomaticDiscount**](DiscountsAPI.md#createautomaticdiscount) | **POST** /v1/automatic-discounts | Create an automatic discount.
[**createAutomaticDiscountPreview**](DiscountsAPI.md#createautomaticdiscountpreview) | **POST** /v1/automatic-discounts/preview | Preview a hypothetical cart of your listings against your automatic discounts (or an unsaved draft): what each line gets.
[**createDiscountCode**](DiscountsAPI.md#creatediscountcode) | **POST** /v1/discount-codes | Create a discount code: percent, fixed, free shipping, buy X get Y, spend tiers or a set price, with requirements, item scope, limits (total, per buyer, per day, budget, regions), schedule and stacking.
[**createDiscountCodeGenerate**](DiscountsAPI.md#creatediscountcodegenerate) | **POST** /v1/discount-codes/{id}/generate | Generate up to 5,000 unique single-use codes with this code’s rules (their uses count toward its limits).
[**createDiscountCodePauseAll**](DiscountsAPI.md#creatediscountcodepauseall) | **POST** /v1/discount-codes/pause-all | Pause every active discount code of the store at once (paused: true), or resume every paused one (paused: false). Archived codes are left alone; returns how many changed.
[**createDiscountCodeStatus**](DiscountsAPI.md#creatediscountcodestatus) | **POST** /v1/discount-codes/{id}/status | Pause, resume (active) or archive a discount code.
[**createDiscountGiftCard**](DiscountsAPI.md#creatediscountgiftcard) | **POST** /v1/discounts/gift-cards | Issue a store gift card (no payment): &#x60;{ amountCents, recipientEmail, recipientName?, message?, deliverAt? }&#x60;. The code is emailed to the recipient and redeems to credit at the store.
[**createDiscountGiftCardResend**](DiscountsAPI.md#creatediscountgiftcardresend) | **POST** /v1/discounts/gift-cards/{id}/resend | Re-send a delivered, unredeemed store gift card to its recipient with a NEW code; the old code stops working.
[**createDiscountGiftCardVoid**](DiscountsAPI.md#creatediscountgiftcardvoid) | **POST** /v1/discounts/gift-cards/{id}/void | Void an unredeemed store gift card: its code stops working. A redeemed card cannot be voided.
[**createDiscountHolder**](DiscountsAPI.md#creatediscountholder) | **POST** /v1/discounts/holders | Create a Collection holders deal in the store (X-Storefront-Id; default store when omitted).
[**createDiscountOfferRuleSendNow**](DiscountsAPI.md#creatediscountofferrulesendnow) | **POST** /v1/discounts/offer-rules/send-now | Crossly shop: send a percent-off offer to the watchers of every watched live listing (or &#x60;listingIds&#x60;).
[**createDiscountSale**](DiscountsAPI.md#creatediscountsale) | **POST** /v1/discounts/sales | Start a timed sale: percent off or one sale price, a window, marketplaces, a listing filter and a floor.
[**createDiscountSaleEnd**](DiscountsAPI.md#creatediscountsaleend) | **POST** /v1/discounts/sales/{id}/end | End a sale now: a scheduled one is cancelled, a live one has every price put back on the spot.
[**createPromoRule**](DiscountsAPI.md#createpromorule) | **POST** /v1/promo-rules | Create a store promo rule.
[**createPromoRulePreview**](DiscountsAPI.md#createpromorulepreview) | **POST** /v1/promo-rules/preview | Preview a hypothetical cart of your listings against your promo rules (or one unsaved draft): what each line gets, free shipping, and why each rule did or did not apply.
[**createPromoRuleStatus**](DiscountsAPI.md#createpromorulestatus) | **POST** /v1/promo-rules/{id}/status | Pause, resume or archive a store promo rule.
[**deleteAutomaticDiscount**](DiscountsAPI.md#deleteautomaticdiscount) | **DELETE** /v1/automatic-discounts/{id} | Delete an automatic discount.
[**deleteDiscountHolder**](DiscountsAPI.md#deletediscountholder) | **DELETE** /v1/discounts/holders/{id} | Delete a Collection holders deal. Returns &#x60;{ ok }&#x60;.
[**deletePromoRule**](DiscountsAPI.md#deletepromorule) | **DELETE** /v1/promo-rules/{id} | Delete a store promo rule; carts stop getting it at once.
[**getDiscountCode**](DiscountsAPI.md#getdiscountcode) | **GET** /v1/discount-codes/{id} | One discount code with its rules and usage.
[**getDiscountCodeShare**](DiscountsAPI.md#getdiscountcodeshare) | **GET** /v1/discount-codes/{id}/share | The share link that pre-applies the code at checkout (the store page with ?code&#x3D;) and a QR code of it as a PNG data URL.
[**getDiscountGiftCardSetting**](DiscountsAPI.md#getdiscountgiftcardsetting) | **GET** /v1/discounts/gift-cards/settings | The store’s gift card settings: whether it sells them, preset amounts, custom min/max and expiry (null &#x3D; never).
[**getDiscountHolder**](DiscountsAPI.md#getdiscountholder) | **GET** /v1/discounts/holders/{id} | One Collection holders deal with its usage (uses, cents given).
[**getDiscountOfferRule**](DiscountsAPI.md#getdiscountofferrule) | **GET** /v1/discounts/offer-rules | Your \&quot;send offers to interested buyers\&quot; rules: price bands, exclusions, per-marketplace switches and minimums, follow-ups.
[**getPromoRule**](DiscountsAPI.md#getpromorule) | **GET** /v1/promo-rules/{id} | One store promo rule.
[**listAutomaticDiscounts**](DiscountsAPI.md#listautomaticdiscounts) | **GET** /v1/automatic-discounts | Your automatic discounts (buy more, save more): quantity and mixed-item tiers, scope, channels and schedule.
[**listDiscountCodeRedemptions**](DiscountsAPI.md#listdiscountcoderedemptions) | **GET** /v1/discount-codes/{id}/redemptions | A code’s usage history: orders, masked buyers, region, channel and the amount given, newest first.
[**listDiscountCodes**](DiscountsAPI.md#listdiscountcodes) | **GET** /v1/discount-codes | Your discount codes: kind, status (active, scheduled, paused, expired, exhausted, archived), every rule, and usage.
[**listDiscountGiftCards**](DiscountsAPI.md#listdiscountgiftcards) | **GET** /v1/discounts/gift-cards | The store’s own gift cards (sold on its site, issued, or live-show prizes), newest first, with &#x60;meta.summary&#x60;: sold, issued, redeemed and the balance outstanding. Codes are never returned.
[**listDiscountHolders**](DiscountsAPI.md#listdiscountholders) | **GET** /v1/discounts/holders | The store’s Collection holders deals: a percent off for buyers holding any token of a collection (by chain + contract), with scope, channels, schedule, stacking and limits.
[**listDiscountOfferRuleActivity**](DiscountsAPI.md#listdiscountofferruleactivity) | **GET** /v1/discounts/offer-rules/activity | Run history of the offer-rule workflows (&#x60;page&#x60;, &#x60;pageSize&#x60;).
[**listDiscountSales**](DiscountsAPI.md#listdiscountsales) | **GET** /v1/discounts/sales | Your timed sales, newest first: live, scheduled or ended (&#x60;status&#x60; filters), with the workflow that runs each.
[**listPromoRules**](DiscountsAPI.md#listpromorules) | **GET** /v1/promo-rules | Your store promo rules: tiered bundles, buy one get one, free gifts, spend thresholds and free shipping over a threshold, with conditions, reward, schedule, priority and stacking.
[**updateAutomaticDiscount**](DiscountsAPI.md#updateautomaticdiscount) | **PUT** /v1/automatic-discounts/{id} | Replace an automatic discount.
[**updateDiscountCode**](DiscountsAPI.md#updatediscountcode) | **PATCH** /v1/discount-codes/{id} | Update a discount code. The code itself can be renamed only until it is first used.
[**updateDiscountGiftCardSetting**](DiscountsAPI.md#updatediscountgiftcardsetting) | **PUT** /v1/discounts/gift-cards/settings | Patch the store’s gift card settings: &#x60;{ enabled?, presetsCents?, allowCustom?, minCents?, maxCents?, expiryMonths? (60|84|120|null), headline? }&#x60;.
[**updateDiscountHolder**](DiscountsAPI.md#updatediscountholder) | **PUT** /v1/discounts/holders/{id} | Replace a Collection holders deal.
[**updateDiscountOfferRule**](DiscountsAPI.md#updatediscountofferrule) | **PUT** /v1/discounts/offer-rules | Save the offer rules.
[**updatePromoRule**](DiscountsAPI.md#updatepromorule) | **PUT** /v1/promo-rules/{id} | Replace a store promo rule.


# **createAutomaticDiscount**
```swift
    open class func createAutomaticDiscount(createAutomaticDiscountRequest: CreateAutomaticDiscountRequest, completion: @escaping (_ data: CreateAutomaticDiscountResponse?, _ error: Error?) -> Void)
```

Create an automatic discount.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createAutomaticDiscountRequest = CreateAutomaticDiscountRequest(name: "name_example", kind: "kind_example", tiers: [MinQtyPercentBps(minQty: 123, percentBps: 123)], appliesTo: CreatePromoRuleRequestConditionsEligible(mode: "mode_example", listingIds: ["listingIds_example"], categories: ["categories_example"], tags: ["tags_example"], brands: ["brands_example"], conditions: ["conditions_example"], collectionIds: ["collectionIds_example"], catalogIds: ["catalogIds_example"], priceMinCents: 123, priceMaxCents: 123), exclusions: CreateAutomaticDiscountRequestExclusions(saleItems: false, listingIds: ["listingIds_example"], tags: ["tags_example"]), channels: [CreateAutomaticDiscountRequestChannelsItem()], schedule: CreateAutomaticDiscountRequestSchedule(startsAt: "startsAt_example", endsAt: "endsAt_example", windows: [CreateAutomaticDiscountRequestScheduleWindows(startMinute: 123, endMinute: 123, days: [123])], timeZone: "timeZone_example", storeTimeZone: "storeTimeZone_example"), stacking: CreateAutomaticDiscountRequestStacking(withAutomatic: false, withLoyalty: false, withOtherCodes: false, priority: 123), active: false) // CreateAutomaticDiscountRequest | 

// Create an automatic discount.
DiscountsAPI.createAutomaticDiscount(createAutomaticDiscountRequest: createAutomaticDiscountRequest) { (response, error) in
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
 **createAutomaticDiscountRequest** | **CreateAutomaticDiscountRequest** |  | 

### Return type

**CreateAutomaticDiscountResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createAutomaticDiscountPreview**
```swift
    open class func createAutomaticDiscountPreview(createAutomaticDiscountPreviewRequest: CreateAutomaticDiscountPreviewRequest, completion: @escaping (_ data: CreateAutomaticDiscountPreviewResponse?, _ error: Error?) -> Void)
```

Preview a hypothetical cart of your listings against your automatic discounts (or an unsaved draft): what each line gets.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createAutomaticDiscountPreviewRequest = CreateAutomaticDiscountPreviewRequest(cart: [CreateAutomaticDiscountPreviewRequestCart(platformListingId: "platformListingId_example", quantity: 123, unitPriceCents: 123)], draft: CreateAutomaticDiscountPreviewRequestDraft(name: "name_example", kind: "kind_example", tiers: [MinQtyPercentBps(minQty: 123, percentBps: 123)], appliesTo: CreatePromoRuleRequestConditionsEligible(mode: "mode_example", listingIds: ["listingIds_example"], categories: ["categories_example"], tags: ["tags_example"], brands: ["brands_example"], conditions: ["conditions_example"], collectionIds: ["collectionIds_example"], catalogIds: ["catalogIds_example"], priceMinCents: 123, priceMaxCents: 123), exclusions: CreateAutomaticDiscountRequestExclusions(saleItems: false, listingIds: ["listingIds_example"], tags: ["tags_example"]), channels: [CreateAutomaticDiscountPreviewRequestDraftChannelsItem()], schedule: CreateDiscountCodeRequestRulesSchedule(startsAt: "startsAt_example", endsAt: "endsAt_example", windows: ["TODO"], timeZone: "timeZone_example", storeTimeZone: "storeTimeZone_example"), stacking: CreateAutomaticDiscountRequestStacking(withAutomatic: false, withLoyalty: false, withOtherCodes: false, priority: 123), active: false)) // CreateAutomaticDiscountPreviewRequest | 

// Preview a hypothetical cart of your listings against your automatic discounts (or an unsaved draft): what each line gets.
DiscountsAPI.createAutomaticDiscountPreview(createAutomaticDiscountPreviewRequest: createAutomaticDiscountPreviewRequest) { (response, error) in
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
 **createAutomaticDiscountPreviewRequest** | **CreateAutomaticDiscountPreviewRequest** |  | 

### Return type

**CreateAutomaticDiscountPreviewResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createDiscountCode**
```swift
    open class func createDiscountCode(createDiscountCodeRequest: CreateDiscountCodeRequest, completion: @escaping (_ data: DiscountCodeResponse?, _ error: Error?) -> Void)
```

Create a discount code: percent, fixed, free shipping, buy X get Y, spend tiers or a set price, with requirements, item scope, limits (total, per buyer, per day, budget, regions), schedule and stacking.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createDiscountCodeRequest = CreateDiscountCodeRequest(code: "code_example", kind: "kind_example", name: "name_example", rules: CreateDiscountCodeRequestRules(value: CreateDiscountCodeRequestRulesValue(percentBps: 123, amountCents: 123, maxDiscountCents: 123, rounding: "rounding_example"), bxgy: CreateDiscountCodeRequestRulesBxgy(buyQty: 123, getQty: 123, target: "target_example", getListingIds: ["getListingIds_example"], reward: "reward_example", rewardBps: 123, maxApplications: 123), spendTiers: [CreateDiscountCodeRequestRulesSpendTiers(minSubtotalCents: 123, offCents: 123)], fixedPriceSet: CreateDiscountCodeRequestRulesFixedPriceSet(qty: 123, priceCents: 123), requirements: CreateDiscountCodeRequestRulesRequirements(minSubtotalCents: 123, minItemCount: 123, firstOrderOnly: false, returningOnly: false, mustFollowStore: false, loyaltyTierMinId: "loyaltyTierMinId_example", verifiedTradeBuyer: false, channel: "channel_example", segmentId: "segmentId_example"), appliesTo: CreatePromoRuleRequestConditionsEligible(mode: "mode_example", listingIds: ["listingIds_example"], categories: ["categories_example"], tags: ["tags_example"], brands: ["brands_example"], conditions: ["conditions_example"], collectionIds: ["collectionIds_example"], catalogIds: ["catalogIds_example"], priceMinCents: 123, priceMaxCents: 123), exclusions: CreateAutomaticDiscountRequestExclusions(saleItems: false, listingIds: ["listingIds_example"], tags: ["tags_example"]), limits: CreateDiscountCodeRequestRulesLimits(totalUses: 123, usesPerBuyer: 123, usesPerDay: 123, budgetCents: 123, onePerOrder: false, regions: CreateDiscountCodeRequestRulesLimitsRegions(allowCountries: ["allowCountries_example"], blockCountries: ["blockCountries_example"], allowStates: ["allowStates_example"], blockStates: ["blockStates_example"], allowPostalPrefixes: ["allowPostalPrefixes_example"], blockPostalPrefixes: ["blockPostalPrefixes_example"], caps: ["TODO"])), schedule: CreateDiscountCodeRequestRulesSchedule(startsAt: "startsAt_example", endsAt: "endsAt_example", windows: ["TODO"], timeZone: "timeZone_example", storeTimeZone: "storeTimeZone_example"), stacking: CreateAutomaticDiscountRequestStacking(withAutomatic: false, withLoyalty: false, withOtherCodes: false, priority: 123), delivery: "delivery_example", channels: [CreateDiscountCodeRequestRulesChannelsItem()], display: CreateDiscountCodeRequestRulesDisplay(badge: false, banner: false, bannerText: "bannerText_example", hidden: false))) // CreateDiscountCodeRequest | 

// Create a discount code: percent, fixed, free shipping, buy X get Y, spend tiers or a set price, with requirements, item scope, limits (total, per buyer, per day, budget, regions), schedule and stacking.
DiscountsAPI.createDiscountCode(createDiscountCodeRequest: createDiscountCodeRequest) { (response, error) in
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
 **createDiscountCodeRequest** | **CreateDiscountCodeRequest** |  | 

### Return type

**DiscountCodeResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createDiscountCodeGenerate**
```swift
    open class func createDiscountCodeGenerate(id: String, createDiscountCodeGenerateRequest: CreateDiscountCodeGenerateRequest, completion: @escaping (_ data: CreateDiscountCodeGenerateResponse?, _ error: Error?) -> Void)
```

Generate up to 5,000 unique single-use codes with this code’s rules (their uses count toward its limits).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let createDiscountCodeGenerateRequest = CreateDiscountCodeGenerateRequest(count: 123, _prefix: "_prefix_example", length: 123) // CreateDiscountCodeGenerateRequest | 

// Generate up to 5,000 unique single-use codes with this code’s rules (their uses count toward its limits).
DiscountsAPI.createDiscountCodeGenerate(id: id, createDiscountCodeGenerateRequest: createDiscountCodeGenerateRequest) { (response, error) in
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
 **createDiscountCodeGenerateRequest** | **CreateDiscountCodeGenerateRequest** |  | 

### Return type

**CreateDiscountCodeGenerateResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createDiscountCodePauseAll**
```swift
    open class func createDiscountCodePauseAll(createDiscountCodePauseAllRequest: CreateDiscountCodePauseAllRequest, completion: @escaping (_ data: CreateDiscountCodePauseAllResponse?, _ error: Error?) -> Void)
```

Pause every active discount code of the store at once (paused: true), or resume every paused one (paused: false). Archived codes are left alone; returns how many changed.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createDiscountCodePauseAllRequest = CreateDiscountCodePauseAllRequest(paused: false) // CreateDiscountCodePauseAllRequest | 

// Pause every active discount code of the store at once (paused: true), or resume every paused one (paused: false). Archived codes are left alone; returns how many changed.
DiscountsAPI.createDiscountCodePauseAll(createDiscountCodePauseAllRequest: createDiscountCodePauseAllRequest) { (response, error) in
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
 **createDiscountCodePauseAllRequest** | **CreateDiscountCodePauseAllRequest** |  | 

### Return type

**CreateDiscountCodePauseAllResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createDiscountCodeStatus**
```swift
    open class func createDiscountCodeStatus(id: String, createPromoRuleStatusRequest: CreatePromoRuleStatusRequest, completion: @escaping (_ data: DiscountCodeResponse?, _ error: Error?) -> Void)
```

Pause, resume (active) or archive a discount code.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let createPromoRuleStatusRequest = CreatePromoRuleStatusRequest(status: "status_example") // CreatePromoRuleStatusRequest | 

// Pause, resume (active) or archive a discount code.
DiscountsAPI.createDiscountCodeStatus(id: id, createPromoRuleStatusRequest: createPromoRuleStatusRequest) { (response, error) in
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
 **createPromoRuleStatusRequest** | **CreatePromoRuleStatusRequest** |  | 

### Return type

**DiscountCodeResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createDiscountGiftCard**
```swift
    open class func createDiscountGiftCard(completion: @escaping (_ data: DiscountGiftCardResponse?, _ error: Error?) -> Void)
```

Issue a store gift card (no payment): `{ amountCents, recipientEmail, recipientName?, message?, deliverAt? }`. The code is emailed to the recipient and redeems to credit at the store.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Issue a store gift card (no payment): `{ amountCents, recipientEmail, recipientName?, message?, deliverAt? }`. The code is emailed to the recipient and redeems to credit at the store.
DiscountsAPI.createDiscountGiftCard() { (response, error) in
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

**DiscountGiftCardResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createDiscountGiftCardResend**
```swift
    open class func createDiscountGiftCardResend(id: UUID, completion: @escaping (_ data: DiscountGiftCardResponse?, _ error: Error?) -> Void)
```

Re-send a delivered, unredeemed store gift card to its recipient with a NEW code; the old code stops working.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// Re-send a delivered, unredeemed store gift card to its recipient with a NEW code; the old code stops working.
DiscountsAPI.createDiscountGiftCardResend(id: id) { (response, error) in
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

**DiscountGiftCardResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createDiscountGiftCardVoid**
```swift
    open class func createDiscountGiftCardVoid(id: UUID, completion: @escaping (_ data: DiscountGiftCardResponse?, _ error: Error?) -> Void)
```

Void an unredeemed store gift card: its code stops working. A redeemed card cannot be voided.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// Void an unredeemed store gift card: its code stops working. A redeemed card cannot be voided.
DiscountsAPI.createDiscountGiftCardVoid(id: id) { (response, error) in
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

**DiscountGiftCardResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createDiscountHolder**
```swift
    open class func createDiscountHolder(completion: @escaping (_ data: CreateDiscountHolderResponse?, _ error: Error?) -> Void)
```

Create a Collection holders deal in the store (X-Storefront-Id; default store when omitted).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Create a Collection holders deal in the store (X-Storefront-Id; default store when omitted).
DiscountsAPI.createDiscountHolder() { (response, error) in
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

**CreateDiscountHolderResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createDiscountOfferRuleSendNow**
```swift
    open class func createDiscountOfferRuleSendNow(completion: @escaping (_ data: CreateDiscountOfferRuleSendNowResponse?, _ error: Error?) -> Void)
```

Crossly shop: send a percent-off offer to the watchers of every watched live listing (or `listingIds`).

Body `{ percentOff (1-50), expiresInHours? (1-168, default 48), message?, listingIds? }`. A listing whose offer would be under the seller's offer floor is skipped (`skipped`).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Crossly shop: send a percent-off offer to the watchers of every watched live listing (or `listingIds`).
DiscountsAPI.createDiscountOfferRuleSendNow() { (response, error) in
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

**CreateDiscountOfferRuleSendNowResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createDiscountSale**
```swift
    open class func createDiscountSale(completion: @escaping (_ data: CreateDiscountSaleResponse?, _ error: Error?) -> Void)
```

Start a timed sale: percent off or one sale price, a window, marketplaces, a listing filter and a floor.

Body `{ name, discountType: \"percent\" | \"fixed_price\", percentOff? (1-75), fixedPriceCents?, startsAt?, endsAt, platforms?, filter?: { tagsAny?, labelsAny?, category?, minAgeDays?, maxAgeDays? }, floorCents? }`. Runs the store's sale workflow once (`runId`); the sale appears in GET /v1/discounts/sales a moment later and its prices go back when it ends. Only marketplaces whose prices can be put back take part.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Start a timed sale: percent off or one sale price, a window, marketplaces, a listing filter and a floor.
DiscountsAPI.createDiscountSale() { (response, error) in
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

**CreateDiscountSaleResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createDiscountSaleEnd**
```swift
    open class func createDiscountSaleEnd(id: String, completion: @escaping (_ data: CreateDiscountSaleEndResponse?, _ error: Error?) -> Void)
```

End a sale now: a scheduled one is cancelled, a live one has every price put back on the spot.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// End a sale now: a scheduled one is cancelled, a live one has every price put back on the spot.
DiscountsAPI.createDiscountSaleEnd(id: id) { (response, error) in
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

**CreateDiscountSaleEndResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createPromoRule**
```swift
    open class func createPromoRule(createPromoRuleRequest: CreatePromoRuleRequest, completion: @escaping (_ data: PromoRuleResponse?, _ error: Error?) -> Void)
```

Create a store promo rule.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createPromoRuleRequest = CreatePromoRuleRequest(name: "name_example", kind: "kind_example", reward: CreatePromoRuleRequestReward(pctBps: 123, amountCents: 123, freeListingId: "freeListingId_example", cheapestFreeQty: 123, shippingFree: false, tiers: [ListPromoRulesItemRewardTiers(minItems: 123, pctBps: 123)]), conditions: CreatePromoRuleRequestConditions(minItems: 123, minSubtotalCents: 123, eligible: CreatePromoRuleRequestConditionsEligible(mode: "mode_example", listingIds: ["listingIds_example"], categories: ["categories_example"], tags: ["tags_example"], brands: ["brands_example"], conditions: ["conditions_example"], collectionIds: ["collectionIds_example"], catalogIds: ["catalogIds_example"], priceMinCents: 123, priceMaxCents: 123)), startsAt: "startsAt_example", endsAt: "endsAt_example", stackable: false, priority: 123, status: "status_example") // CreatePromoRuleRequest | 

// Create a store promo rule.
DiscountsAPI.createPromoRule(createPromoRuleRequest: createPromoRuleRequest) { (response, error) in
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
 **createPromoRuleRequest** | **CreatePromoRuleRequest** |  | 

### Return type

**PromoRuleResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createPromoRulePreview**
```swift
    open class func createPromoRulePreview(createPromoRulePreviewRequest: CreatePromoRulePreviewRequest, completion: @escaping (_ data: CreatePromoRulePreviewResponse?, _ error: Error?) -> Void)
```

Preview a hypothetical cart of your listings against your promo rules (or one unsaved draft): what each line gets, free shipping, and why each rule did or did not apply.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createPromoRulePreviewRequest = CreatePromoRulePreviewRequest(cart: [CreateAutomaticDiscountPreviewRequestCart(platformListingId: "platformListingId_example", quantity: 123, unitPriceCents: 123)], draft: CreatePromoRulePreviewRequestDraft(name: "name_example", kind: "kind_example", reward: CreatePromoRulePreviewRequestDraftReward(pctBps: 123, amountCents: 123, freeListingId: "freeListingId_example", cheapestFreeQty: 123, shippingFree: false, tiers: ["TODO"]), conditions: CreatePromoRuleRequestConditions(minItems: 123, minSubtotalCents: 123, eligible: CreatePromoRuleRequestConditionsEligible(mode: "mode_example", listingIds: ["listingIds_example"], categories: ["categories_example"], tags: ["tags_example"], brands: ["brands_example"], conditions: ["conditions_example"], collectionIds: ["collectionIds_example"], catalogIds: ["catalogIds_example"], priceMinCents: 123, priceMaxCents: 123)), startsAt: "startsAt_example", endsAt: "endsAt_example", stackable: false, priority: 123, status: "status_example")) // CreatePromoRulePreviewRequest | 

// Preview a hypothetical cart of your listings against your promo rules (or one unsaved draft): what each line gets, free shipping, and why each rule did or did not apply.
DiscountsAPI.createPromoRulePreview(createPromoRulePreviewRequest: createPromoRulePreviewRequest) { (response, error) in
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
 **createPromoRulePreviewRequest** | **CreatePromoRulePreviewRequest** |  | 

### Return type

**CreatePromoRulePreviewResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createPromoRuleStatus**
```swift
    open class func createPromoRuleStatus(id: String, createPromoRuleStatusRequest: CreatePromoRuleStatusRequest, completion: @escaping (_ data: PromoRuleResponse?, _ error: Error?) -> Void)
```

Pause, resume or archive a store promo rule.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let createPromoRuleStatusRequest = CreatePromoRuleStatusRequest(status: "status_example") // CreatePromoRuleStatusRequest | 

// Pause, resume or archive a store promo rule.
DiscountsAPI.createPromoRuleStatus(id: id, createPromoRuleStatusRequest: createPromoRuleStatusRequest) { (response, error) in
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
 **createPromoRuleStatusRequest** | **CreatePromoRuleStatusRequest** |  | 

### Return type

**PromoRuleResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deleteAutomaticDiscount**
```swift
    open class func deleteAutomaticDiscount(id: String, completion: @escaping (_ data: DeleteLiveClipResponse?, _ error: Error?) -> Void)
```

Delete an automatic discount.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Delete an automatic discount.
DiscountsAPI.deleteAutomaticDiscount(id: id) { (response, error) in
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

# **deleteDiscountHolder**
```swift
    open class func deleteDiscountHolder(id: UUID, completion: @escaping (_ data: OkResponse?, _ error: Error?) -> Void)
```

Delete a Collection holders deal. Returns `{ ok }`.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// Delete a Collection holders deal. Returns `{ ok }`.
DiscountsAPI.deleteDiscountHolder(id: id) { (response, error) in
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

**OkResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deletePromoRule**
```swift
    open class func deletePromoRule(id: String, completion: @escaping (_ data: DeleteLiveClipResponse?, _ error: Error?) -> Void)
```

Delete a store promo rule; carts stop getting it at once.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Delete a store promo rule; carts stop getting it at once.
DiscountsAPI.deletePromoRule(id: id) { (response, error) in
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

# **getDiscountCode**
```swift
    open class func getDiscountCode(id: String, completion: @escaping (_ data: GetDiscountCodeResponse?, _ error: Error?) -> Void)
```

One discount code with its rules and usage.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// One discount code with its rules and usage.
DiscountsAPI.getDiscountCode(id: id) { (response, error) in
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

**GetDiscountCodeResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getDiscountCodeShare**
```swift
    open class func getDiscountCodeShare(id: String, completion: @escaping (_ data: GetDiscountCodeShareResponse?, _ error: Error?) -> Void)
```

The share link that pre-applies the code at checkout (the store page with ?code=) and a QR code of it as a PNG data URL.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// The share link that pre-applies the code at checkout (the store page with ?code=) and a QR code of it as a PNG data URL.
DiscountsAPI.getDiscountCodeShare(id: id) { (response, error) in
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

**GetDiscountCodeShareResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getDiscountGiftCardSetting**
```swift
    open class func getDiscountGiftCardSetting(completion: @escaping (_ data: GetDiscountGiftCardSettingResponse?, _ error: Error?) -> Void)
```

The store’s gift card settings: whether it sells them, preset amounts, custom min/max and expiry (null = never).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// The store’s gift card settings: whether it sells them, preset amounts, custom min/max and expiry (null = never).
DiscountsAPI.getDiscountGiftCardSetting() { (response, error) in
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

**GetDiscountGiftCardSettingResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getDiscountHolder**
```swift
    open class func getDiscountHolder(id: UUID, completion: @escaping (_ data: GetDiscountHolderResponse?, _ error: Error?) -> Void)
```

One Collection holders deal with its usage (uses, cents given).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// One Collection holders deal with its usage (uses, cents given).
DiscountsAPI.getDiscountHolder(id: id) { (response, error) in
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

**GetDiscountHolderResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getDiscountOfferRule**
```swift
    open class func getDiscountOfferRule(completion: @escaping (_ data: GetDiscountOfferRuleResponse?, _ error: Error?) -> Void)
```

Your \"send offers to interested buyers\" rules: price bands, exclusions, per-marketplace switches and minimums, follow-ups.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Your \"send offers to interested buyers\" rules: price bands, exclusions, per-marketplace switches and minimums, follow-ups.
DiscountsAPI.getDiscountOfferRule() { (response, error) in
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

**GetDiscountOfferRuleResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getPromoRule**
```swift
    open class func getPromoRule(id: String, completion: @escaping (_ data: PromoRuleResponse?, _ error: Error?) -> Void)
```

One store promo rule.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// One store promo rule.
DiscountsAPI.getPromoRule(id: id) { (response, error) in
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

**PromoRuleResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listAutomaticDiscounts**
```swift
    open class func listAutomaticDiscounts(q: String? = nil, status: String? = nil, page: Double? = nil, pageSize: Double? = nil, completion: @escaping (_ data: ListAutomaticDiscountsResponse?, _ error: Error?) -> Void)
```

Your automatic discounts (buy more, save more): quantity and mixed-item tiers, scope, channels and schedule.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let q = "q_example" // String |  (optional)
let status = "status_example" // String |  (optional)
let page = 987 // Double |  (optional)
let pageSize = 987 // Double |  (optional)

// Your automatic discounts (buy more, save more): quantity and mixed-item tiers, scope, channels and schedule.
DiscountsAPI.listAutomaticDiscounts(q: q, status: status, page: page, pageSize: pageSize) { (response, error) in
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
 **q** | **String** |  | [optional] 
 **status** | **String** |  | [optional] 
 **page** | **Double** |  | [optional] 
 **pageSize** | **Double** |  | [optional] 

### Return type

**ListAutomaticDiscountsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listDiscountCodeRedemptions**
```swift
    open class func listDiscountCodeRedemptions(id: String, limit: Double? = nil, offset: Double? = nil, completion: @escaping (_ data: ListDiscountCodeRedemptionsResponse?, _ error: Error?) -> Void)
```

A code’s usage history: orders, masked buyers, region, channel and the amount given, newest first.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let limit = 987 // Double |  (optional)
let offset = 987 // Double |  (optional)

// A code’s usage history: orders, masked buyers, region, channel and the amount given, newest first.
DiscountsAPI.listDiscountCodeRedemptions(id: id, limit: limit, offset: offset) { (response, error) in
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
 **limit** | **Double** |  | [optional] 
 **offset** | **Double** |  | [optional] 

### Return type

**ListDiscountCodeRedemptionsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listDiscountCodes**
```swift
    open class func listDiscountCodes(q: String? = nil, status: String? = nil, page: Double? = nil, pageSize: Double? = nil, completion: @escaping (_ data: ListDiscountCodesResponse?, _ error: Error?) -> Void)
```

Your discount codes: kind, status (active, scheduled, paused, expired, exhausted, archived), every rule, and usage.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let q = "q_example" // String |  (optional)
let status = "status_example" // String |  (optional)
let page = 987 // Double |  (optional)
let pageSize = 987 // Double |  (optional)

// Your discount codes: kind, status (active, scheduled, paused, expired, exhausted, archived), every rule, and usage.
DiscountsAPI.listDiscountCodes(q: q, status: status, page: page, pageSize: pageSize) { (response, error) in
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
 **q** | **String** |  | [optional] 
 **status** | **String** |  | [optional] 
 **page** | **Double** |  | [optional] 
 **pageSize** | **Double** |  | [optional] 

### Return type

**ListDiscountCodesResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listDiscountGiftCards**
```swift
    open class func listDiscountGiftCards(completion: @escaping (_ data: ListDiscountGiftCardsResponse?, _ error: Error?) -> Void)
```

The store’s own gift cards (sold on its site, issued, or live-show prizes), newest first, with `meta.summary`: sold, issued, redeemed and the balance outstanding. Codes are never returned.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// The store’s own gift cards (sold on its site, issued, or live-show prizes), newest first, with `meta.summary`: sold, issued, redeemed and the balance outstanding. Codes are never returned.
DiscountsAPI.listDiscountGiftCards() { (response, error) in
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

**ListDiscountGiftCardsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listDiscountHolders**
```swift
    open class func listDiscountHolders(q: String? = nil, status: String? = nil, page: Double? = nil, pageSize: Double? = nil, completion: @escaping (_ data: ListDiscountHoldersResponse?, _ error: Error?) -> Void)
```

The store’s Collection holders deals: a percent off for buyers holding any token of a collection (by chain + contract), with scope, channels, schedule, stacking and limits.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let q = "q_example" // String |  (optional)
let status = "status_example" // String |  (optional)
let page = 987 // Double |  (optional)
let pageSize = 987 // Double |  (optional)

// The store’s Collection holders deals: a percent off for buyers holding any token of a collection (by chain + contract), with scope, channels, schedule, stacking and limits.
DiscountsAPI.listDiscountHolders(q: q, status: status, page: page, pageSize: pageSize) { (response, error) in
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
 **q** | **String** |  | [optional] 
 **status** | **String** |  | [optional] 
 **page** | **Double** |  | [optional] 
 **pageSize** | **Double** |  | [optional] 

### Return type

**ListDiscountHoldersResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listDiscountOfferRuleActivity**
```swift
    open class func listDiscountOfferRuleActivity(completion: @escaping (_ data: ListWorkflowRunsResponse?, _ error: Error?) -> Void)
```

Run history of the offer-rule workflows (`page`, `pageSize`).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Run history of the offer-rule workflows (`page`, `pageSize`).
DiscountsAPI.listDiscountOfferRuleActivity() { (response, error) in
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

**ListWorkflowRunsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listDiscountSales**
```swift
    open class func listDiscountSales(status: Status_listDiscountSales? = nil, completion: @escaping (_ data: ListDiscountSalesResponse?, _ error: Error?) -> Void)
```

Your timed sales, newest first: live, scheduled or ended (`status` filters), with the workflow that runs each.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let status = "status_example" // String |  (optional)

// Your timed sales, newest first: live, scheduled or ended (`status` filters), with the workflow that runs each.
DiscountsAPI.listDiscountSales(status: status) { (response, error) in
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

**ListDiscountSalesResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listPromoRules**
```swift
    open class func listPromoRules(archived: Bool? = nil, completion: @escaping (_ data: ListPromoRulesResponse?, _ error: Error?) -> Void)
```

Your store promo rules: tiered bundles, buy one get one, free gifts, spend thresholds and free shipping over a threshold, with conditions, reward, schedule, priority and stacking.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let archived = true // Bool |  (optional)

// Your store promo rules: tiered bundles, buy one get one, free gifts, spend thresholds and free shipping over a threshold, with conditions, reward, schedule, priority and stacking.
DiscountsAPI.listPromoRules(archived: archived) { (response, error) in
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
 **archived** | **Bool** |  | [optional] 

### Return type

**ListPromoRulesResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateAutomaticDiscount**
```swift
    open class func updateAutomaticDiscount(id: String, createAutomaticDiscountRequest: CreateAutomaticDiscountRequest, completion: @escaping (_ data: CreateAutomaticDiscountResponse?, _ error: Error?) -> Void)
```

Replace an automatic discount.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let createAutomaticDiscountRequest = CreateAutomaticDiscountRequest(name: "name_example", kind: "kind_example", tiers: [MinQtyPercentBps(minQty: 123, percentBps: 123)], appliesTo: CreatePromoRuleRequestConditionsEligible(mode: "mode_example", listingIds: ["listingIds_example"], categories: ["categories_example"], tags: ["tags_example"], brands: ["brands_example"], conditions: ["conditions_example"], collectionIds: ["collectionIds_example"], catalogIds: ["catalogIds_example"], priceMinCents: 123, priceMaxCents: 123), exclusions: CreateAutomaticDiscountRequestExclusions(saleItems: false, listingIds: ["listingIds_example"], tags: ["tags_example"]), channels: [CreateAutomaticDiscountRequestChannelsItem()], schedule: CreateAutomaticDiscountRequestSchedule(startsAt: "startsAt_example", endsAt: "endsAt_example", windows: [CreateAutomaticDiscountRequestScheduleWindows(startMinute: 123, endMinute: 123, days: [123])], timeZone: "timeZone_example", storeTimeZone: "storeTimeZone_example"), stacking: CreateAutomaticDiscountRequestStacking(withAutomatic: false, withLoyalty: false, withOtherCodes: false, priority: 123), active: false) // CreateAutomaticDiscountRequest | 

// Replace an automatic discount.
DiscountsAPI.updateAutomaticDiscount(id: id, createAutomaticDiscountRequest: createAutomaticDiscountRequest) { (response, error) in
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
 **createAutomaticDiscountRequest** | **CreateAutomaticDiscountRequest** |  | 

### Return type

**CreateAutomaticDiscountResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateDiscountCode**
```swift
    open class func updateDiscountCode(id: String, updateDiscountCodeRequest: UpdateDiscountCodeRequest, completion: @escaping (_ data: DiscountCodeResponse?, _ error: Error?) -> Void)
```

Update a discount code. The code itself can be renamed only until it is first used.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let updateDiscountCodeRequest = UpdateDiscountCodeRequest(code: "code_example", name: "name_example", kind: "kind_example", rules: CreateDiscountCodeRequestRules(value: CreateDiscountCodeRequestRulesValue(percentBps: 123, amountCents: 123, maxDiscountCents: 123, rounding: "rounding_example"), bxgy: CreateDiscountCodeRequestRulesBxgy(buyQty: 123, getQty: 123, target: "target_example", getListingIds: ["getListingIds_example"], reward: "reward_example", rewardBps: 123, maxApplications: 123), spendTiers: [CreateDiscountCodeRequestRulesSpendTiers(minSubtotalCents: 123, offCents: 123)], fixedPriceSet: CreateDiscountCodeRequestRulesFixedPriceSet(qty: 123, priceCents: 123), requirements: CreateDiscountCodeRequestRulesRequirements(minSubtotalCents: 123, minItemCount: 123, firstOrderOnly: false, returningOnly: false, mustFollowStore: false, loyaltyTierMinId: "loyaltyTierMinId_example", verifiedTradeBuyer: false, channel: "channel_example", segmentId: "segmentId_example"), appliesTo: CreatePromoRuleRequestConditionsEligible(mode: "mode_example", listingIds: ["listingIds_example"], categories: ["categories_example"], tags: ["tags_example"], brands: ["brands_example"], conditions: ["conditions_example"], collectionIds: ["collectionIds_example"], catalogIds: ["catalogIds_example"], priceMinCents: 123, priceMaxCents: 123), exclusions: CreateAutomaticDiscountRequestExclusions(saleItems: false, listingIds: ["listingIds_example"], tags: ["tags_example"]), limits: CreateDiscountCodeRequestRulesLimits(totalUses: 123, usesPerBuyer: 123, usesPerDay: 123, budgetCents: 123, onePerOrder: false, regions: CreateDiscountCodeRequestRulesLimitsRegions(allowCountries: ["allowCountries_example"], blockCountries: ["blockCountries_example"], allowStates: ["allowStates_example"], blockStates: ["blockStates_example"], allowPostalPrefixes: ["allowPostalPrefixes_example"], blockPostalPrefixes: ["blockPostalPrefixes_example"], caps: ["TODO"])), schedule: CreateDiscountCodeRequestRulesSchedule(startsAt: "startsAt_example", endsAt: "endsAt_example", windows: ["TODO"], timeZone: "timeZone_example", storeTimeZone: "storeTimeZone_example"), stacking: CreateAutomaticDiscountRequestStacking(withAutomatic: false, withLoyalty: false, withOtherCodes: false, priority: 123), delivery: "delivery_example", channels: [CreateDiscountCodeRequestRulesChannelsItem()], display: CreateDiscountCodeRequestRulesDisplay(badge: false, banner: false, bannerText: "bannerText_example", hidden: false))) // UpdateDiscountCodeRequest | 

// Update a discount code. The code itself can be renamed only until it is first used.
DiscountsAPI.updateDiscountCode(id: id, updateDiscountCodeRequest: updateDiscountCodeRequest) { (response, error) in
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
 **updateDiscountCodeRequest** | **UpdateDiscountCodeRequest** |  | 

### Return type

**DiscountCodeResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateDiscountGiftCardSetting**
```swift
    open class func updateDiscountGiftCardSetting(completion: @escaping (_ data: GetDiscountGiftCardSettingResponse?, _ error: Error?) -> Void)
```

Patch the store’s gift card settings: `{ enabled?, presetsCents?, allowCustom?, minCents?, maxCents?, expiryMonths? (60|84|120|null), headline? }`.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Patch the store’s gift card settings: `{ enabled?, presetsCents?, allowCustom?, minCents?, maxCents?, expiryMonths? (60|84|120|null), headline? }`.
DiscountsAPI.updateDiscountGiftCardSetting() { (response, error) in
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

**GetDiscountGiftCardSettingResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateDiscountHolder**
```swift
    open class func updateDiscountHolder(id: UUID, completion: @escaping (_ data: CreateDiscountHolderResponse?, _ error: Error?) -> Void)
```

Replace a Collection holders deal.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// Replace a Collection holders deal.
DiscountsAPI.updateDiscountHolder(id: id) { (response, error) in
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

**CreateDiscountHolderResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateDiscountOfferRule**
```swift
    open class func updateDiscountOfferRule(completion: @escaping (_ data: GetDiscountOfferRuleResponse?, _ error: Error?) -> Void)
```

Save the offer rules.

Body `{ bands: [{ minCents, maxCents|null, percentOff }], exclusions?: { nwt?, categories?, listedUnderHours?, labels?, skus? }, platforms: [{ platform, enabled, minPercent? }], followUps?: [{ afterDays, extraPercent }] (up to 2, within 7 days), minInterested? }`. Each marketplace's own minimum applies (Poshmark and Mercari 10%, eBay 5% to 50%, Crossly 1% to 50%); no offer goes under the seller's offer floor (net payout floor and break-even). Saved as one workflow per marketplace, active when enabled; their runs are in Automation run history.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Save the offer rules.
DiscountsAPI.updateDiscountOfferRule() { (response, error) in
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

**GetDiscountOfferRuleResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updatePromoRule**
```swift
    open class func updatePromoRule(id: String, createPromoRuleRequest: CreatePromoRuleRequest, completion: @escaping (_ data: PromoRuleResponse?, _ error: Error?) -> Void)
```

Replace a store promo rule.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let createPromoRuleRequest = CreatePromoRuleRequest(name: "name_example", kind: "kind_example", reward: CreatePromoRuleRequestReward(pctBps: 123, amountCents: 123, freeListingId: "freeListingId_example", cheapestFreeQty: 123, shippingFree: false, tiers: [ListPromoRulesItemRewardTiers(minItems: 123, pctBps: 123)]), conditions: CreatePromoRuleRequestConditions(minItems: 123, minSubtotalCents: 123, eligible: CreatePromoRuleRequestConditionsEligible(mode: "mode_example", listingIds: ["listingIds_example"], categories: ["categories_example"], tags: ["tags_example"], brands: ["brands_example"], conditions: ["conditions_example"], collectionIds: ["collectionIds_example"], catalogIds: ["catalogIds_example"], priceMinCents: 123, priceMaxCents: 123)), startsAt: "startsAt_example", endsAt: "endsAt_example", stackable: false, priority: 123, status: "status_example") // CreatePromoRuleRequest | 

// Replace a store promo rule.
DiscountsAPI.updatePromoRule(id: id, createPromoRuleRequest: createPromoRuleRequest) { (response, error) in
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
 **createPromoRuleRequest** | **CreatePromoRuleRequest** |  | 

### Return type

**PromoRuleResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

