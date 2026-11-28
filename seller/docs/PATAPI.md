# PATAPI

All URIs are relative to *https://crossly.net/api*

Method | HTTP request | Description
------------- | ------------- | -------------
[**createPat**](PATAPI.md#createpat) | **POST** /v1/pat | Mint a new PAT. Full token returned ONCE — store it on the client.
[**deletePat**](PATAPI.md#deletepat) | **DELETE** /v1/pat/{id} | Revoke a PAT by id.
[**getPatScope**](PATAPI.md#getpatscope) | **GET** /v1/pat/scopes | List the canonical scope catalog.
[**listPat**](PATAPI.md#listpat) | **GET** /v1/pat | List the caller&#39;s PATs (preview only). Optional: q (name or prefix), scope, lastUsed (7d|30d|90d|never|stale), status (active|expired|revoked|all), page, pageSize.


# **createPat**
```swift
    open class func createPat(createPatRequest: CreatePatRequest, completion: @escaping (_ data: CreatePatResponse?, _ error: Error?) -> Void)
```

Mint a new PAT. Full token returned ONCE — store it on the client.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createPatRequest = CreatePatRequest(name: "name_example", scopes: ["scopes_example"], environment: "environment_example", expiresAt: "expiresAt_example") // CreatePatRequest | 

// Mint a new PAT. Full token returned ONCE — store it on the client.
PATAPI.createPat(createPatRequest: createPatRequest) { (response, error) in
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
 **createPatRequest** | **CreatePatRequest** |  | 

### Return type

**CreatePatResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deletePat**
```swift
    open class func deletePat(id: UUID, completion: @escaping (_ data: OkResponse?, _ error: Error?) -> Void)
```

Revoke a PAT by id.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// Revoke a PAT by id.
PATAPI.deletePat(id: id) { (response, error) in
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

# **getPatScope**
```swift
    open class func getPatScope(completion: @escaping (_ data: GetPatScopeResponse?, _ error: Error?) -> Void)
```

List the canonical scope catalog.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// List the canonical scope catalog.
PATAPI.getPatScope() { (response, error) in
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

**GetPatScopeResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listPat**
```swift
    open class func listPat(completion: @escaping (_ data: ListPatResponse?, _ error: Error?) -> Void)
```

List the caller's PATs (preview only). Optional: q (name or prefix), scope, lastUsed (7d|30d|90d|never|stale), status (active|expired|revoked|all), page, pageSize.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// List the caller's PATs (preview only). Optional: q (name or prefix), scope, lastUsed (7d|30d|90d|never|stale), status (active|expired|revoked|all), page, pageSize.
PATAPI.listPat() { (response, error) in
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

**ListPatResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

