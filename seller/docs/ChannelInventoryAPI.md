# ChannelInventoryAPI

All URIs are relative to *https://crossly.net/api*

Method | HTTP request | Description
------------- | ------------- | -------------
[**deleteChannelAccountSetting**](ChannelInventoryAPI.md#deletechannelaccountsetting) | **DELETE** /v1/channel-accounts/{accountId}/settings | Reset a platform account&#39;s settings in the store to the defaults (no cap, no buffer, sync on, end on sell-out, republish automatically).
[**deleteChannelInventory**](ChannelInventoryAPI.md#deletechannelinventory) | **DELETE** /v1/channel-inventory/{platform}/{slot} | Deprecated alias of DELETE /api/v1/channel-accounts/:accountId/settings (removed next release).
[**getChannelAccountDefault**](ChannelInventoryAPI.md#getchannelaccountdefault) | **GET** /v1/channel-accounts/defaults | Get the store&#39;s channel defaults: stockPush (always | ask | never), what a manual stock edit does on every platform account without its own choice.
[**getChannelAccountSetting**](ChannelInventoryAPI.md#getchannelaccountsetting) | **GET** /v1/channel-accounts/{accountId}/settings | Get one platform account&#39;s inventory and restock settings in the store.
[**getChannelInventory**](ChannelInventoryAPI.md#getchannelinventory) | **GET** /v1/channel-inventory/{platform}/{slot} | Deprecated alias of GET /api/v1/channel-accounts/:accountId/settings (removed next release).
[**listChannelAccounts**](ChannelInventoryAPI.md#listchannelaccounts) | **GET** /v1/channel-accounts | List every platform account of the store with its inventory and restock settings.
[**listChannelInventory**](ChannelInventoryAPI.md#listchannelinventory) | **GET** /v1/channel-inventory | Deprecated alias of GET /api/v1/channel-accounts (removed next release).
[**updateChannelAccountDefault**](ChannelInventoryAPI.md#updatechannelaccountdefault) | **PUT** /v1/channel-accounts/defaults | Set the store&#39;s channel defaults: stockPush (always | ask | never), what a manual stock edit does on every platform account without its own choice.
[**updateChannelAccountSetting**](ChannelInventoryAPI.md#updatechannelaccountsetting) | **PUT** /v1/channel-accounts/{accountId}/settings | Set a platform account&#39;s quantity cap, buffer, sync toggle, out-of-stock action, exclusions, restock auto-republish and stockPush (always | ask | never; null &#x3D; the store default) in the store (merge write).
[**updateChannelInventory**](ChannelInventoryAPI.md#updatechannelinventory) | **PUT** /v1/channel-inventory/{platform}/{slot} | Deprecated alias of PUT /api/v1/channel-accounts/:accountId/settings (removed next release).


# **deleteChannelAccountSetting**
```swift
    open class func deleteChannelAccountSetting(accountId: UUID, completion: @escaping (_ data: ListChannelAccountsItem?, _ error: Error?) -> Void)
```

Reset a platform account's settings in the store to the defaults (no cap, no buffer, sync on, end on sell-out, republish automatically).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let accountId = 987 // UUID | 

// Reset a platform account's settings in the store to the defaults (no cap, no buffer, sync on, end on sell-out, republish automatically).
ChannelInventoryAPI.deleteChannelAccountSetting(accountId: accountId) { (response, error) in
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
 **accountId** | **UUID** |  | 

### Return type

**ListChannelAccountsItem**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deleteChannelInventory**
```swift
    open class func deleteChannelInventory(platform: String, slot: Int, completion: @escaping (_ data: ListChannelAccountsItem?, _ error: Error?) -> Void)
```

Deprecated alias of DELETE /api/v1/channel-accounts/:accountId/settings (removed next release).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let platform = "platform_example" // String | 
let slot = 987 // Int | 

// Deprecated alias of DELETE /api/v1/channel-accounts/:accountId/settings (removed next release).
ChannelInventoryAPI.deleteChannelInventory(platform: platform, slot: slot) { (response, error) in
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
 **slot** | **Int** |  | 

### Return type

**ListChannelAccountsItem**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getChannelAccountDefault**
```swift
    open class func getChannelAccountDefault(completion: @escaping (_ data: GetChannelAccountDefaultResponse?, _ error: Error?) -> Void)
```

Get the store's channel defaults: stockPush (always | ask | never), what a manual stock edit does on every platform account without its own choice.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Get the store's channel defaults: stockPush (always | ask | never), what a manual stock edit does on every platform account without its own choice.
ChannelInventoryAPI.getChannelAccountDefault() { (response, error) in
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

**GetChannelAccountDefaultResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getChannelAccountSetting**
```swift
    open class func getChannelAccountSetting(accountId: UUID, completion: @escaping (_ data: ListChannelAccountsItem?, _ error: Error?) -> Void)
```

Get one platform account's inventory and restock settings in the store.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let accountId = 987 // UUID | 

// Get one platform account's inventory and restock settings in the store.
ChannelInventoryAPI.getChannelAccountSetting(accountId: accountId) { (response, error) in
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
 **accountId** | **UUID** |  | 

### Return type

**ListChannelAccountsItem**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getChannelInventory**
```swift
    open class func getChannelInventory(platform: String, slot: Int, completion: @escaping (_ data: ListChannelAccountsItem?, _ error: Error?) -> Void)
```

Deprecated alias of GET /api/v1/channel-accounts/:accountId/settings (removed next release).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let platform = "platform_example" // String | 
let slot = 987 // Int | 

// Deprecated alias of GET /api/v1/channel-accounts/:accountId/settings (removed next release).
ChannelInventoryAPI.getChannelInventory(platform: platform, slot: slot) { (response, error) in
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
 **slot** | **Int** |  | 

### Return type

**ListChannelAccountsItem**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listChannelAccounts**
```swift
    open class func listChannelAccounts(completion: @escaping (_ data: ListChannelAccountsResponse?, _ error: Error?) -> Void)
```

List every platform account of the store with its inventory and restock settings.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// List every platform account of the store with its inventory and restock settings.
ChannelInventoryAPI.listChannelAccounts() { (response, error) in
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

**ListChannelAccountsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listChannelInventory**
```swift
    open class func listChannelInventory(completion: @escaping (_ data: ListChannelAccountsResponse?, _ error: Error?) -> Void)
```

Deprecated alias of GET /api/v1/channel-accounts (removed next release).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Deprecated alias of GET /api/v1/channel-accounts (removed next release).
ChannelInventoryAPI.listChannelInventory() { (response, error) in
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

**ListChannelAccountsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateChannelAccountDefault**
```swift
    open class func updateChannelAccountDefault(updateChannelAccountDefaultRequest: UpdateChannelAccountDefaultRequest, completion: @escaping (_ data: GetChannelAccountDefaultResponse?, _ error: Error?) -> Void)
```

Set the store's channel defaults: stockPush (always | ask | never), what a manual stock edit does on every platform account without its own choice.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let updateChannelAccountDefaultRequest = UpdateChannelAccountDefaultRequest(stockPush: "stockPush_example") // UpdateChannelAccountDefaultRequest | 

// Set the store's channel defaults: stockPush (always | ask | never), what a manual stock edit does on every platform account without its own choice.
ChannelInventoryAPI.updateChannelAccountDefault(updateChannelAccountDefaultRequest: updateChannelAccountDefaultRequest) { (response, error) in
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
 **updateChannelAccountDefaultRequest** | **UpdateChannelAccountDefaultRequest** |  | 

### Return type

**GetChannelAccountDefaultResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateChannelAccountSetting**
```swift
    open class func updateChannelAccountSetting(accountId: UUID, updateChannelInventoryRequest: UpdateChannelInventoryRequest, completion: @escaping (_ data: ListChannelAccountsItem?, _ error: Error?) -> Void)
```

Set a platform account's quantity cap, buffer, sync toggle, out-of-stock action, exclusions, restock auto-republish and stockPush (always | ask | never; null = the store default) in the store (merge write).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let accountId = 987 // UUID | 
let updateChannelInventoryRequest = UpdateChannelInventoryRequest(quantityCap: 123, quantityBuffer: 123, syncQuantity: false, outOfStockAction: "outOfStockAction_example", excludedListingIds: ["excludedListingIds_example"], excludedCategories: ["excludedCategories_example"], excludedSetIds: ["excludedSetIds_example"], autoRepublish: false, stockPush: "stockPush_example") // UpdateChannelInventoryRequest | 

// Set a platform account's quantity cap, buffer, sync toggle, out-of-stock action, exclusions, restock auto-republish and stockPush (always | ask | never; null = the store default) in the store (merge write).
ChannelInventoryAPI.updateChannelAccountSetting(accountId: accountId, updateChannelInventoryRequest: updateChannelInventoryRequest) { (response, error) in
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
 **accountId** | **UUID** |  | 
 **updateChannelInventoryRequest** | **UpdateChannelInventoryRequest** |  | 

### Return type

**ListChannelAccountsItem**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateChannelInventory**
```swift
    open class func updateChannelInventory(platform: String, slot: Int, updateChannelInventoryRequest: UpdateChannelInventoryRequest, completion: @escaping (_ data: ListChannelAccountsItem?, _ error: Error?) -> Void)
```

Deprecated alias of PUT /api/v1/channel-accounts/:accountId/settings (removed next release).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let platform = "platform_example" // String | 
let slot = 987 // Int | 
let updateChannelInventoryRequest = UpdateChannelInventoryRequest(quantityCap: 123, quantityBuffer: 123, syncQuantity: false, outOfStockAction: "outOfStockAction_example", excludedListingIds: ["excludedListingIds_example"], excludedCategories: ["excludedCategories_example"], excludedSetIds: ["excludedSetIds_example"], autoRepublish: false, stockPush: "stockPush_example") // UpdateChannelInventoryRequest | 

// Deprecated alias of PUT /api/v1/channel-accounts/:accountId/settings (removed next release).
ChannelInventoryAPI.updateChannelInventory(platform: platform, slot: slot, updateChannelInventoryRequest: updateChannelInventoryRequest) { (response, error) in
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
 **slot** | **Int** |  | 
 **updateChannelInventoryRequest** | **UpdateChannelInventoryRequest** |  | 

### Return type

**ListChannelAccountsItem**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

