# StoreSettingsAPI

All URIs are relative to *https://crossly.net/api*

Method | HTTP request | Description
------------- | ------------- | -------------
[**createStoreSettingCopy**](StoreSettingsAPI.md#createstoresettingcopy) | **POST** /v1/store-settings/copy | Copy settings (policies, shipping, listing defaults, product feeds, …) from one of your stores to others.
[**createStoreSettingImport**](StoreSettingsAPI.md#createstoresettingimport) | **POST** /v1/store-settings/import | Import a settings file (from the export) into one of your stores.
[**createStoreSettingImportPreview**](StoreSettingsAPI.md#createstoresettingimportpreview) | **POST** /v1/store-settings/import/preview | Preview importing a settings file into one of your stores: per group, rows to add, overwrite, skip and remove.
[**getStoreSettingCopyPreview**](StoreSettingsAPI.md#getstoresettingcopypreview) | **GET** /v1/store-settings/copy/preview | Preview copying settings from one of your stores to others: per store and group, rows to add, overwrite, skip and remove.
[**getStoreSettingExport**](StoreSettingsAPI.md#getstoresettingexport) | **GET** /v1/store-settings/export | Export one of your stores’ settings (policies, shipping, listing defaults, product feeds, …) as a JSON file.


# **createStoreSettingCopy**
```swift
    open class func createStoreSettingCopy(createStoreSettingCopyRequest: CreateStoreSettingCopyRequest, completion: @escaping (_ data: CreateStoreSettingCopyResponse?, _ error: Error?) -> Void)
```

Copy settings (policies, shipping, listing defaults, product feeds, …) from one of your stores to others.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createStoreSettingCopyRequest = CreateStoreSettingCopyRequest(fromStorefrontId: 123, toStorefrontIds: [123], families: "TODO", mode: "mode_example") // CreateStoreSettingCopyRequest | 

// Copy settings (policies, shipping, listing defaults, product feeds, …) from one of your stores to others.
StoreSettingsAPI.createStoreSettingCopy(createStoreSettingCopyRequest: createStoreSettingCopyRequest) { (response, error) in
    guard error == nil else {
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
 **createStoreSettingCopyRequest** | **CreateStoreSettingCopyRequest** |  | 

### Return type

**CreateStoreSettingCopyResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createStoreSettingImport**
```swift
    open class func createStoreSettingImport(createStoreSettingImportRequest: CreateStoreSettingImportRequest, completion: @escaping (_ data: CreateStoreSettingImportResponse?, _ error: Error?) -> Void)
```

Import a settings file (from the export) into one of your stores.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createStoreSettingImportRequest = CreateStoreSettingImportRequest(storefrontId: 123, document: CreateStoreSettingImportRequestDocument(format: "format_example", version: 123, exportedAt: "exportedAt_example", store: CreateStoreSettingImportRequestDocumentStore(name: "name_example"), families: "TODO"), families: "TODO", mode: "mode_example") // CreateStoreSettingImportRequest | 

// Import a settings file (from the export) into one of your stores.
StoreSettingsAPI.createStoreSettingImport(createStoreSettingImportRequest: createStoreSettingImportRequest) { (response, error) in
    guard error == nil else {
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
 **createStoreSettingImportRequest** | **CreateStoreSettingImportRequest** |  | 

### Return type

**CreateStoreSettingImportResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createStoreSettingImportPreview**
```swift
    open class func createStoreSettingImportPreview(createStoreSettingImportRequest: CreateStoreSettingImportRequest, completion: @escaping (_ data: CreateStoreSettingImportResponse?, _ error: Error?) -> Void)
```

Preview importing a settings file into one of your stores: per group, rows to add, overwrite, skip and remove.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createStoreSettingImportRequest = CreateStoreSettingImportRequest(storefrontId: 123, document: CreateStoreSettingImportRequestDocument(format: "format_example", version: 123, exportedAt: "exportedAt_example", store: CreateStoreSettingImportRequestDocumentStore(name: "name_example"), families: "TODO"), families: "TODO", mode: "mode_example") // CreateStoreSettingImportRequest | 

// Preview importing a settings file into one of your stores: per group, rows to add, overwrite, skip and remove.
StoreSettingsAPI.createStoreSettingImportPreview(createStoreSettingImportRequest: createStoreSettingImportRequest) { (response, error) in
    guard error == nil else {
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
 **createStoreSettingImportRequest** | **CreateStoreSettingImportRequest** |  | 

### Return type

**CreateStoreSettingImportResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getStoreSettingCopyPreview**
```swift
    open class func getStoreSettingCopyPreview(fromStorefrontId: UUID, toStorefrontIds: String, families: String? = nil, mode: Mode_getStoreSettingCopyPreview? = nil, completion: @escaping (_ data: CreateStoreSettingCopyResponse?, _ error: Error?) -> Void)
```

Preview copying settings from one of your stores to others: per store and group, rows to add, overwrite, skip and remove.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let fromStorefrontId = 987 // UUID | 
let toStorefrontIds = "toStorefrontIds_example" // String | Target store ids, comma-separated (at most 50).
let families = "families_example" // String | Comma-separated groups, or 'all' (default). (optional)
let mode = "mode_example" // String |  (optional) (default to .merge)

// Preview copying settings from one of your stores to others: per store and group, rows to add, overwrite, skip and remove.
StoreSettingsAPI.getStoreSettingCopyPreview(fromStorefrontId: fromStorefrontId, toStorefrontIds: toStorefrontIds, families: families, mode: mode) { (response, error) in
    guard error == nil else {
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
 **fromStorefrontId** | **UUID** |  | 
 **toStorefrontIds** | **String** | Target store ids, comma-separated (at most 50). | 
 **families** | **String** | Comma-separated groups, or &#39;all&#39; (default). | [optional] 
 **mode** | **String** |  | [optional] [default to .merge]

### Return type

**CreateStoreSettingCopyResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getStoreSettingExport**
```swift
    open class func getStoreSettingExport(storefrontId: UUID, families: String? = nil, completion: @escaping (_ data: GetStoreSettingExportResponse?, _ error: Error?) -> Void)
```

Export one of your stores’ settings (policies, shipping, listing defaults, product feeds, …) as a JSON file.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let storefrontId = 987 // UUID | 
let families = "families_example" // String | Comma-separated groups, or 'all' (default). (optional)

// Export one of your stores’ settings (policies, shipping, listing defaults, product feeds, …) as a JSON file.
StoreSettingsAPI.getStoreSettingExport(storefrontId: storefrontId, families: families) { (response, error) in
    guard error == nil else {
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
 **storefrontId** | **UUID** |  | 
 **families** | **String** | Comma-separated groups, or &#39;all&#39; (default). | [optional] 

### Return type

**GetStoreSettingExportResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

