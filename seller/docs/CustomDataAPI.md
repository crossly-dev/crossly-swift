# CustomDataAPI

All URIs are relative to *https://crossly.net/api*

Method | HTTP request | Description
------------- | ------------- | -------------
[**createCustomChannel**](CustomDataAPI.md#createcustomchannel) | **POST** /v1/custom-channels | Add a custom channel to the store: name, an optional chip colour (#rrggbb) and an optional URL template with {sku} / {listing_id} that pre-fills each listing’s link there.
[**createCustomField**](CustomDataAPI.md#createcustomfield) | **POST** /v1/custom-fields | Add a custom listing field to the store: key (lowercase, e.g. lot_number; fixed once made), label, type (text, number, select, date), the choices of a select, and whether the listings grid shows it.
[**deleteCustomChannel**](CustomDataAPI.md#deletecustomchannel) | **DELETE** /v1/custom-channels/{id} | Remove a custom channel. Listings’ live and ended rows on it go; sold rows stay as sale history.
[**deleteCustomField**](CustomDataAPI.md#deletecustomfield) | **DELETE** /v1/custom-fields/{id} | Remove a custom field and every listing’s value of it.
[**getCustomChannel**](CustomDataAPI.md#getcustomchannel) | **GET** /v1/custom-channels/{id} | Get one custom channel of the store.
[**getCustomField**](CustomDataAPI.md#getcustomfield) | **GET** /v1/custom-fields/{id} | Get one custom listing field of the store.
[**getListingCustomData**](CustomDataAPI.md#getlistingcustomdata) | **GET** /v1/listings/{id}/custom-data | A listing&#39;s custom data: its status on each of its store&#39;s custom channels (null &#x3D; not on it) and its custom field values by key.
[**listCustomChannels**](CustomDataAPI.md#listcustomchannels) | **GET** /v1/custom-channels | List the store&#39;s custom channels: marketplaces Crossly has no integration for (Amazon, a consignment shop) whose listing status the seller sets by hand. Each carries its &#x60;custom:&lt;id&gt;&#x60; platform key.
[**listCustomFields**](CustomDataAPI.md#listcustomfields) | **GET** /v1/custom-fields | List the store&#39;s custom listing fields in form order: key (the &#x60;cf&#x60; filter and CSV column name), label, type (text, number, select, date), the choices of a select and whether the listings grid shows it.
[**updateCustomChannel**](CustomDataAPI.md#updatecustomchannel) | **PATCH** /v1/custom-channels/{id} | Rename a custom channel or change its colour or URL template.
[**updateCustomField**](CustomDataAPI.md#updatecustomfield) | **PATCH** /v1/custom-fields/{id} | Change a custom field’s label, choices (a removed choice is cleared from listings), grid column or order.
[**updateListingCustomChannel**](CustomDataAPI.md#updatelistingcustomchannel) | **PUT** /v1/listings/{id}/custom-channels/{channelId} | Mark a listing listed, sold or ended on a custom channel, with its link and price there. The first sold records a manual sale of one unit, which ends the item on every other marketplace.
[**updateListingCustomField**](CustomDataAPI.md#updatelistingcustomfield) | **PUT** /v1/listings/{id}/custom-fields | Set a listing&#39;s custom field values by key; null or an empty string clears one. Keys not sent are kept.


# **createCustomChannel**
```swift
    open class func createCustomChannel(completion: @escaping (_ data: CustomChannelResponse?, _ error: Error?) -> Void)
```

Add a custom channel to the store: name, an optional chip colour (#rrggbb) and an optional URL template with {sku} / {listing_id} that pre-fills each listing’s link there.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Add a custom channel to the store: name, an optional chip colour (#rrggbb) and an optional URL template with {sku} / {listing_id} that pre-fills each listing’s link there.
CustomDataAPI.createCustomChannel() { (response, error) in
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

**CustomChannelResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createCustomField**
```swift
    open class func createCustomField(completion: @escaping (_ data: CustomFieldResponse?, _ error: Error?) -> Void)
```

Add a custom listing field to the store: key (lowercase, e.g. lot_number; fixed once made), label, type (text, number, select, date), the choices of a select, and whether the listings grid shows it.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Add a custom listing field to the store: key (lowercase, e.g. lot_number; fixed once made), label, type (text, number, select, date), the choices of a select, and whether the listings grid shows it.
CustomDataAPI.createCustomField() { (response, error) in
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

**CustomFieldResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deleteCustomChannel**
```swift
    open class func deleteCustomChannel(id: UUID, completion: @escaping (_ data: DeleteCustomChannelResponse?, _ error: Error?) -> Void)
```

Remove a custom channel. Listings’ live and ended rows on it go; sold rows stay as sale history.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// Remove a custom channel. Listings’ live and ended rows on it go; sold rows stay as sale history.
CustomDataAPI.deleteCustomChannel(id: id) { (response, error) in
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

**DeleteCustomChannelResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deleteCustomField**
```swift
    open class func deleteCustomField(id: UUID, completion: @escaping (_ data: DeleteCustomFieldResponse?, _ error: Error?) -> Void)
```

Remove a custom field and every listing’s value of it.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// Remove a custom field and every listing’s value of it.
CustomDataAPI.deleteCustomField(id: id) { (response, error) in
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

**DeleteCustomFieldResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getCustomChannel**
```swift
    open class func getCustomChannel(id: UUID, completion: @escaping (_ data: CustomChannelResponse?, _ error: Error?) -> Void)
```

Get one custom channel of the store.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// Get one custom channel of the store.
CustomDataAPI.getCustomChannel(id: id) { (response, error) in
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

**CustomChannelResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getCustomField**
```swift
    open class func getCustomField(id: UUID, completion: @escaping (_ data: CustomFieldResponse?, _ error: Error?) -> Void)
```

Get one custom listing field of the store.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// Get one custom listing field of the store.
CustomDataAPI.getCustomField(id: id) { (response, error) in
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

**CustomFieldResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getListingCustomData**
```swift
    open class func getListingCustomData(id: UUID, completion: @escaping (_ data: GetListingCustomDataResponse?, _ error: Error?) -> Void)
```

A listing's custom data: its status on each of its store's custom channels (null = not on it) and its custom field values by key.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// A listing's custom data: its status on each of its store's custom channels (null = not on it) and its custom field values by key.
CustomDataAPI.getListingCustomData(id: id) { (response, error) in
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

**GetListingCustomDataResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listCustomChannels**
```swift
    open class func listCustomChannels(completion: @escaping (_ data: ListCustomChannelsResponse?, _ error: Error?) -> Void)
```

List the store's custom channels: marketplaces Crossly has no integration for (Amazon, a consignment shop) whose listing status the seller sets by hand. Each carries its `custom:<id>` platform key.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// List the store's custom channels: marketplaces Crossly has no integration for (Amazon, a consignment shop) whose listing status the seller sets by hand. Each carries its `custom:<id>` platform key.
CustomDataAPI.listCustomChannels() { (response, error) in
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

**ListCustomChannelsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listCustomFields**
```swift
    open class func listCustomFields(completion: @escaping (_ data: ListCustomFieldsResponse?, _ error: Error?) -> Void)
```

List the store's custom listing fields in form order: key (the `cf` filter and CSV column name), label, type (text, number, select, date), the choices of a select and whether the listings grid shows it.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// List the store's custom listing fields in form order: key (the `cf` filter and CSV column name), label, type (text, number, select, date), the choices of a select and whether the listings grid shows it.
CustomDataAPI.listCustomFields() { (response, error) in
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

**ListCustomFieldsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateCustomChannel**
```swift
    open class func updateCustomChannel(id: UUID, completion: @escaping (_ data: CustomChannelResponse?, _ error: Error?) -> Void)
```

Rename a custom channel or change its colour or URL template.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// Rename a custom channel or change its colour or URL template.
CustomDataAPI.updateCustomChannel(id: id) { (response, error) in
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

**CustomChannelResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateCustomField**
```swift
    open class func updateCustomField(id: UUID, completion: @escaping (_ data: CustomFieldResponse?, _ error: Error?) -> Void)
```

Change a custom field’s label, choices (a removed choice is cleared from listings), grid column or order.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// Change a custom field’s label, choices (a removed choice is cleared from listings), grid column or order.
CustomDataAPI.updateCustomField(id: id) { (response, error) in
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

**CustomFieldResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateListingCustomChannel**
```swift
    open class func updateListingCustomChannel(id: UUID, channelId: UUID, completion: @escaping (_ data: UpdateListingCustomChannelResponse?, _ error: Error?) -> Void)
```

Mark a listing listed, sold or ended on a custom channel, with its link and price there. The first sold records a manual sale of one unit, which ends the item on every other marketplace.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let channelId = 987 // UUID | 

// Mark a listing listed, sold or ended on a custom channel, with its link and price there. The first sold records a manual sale of one unit, which ends the item on every other marketplace.
CustomDataAPI.updateListingCustomChannel(id: id, channelId: channelId) { (response, error) in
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
 **channelId** | **UUID** |  | 

### Return type

**UpdateListingCustomChannelResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateListingCustomField**
```swift
    open class func updateListingCustomField(id: UUID, completion: @escaping (_ data: GetListingCustomDataResponse?, _ error: Error?) -> Void)
```

Set a listing's custom field values by key; null or an empty string clears one. Keys not sent are kept.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// Set a listing's custom field values by key; null or an empty string clears one. Keys not sent are kept.
CustomDataAPI.updateListingCustomField(id: id) { (response, error) in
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

**GetListingCustomDataResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

