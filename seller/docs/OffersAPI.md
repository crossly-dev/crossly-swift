# OffersAPI

All URIs are relative to *https://crossly.net/api*

Method | HTTP request | Description
------------- | ------------- | -------------
[**createOfferRespond**](OffersAPI.md#createofferrespond) | **POST** /v1/offers/{id}/respond | Accept, decline, or counter a buyer offer on a Crossly marketplace listing. The response carries floorCents and floorSource (listing | item | break_even | null): your floor for that listing, null for a bundle.
[**getListingOfferFloor**](OffersAPI.md#getlistingofferfloor) | **GET** /v1/listings/{id}/offer-floor | The lowest price an offer may be accepted or countered at for this listing on a platform: grossCents, origin (listing | item | break_even | null), text, and the same as floorCents + floorSource.
[**getOffer**](OffersAPI.md#getoffer) | **GET** /v1/offers | List buyer offers on your Crossly marketplace listings, including bundles.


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

