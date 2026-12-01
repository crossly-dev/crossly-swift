# SkuPresetsAPI

All URIs are relative to *https://crossly.net/api*

Method | HTTP request | Description
------------- | ------------- | -------------
[**createSkuPreset**](SkuPresetsAPI.md#createskupreset) | **POST** /v1/sku-presets | Create a named SKU preset in the store (optionally the default).
[**createSkuPresetPreview**](SkuPresetsAPI.md#createskupresetpreview) | **POST** /v1/sku-presets/preview | Generate a SKU from a saved preset (presetId) or an unsaved template, for the given listing fields (or a sample listing when fields is omitted). Nothing is written.
[**deleteSkuPreset**](SkuPresetsAPI.md#deleteskupreset) | **DELETE** /v1/sku-presets/{id} | Delete a SKU preset of the store.
[**getSkuPreset**](SkuPresetsAPI.md#getskupreset) | **GET** /v1/sku-presets/{id} | Get one SKU preset of the store.
[**listSkuPresets**](SkuPresetsAPI.md#listskupresets) | **GET** /v1/sku-presets | List the store&#39;s SKU presets, which one is the default, and the template new listings auto-fill their SKU from (meta.autoFill).
[**updateSkuPreset**](SkuPresetsAPI.md#updateskupreset) | **PATCH** /v1/sku-presets/{id} | Rename a SKU preset, change its template, or make it the store&#39;s default.
[**updateSkuPresetDefault**](SkuPresetsAPI.md#updateskupresetdefault) | **PUT** /v1/sku-presets/default | Choose the store&#39;s default SKU preset, which auto-fills the SKU of new listings created without one. presetId null clears it (manual SKUs).


# **createSkuPreset**
```swift
    open class func createSkuPreset(createSkuPresetRequest: CreateSkuPresetRequest, completion: @escaping (_ data: ListSkuPresetsItem?, _ error: Error?) -> Void)
```

Create a named SKU preset in the store (optionally the default).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createSkuPresetRequest = CreateSkuPresetRequest(name: "name_example", template: "template_example", isDefault: false) // CreateSkuPresetRequest | 

// Create a named SKU preset in the store (optionally the default).
SkuPresetsAPI.createSkuPreset(createSkuPresetRequest: createSkuPresetRequest) { (response, error) in
    guard error == nil else {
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
 **createSkuPresetRequest** | **CreateSkuPresetRequest** |  | 

### Return type

**ListSkuPresetsItem**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createSkuPresetPreview**
```swift
    open class func createSkuPresetPreview(createSkuPresetPreviewRequest: CreateSkuPresetPreviewRequest, completion: @escaping (_ data: CreateSkuPresetPreviewResponse?, _ error: Error?) -> Void)
```

Generate a SKU from a saved preset (presetId) or an unsaved template, for the given listing fields (or a sample listing when fields is omitted). Nothing is written.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createSkuPresetPreviewRequest = CreateSkuPresetPreviewRequest(presetId: "presetId_example", template: "template_example", fields: CreateSkuPresetPreviewRequestFields(itemName: "itemName_example", brand: "brand_example", category: "category_example", condition: "condition_example", color: "color_example", size: "size_example", price: "TODO", source: "source_example", locationCode: "locationCode_example")) // CreateSkuPresetPreviewRequest | 

// Generate a SKU from a saved preset (presetId) or an unsaved template, for the given listing fields (or a sample listing when fields is omitted). Nothing is written.
SkuPresetsAPI.createSkuPresetPreview(createSkuPresetPreviewRequest: createSkuPresetPreviewRequest) { (response, error) in
    guard error == nil else {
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
 **createSkuPresetPreviewRequest** | **CreateSkuPresetPreviewRequest** |  | 

### Return type

**CreateSkuPresetPreviewResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deleteSkuPreset**
```swift
    open class func deleteSkuPreset(id: UUID, completion: @escaping (_ data: DeleteSkuPresetResponse?, _ error: Error?) -> Void)
```

Delete a SKU preset of the store.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// Delete a SKU preset of the store.
SkuPresetsAPI.deleteSkuPreset(id: id) { (response, error) in
    guard error == nil else {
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

**DeleteSkuPresetResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getSkuPreset**
```swift
    open class func getSkuPreset(id: UUID, completion: @escaping (_ data: ListSkuPresetsItem?, _ error: Error?) -> Void)
```

Get one SKU preset of the store.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// Get one SKU preset of the store.
SkuPresetsAPI.getSkuPreset(id: id) { (response, error) in
    guard error == nil else {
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

**ListSkuPresetsItem**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listSkuPresets**
```swift
    open class func listSkuPresets(completion: @escaping (_ data: ListSkuPresetsResponse?, _ error: Error?) -> Void)
```

List the store's SKU presets, which one is the default, and the template new listings auto-fill their SKU from (meta.autoFill).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// List the store's SKU presets, which one is the default, and the template new listings auto-fill their SKU from (meta.autoFill).
SkuPresetsAPI.listSkuPresets() { (response, error) in
    guard error == nil else {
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

**ListSkuPresetsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateSkuPreset**
```swift
    open class func updateSkuPreset(id: UUID, updateSkuPresetRequest: UpdateSkuPresetRequest, completion: @escaping (_ data: ListSkuPresetsItem?, _ error: Error?) -> Void)
```

Rename a SKU preset, change its template, or make it the store's default.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let updateSkuPresetRequest = UpdateSkuPresetRequest(name: "name_example", template: "template_example", isDefault: false) // UpdateSkuPresetRequest | 

// Rename a SKU preset, change its template, or make it the store's default.
SkuPresetsAPI.updateSkuPreset(id: id, updateSkuPresetRequest: updateSkuPresetRequest) { (response, error) in
    guard error == nil else {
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
 **updateSkuPresetRequest** | **UpdateSkuPresetRequest** |  | 

### Return type

**ListSkuPresetsItem**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateSkuPresetDefault**
```swift
    open class func updateSkuPresetDefault(updateSkuPresetDefaultRequest: UpdateSkuPresetDefaultRequest, completion: @escaping (_ data: UpdateSkuPresetDefaultResponse?, _ error: Error?) -> Void)
```

Choose the store's default SKU preset, which auto-fills the SKU of new listings created without one. presetId null clears it (manual SKUs).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let updateSkuPresetDefaultRequest = UpdateSkuPresetDefaultRequest(presetId: "presetId_example") // UpdateSkuPresetDefaultRequest | 

// Choose the store's default SKU preset, which auto-fills the SKU of new listings created without one. presetId null clears it (manual SKUs).
SkuPresetsAPI.updateSkuPresetDefault(updateSkuPresetDefaultRequest: updateSkuPresetDefaultRequest) { (response, error) in
    guard error == nil else {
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
 **updateSkuPresetDefaultRequest** | **UpdateSkuPresetDefaultRequest** |  | 

### Return type

**UpdateSkuPresetDefaultResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

