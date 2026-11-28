# PolicyPresetsAPI

All URIs are relative to *https://crossly.net/api*

Method | HTTP request | Description
------------- | ------------- | -------------
[**createGeoLocationCheck**](PolicyPresetsAPI.md#creategeolocationcheck) | **POST** /v1/geo/location-check | Check whether a shipping policy ships to an address.
[**createPolicyPreset**](PolicyPresetsAPI.md#createpolicypreset) | **POST** /v1/policy-presets | Create a return / shipping / payment / pricing policy preset.
[**createPolicyPresetDuplicate**](PolicyPresetsAPI.md#createpolicypresetduplicate) | **POST** /v1/policy-presets/{id}/duplicate | Copy a policy preset (\&quot;&lt;name&gt; (copy)\&quot;, never the default; a pricing copy applies nowhere yet).
[**deletePolicyPreset**](PolicyPresetsAPI.md#deletepolicypreset) | **DELETE** /v1/policy-presets/{id} | Delete a policy preset. Listings that used it switch to the default preset of its kind.
[**getPolicy**](PolicyPresetsAPI.md#getpolicy) | **GET** /v1/policies | The store&#39;s shipping / return / payment policy presets by kind, with each kind&#39;s default (X-Storefront-Id, else the default store).
[**getPolicyGeneral**](PolicyPresetsAPI.md#getpolicygeneral) | **GET** /v1/policies/general | Settings that fit no policy kind: vacation mode (schedule, scope, message, auto-actions).
[**getPolicyPreset**](PolicyPresetsAPI.md#getpolicypreset) | **GET** /v1/policy-presets/{id} | One policy: its fields, how many listings use it, where it applies per platform account (use this policy / the marketplace&#39;s own setting / default for that marketplace) with what each marketplace receives, and its history.
[**listPolicyPresetAccounts**](PolicyPresetsAPI.md#listpolicypresetaccounts) | **GET** /v1/policy-presets/accounts | The connected platform accounts a policy can apply to (\&quot;Where this applies\&quot;).
[**listPolicyPresets**](PolicyPresetsAPI.md#listpolicypresets) | **GET** /v1/policy-presets | List the seller&#39;s return / shipping / payment / pricing policy presets (no kind &#x3D; the three listing kinds). meta.migrationNotices lists defaults the policy migration demoted (kind still has no default).
[**updatePolicyGeneral**](PolicyPresetsAPI.md#updatepolicygeneral) | **PUT** /v1/policies/general | Save vacation mode: on now or scheduled, everywhere or chosen accounts, message, auto-actions.
[**updatePolicyPreset**](PolicyPresetsAPI.md#updatepolicypreset) | **PATCH** /v1/policy-presets/{id} | Update a policy preset.
[**updatePolicyPresetApplication**](PolicyPresetsAPI.md#updatepolicypresetapplication) | **PUT** /v1/policy-presets/{id}/applications | Replace where a policy applies: per platform account, push (use this policy), marketplace (the marketplace&#39;s own setting, optionally an eBay business policy id) or off (pricing), and isDefault (default for that marketplace).


# **createGeoLocationCheck**
```swift
    open class func createGeoLocationCheck(createGeoLocationCheckRequest: CreateGeoLocationCheckRequest, completion: @escaping (_ data: CreateGeoLocationCheckResponse?, _ error: Error?) -> Void)
```

Check whether a shipping policy ships to an address.

Pass an unsaved `policy` draft or a `presetId` (neither = your default shipping policy), an `address`, and optionally `consolidateVia` (a ship-together hub). Returns `ships`, and when it does not: `reason`, `stage` (buyer | hub), `message` and the deciding `rule`. `partial` means a fuller address (state, ZIP) could change the answer. A draft that is not a valid shipping policy is a 422; a presetId that is not yours is a 404.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createGeoLocationCheckRequest = CreateGeoLocationCheckRequest(address: CreateGeoLocationCheckRequestAddress(country: "country_example", state: "state_example", zip: "zip_example", street1: "street1_example", street2: "street2_example"), presetId: "presetId_example", policy: "TODO", consolidateVia: nil) // CreateGeoLocationCheckRequest | 

// Check whether a shipping policy ships to an address.
PolicyPresetsAPI.createGeoLocationCheck(createGeoLocationCheckRequest: createGeoLocationCheckRequest) { (response, error) in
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
 **createGeoLocationCheckRequest** | **CreateGeoLocationCheckRequest** |  | 

### Return type

**CreateGeoLocationCheckResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createPolicyPreset**
```swift
    open class func createPolicyPreset(createPolicyPresetRequest: CreatePolicyPresetRequest, completion: @escaping (_ data: CreatePolicyPresetResponse?, _ error: Error?) -> Void)
```

Create a return / shipping / payment / pricing policy preset.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createPolicyPresetRequest = CreatePolicyPresetRequest(kind: "kind_example", name: "name_example", policy: "TODO", isDefault: false) // CreatePolicyPresetRequest | 

// Create a return / shipping / payment / pricing policy preset.
PolicyPresetsAPI.createPolicyPreset(createPolicyPresetRequest: createPolicyPresetRequest) { (response, error) in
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
 **createPolicyPresetRequest** | **CreatePolicyPresetRequest** |  | 

### Return type

**CreatePolicyPresetResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createPolicyPresetDuplicate**
```swift
    open class func createPolicyPresetDuplicate(id: UUID, completion: @escaping (_ data: ListPolicyPresetsItem?, _ error: Error?) -> Void)
```

Copy a policy preset (\"<name> (copy)\", never the default; a pricing copy applies nowhere yet).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// Copy a policy preset (\"<name> (copy)\", never the default; a pricing copy applies nowhere yet).
PolicyPresetsAPI.createPolicyPresetDuplicate(id: id) { (response, error) in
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

**ListPolicyPresetsItem**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deletePolicyPreset**
```swift
    open class func deletePolicyPreset(id: UUID, completion: @escaping (_ data: DeletePolicyPresetResponse?, _ error: Error?) -> Void)
```

Delete a policy preset. Listings that used it switch to the default preset of its kind.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// Delete a policy preset. Listings that used it switch to the default preset of its kind.
PolicyPresetsAPI.deletePolicyPreset(id: id) { (response, error) in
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

**DeletePolicyPresetResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getPolicy**
```swift
    open class func getPolicy(completion: @escaping (_ data: GetPolicyResponse?, _ error: Error?) -> Void)
```

The store's shipping / return / payment policy presets by kind, with each kind's default (X-Storefront-Id, else the default store).

Pass a preset `id` as `policies.shippingPresetId` / `returnPresetId` / `paymentPresetId` on POST or PATCH /v1/listings (null = the marketplace's own default). A kind you omit uses `defaultPresetId`.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// The store's shipping / return / payment policy presets by kind, with each kind's default (X-Storefront-Id, else the default store).
PolicyPresetsAPI.getPolicy() { (response, error) in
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

**GetPolicyResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getPolicyGeneral**
```swift
    open class func getPolicyGeneral(completion: @escaping (_ data: GetPolicyGeneralResponse?, _ error: Error?) -> Void)
```

Settings that fit no policy kind: vacation mode (schedule, scope, message, auto-actions).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Settings that fit no policy kind: vacation mode (schedule, scope, message, auto-actions).
PolicyPresetsAPI.getPolicyGeneral() { (response, error) in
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

**GetPolicyGeneralResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getPolicyPreset**
```swift
    open class func getPolicyPreset(id: UUID, completion: @escaping (_ data: GetPolicyPresetResponse?, _ error: Error?) -> Void)
```

One policy: its fields, how many listings use it, where it applies per platform account (use this policy / the marketplace's own setting / default for that marketplace) with what each marketplace receives, and its history.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// One policy: its fields, how many listings use it, where it applies per platform account (use this policy / the marketplace's own setting / default for that marketplace) with what each marketplace receives, and its history.
PolicyPresetsAPI.getPolicyPreset(id: id) { (response, error) in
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

**GetPolicyPresetResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listPolicyPresetAccounts**
```swift
    open class func listPolicyPresetAccounts(completion: @escaping (_ data: ListPolicyPresetAccountsResponse?, _ error: Error?) -> Void)
```

The connected platform accounts a policy can apply to (\"Where this applies\").

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// The connected platform accounts a policy can apply to (\"Where this applies\").
PolicyPresetsAPI.listPolicyPresetAccounts() { (response, error) in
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

**ListPolicyPresetAccountsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listPolicyPresets**
```swift
    open class func listPolicyPresets(kind: Kind_listPolicyPresets? = nil, completion: @escaping (_ data: ListPolicyPresetsResponse?, _ error: Error?) -> Void)
```

List the seller's return / shipping / payment / pricing policy presets (no kind = the three listing kinds). meta.migrationNotices lists defaults the policy migration demoted (kind still has no default).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let kind = "kind_example" // String |  (optional)

// List the seller's return / shipping / payment / pricing policy presets (no kind = the three listing kinds). meta.migrationNotices lists defaults the policy migration demoted (kind still has no default).
PolicyPresetsAPI.listPolicyPresets(kind: kind) { (response, error) in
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
 **kind** | **String** |  | [optional] 

### Return type

**ListPolicyPresetsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updatePolicyGeneral**
```swift
    open class func updatePolicyGeneral(updatePolicyGeneralRequest: UpdatePolicyGeneralRequest, completion: @escaping (_ data: UpdatePolicyGeneralResponse?, _ error: Error?) -> Void)
```

Save vacation mode: on now or scheduled, everywhere or chosen accounts, message, auto-actions.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let updatePolicyGeneralRequest = UpdatePolicyGeneralRequest(vacation: UpdatePolicyGeneralRequestVacation(enabled: false, message: "message_example", startsAt: "startsAt_example", endsAt: "endsAt_example", scope: "scope_example", accounts: [GetPolicyGeneralResponseVacationAccounts(platform: "platform_example", accountSlot: 123)], actions: UpdatePolicyGeneralRequestVacationActions(closeShop: false, pauseAutomations: false, autoReply: false, pushToMarketplaces: false))) // UpdatePolicyGeneralRequest | 

// Save vacation mode: on now or scheduled, everywhere or chosen accounts, message, auto-actions.
PolicyPresetsAPI.updatePolicyGeneral(updatePolicyGeneralRequest: updatePolicyGeneralRequest) { (response, error) in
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
 **updatePolicyGeneralRequest** | **UpdatePolicyGeneralRequest** |  | 

### Return type

**UpdatePolicyGeneralResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updatePolicyPreset**
```swift
    open class func updatePolicyPreset(id: UUID, updatePolicyPresetRequest: UpdatePolicyPresetRequest, completion: @escaping (_ data: CreatePolicyPresetResponse?, _ error: Error?) -> Void)
```

Update a policy preset.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let updatePolicyPresetRequest = UpdatePolicyPresetRequest(name: "name_example", policy: "TODO", isDefault: false) // UpdatePolicyPresetRequest | 

// Update a policy preset.
PolicyPresetsAPI.updatePolicyPreset(id: id, updatePolicyPresetRequest: updatePolicyPresetRequest) { (response, error) in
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
 **updatePolicyPresetRequest** | **UpdatePolicyPresetRequest** |  | 

### Return type

**CreatePolicyPresetResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updatePolicyPresetApplication**
```swift
    open class func updatePolicyPresetApplication(id: UUID, updatePolicyPresetApplicationRequest: UpdatePolicyPresetApplicationRequest, completion: @escaping (_ data: UpdatePolicyPresetApplicationResponse?, _ error: Error?) -> Void)
```

Replace where a policy applies: per platform account, push (use this policy), marketplace (the marketplace's own setting, optionally an eBay business policy id) or off (pricing), and isDefault (default for that marketplace).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let updatePolicyPresetApplicationRequest = UpdatePolicyPresetApplicationRequest(applications: [UpdatePolicyPresetApplicationRequestApplications(platform: "platform_example", mode: "mode_example", accountSlot: 123, connectionId: "connectionId_example", isDefault: false, marketplacePolicyId: "marketplacePolicyId_example", marketplacePolicyName: "marketplacePolicyName_example")]) // UpdatePolicyPresetApplicationRequest | 

// Replace where a policy applies: per platform account, push (use this policy), marketplace (the marketplace's own setting, optionally an eBay business policy id) or off (pricing), and isDefault (default for that marketplace).
PolicyPresetsAPI.updatePolicyPresetApplication(id: id, updatePolicyPresetApplicationRequest: updatePolicyPresetApplicationRequest) { (response, error) in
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
 **updatePolicyPresetApplicationRequest** | **UpdatePolicyPresetApplicationRequest** |  | 

### Return type

**UpdatePolicyPresetApplicationResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

