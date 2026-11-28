# ProductFeedsAPI

All URIs are relative to *https://crossly.net/api*

Method | HTTP request | Description
------------- | ------------- | -------------
[**createProductFeed**](ProductFeedsAPI.md#createproductfeed) | **POST** /v1/product-feeds | Create a hosted product feed in the store for a channel. Returns its secret URL.
[**createProductFeedCopy**](ProductFeedsAPI.md#createproductfeedcopy) | **POST** /v1/product-feeds/{id}/copy | Copy the feed’s settings to other stores as new feeds, each with its own URL.
[**createProductFeedRefresh**](ProductFeedsAPI.md#createproductfeedrefresh) | **POST** /v1/product-feeds/{id}/refresh | Drop a scheduled feed’s stored copy so the next fetch builds it fresh.
[**createProductFeedRevokePrevious**](ProductFeedsAPI.md#createproductfeedrevokeprevious) | **POST** /v1/product-feeds/{id}/revoke-previous | End a rotation’s grace window now: the previous URL stops answering.
[**createProductFeedRotate**](ProductFeedsAPI.md#createproductfeedrotate) | **POST** /v1/product-feeds/{id}/rotate | Give the feed a new secret URL. The old URL keeps answering for graceHours (default: the feed’s setting; 0 &#x3D; stops at once).
[**deleteProductFeed**](ProductFeedsAPI.md#deleteproductfeed) | **DELETE** /v1/product-feeds/{id} | Delete a feed. Its URL stops answering immediately.
[**deleteProductFeedItem**](ProductFeedsAPI.md#deleteproductfeeditem) | **DELETE** /v1/product-feeds/{id}/items/{listingId} | Remove one listing’s override from this feed.
[**getProductFeed**](ProductFeedsAPI.md#getproductfeed) | **GET** /v1/product-feeds/{id} | One feed: its settings, URLs, store and domain, and when it was last fetched and by whom.
[**getProductFeedFetch**](ProductFeedsAPI.md#getproductfeedfetch) | **GET** /v1/product-feeds/{id}/fetches | Who fetched the feed and when (90 days): the channel, status, served from copy or live, item count, size.
[**getProductFeedIssue**](ProductFeedsAPI.md#getproductfeedissue) | **GET** /v1/product-feeds/{id}/issues | The feed’s flagged items one page at a time, by issue code and severity. Pass nextCursor back as after.
[**getProductFeedItem**](ProductFeedsAPI.md#getproductfeeditem) | **GET** /v1/product-feeds/{id}/items | The feed’s per-item overrides (title, GTIN, category, custom labels… for this feed only).
[**getProductFeedPreview**](ProductFeedsAPI.md#getproductfeedpreview) | **GET** /v1/product-feeds/{id}/preview | A page of the feed exactly as the channel reads it: every column per item, and the raw document text.
[**getProductFeedReport**](ProductFeedsAPI.md#getproductfeedreport) | **GET** /v1/product-feeds/{id}/report | Validate a feed: counts per issue, items with errors (held back) and warnings (sent, limited reach), sample items, store domain and currency.
[**listProductFeeds**](ProductFeedsAPI.md#listproductfeeds) | **GET** /v1/product-feeds | List the store’s hosted product feeds (Google, Meta, TikTok, Pinterest, Bing, Snapchat, RSS/Atom, JSON, CSV) with their URLs and last-fetch stats.
[**updateProductFeed**](ProductFeedsAPI.md#updateproductfeed) | **PATCH** /v1/product-feeds/{id} | Edit a feed: name, format, on/paused, which listings (filters), field mapping, currency and region, images, UTM, refresh schedule.
[**updateProductFeedItem**](ProductFeedsAPI.md#updateproductfeeditem) | **PUT** /v1/product-feeds/{id}/items/{listingId} | Set one listing’s override in this feed (the listing itself is unchanged). All fields empty removes it.


# **createProductFeed**
```swift
    open class func createProductFeed(createProductFeedRequest: CreateProductFeedRequest, completion: @escaping (_ data: ListProductFeedsItem?, _ error: Error?) -> Void)
```

Create a hosted product feed in the store for a channel. Returns its secret URL.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createProductFeedRequest = CreateProductFeedRequest(channel: "channel_example", name: "name_example", format: "format_example", enabled: false, filters: CreateProductFeedRequestFilters(includeCategories: ["includeCategories_example"], excludeCategories: ["excludeCategories_example"], includeBrands: ["includeBrands_example"], excludeBrands: ["excludeBrands_example"], includeTags: ["includeTags_example"], excludeTags: ["excludeTags_example"], includeListingIds: ["includeListingIds_example"], excludeListingIds: ["excludeListingIds_example"], minPrice: 123, maxPrice: 123, includeOutOfStock: false, minQuantity: 123, statuses: [CreateProductFeedRequestFiltersStatusesItem()], conditions: [CreateProductFeedRequestFiltersConditionsItem()], onPlatforms: ["onPlatforms_example"], notOnPlatforms: ["notOnPlatforms_example"], listedWithinDays: 123), settings: CreateProductFeedRequestSettings(fallbackBrand: "fallbackBrand_example", idPrefix: "idPrefix_example", fieldMap: "TODO", defaultGoogleCategory: "defaultGoogleCategory_example", columns: ["columns_example"], currency: "currency_example", targetCountry: "targetCountry_example", language: "language_example", shipping: [ListProductFeedsItemSettingsShipping(country: "country_example", region: "region_example", service: "service_example", price: 123)], images: CreateProductFeedRequestSettingsImages(primaryIndex: 123, maxAdditional: 123, skipVideos: false), utm: CreateProductFeedRequestSettingsUtm(enabled: false, source: "source_example", medium: "medium_example", campaign: "campaign_example", content: "content_example", term: "term_example"), refresh: CreateProductFeedRequestSettingsRefresh(mode: "mode_example", everyHours: "TODO"), rotationGraceHours: 123)) // CreateProductFeedRequest | 

// Create a hosted product feed in the store for a channel. Returns its secret URL.
ProductFeedsAPI.createProductFeed(createProductFeedRequest: createProductFeedRequest) { (response, error) in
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
 **createProductFeedRequest** | **CreateProductFeedRequest** |  | 

### Return type

**ListProductFeedsItem**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createProductFeedCopy**
```swift
    open class func createProductFeedCopy(id: UUID, createProductFeedCopyRequest: CreateProductFeedCopyRequest, completion: @escaping (_ data: CreateProductFeedCopyResponse?, _ error: Error?) -> Void)
```

Copy the feed’s settings to other stores as new feeds, each with its own URL.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let createProductFeedCopyRequest = CreateProductFeedCopyRequest(storefrontIds: ["storefrontIds_example"]) // CreateProductFeedCopyRequest | 

// Copy the feed’s settings to other stores as new feeds, each with its own URL.
ProductFeedsAPI.createProductFeedCopy(id: id, createProductFeedCopyRequest: createProductFeedCopyRequest) { (response, error) in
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
 **createProductFeedCopyRequest** | **CreateProductFeedCopyRequest** |  | 

### Return type

**CreateProductFeedCopyResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createProductFeedRefresh**
```swift
    open class func createProductFeedRefresh(id: UUID, completion: @escaping (_ data: ListProductFeedsItem?, _ error: Error?) -> Void)
```

Drop a scheduled feed’s stored copy so the next fetch builds it fresh.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// Drop a scheduled feed’s stored copy so the next fetch builds it fresh.
ProductFeedsAPI.createProductFeedRefresh(id: id) { (response, error) in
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

**ListProductFeedsItem**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createProductFeedRevokePrevious**
```swift
    open class func createProductFeedRevokePrevious(id: UUID, completion: @escaping (_ data: ListProductFeedsItem?, _ error: Error?) -> Void)
```

End a rotation’s grace window now: the previous URL stops answering.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// End a rotation’s grace window now: the previous URL stops answering.
ProductFeedsAPI.createProductFeedRevokePrevious(id: id) { (response, error) in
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

**ListProductFeedsItem**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createProductFeedRotate**
```swift
    open class func createProductFeedRotate(id: UUID, createProductFeedRotateRequest: CreateProductFeedRotateRequest? = nil, completion: @escaping (_ data: ListProductFeedsItem?, _ error: Error?) -> Void)
```

Give the feed a new secret URL. The old URL keeps answering for graceHours (default: the feed’s setting; 0 = stops at once).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let createProductFeedRotateRequest = CreateProductFeedRotateRequest(graceHours: 123) // CreateProductFeedRotateRequest |  (optional)

// Give the feed a new secret URL. The old URL keeps answering for graceHours (default: the feed’s setting; 0 = stops at once).
ProductFeedsAPI.createProductFeedRotate(id: id, createProductFeedRotateRequest: createProductFeedRotateRequest) { (response, error) in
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
 **createProductFeedRotateRequest** | **CreateProductFeedRotateRequest** |  | [optional] 

### Return type

**ListProductFeedsItem**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deleteProductFeed**
```swift
    open class func deleteProductFeed(id: UUID, completion: @escaping (_ data: OkResponse?, _ error: Error?) -> Void)
```

Delete a feed. Its URL stops answering immediately.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// Delete a feed. Its URL stops answering immediately.
ProductFeedsAPI.deleteProductFeed(id: id) { (response, error) in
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

# **deleteProductFeedItem**
```swift
    open class func deleteProductFeedItem(id: UUID, listingId: UUID, completion: @escaping (_ data: OkResponse?, _ error: Error?) -> Void)
```

Remove one listing’s override from this feed.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let listingId = 987 // UUID | 

// Remove one listing’s override from this feed.
ProductFeedsAPI.deleteProductFeedItem(id: id, listingId: listingId) { (response, error) in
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
 **listingId** | **UUID** |  | 

### Return type

**OkResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getProductFeed**
```swift
    open class func getProductFeed(id: UUID, completion: @escaping (_ data: GetProductFeedResponse?, _ error: Error?) -> Void)
```

One feed: its settings, URLs, store and domain, and when it was last fetched and by whom.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// One feed: its settings, URLs, store and domain, and when it was last fetched and by whom.
ProductFeedsAPI.getProductFeed(id: id) { (response, error) in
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

**GetProductFeedResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getProductFeedFetch**
```swift
    open class func getProductFeedFetch(id: UUID, before: Date? = nil, limit: Int? = nil, completion: @escaping (_ data: GetProductFeedFetchResponse?, _ error: Error?) -> Void)
```

Who fetched the feed and when (90 days): the channel, status, served from copy or live, item count, size.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let before = Date() // Date |  (optional)
let limit = 987 // Int |  (optional)

// Who fetched the feed and when (90 days): the channel, status, served from copy or live, item count, size.
ProductFeedsAPI.getProductFeedFetch(id: id, before: before, limit: limit) { (response, error) in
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
 **before** | **Date** |  | [optional] 
 **limit** | **Int** |  | [optional] 

### Return type

**GetProductFeedFetchResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getProductFeedIssue**
```swift
    open class func getProductFeedIssue(id: UUID, code: String? = nil, severity: Severity_getProductFeedIssue? = nil, after: UUID? = nil, limit: Int? = nil, completion: @escaping (_ data: GetProductFeedIssueResponse?, _ error: Error?) -> Void)
```

The feed’s flagged items one page at a time, by issue code and severity. Pass nextCursor back as after.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let code = "code_example" // String |  (optional)
let severity = "severity_example" // String |  (optional)
let after = 987 // UUID |  (optional)
let limit = 987 // Int |  (optional)

// The feed’s flagged items one page at a time, by issue code and severity. Pass nextCursor back as after.
ProductFeedsAPI.getProductFeedIssue(id: id, code: code, severity: severity, after: after, limit: limit) { (response, error) in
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
 **code** | **String** |  | [optional] 
 **severity** | **String** |  | [optional] 
 **after** | **UUID** |  | [optional] 
 **limit** | **Int** |  | [optional] 

### Return type

**GetProductFeedIssueResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getProductFeedItem**
```swift
    open class func getProductFeedItem(id: UUID, completion: @escaping (_ data: GetProductFeedItemResponse?, _ error: Error?) -> Void)
```

The feed’s per-item overrides (title, GTIN, category, custom labels… for this feed only).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// The feed’s per-item overrides (title, GTIN, category, custom labels… for this feed only).
ProductFeedsAPI.getProductFeedItem(id: id) { (response, error) in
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

**GetProductFeedItemResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getProductFeedPreview**
```swift
    open class func getProductFeedPreview(id: UUID, format: Format_getProductFeedPreview? = nil, after: UUID? = nil, limit: Int? = nil, completion: @escaping (_ data: GetProductFeedPreviewResponse?, _ error: Error?) -> Void)
```

A page of the feed exactly as the channel reads it: every column per item, and the raw document text.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let format = "format_example" // String |  (optional)
let after = 987 // UUID |  (optional)
let limit = 987 // Int |  (optional)

// A page of the feed exactly as the channel reads it: every column per item, and the raw document text.
ProductFeedsAPI.getProductFeedPreview(id: id, format: format, after: after, limit: limit) { (response, error) in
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
 **format** | **String** |  | [optional] 
 **after** | **UUID** |  | [optional] 
 **limit** | **Int** |  | [optional] 

### Return type

**GetProductFeedPreviewResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getProductFeedReport**
```swift
    open class func getProductFeedReport(id: UUID, completion: @escaping (_ data: GetProductFeedReportResponse?, _ error: Error?) -> Void)
```

Validate a feed: counts per issue, items with errors (held back) and warnings (sent, limited reach), sample items, store domain and currency.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// Validate a feed: counts per issue, items with errors (held back) and warnings (sent, limited reach), sample items, store domain and currency.
ProductFeedsAPI.getProductFeedReport(id: id) { (response, error) in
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

**GetProductFeedReportResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listProductFeeds**
```swift
    open class func listProductFeeds(completion: @escaping (_ data: ListProductFeedsResponse?, _ error: Error?) -> Void)
```

List the store’s hosted product feeds (Google, Meta, TikTok, Pinterest, Bing, Snapchat, RSS/Atom, JSON, CSV) with their URLs and last-fetch stats.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// List the store’s hosted product feeds (Google, Meta, TikTok, Pinterest, Bing, Snapchat, RSS/Atom, JSON, CSV) with their URLs and last-fetch stats.
ProductFeedsAPI.listProductFeeds() { (response, error) in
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

**ListProductFeedsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateProductFeed**
```swift
    open class func updateProductFeed(id: UUID, updateProductFeedRequest: UpdateProductFeedRequest, completion: @escaping (_ data: ListProductFeedsItem?, _ error: Error?) -> Void)
```

Edit a feed: name, format, on/paused, which listings (filters), field mapping, currency and region, images, UTM, refresh schedule.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let updateProductFeedRequest = UpdateProductFeedRequest(name: "name_example", format: "format_example", enabled: false, filters: CreateProductFeedRequestFilters(includeCategories: ["includeCategories_example"], excludeCategories: ["excludeCategories_example"], includeBrands: ["includeBrands_example"], excludeBrands: ["excludeBrands_example"], includeTags: ["includeTags_example"], excludeTags: ["excludeTags_example"], includeListingIds: ["includeListingIds_example"], excludeListingIds: ["excludeListingIds_example"], minPrice: 123, maxPrice: 123, includeOutOfStock: false, minQuantity: 123, statuses: [CreateProductFeedRequestFiltersStatusesItem()], conditions: [CreateProductFeedRequestFiltersConditionsItem()], onPlatforms: ["onPlatforms_example"], notOnPlatforms: ["notOnPlatforms_example"], listedWithinDays: 123), settings: CreateProductFeedRequestSettings(fallbackBrand: "fallbackBrand_example", idPrefix: "idPrefix_example", fieldMap: "TODO", defaultGoogleCategory: "defaultGoogleCategory_example", columns: ["columns_example"], currency: "currency_example", targetCountry: "targetCountry_example", language: "language_example", shipping: [ListProductFeedsItemSettingsShipping(country: "country_example", region: "region_example", service: "service_example", price: 123)], images: CreateProductFeedRequestSettingsImages(primaryIndex: 123, maxAdditional: 123, skipVideos: false), utm: CreateProductFeedRequestSettingsUtm(enabled: false, source: "source_example", medium: "medium_example", campaign: "campaign_example", content: "content_example", term: "term_example"), refresh: CreateProductFeedRequestSettingsRefresh(mode: "mode_example", everyHours: "TODO"), rotationGraceHours: 123)) // UpdateProductFeedRequest | 

// Edit a feed: name, format, on/paused, which listings (filters), field mapping, currency and region, images, UTM, refresh schedule.
ProductFeedsAPI.updateProductFeed(id: id, updateProductFeedRequest: updateProductFeedRequest) { (response, error) in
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
 **updateProductFeedRequest** | **UpdateProductFeedRequest** |  | 

### Return type

**ListProductFeedsItem**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateProductFeedItem**
```swift
    open class func updateProductFeedItem(id: UUID, listingId: UUID, updateProductFeedItemRequest: UpdateProductFeedItemRequest, completion: @escaping (_ data: UpdateProductFeedItemResponse?, _ error: Error?) -> Void)
```

Set one listing’s override in this feed (the listing itself is unchanged). All fields empty removes it.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let listingId = 987 // UUID | 
let updateProductFeedItemRequest = UpdateProductFeedItemRequest(title: "title_example", description: "description_example", brand: "brand_example", gtin: "gtin_example", mpn: "mpn_example", googleProductCategory: "googleProductCategory_example", condition: "condition_example", customLabel0: "customLabel0_example", customLabel1: "customLabel1_example", customLabel2: "customLabel2_example", customLabel3: "customLabel3_example", customLabel4: "customLabel4_example") // UpdateProductFeedItemRequest | 

// Set one listing’s override in this feed (the listing itself is unchanged). All fields empty removes it.
ProductFeedsAPI.updateProductFeedItem(id: id, listingId: listingId, updateProductFeedItemRequest: updateProductFeedItemRequest) { (response, error) in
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
 **listingId** | **UUID** |  | 
 **updateProductFeedItemRequest** | **UpdateProductFeedItemRequest** |  | 

### Return type

**UpdateProductFeedItemResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

