# ConnectionsAPI

All URIs are relative to *https://crossly.net/api*

Method | HTTP request | Description
------------- | ------------- | -------------
[**deleteDevice**](ConnectionsAPI.md#deletedevice) | **DELETE** /v1/devices/{id} | Unpair a machine. Its access ends at once and any waiting print job is cancelled.
[**getConnectionHealth**](ConnectionsAPI.md#getconnectionhealth) | **GET** /v1/connection-health | Health of each connected marketplace account, with a plain-English diagnosis.
[**listDevices**](ConnectionsAPI.md#listdevices) | **GET** /v1/devices | Machines paired to this account, and what each can do.
[**updateDevice**](ConnectionsAPI.md#updatedevice) | **PATCH** /v1/devices/{id} | Rename a paired machine.


# **deleteDevice**
```swift
    open class func deleteDevice(id: String, completion: @escaping (_ data: DeleteDeviceResponse?, _ error: Error?) -> Void)
```

Unpair a machine. Its access ends at once and any waiting print job is cancelled.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Unpair a machine. Its access ends at once and any waiting print job is cancelled.
ConnectionsAPI.deleteDevice(id: id) { (response, error) in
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

**DeleteDeviceResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getConnectionHealth**
```swift
    open class func getConnectionHealth(includeUnconnected: Bool? = nil, completion: @escaping (_ data: GetConnectionHealthResponse?, _ error: Error?) -> Void)
```

Health of each connected marketplace account, with a plain-English diagnosis.

One entry per ACCOUNT, not per platform — a healthy slot 1 must not speak for a dead slot 2. States that were never measured are reported as \"unknown\" rather than as failures.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let includeUnconnected = true // Bool |  (optional)

// Health of each connected marketplace account, with a plain-English diagnosis.
ConnectionsAPI.getConnectionHealth(includeUnconnected: includeUnconnected) { (response, error) in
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
 **includeUnconnected** | **Bool** |  | [optional] 

### Return type

**GetConnectionHealthResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listDevices**
```swift
    open class func listDevices(completion: @escaping (_ data: ListDevicesResponse?, _ error: Error?) -> Void)
```

Machines paired to this account, and what each can do.

Capabilities are what the machine DECLARED it can do at pairing — print, scan_watch, browser, cookie_jar, proxy_bind, scale. A machine only declares \"scale\" when one actually answered, never on the assumption that one might.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Machines paired to this account, and what each can do.
ConnectionsAPI.listDevices() { (response, error) in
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

**ListDevicesResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateDevice**
```swift
    open class func updateDevice(id: String, updateDeviceRequest: UpdateDeviceRequest, completion: @escaping (_ data: UpdateDeviceResponse?, _ error: Error?) -> Void)
```

Rename a paired machine.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let updateDeviceRequest = UpdateDeviceRequest(name: "name_example") // UpdateDeviceRequest | 

// Rename a paired machine.
ConnectionsAPI.updateDevice(id: id, updateDeviceRequest: updateDeviceRequest) { (response, error) in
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
 **updateDeviceRequest** | **UpdateDeviceRequest** |  | 

### Return type

**UpdateDeviceResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

