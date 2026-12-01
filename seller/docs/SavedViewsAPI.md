# SavedViewsAPI

All URIs are relative to *https://crossly.net/api*

Method | HTTP request | Description
------------- | ------------- | -------------
[**createSavedView**](SavedViewsAPI.md#createsavedview) | **POST** /v1/saved-views | Create a saved view in the store (private or shared, optionally pinned).
[**deleteSavedView**](SavedViewsAPI.md#deletesavedview) | **DELETE** /v1/saved-views/{id} | Delete a saved view.
[**listSavedViews**](SavedViewsAPI.md#listsavedviews) | **GET** /v1/saved-views | List the seller&#39;s saved views in the store (private ones of the caller + the store&#39;s shared ones).
[**updateSavedView**](SavedViewsAPI.md#updatesavedview) | **PATCH** /v1/saved-views/{id} | Update a saved view, or set it as your default.


# **createSavedView**
```swift
    open class func createSavedView(createSavedViewRequest: CreateSavedViewRequest, completion: @escaping (_ data: ListSavedViewsItem?, _ error: Error?) -> Void)
```

Create a saved view in the store (private or shared, optionally pinned).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createSavedViewRequest = CreateSavedViewRequest(resource: "resource_example", name: "name_example", filters: "TODO", viewMode: "viewMode_example", layout: CreateSavedViewRequestLayout(columns: ["columns_example"], photo: false, density: "density_example", mobileMeta: [CreateSavedViewRequestLayoutMobileMetaItem()]), isDefault: false, visibility: "visibility_example", pinned: false) // CreateSavedViewRequest | 

// Create a saved view in the store (private or shared, optionally pinned).
SavedViewsAPI.createSavedView(createSavedViewRequest: createSavedViewRequest) { (response, error) in
    guard error == nil else {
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
 **createSavedViewRequest** | **CreateSavedViewRequest** |  | 

### Return type

**ListSavedViewsItem**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deleteSavedView**
```swift
    open class func deleteSavedView(id: UUID, completion: @escaping (_ data: OkResponse?, _ error: Error?) -> Void)
```

Delete a saved view.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// Delete a saved view.
SavedViewsAPI.deleteSavedView(id: id) { (response, error) in
    guard error == nil else {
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

# **listSavedViews**
```swift
    open class func listSavedViews(resource: String? = nil, completion: @escaping (_ data: ListSavedViewsResponse?, _ error: Error?) -> Void)
```

List the seller's saved views in the store (private ones of the caller + the store's shared ones).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let resource = "resource_example" // String |  (optional)

// List the seller's saved views in the store (private ones of the caller + the store's shared ones).
SavedViewsAPI.listSavedViews(resource: resource) { (response, error) in
    guard error == nil else {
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
 **resource** | **String** |  | [optional] 

### Return type

**ListSavedViewsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateSavedView**
```swift
    open class func updateSavedView(id: UUID, updateSavedViewRequest: UpdateSavedViewRequest, completion: @escaping (_ data: ListSavedViewsItem?, _ error: Error?) -> Void)
```

Update a saved view, or set it as your default.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let updateSavedViewRequest = UpdateSavedViewRequest(name: "name_example", filters: "TODO", viewMode: "viewMode_example", layout: CreateSavedViewRequestLayout(columns: ["columns_example"], photo: false, density: "density_example", mobileMeta: [CreateSavedViewRequestLayoutMobileMetaItem()]), isDefault: false, visibility: "visibility_example", pinned: false, sortOrder: 123) // UpdateSavedViewRequest | 

// Update a saved view, or set it as your default.
SavedViewsAPI.updateSavedView(id: id, updateSavedViewRequest: updateSavedViewRequest) { (response, error) in
    guard error == nil else {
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
 **updateSavedViewRequest** | **UpdateSavedViewRequest** |  | 

### Return type

**ListSavedViewsItem**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

