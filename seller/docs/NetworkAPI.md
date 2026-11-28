# NetworkAPI

All URIs are relative to *https://crossly.net/api*

Method | HTTP request | Description
------------- | ------------- | -------------
[**createNetworkPool**](NetworkAPI.md#createnetworkpool) | **POST** /v1/network/pool | Join the Crossly Network reciprocal engagement pool.
[**deleteNetworkPool**](NetworkAPI.md#deletenetworkpool) | **DELETE** /v1/network/pool | Leave the Crossly Network pool.
[**getNetworkPool**](NetworkAPI.md#getnetworkpool) | **GET** /v1/network/pool | The seller&#39;s Crossly Network pool membership row.
[**getNetworkPoolSize**](NetworkAPI.md#getnetworkpoolsize) | **GET** /v1/network/pool/size | Total members in the Crossly Network pool.
[**listNetworkPoolLog**](NetworkAPI.md#listnetworkpoollog) | **GET** /v1/network/pool/log | Recent engagement history — both sent and received.
[**updateNetworkPool**](NetworkAPI.md#updatenetworkpool) | **PATCH** /v1/network/pool | Update per-action toggles + platforms on pool membership.


# **createNetworkPool**
```swift
    open class func createNetworkPool(completion: @escaping (_ data: CreateNetworkPoolResponse?, _ error: Error?) -> Void)
```

Join the Crossly Network reciprocal engagement pool.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Join the Crossly Network reciprocal engagement pool.
NetworkAPI.createNetworkPool() { (response, error) in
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

**CreateNetworkPoolResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deleteNetworkPool**
```swift
    open class func deleteNetworkPool(completion: @escaping (_ data: OkResponse?, _ error: Error?) -> Void)
```

Leave the Crossly Network pool.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Leave the Crossly Network pool.
NetworkAPI.deleteNetworkPool() { (response, error) in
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

**OkResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getNetworkPool**
```swift
    open class func getNetworkPool(completion: @escaping (_ data: GetNetworkPoolResponse?, _ error: Error?) -> Void)
```

The seller's Crossly Network pool membership row.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// The seller's Crossly Network pool membership row.
NetworkAPI.getNetworkPool() { (response, error) in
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

**GetNetworkPoolResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getNetworkPoolSize**
```swift
    open class func getNetworkPoolSize(completion: @escaping (_ data: GetNetworkPoolSizeResponse?, _ error: Error?) -> Void)
```

Total members in the Crossly Network pool.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Total members in the Crossly Network pool.
NetworkAPI.getNetworkPoolSize() { (response, error) in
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

**GetNetworkPoolSizeResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listNetworkPoolLog**
```swift
    open class func listNetworkPoolLog(limit: Int? = nil, completion: @escaping (_ data: ListNetworkPoolLogResponse?, _ error: Error?) -> Void)
```

Recent engagement history — both sent and received.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let limit = 987 // Int |  (optional) (default to 100)

// Recent engagement history — both sent and received.
NetworkAPI.listNetworkPoolLog(limit: limit) { (response, error) in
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
 **limit** | **Int** |  | [optional] [default to 100]

### Return type

**ListNetworkPoolLogResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateNetworkPool**
```swift
    open class func updateNetworkPool(updateNetworkPoolRequest: UpdateNetworkPoolRequest, completion: @escaping (_ data: OkResponse?, _ error: Error?) -> Void)
```

Update per-action toggles + platforms on pool membership.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let updateNetworkPoolRequest = UpdateNetworkPoolRequest(shareEnabled: false, followEnabled: false, likeEnabled: false, platforms: ["platforms_example"]) // UpdateNetworkPoolRequest | 

// Update per-action toggles + platforms on pool membership.
NetworkAPI.updateNetworkPool(updateNetworkPoolRequest: updateNetworkPoolRequest) { (response, error) in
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
 **updateNetworkPoolRequest** | **UpdateNetworkPoolRequest** |  | 

### Return type

**OkResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

