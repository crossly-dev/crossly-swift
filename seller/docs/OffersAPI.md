# OffersAPI

All URIs are relative to *https://crossly.net/api*

Method | HTTP request | Description
------------- | ------------- | -------------
[**createOfferRespond**](OffersAPI.md#createofferrespond) | **POST** /v1/offers/{id}/respond | Accept, decline, or counter a buyer offer on a Crossly marketplace listing. The response carries floorCents and floorSource (listing | item | break_even | null): your floor for that listing, null for a bundle.
[**createOfferRule**](OffersAPI.md#createofferrule) | **POST** /v1/offer-rules | Make offer rules for a marketplace.
[**createOfferRuleCopy**](OffersAPI.md#createofferrulecopy) | **POST** /v1/offer-rules/{id}/copy | Copy offer rules to other marketplaces.
[**deleteOfferRule**](OffersAPI.md#deleteofferrule) | **DELETE** /v1/offer-rules/{id} | Remove offer rules. Their past runs stay in the workflow history.
[**getListingOfferFloor**](OffersAPI.md#getlistingofferfloor) | **GET** /v1/listings/{id}/offer-floor | The lowest price an offer may be accepted or countered at for this listing on a platform: grossCents, origin (listing | item | break_even | null), text, and the same as floorCents + floorSource.
[**getOffer**](OffersAPI.md#getoffer) | **GET** /v1/offers | List buyer offers on your Crossly marketplace listings, including bundles.
[**getOfferRule**](OffersAPI.md#getofferrule) | **GET** /v1/offer-rules/{id} | One offer rule set.
[**listOfferRuleActivity**](OffersAPI.md#listofferruleactivity) | **GET** /v1/offer-rules/activity | What the offer rules did, newest first: one row per like or watch, with the offer sent or why it was skipped.
[**listOfferRules**](OffersAPI.md#listofferrules) | **GET** /v1/offer-rules | List offer rules: one rule set per marketplace with its price bands, exclusions, delay and follow-ups.
[**updateOfferRule**](OffersAPI.md#updateofferrule) | **PATCH** /v1/offer-rules/{id} | Change offer rules (name, the whole config) or turn them on / off with &#x60;active&#x60;.


# **createOfferRespond**
```swift
    open class func createOfferRespond(id: String, createOfferRespondRequest: CreateOfferRespondRequest, completion: @escaping (_ data: CreateOfferRespondResponse?, _ error: Error?) -> Void)
```

Accept, decline, or counter a buyer offer on a Crossly marketplace listing. The response carries floorCents and floorSource (listing | item | break_even | null): your floor for that listing, null for a bundle.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | Offer UUID.
let createOfferRespondRequest = CreateOfferRespondRequest(action: "action_example", counterCents: 123) // CreateOfferRespondRequest | 

// Accept, decline, or counter a buyer offer on a Crossly marketplace listing. The response carries floorCents and floorSource (listing | item | break_even | null): your floor for that listing, null for a bundle.
OffersAPI.createOfferRespond(id: id, createOfferRespondRequest: createOfferRespondRequest) { (response, error) in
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
 **id** | **String** | Offer UUID. | 
 **createOfferRespondRequest** | **CreateOfferRespondRequest** |  | 

### Return type

**CreateOfferRespondResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createOfferRule**
```swift
    open class func createOfferRule(createOfferRuleRequest: CreateOfferRuleRequest? = nil, completion: @escaping (_ data: CreateOfferRuleResponse?, _ error: Error?) -> Void)
```

Make offer rules for a marketplace.

Bands are price ranges in cents (`toCents` exclusive, null = unlimited on the last band) with a discount each; `basis` \"original\" prices the band and the offer off the listing's first recorded price. Every offer respects the seller's offer floor. 400 with the reason when bands overlap, a follow-up comes sooner than the marketplace allows or the total discount is too deep; 409 `offer_rule_set_exists` when the marketplace already has rules in this store; 402 at the plan's automation limit.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createOfferRuleRequest = CreateOfferRuleRequest(platform: "platform_example", config: CreateOfferRuleRequestConfig(bands: [CreateOfferRuleRequestConfigBands(fromCents: 123, toCents: 123, discountPercent: 123)], basis: "basis_example", exclusions: CreateOfferRuleRequestConfigExclusions(conditions: [CreateOfferRuleRequestConfigExclusionsConditionsItem()], categories: ["categories_example"], labels: ["labels_example"], listedWithinHours: 123, skuContains: ["skuContains_example"], titleContains: ["titleContains_example"]), delayMinutes: 123, followUps: [CreateOfferRuleRequestConfigFollowUps(afterHours: 123, extraPercent: 123)], shippingFree: false), name: "name_example", active: false) // CreateOfferRuleRequest |  (optional)

// Make offer rules for a marketplace.
OffersAPI.createOfferRule(createOfferRuleRequest: createOfferRuleRequest) { (response, error) in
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
 **createOfferRuleRequest** | **CreateOfferRuleRequest** |  | [optional] 

### Return type

**CreateOfferRuleResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createOfferRuleCopy**
```swift
    open class func createOfferRuleCopy(id: String, createOfferRuleCopyRequest: CreateOfferRuleCopyRequest? = nil, completion: @escaping (_ data: CreateOfferRuleCopyResponse?, _ error: Error?) -> Void)
```

Copy offer rules to other marketplaces.

Each platform reports `created` (new rules, off), `updated` (with overwrite), `exists`, `unsupported` or `invalid` (with the reason: e.g. a follow-up sooner than that marketplace allows).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let createOfferRuleCopyRequest = CreateOfferRuleCopyRequest(platforms: ["platforms_example"], overwrite: false) // CreateOfferRuleCopyRequest |  (optional)

// Copy offer rules to other marketplaces.
OffersAPI.createOfferRuleCopy(id: id, createOfferRuleCopyRequest: createOfferRuleCopyRequest) { (response, error) in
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
 **createOfferRuleCopyRequest** | **CreateOfferRuleCopyRequest** |  | [optional] 

### Return type

**CreateOfferRuleCopyResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deleteOfferRule**
```swift
    open class func deleteOfferRule(id: String, completion: @escaping (_ data: DeleteStoryResponse?, _ error: Error?) -> Void)
```

Remove offer rules. Their past runs stay in the workflow history.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Remove offer rules. Their past runs stay in the workflow history.
OffersAPI.deleteOfferRule(id: id) { (response, error) in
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

**DeleteStoryResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getListingOfferFloor**
```swift
    open class func getListingOfferFloor(platform: String, id: UUID, completion: @escaping (_ data: GetListingOfferFloorResponse?, _ error: Error?) -> Void)
```

The lowest price an offer may be accepted or countered at for this listing on a platform: grossCents, origin (listing | item | break_even | null), text, and the same as floorCents + floorSource.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let platform = "platform_example" // String | 
let id = 987 // UUID | 

// The lowest price an offer may be accepted or countered at for this listing on a platform: grossCents, origin (listing | item | break_even | null), text, and the same as floorCents + floorSource.
OffersAPI.getListingOfferFloor(platform: platform, id: id) { (response, error) in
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
 **platform** | **String** |  | 
 **id** | **UUID** |  | 

### Return type

**GetListingOfferFloorResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getOffer**
```swift
    open class func getOffer(status: Status_getOffer? = nil, limit: Int? = nil, completion: @escaping (_ data: GetOfferResponse?, _ error: Error?) -> Void)
```

List buyer offers on your Crossly marketplace listings, including bundles.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let status = "status_example" // String | Filter to one status. Omit for all. (optional)
let limit = 987 // Int |  (optional) (default to 50)

// List buyer offers on your Crossly marketplace listings, including bundles.
OffersAPI.getOffer(status: status, limit: limit) { (response, error) in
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
 **status** | **String** | Filter to one status. Omit for all. | [optional] 
 **limit** | **Int** |  | [optional] [default to 50]

### Return type

**GetOfferResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getOfferRule**
```swift
    open class func getOfferRule(id: String, completion: @escaping (_ data: GetOfferRuleResponse?, _ error: Error?) -> Void)
```

One offer rule set.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// One offer rule set.
OffersAPI.getOfferRule(id: id) { (response, error) in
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

**GetOfferRuleResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listOfferRuleActivity**
```swift
    open class func listOfferRuleActivity(ruleSetId: String? = nil, limit: Double? = nil, completion: @escaping (_ data: ListOfferRuleActivityResponse?, _ error: Error?) -> Void)
```

What the offer rules did, newest first: one row per like or watch, with the offer sent or why it was skipped.

`outcome` is sent, skipped, waiting or failed; `step` names the check that decided it and `reason` says why in plain words (an excluded condition, outside every band, under the floor, offered recently…).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let ruleSetId = "ruleSetId_example" // String |  (optional)
let limit = 987 // Double |  (optional)

// What the offer rules did, newest first: one row per like or watch, with the offer sent or why it was skipped.
OffersAPI.listOfferRuleActivity(ruleSetId: ruleSetId, limit: limit) { (response, error) in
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
 **ruleSetId** | **String** |  | [optional] 
 **limit** | **Double** |  | [optional] 

### Return type

**ListOfferRuleActivityResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listOfferRules**
```swift
    open class func listOfferRules(completion: @escaping (_ data: ListOfferRulesResponse?, _ error: Error?) -> Void)
```

List offer rules: one rule set per marketplace with its price bands, exclusions, delay and follow-ups.

`active` is the rule set's workflow switch. `meta.platforms` lists the marketplaces a rule set can be made for, who it offers to there (`likers` or `watchers`), the shortest follow-up gap and the deepest total discount.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// List offer rules: one rule set per marketplace with its price bands, exclusions, delay and follow-ups.
OffersAPI.listOfferRules() { (response, error) in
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

**ListOfferRulesResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateOfferRule**
```swift
    open class func updateOfferRule(id: String, updateOfferRuleRequest: UpdateOfferRuleRequest? = nil, completion: @escaping (_ data: CreateOfferRuleResponse?, _ error: Error?) -> Void)
```

Change offer rules (name, the whole config) or turn them on / off with `active`.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let updateOfferRuleRequest = UpdateOfferRuleRequest(name: "name_example", config: CreateOfferRuleRequestConfig(bands: [CreateOfferRuleRequestConfigBands(fromCents: 123, toCents: 123, discountPercent: 123)], basis: "basis_example", exclusions: CreateOfferRuleRequestConfigExclusions(conditions: [CreateOfferRuleRequestConfigExclusionsConditionsItem()], categories: ["categories_example"], labels: ["labels_example"], listedWithinHours: 123, skuContains: ["skuContains_example"], titleContains: ["titleContains_example"]), delayMinutes: 123, followUps: [CreateOfferRuleRequestConfigFollowUps(afterHours: 123, extraPercent: 123)], shippingFree: false), active: false) // UpdateOfferRuleRequest |  (optional)

// Change offer rules (name, the whole config) or turn them on / off with `active`.
OffersAPI.updateOfferRule(id: id, updateOfferRuleRequest: updateOfferRuleRequest) { (response, error) in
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
 **updateOfferRuleRequest** | **UpdateOfferRuleRequest** |  | [optional] 

### Return type

**CreateOfferRuleResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

