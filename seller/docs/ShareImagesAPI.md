# ShareImagesAPI

All URIs are relative to *https://crossly.net/api*

Method | HTTP request | Description
------------- | ------------- | -------------
[**getShareImageDrop**](ShareImagesAPI.md#getshareimagedrop) | **GET** /v1/share-images/drops/{id} | The share card (og:image) of one of yours: { kind, imageUrl, pageUrl, bucket, title, description }. The image changes only when its state bucket does (progress in tenths, tier reached, time left, sold out).
[**getShareImageEvent**](ShareImagesAPI.md#getshareimageevent) | **GET** /v1/share-images/events/{slug} | The share card (og:image) of one of yours: { kind, imageUrl, pageUrl, bucket, title, description }. The image changes only when its state bucket does (progress in tenths, tier reached, time left, sold out).
[**getShareImageGroupBuy**](ShareImagesAPI.md#getshareimagegroupbuy) | **GET** /v1/share-images/group-buys/{id} | The share card (og:image) of one of yours: { kind, imageUrl, pageUrl, bucket, title, description }. The image changes only when its state bucket does (progress in tenths, tier reached, time left, sold out).
[**getShareImageLiveShow**](ShareImagesAPI.md#getshareimageliveshow) | **GET** /v1/share-images/live-shows/{id} | The share card (og:image) of one of yours: { kind, imageUrl, pageUrl, bucket, title, description }. The image changes only when its state bucket does (progress in tenths, tier reached, time left, sold out).


# **getShareImageDrop**
```swift
    open class func getShareImageDrop(id: String, completion: @escaping (_ data: ShareImageResponse?, _ error: Error?) -> Void)
```

The share card (og:image) of one of yours: { kind, imageUrl, pageUrl, bucket, title, description }. The image changes only when its state bucket does (progress in tenths, tier reached, time left, sold out).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// The share card (og:image) of one of yours: { kind, imageUrl, pageUrl, bucket, title, description }. The image changes only when its state bucket does (progress in tenths, tier reached, time left, sold out).
ShareImagesAPI.getShareImageDrop(id: id) { (response, error) in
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

**ShareImageResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getShareImageEvent**
```swift
    open class func getShareImageEvent(slug: String, completion: @escaping (_ data: ShareImageResponse?, _ error: Error?) -> Void)
```

The share card (og:image) of one of yours: { kind, imageUrl, pageUrl, bucket, title, description }. The image changes only when its state bucket does (progress in tenths, tier reached, time left, sold out).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let slug = "slug_example" // String | 

// The share card (og:image) of one of yours: { kind, imageUrl, pageUrl, bucket, title, description }. The image changes only when its state bucket does (progress in tenths, tier reached, time left, sold out).
ShareImagesAPI.getShareImageEvent(slug: slug) { (response, error) in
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
 **slug** | **String** |  | 

### Return type

**ShareImageResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getShareImageGroupBuy**
```swift
    open class func getShareImageGroupBuy(id: String, completion: @escaping (_ data: ShareImageResponse?, _ error: Error?) -> Void)
```

The share card (og:image) of one of yours: { kind, imageUrl, pageUrl, bucket, title, description }. The image changes only when its state bucket does (progress in tenths, tier reached, time left, sold out).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// The share card (og:image) of one of yours: { kind, imageUrl, pageUrl, bucket, title, description }. The image changes only when its state bucket does (progress in tenths, tier reached, time left, sold out).
ShareImagesAPI.getShareImageGroupBuy(id: id) { (response, error) in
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

**ShareImageResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getShareImageLiveShow**
```swift
    open class func getShareImageLiveShow(id: String, completion: @escaping (_ data: ShareImageResponse?, _ error: Error?) -> Void)
```

The share card (og:image) of one of yours: { kind, imageUrl, pageUrl, bucket, title, description }. The image changes only when its state bucket does (progress in tenths, tier reached, time left, sold out).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// The share card (og:image) of one of yours: { kind, imageUrl, pageUrl, bucket, title, description }. The image changes only when its state bucket does (progress in tenths, tier reached, time left, sold out).
ShareImagesAPI.getShareImageLiveShow(id: id) { (response, error) in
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

**ShareImageResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

