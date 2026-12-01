# WorldsGalleryAPI

All URIs are relative to *https://crossly.net/api*

Method | HTTP request | Description
------------- | ------------- | -------------
[**createWorldExperienceGallery**](WorldsGalleryAPI.md#createworldexperiencegallery) | **POST** /v1/worlds/experiences/{experienceId}/gallery | Add an uploaded screenshot or video (your own upload&#39;s publicUrl; a video may carry a poster image). Images are scanned at once; every item waits for a person and shows on the game&#39;s page once approved.
[**createWorldExperienceGalleryUploadUrl**](WorldsGalleryAPI.md#createworldexperiencegalleryuploadurl) | **POST** /v1/worlds/experiences/{experienceId}/gallery/upload-url | A presigned upload for a gallery screenshot (JPEG/PNG/WebP/GIF, ≤ 10 MB) or video (MP4/QuickTime/WebM): PUT the file to uploadUrl with the same Content-Type and exact Content-Length, then add publicUrl to the gallery.
[**deleteWorldExperienceGallery**](WorldsGalleryAPI.md#deleteworldexperiencegallery) | **DELETE** /v1/worlds/experiences/{experienceId}/gallery/{mediaId} | Take an item off the game&#39;s page now.
[**getWorldExperienceGallery**](WorldsGalleryAPI.md#getworldexperiencegallery) | **GET** /v1/worlds/experiences/{experienceId}/gallery | The game&#39;s gallery: every screenshot and video with its review state (pending / approved / rejected with the reviewer&#39;s note), position and caption, plus the limits.
[**updateWorldExperienceGallery**](WorldsGalleryAPI.md#updateworldexperiencegallery) | **PATCH** /v1/worlds/experiences/{experienceId}/gallery/{mediaId} | Change an item&#39;s caption (filtered; an approved item with a new caption goes back to review).
[**updateWorldExperienceGalleryOrder**](WorldsGalleryAPI.md#updateworldexperiencegalleryorder) | **PUT** /v1/worlds/experiences/{experienceId}/gallery/order | Set the order on the game&#39;s page: the ids you list first, the rest after in their current order.
[**updateWorldExperienceGalleryRole**](WorldsGalleryAPI.md#updateworldexperiencegalleryrole) | **PUT** /v1/worlds/experiences/{experienceId}/gallery/{mediaId}/role | Make an item the game&#39;s icon or thumbnail (an image), its trailer (a video), or put it back in the gallery. The previous holder of that role goes back to the gallery.
[**updateWorldExperienceGalleryTrailerUrl**](WorldsGalleryAPI.md#updateworldexperiencegallerytrailerurl) | **PUT** /v1/worlds/experiences/{experienceId}/gallery/trailer-url | Set the game&#39;s trailer to a YouTube or Vimeo video link (https; youtube.com, youtu.be, vimeo.com, player.vimeo.com only; any other host is 400 trailer_host_not_allowed). It waits for a person like any gallery item; the current trailer goes back to the gallery (an uploaded clip) or off the page (a link).


# **createWorldExperienceGallery**
```swift
    open class func createWorldExperienceGallery(experienceId: String, createWorldExperienceGalleryRequest: CreateWorldExperienceGalleryRequest? = nil, completion: @escaping (_ data: WorldExperienceGalleryResponse?, _ error: Error?) -> Void)
```

Add an uploaded screenshot or video (your own upload's publicUrl; a video may carry a poster image). Images are scanned at once; every item waits for a person and shows on the game's page once approved.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let experienceId = "experienceId_example" // String | 
let createWorldExperienceGalleryRequest = CreateWorldExperienceGalleryRequest(kind: "kind_example", url: "url_example", posterUrl: "posterUrl_example", caption: "caption_example", role: "role_example") // CreateWorldExperienceGalleryRequest |  (optional)

// Add an uploaded screenshot or video (your own upload's publicUrl; a video may carry a poster image). Images are scanned at once; every item waits for a person and shows on the game's page once approved.
WorldsGalleryAPI.createWorldExperienceGallery(experienceId: experienceId, createWorldExperienceGalleryRequest: createWorldExperienceGalleryRequest) { (response, error) in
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
 **experienceId** | **String** |  | 
 **createWorldExperienceGalleryRequest** | **CreateWorldExperienceGalleryRequest** |  | [optional] 

### Return type

**WorldExperienceGalleryResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createWorldExperienceGalleryUploadUrl**
```swift
    open class func createWorldExperienceGalleryUploadUrl(experienceId: String, createWorldExperienceGalleryUploadUrlRequest: CreateWorldExperienceGalleryUploadUrlRequest? = nil, completion: @escaping (_ data: CreateWorldExperienceGalleryUploadUrlResponse?, _ error: Error?) -> Void)
```

A presigned upload for a gallery screenshot (JPEG/PNG/WebP/GIF, ≤ 10 MB) or video (MP4/QuickTime/WebM): PUT the file to uploadUrl with the same Content-Type and exact Content-Length, then add publicUrl to the gallery.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let experienceId = "experienceId_example" // String | 
let createWorldExperienceGalleryUploadUrlRequest = CreateWorldExperienceGalleryUploadUrlRequest(kind: "kind_example", fileName: "fileName_example", contentType: "contentType_example", contentLength: 123) // CreateWorldExperienceGalleryUploadUrlRequest |  (optional)

// A presigned upload for a gallery screenshot (JPEG/PNG/WebP/GIF, ≤ 10 MB) or video (MP4/QuickTime/WebM): PUT the file to uploadUrl with the same Content-Type and exact Content-Length, then add publicUrl to the gallery.
WorldsGalleryAPI.createWorldExperienceGalleryUploadUrl(experienceId: experienceId, createWorldExperienceGalleryUploadUrlRequest: createWorldExperienceGalleryUploadUrlRequest) { (response, error) in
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
 **experienceId** | **String** |  | 
 **createWorldExperienceGalleryUploadUrlRequest** | **CreateWorldExperienceGalleryUploadUrlRequest** |  | [optional] 

### Return type

**CreateWorldExperienceGalleryUploadUrlResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deleteWorldExperienceGallery**
```swift
    open class func deleteWorldExperienceGallery(experienceId: String, mediaId: String, completion: @escaping (_ data: DeleteSpatialSceneGrantResponse?, _ error: Error?) -> Void)
```

Take an item off the game's page now.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let experienceId = "experienceId_example" // String | 
let mediaId = "mediaId_example" // String | 

// Take an item off the game's page now.
WorldsGalleryAPI.deleteWorldExperienceGallery(experienceId: experienceId, mediaId: mediaId) { (response, error) in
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
 **experienceId** | **String** |  | 
 **mediaId** | **String** |  | 

### Return type

**DeleteSpatialSceneGrantResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getWorldExperienceGallery**
```swift
    open class func getWorldExperienceGallery(experienceId: String, completion: @escaping (_ data: GetWorldExperienceGalleryResponse?, _ error: Error?) -> Void)
```

The game's gallery: every screenshot and video with its review state (pending / approved / rejected with the reviewer's note), position and caption, plus the limits.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let experienceId = "experienceId_example" // String | 

// The game's gallery: every screenshot and video with its review state (pending / approved / rejected with the reviewer's note), position and caption, plus the limits.
WorldsGalleryAPI.getWorldExperienceGallery(experienceId: experienceId) { (response, error) in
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
 **experienceId** | **String** |  | 

### Return type

**GetWorldExperienceGalleryResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateWorldExperienceGallery**
```swift
    open class func updateWorldExperienceGallery(experienceId: String, mediaId: String, updateWorldExperienceGalleryRequest: UpdateWorldExperienceGalleryRequest? = nil, completion: @escaping (_ data: WorldExperienceGalleryResponse?, _ error: Error?) -> Void)
```

Change an item's caption (filtered; an approved item with a new caption goes back to review).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let experienceId = "experienceId_example" // String | 
let mediaId = "mediaId_example" // String | 
let updateWorldExperienceGalleryRequest = UpdateWorldExperienceGalleryRequest(caption: "caption_example") // UpdateWorldExperienceGalleryRequest |  (optional)

// Change an item's caption (filtered; an approved item with a new caption goes back to review).
WorldsGalleryAPI.updateWorldExperienceGallery(experienceId: experienceId, mediaId: mediaId, updateWorldExperienceGalleryRequest: updateWorldExperienceGalleryRequest) { (response, error) in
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
 **experienceId** | **String** |  | 
 **mediaId** | **String** |  | 
 **updateWorldExperienceGalleryRequest** | **UpdateWorldExperienceGalleryRequest** |  | [optional] 

### Return type

**WorldExperienceGalleryResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateWorldExperienceGalleryOrder**
```swift
    open class func updateWorldExperienceGalleryOrder(experienceId: String, createSaleBulkDeleteRequest: CreateSaleBulkDeleteRequest? = nil, completion: @escaping (_ data: UpdateWorldExperienceGalleryRoleResponse?, _ error: Error?) -> Void)
```

Set the order on the game's page: the ids you list first, the rest after in their current order.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let experienceId = "experienceId_example" // String | 
let createSaleBulkDeleteRequest = CreateSaleBulkDeleteRequest(ids: ["ids_example"]) // CreateSaleBulkDeleteRequest |  (optional)

// Set the order on the game's page: the ids you list first, the rest after in their current order.
WorldsGalleryAPI.updateWorldExperienceGalleryOrder(experienceId: experienceId, createSaleBulkDeleteRequest: createSaleBulkDeleteRequest) { (response, error) in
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
 **experienceId** | **String** |  | 
 **createSaleBulkDeleteRequest** | **CreateSaleBulkDeleteRequest** |  | [optional] 

### Return type

**UpdateWorldExperienceGalleryRoleResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateWorldExperienceGalleryRole**
```swift
    open class func updateWorldExperienceGalleryRole(experienceId: String, mediaId: String, updateWorldExperienceGalleryRoleRequest: UpdateWorldExperienceGalleryRoleRequest? = nil, completion: @escaping (_ data: UpdateWorldExperienceGalleryRoleResponse?, _ error: Error?) -> Void)
```

Make an item the game's icon or thumbnail (an image), its trailer (a video), or put it back in the gallery. The previous holder of that role goes back to the gallery.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let experienceId = "experienceId_example" // String | 
let mediaId = "mediaId_example" // String | 
let updateWorldExperienceGalleryRoleRequest = UpdateWorldExperienceGalleryRoleRequest(role: "role_example") // UpdateWorldExperienceGalleryRoleRequest |  (optional)

// Make an item the game's icon or thumbnail (an image), its trailer (a video), or put it back in the gallery. The previous holder of that role goes back to the gallery.
WorldsGalleryAPI.updateWorldExperienceGalleryRole(experienceId: experienceId, mediaId: mediaId, updateWorldExperienceGalleryRoleRequest: updateWorldExperienceGalleryRoleRequest) { (response, error) in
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
 **experienceId** | **String** |  | 
 **mediaId** | **String** |  | 
 **updateWorldExperienceGalleryRoleRequest** | **UpdateWorldExperienceGalleryRoleRequest** |  | [optional] 

### Return type

**UpdateWorldExperienceGalleryRoleResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateWorldExperienceGalleryTrailerUrl**
```swift
    open class func updateWorldExperienceGalleryTrailerUrl(experienceId: String, updateWorldExperienceGalleryTrailerUrlRequest: UpdateWorldExperienceGalleryTrailerUrlRequest? = nil, completion: @escaping (_ data: WorldExperienceGalleryResponse?, _ error: Error?) -> Void)
```

Set the game's trailer to a YouTube or Vimeo video link (https; youtube.com, youtu.be, vimeo.com, player.vimeo.com only; any other host is 400 trailer_host_not_allowed). It waits for a person like any gallery item; the current trailer goes back to the gallery (an uploaded clip) or off the page (a link).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let experienceId = "experienceId_example" // String | 
let updateWorldExperienceGalleryTrailerUrlRequest = UpdateWorldExperienceGalleryTrailerUrlRequest(url: "url_example") // UpdateWorldExperienceGalleryTrailerUrlRequest |  (optional)

// Set the game's trailer to a YouTube or Vimeo video link (https; youtube.com, youtu.be, vimeo.com, player.vimeo.com only; any other host is 400 trailer_host_not_allowed). It waits for a person like any gallery item; the current trailer goes back to the gallery (an uploaded clip) or off the page (a link).
WorldsGalleryAPI.updateWorldExperienceGalleryTrailerUrl(experienceId: experienceId, updateWorldExperienceGalleryTrailerUrlRequest: updateWorldExperienceGalleryTrailerUrlRequest) { (response, error) in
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
 **experienceId** | **String** |  | 
 **updateWorldExperienceGalleryTrailerUrlRequest** | **UpdateWorldExperienceGalleryTrailerUrlRequest** |  | [optional] 

### Return type

**WorldExperienceGalleryResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

