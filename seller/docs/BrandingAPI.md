# BrandingAPI

All URIs are relative to *https://crossly.net/api*

Method | HTTP request | Description
------------- | ------------- | -------------
[**createBrandingDrop**](BrandingAPI.md#createbrandingdrop) | **POST** /v1/branding/drops | Create a drop as a draft. &#x60;config&#x60; is the full drop config (what, where: shop|world|live|storefront|featured, format, access, limits, pricing, schedule, promotion, fulfilment, release {platforms, crosslyLeadMinutes, endRule delist|keep|reprice, repriceCents}: drop everywhere). Returns rule problems to fix before publishing. The drop carries releasePlatforms; one drop read also carries releases (per-marketplace state).
[**createBrandingDropControl**](BrandingAPI.md#createbrandingdropcontrol) | **POST** /v1/branding/drops/{id}/controls/{control} | Live controls: pause, resume, extend (body endsAt), release-wave, end, draw (raffle).
[**createBrandingDropPublish**](BrandingAPI.md#createbrandingdroppublish) | **POST** /v1/branding/drops/{id}/publish | Publish: scheduled, or pending_review for a brand partner without self-publish. Brand partners need a verified business on Stripe (403 business_verification_required).
[**createBrandingDropReleaseRetry**](BrandingAPI.md#createbrandingdropreleaseretry) | **POST** /v1/branding/drops/{id}/releases/{platform}/retry | Drop everywhere: resend one marketplace&#39;s failed publishes of a released drop (config.release.platforms). Only listings not already selling there are sent. The drop&#39;s &#x60;releases&#x60; rows show each marketplace&#39;s state. 409 before the marketplaces&#39; turn or after the drop is over.
[**createBrandingDropRestockRun**](BrandingAPI.md#createbrandingdroprestockrun) | **POST** /v1/branding/drops/{id}/restock-run | Restock run for a sold-out or ended drop: a link-only group buy on one of its restocked listings ({ platformListingId?, tiers, goalQty?, minQtyToProceed?, perBuyerMax?, days?, paymentMode?, priorityHours?, title?, description?, shareCopy? }). Waitlisted, raffle-losing and notify entrants of the drop are told and join first for priorityHours. One run per drop (409 after).
[**createBrandingEventCancel**](BrandingAPI.md#createbrandingeventcancel) | **POST** /v1/branding/events/{id}/cancel | Cancel a published event with the reason attendees see.
[**createBrandingEventCheckIn**](BrandingAPI.md#createbrandingeventcheckin) | **POST** /v1/branding/events/{id}/check-in | Check a ticket in at the door by its QR token.
[**createBrandingEventMessage**](BrandingAPI.md#createbrandingeventmessage) | **POST** /v1/branding/events/{id}/messages | Message the event&#39;s attendees: all, going, or ticketed.
[**deleteBrandingDrop**](BrandingAPI.md#deletebrandingdrop) | **DELETE** /v1/branding/drops/{id} | Delete a draft, or cancel a scheduled drop. A live drop is ended with the end control.
[**getBrandingBrand**](BrandingAPI.md#getbrandingbrand) | **GET** /v1/branding/brand | Your brand profile (approved brand partners).
[**getBrandingBrandTerm**](BrandingAPI.md#getbrandingbrandterm) | **GET** /v1/branding/brand/terms | Your partner terms (fee, drops per month, units per drop, self-publish, pre-bids, promotion tier), this month&#39;s drop usage and the terms history.
[**getBrandingBusinessVerification**](BrandingAPI.md#getbrandingbusinessverification) | **GET** /v1/branding/business-verification | Whether your Stripe account is a verified business (company, EIN/tax id verified, payouts on), with reasons and the page to fix it.
[**getBrandingDrop**](BrandingAPI.md#getbrandingdrop) | **GET** /v1/branding/drops/{id} | One of your drops.
[**getBrandingEvent**](BrandingAPI.md#getbrandingevent) | **GET** /v1/branding/events | Your events: upcoming grouped by date (today, this_week, later), or past.
[**getBrandingSetting**](BrandingAPI.md#getbrandingsetting) | **GET** /v1/branding/settings | The store’s Branding defaults new drops start from: timezone, notifyFollowers, botQueue, botCaptcha, cartHoldMinutes, leftovers.
[**listBrandingBrandSellerSearch**](BrandingAPI.md#listbrandingbrandsellersearch) | **GET** /v1/branding/brand/sellers/search | Find a store to authorise by its name or slug (?q&#x3D;, at least 2 characters).
[**listBrandingBrandSellers**](BrandingAPI.md#listbrandingbrandsellers) | **GET** /v1/branding/brand/sellers | Your authorised sellers (approved brand partners), each with its store name and status.
[**listBrandingDropBuyers**](BrandingAPI.md#listbrandingdropbuyers) | **GET** /v1/branding/drops/{id}/buyers | A drop&#39;s buyers: public username, units claimed, order id and when, oldest first.
[**listBrandingDropVaultFulfilment**](BrandingAPI.md#listbrandingdropvaultfulfilment) | **GET** /v1/branding/drops/{id}/vault-fulfilment | A vault-held drop&#39;s sales the Crossly vault ships, oldest first: each order, whether the vault is shipping it (vault_ships), waits for its ship fee (awaiting_payment) or shipped it, with the tracking.
[**listBrandingDrops**](BrandingAPI.md#listbrandingdrops) | **GET** /v1/branding/drops | Your drops, newest first, with config, waves, counts (entries, holding, sold, buyers) and phase. ?scope&#x3D;upcoming|live|past|drafts|all.
[**updateBrandingBrand**](BrandingAPI.md#updatebrandingbrand) | **PATCH** /v1/branding/brand | Edit your brand profile: logoUrl, bannerUrl, story, links.
[**updateBrandingBrandSeller**](BrandingAPI.md#updatebrandingbrandseller) | **PUT** /v1/branding/brand/sellers | Authorise a seller to sell your brand, or revoke them: { sellerUserId, status: active|revoked, note? }.
[**updateBrandingDrop**](BrandingAPI.md#updatebrandingdrop) | **PATCH** /v1/branding/drops/{id} | Edit a drop that is not live yet. A published drop refuses rule problems (400 drop_config_problems).
[**updateBrandingEventSetting**](BrandingAPI.md#updatebrandingeventsetting) | **PUT** /v1/branding/events/{id}/settings | Save an event&#39;s full settings (where, access, reminders, check-in, recording, linked drops) and ticket tiers.
[**updateBrandingSetting**](BrandingAPI.md#updatebrandingsetting) | **PATCH** /v1/branding/settings | Change the store’s Branding defaults (any subset of the fields).


# **createBrandingDrop**
```swift
    open class func createBrandingDrop(createBrandingDropRequest: CreateBrandingDropRequest, completion: @escaping (_ data: CreateBrandingDropResponse?, _ error: Error?) -> Void)
```

Create a drop as a draft. `config` is the full drop config (what, where: shop|world|live|storefront|featured, format, access, limits, pricing, schedule, promotion, fulfilment, release {platforms, crosslyLeadMinutes, endRule delist|keep|reprice, repriceCents}: drop everywhere). Returns rule problems to fix before publishing. The drop carries releasePlatforms; one drop read also carries releases (per-marketplace state).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createBrandingDropRequest = CreateBrandingDropRequest(name: "name_example", config: "TODO", description: "description_example", coverImageUrl: "coverImageUrl_example") // CreateBrandingDropRequest | 

// Create a drop as a draft. `config` is the full drop config (what, where: shop|world|live|storefront|featured, format, access, limits, pricing, schedule, promotion, fulfilment, release {platforms, crosslyLeadMinutes, endRule delist|keep|reprice, repriceCents}: drop everywhere). Returns rule problems to fix before publishing. The drop carries releasePlatforms; one drop read also carries releases (per-marketplace state).
BrandingAPI.createBrandingDrop(createBrandingDropRequest: createBrandingDropRequest) { (response, error) in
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
 **createBrandingDropRequest** | **CreateBrandingDropRequest** |  | 

### Return type

**CreateBrandingDropResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createBrandingDropControl**
```swift
    open class func createBrandingDropControl(id: String, control: String, createBrandingDropControlRequest: CreateBrandingDropControlRequest? = nil, completion: @escaping (_ data: GetBrandingDropResponse?, _ error: Error?) -> Void)
```

Live controls: pause, resume, extend (body endsAt), release-wave, end, draw (raffle).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let control = "control_example" // String | 
let createBrandingDropControlRequest = CreateBrandingDropControlRequest(endsAt: "endsAt_example") // CreateBrandingDropControlRequest |  (optional)

// Live controls: pause, resume, extend (body endsAt), release-wave, end, draw (raffle).
BrandingAPI.createBrandingDropControl(id: id, control: control, createBrandingDropControlRequest: createBrandingDropControlRequest) { (response, error) in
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
 **control** | **String** |  | 
 **createBrandingDropControlRequest** | **CreateBrandingDropControlRequest** |  | [optional] 

### Return type

**GetBrandingDropResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createBrandingDropPublish**
```swift
    open class func createBrandingDropPublish(id: UUID, completion: @escaping (_ data: CreateBrandingDropPublishResponse?, _ error: Error?) -> Void)
```

Publish: scheduled, or pending_review for a brand partner without self-publish. Brand partners need a verified business on Stripe (403 business_verification_required).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// Publish: scheduled, or pending_review for a brand partner without self-publish. Brand partners need a verified business on Stripe (403 business_verification_required).
BrandingAPI.createBrandingDropPublish(id: id) { (response, error) in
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

**CreateBrandingDropPublishResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createBrandingDropReleaseRetry**
```swift
    open class func createBrandingDropReleaseRetry(id: UUID, platform: String, completion: @escaping (_ data: CreateBrandingDropReleaseRetryResponse?, _ error: Error?) -> Void)
```

Drop everywhere: resend one marketplace's failed publishes of a released drop (config.release.platforms). Only listings not already selling there are sent. The drop's `releases` rows show each marketplace's state. 409 before the marketplaces' turn or after the drop is over.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let platform = "platform_example" // String | 

// Drop everywhere: resend one marketplace's failed publishes of a released drop (config.release.platforms). Only listings not already selling there are sent. The drop's `releases` rows show each marketplace's state. 409 before the marketplaces' turn or after the drop is over.
BrandingAPI.createBrandingDropReleaseRetry(id: id, platform: platform) { (response, error) in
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
 **platform** | **String** |  | 

### Return type

**CreateBrandingDropReleaseRetryResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createBrandingDropRestockRun**
```swift
    open class func createBrandingDropRestockRun(id: UUID, createBrandingDropRestockRunRequest: CreateBrandingDropRestockRunRequest? = nil, completion: @escaping (_ data: CreateBrandingDropRestockRunResponse?, _ error: Error?) -> Void)
```

Restock run for a sold-out or ended drop: a link-only group buy on one of its restocked listings ({ platformListingId?, tiers, goalQty?, minQtyToProceed?, perBuyerMax?, days?, paymentMode?, priorityHours?, title?, description?, shareCopy? }). Waitlisted, raffle-losing and notify entrants of the drop are told and join first for priorityHours. One run per drop (409 after).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let createBrandingDropRestockRunRequest = CreateBrandingDropRestockRunRequest(tiers: [MinQtyPriceCents(minQty: 123, priceCents: 123)], platformListingId: "platformListingId_example", title: "title_example", description: "description_example", goalQty: 123, minQtyToProceed: 123, perBuyerMax: 123, days: 123, paymentMode: "paymentMode_example", priorityHours: 123, shareCopy: "shareCopy_example") // CreateBrandingDropRestockRunRequest |  (optional)

// Restock run for a sold-out or ended drop: a link-only group buy on one of its restocked listings ({ platformListingId?, tiers, goalQty?, minQtyToProceed?, perBuyerMax?, days?, paymentMode?, priorityHours?, title?, description?, shareCopy? }). Waitlisted, raffle-losing and notify entrants of the drop are told and join first for priorityHours. One run per drop (409 after).
BrandingAPI.createBrandingDropRestockRun(id: id, createBrandingDropRestockRunRequest: createBrandingDropRestockRunRequest) { (response, error) in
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
 **createBrandingDropRestockRunRequest** | **CreateBrandingDropRestockRunRequest** |  | [optional] 

### Return type

**CreateBrandingDropRestockRunResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createBrandingEventCancel**
```swift
    open class func createBrandingEventCancel(id: UUID, reasonRequest: ReasonRequest, completion: @escaping (_ data: CreateBrandingEventCancelResponse?, _ error: Error?) -> Void)
```

Cancel a published event with the reason attendees see.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let reasonRequest = ReasonRequest(reason: "reason_example") // ReasonRequest | 

// Cancel a published event with the reason attendees see.
BrandingAPI.createBrandingEventCancel(id: id, reasonRequest: reasonRequest) { (response, error) in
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
 **reasonRequest** | **ReasonRequest** |  | 

### Return type

**CreateBrandingEventCancelResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createBrandingEventCheckIn**
```swift
    open class func createBrandingEventCheckIn(id: UUID, createBrandingEventCheckInRequest: CreateBrandingEventCheckInRequest, completion: @escaping (_ data: CreateBrandingEventCheckInResponse?, _ error: Error?) -> Void)
```

Check a ticket in at the door by its QR token.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let createBrandingEventCheckInRequest = CreateBrandingEventCheckInRequest(qrToken: "qrToken_example") // CreateBrandingEventCheckInRequest | 

// Check a ticket in at the door by its QR token.
BrandingAPI.createBrandingEventCheckIn(id: id, createBrandingEventCheckInRequest: createBrandingEventCheckInRequest) { (response, error) in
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
 **createBrandingEventCheckInRequest** | **CreateBrandingEventCheckInRequest** |  | 

### Return type

**CreateBrandingEventCheckInResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createBrandingEventMessage**
```swift
    open class func createBrandingEventMessage(id: UUID, createBrandingEventMessageRequest: CreateBrandingEventMessageRequest, completion: @escaping (_ data: CreateBrandingEventMessageResponse?, _ error: Error?) -> Void)
```

Message the event's attendees: all, going, or ticketed.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let createBrandingEventMessageRequest = CreateBrandingEventMessageRequest(body: "body_example", audience: "audience_example") // CreateBrandingEventMessageRequest | 

// Message the event's attendees: all, going, or ticketed.
BrandingAPI.createBrandingEventMessage(id: id, createBrandingEventMessageRequest: createBrandingEventMessageRequest) { (response, error) in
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
 **createBrandingEventMessageRequest** | **CreateBrandingEventMessageRequest** |  | 

### Return type

**CreateBrandingEventMessageResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deleteBrandingDrop**
```swift
    open class func deleteBrandingDrop(id: UUID, completion: @escaping (_ data: DeleteBrandingDropResponse?, _ error: Error?) -> Void)
```

Delete a draft, or cancel a scheduled drop. A live drop is ended with the end control.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// Delete a draft, or cancel a scheduled drop. A live drop is ended with the end control.
BrandingAPI.deleteBrandingDrop(id: id) { (response, error) in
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

**DeleteBrandingDropResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getBrandingBrand**
```swift
    open class func getBrandingBrand(completion: @escaping (_ data: GetBrandingBrandResponse?, _ error: Error?) -> Void)
```

Your brand profile (approved brand partners).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Your brand profile (approved brand partners).
BrandingAPI.getBrandingBrand() { (response, error) in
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

**GetBrandingBrandResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getBrandingBrandTerm**
```swift
    open class func getBrandingBrandTerm(completion: @escaping (_ data: GetBrandingBrandTermResponse?, _ error: Error?) -> Void)
```

Your partner terms (fee, drops per month, units per drop, self-publish, pre-bids, promotion tier), this month's drop usage and the terms history.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Your partner terms (fee, drops per month, units per drop, self-publish, pre-bids, promotion tier), this month's drop usage and the terms history.
BrandingAPI.getBrandingBrandTerm() { (response, error) in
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

**GetBrandingBrandTermResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getBrandingBusinessVerification**
```swift
    open class func getBrandingBusinessVerification(completion: @escaping (_ data: GetBrandingBusinessVerificationResponse?, _ error: Error?) -> Void)
```

Whether your Stripe account is a verified business (company, EIN/tax id verified, payouts on), with reasons and the page to fix it.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Whether your Stripe account is a verified business (company, EIN/tax id verified, payouts on), with reasons and the page to fix it.
BrandingAPI.getBrandingBusinessVerification() { (response, error) in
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

**GetBrandingBusinessVerificationResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getBrandingDrop**
```swift
    open class func getBrandingDrop(id: UUID, completion: @escaping (_ data: GetBrandingDropResponse?, _ error: Error?) -> Void)
```

One of your drops.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// One of your drops.
BrandingAPI.getBrandingDrop(id: id) { (response, error) in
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

**GetBrandingDropResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getBrandingEvent**
```swift
    open class func getBrandingEvent(scope: Scope_getBrandingEvent? = nil, completion: @escaping (_ data: GetBrandingEventResponse?, _ error: Error?) -> Void)
```

Your events: upcoming grouped by date (today, this_week, later), or past.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let scope = "scope_example" // String |  (optional)

// Your events: upcoming grouped by date (today, this_week, later), or past.
BrandingAPI.getBrandingEvent(scope: scope) { (response, error) in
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
 **scope** | **String** |  | [optional] 

### Return type

**GetBrandingEventResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getBrandingSetting**
```swift
    open class func getBrandingSetting(completion: @escaping (_ data: GetBrandingSettingResponse?, _ error: Error?) -> Void)
```

The store’s Branding defaults new drops start from: timezone, notifyFollowers, botQueue, botCaptcha, cartHoldMinutes, leftovers.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// The store’s Branding defaults new drops start from: timezone, notifyFollowers, botQueue, botCaptcha, cartHoldMinutes, leftovers.
BrandingAPI.getBrandingSetting() { (response, error) in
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

**GetBrandingSettingResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listBrandingBrandSellerSearch**
```swift
    open class func listBrandingBrandSellerSearch(q: String? = nil, completion: @escaping (_ data: ListBrandingBrandSellerSearchResponse?, _ error: Error?) -> Void)
```

Find a store to authorise by its name or slug (?q=, at least 2 characters).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let q = "q_example" // String |  (optional)

// Find a store to authorise by its name or slug (?q=, at least 2 characters).
BrandingAPI.listBrandingBrandSellerSearch(q: q) { (response, error) in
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

### Return type

**ListBrandingBrandSellerSearchResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listBrandingBrandSellers**
```swift
    open class func listBrandingBrandSellers(completion: @escaping (_ data: ListBrandingBrandSellersResponse?, _ error: Error?) -> Void)
```

Your authorised sellers (approved brand partners), each with its store name and status.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Your authorised sellers (approved brand partners), each with its store name and status.
BrandingAPI.listBrandingBrandSellers() { (response, error) in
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

**ListBrandingBrandSellersResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listBrandingDropBuyers**
```swift
    open class func listBrandingDropBuyers(id: UUID, completion: @escaping (_ data: ListBrandingDropBuyersResponse?, _ error: Error?) -> Void)
```

A drop's buyers: public username, units claimed, order id and when, oldest first.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// A drop's buyers: public username, units claimed, order id and when, oldest first.
BrandingAPI.listBrandingDropBuyers(id: id) { (response, error) in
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

**ListBrandingDropBuyersResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listBrandingDropVaultFulfilment**
```swift
    open class func listBrandingDropVaultFulfilment(id: UUID, completion: @escaping (_ data: ListLiveStreamVaultFulfilmentResponse?, _ error: Error?) -> Void)
```

A vault-held drop's sales the Crossly vault ships, oldest first: each order, whether the vault is shipping it (vault_ships), waits for its ship fee (awaiting_payment) or shipped it, with the tracking.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// A vault-held drop's sales the Crossly vault ships, oldest first: each order, whether the vault is shipping it (vault_ships), waits for its ship fee (awaiting_payment) or shipped it, with the tracking.
BrandingAPI.listBrandingDropVaultFulfilment(id: id) { (response, error) in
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

**ListLiveStreamVaultFulfilmentResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listBrandingDrops**
```swift
    open class func listBrandingDrops(scope: Scope_listBrandingDrops? = nil, limit: Double? = nil, cursor: String? = nil, completion: @escaping (_ data: ListBrandingDropsResponse?, _ error: Error?) -> Void)
```

Your drops, newest first, with config, waves, counts (entries, holding, sold, buyers) and phase. ?scope=upcoming|live|past|drafts|all.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let scope = "scope_example" // String |  (optional)
let limit = 987 // Double |  (optional)
let cursor = "cursor_example" // String |  (optional)

// Your drops, newest first, with config, waves, counts (entries, holding, sold, buyers) and phase. ?scope=upcoming|live|past|drafts|all.
BrandingAPI.listBrandingDrops(scope: scope, limit: limit, cursor: cursor) { (response, error) in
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
 **scope** | **String** |  | [optional] 
 **limit** | **Double** |  | [optional] 
 **cursor** | **String** |  | [optional] 

### Return type

**ListBrandingDropsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateBrandingBrand**
```swift
    open class func updateBrandingBrand(completion: @escaping (_ data: GetBrandingBrandResponse?, _ error: Error?) -> Void)
```

Edit your brand profile: logoUrl, bannerUrl, story, links.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Edit your brand profile: logoUrl, bannerUrl, story, links.
BrandingAPI.updateBrandingBrand() { (response, error) in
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

**GetBrandingBrandResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateBrandingBrandSeller**
```swift
    open class func updateBrandingBrandSeller(updateBrandingBrandSellerRequest: UpdateBrandingBrandSellerRequest, completion: @escaping (_ data: UpdateBrandingBrandSellerResponse?, _ error: Error?) -> Void)
```

Authorise a seller to sell your brand, or revoke them: { sellerUserId, status: active|revoked, note? }.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let updateBrandingBrandSellerRequest = UpdateBrandingBrandSellerRequest(sellerUserId: "sellerUserId_example", status: "status_example", note: "note_example") // UpdateBrandingBrandSellerRequest | 

// Authorise a seller to sell your brand, or revoke them: { sellerUserId, status: active|revoked, note? }.
BrandingAPI.updateBrandingBrandSeller(updateBrandingBrandSellerRequest: updateBrandingBrandSellerRequest) { (response, error) in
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
 **updateBrandingBrandSellerRequest** | **UpdateBrandingBrandSellerRequest** |  | 

### Return type

**UpdateBrandingBrandSellerResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateBrandingDrop**
```swift
    open class func updateBrandingDrop(id: UUID, updateBrandingDropRequest: UpdateBrandingDropRequest, completion: @escaping (_ data: CreateBrandingDropResponse?, _ error: Error?) -> Void)
```

Edit a drop that is not live yet. A published drop refuses rule problems (400 drop_config_problems).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let updateBrandingDropRequest = UpdateBrandingDropRequest(name: "name_example", description: "description_example", coverImageUrl: "coverImageUrl_example", config: "TODO") // UpdateBrandingDropRequest | 

// Edit a drop that is not live yet. A published drop refuses rule problems (400 drop_config_problems).
BrandingAPI.updateBrandingDrop(id: id, updateBrandingDropRequest: updateBrandingDropRequest) { (response, error) in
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
 **updateBrandingDropRequest** | **UpdateBrandingDropRequest** |  | 

### Return type

**CreateBrandingDropResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateBrandingEventSetting**
```swift
    open class func updateBrandingEventSetting(id: UUID, updateBrandingEventSettingRequest: UpdateBrandingEventSettingRequest, completion: @escaping (_ data: UpdateBrandingEventSettingResponse?, _ error: Error?) -> Void)
```

Save an event's full settings (where, access, reminders, check-in, recording, linked drops) and ticket tiers.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let updateBrandingEventSettingRequest = UpdateBrandingEventSettingRequest(config: "TODO", tiers: ["TODO"]) // UpdateBrandingEventSettingRequest | 

// Save an event's full settings (where, access, reminders, check-in, recording, linked drops) and ticket tiers.
BrandingAPI.updateBrandingEventSetting(id: id, updateBrandingEventSettingRequest: updateBrandingEventSettingRequest) { (response, error) in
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
 **updateBrandingEventSettingRequest** | **UpdateBrandingEventSettingRequest** |  | 

### Return type

**UpdateBrandingEventSettingResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateBrandingSetting**
```swift
    open class func updateBrandingSetting(updateBrandingSettingRequest: UpdateBrandingSettingRequest? = nil, completion: @escaping (_ data: GetBrandingSettingResponse?, _ error: Error?) -> Void)
```

Change the store’s Branding defaults (any subset of the fields).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let updateBrandingSettingRequest = UpdateBrandingSettingRequest(timezone: "timezone_example", notifyFollowers: false, botQueue: false, botCaptcha: false, cartHoldMinutes: 123, leftovers: "leftovers_example") // UpdateBrandingSettingRequest |  (optional)

// Change the store’s Branding defaults (any subset of the fields).
BrandingAPI.updateBrandingSetting(updateBrandingSettingRequest: updateBrandingSettingRequest) { (response, error) in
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
 **updateBrandingSettingRequest** | **UpdateBrandingSettingRequest** |  | [optional] 

### Return type

**GetBrandingSettingResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

