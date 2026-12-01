# ConnectionsAPI

All URIs are relative to *https://crossly.net/api*

Method | HTTP request | Description
------------- | ------------- | -------------
[**deleteDevice**](ConnectionsAPI.md#deletedevice) | **DELETE** /v1/devices/{id} | Unpair a machine. Its access ends at once and any waiting print job is cancelled.
[**getConnectionHealth**](ConnectionsAPI.md#getconnectionhealth) | **GET** /v1/connection-health | Health of each connected marketplace account, with a plain-English diagnosis.
[**getDeviceOverview**](ConnectionsAPI.md#getdeviceoverview) | **GET** /v1/devices/overview | Everything Crossly runs on: the browser extension, paired computers, the seller app and print agents.
[**getDeviceSetting**](ConnectionsAPI.md#getdevicesetting) | **GET** /v1/devices/{id}/settings | A paired computer&#39;s own controls: keep-warm accounts, backups, printing defaults.
[**listDeviceActivity**](ConnectionsAPI.md#listdeviceactivity) | **GET** /v1/devices/{id}/activity | What a paired computer did: keep-warm visits, backups and print jobs, newest first.
[**listDevices**](ConnectionsAPI.md#listdevices) | **GET** /v1/devices | Machines paired to this account, and what each can do.
[**updateDevice**](ConnectionsAPI.md#updatedevice) | **PATCH** /v1/devices/{id} | Rename a paired machine.
[**updateDeviceSetting**](ConnectionsAPI.md#updatedevicesetting) | **PATCH** /v1/devices/{id}/settings | Change a paired computer&#39;s controls. Any subset; null resets a field to Crossly&#39;s default.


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

# **getDeviceOverview**
```swift
    open class func getDeviceOverview(completion: @escaping (_ data: GetDeviceOverviewResponse?, _ error: Error?) -> Void)
```

Everything Crossly runs on: the browser extension, paired computers, the seller app and print agents.

extension: the newest release, whether a browser is talking to Crossly now, each browser profile with its last heartbeat and build, and the cookie accounts the extension keeps signed in. desktop: the paired computers. phones: the seller-app sign-ins (null when they could not be read) and the phones with alerts on. print: the paired computers that can print.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Everything Crossly runs on: the browser extension, paired computers, the seller app and print agents.
ConnectionsAPI.getDeviceOverview() { (response, error) in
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

**GetDeviceOverviewResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getDeviceSetting**
```swift
    open class func getDeviceSetting(id: String, completion: @escaping (_ data: GetDeviceSettingResponse?, _ error: Error?) -> Void)
```

A paired computer's own controls: keep-warm accounts, backups, printing defaults.

Also returns what each control may choose from: the connected accounts the computer can keep signed in, its printers, the label sizes it can print, and Crossly’s defaults. A null setting follows the default.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// A paired computer's own controls: keep-warm accounts, backups, printing defaults.
ConnectionsAPI.getDeviceSetting(id: id) { (response, error) in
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

**GetDeviceSettingResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listDeviceActivity**
```swift
    open class func listDeviceActivity(id: String, kind: Kind_listDeviceActivity? = nil, limit: Int? = nil, completion: @escaping (_ data: ListDeviceActivityResponse?, _ error: Error?) -> Void)
```

What a paired computer did: keep-warm visits, backups and print jobs, newest first.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let kind = "kind_example" // String |  (optional)
let limit = 987 // Int |  (optional)

// What a paired computer did: keep-warm visits, backups and print jobs, newest first.
ConnectionsAPI.listDeviceActivity(id: id, kind: kind, limit: limit) { (response, error) in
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
 **kind** | **String** |  | [optional] 
 **limit** | **Int** |  | [optional] 

### Return type

**ListDeviceActivityResponse**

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

# **updateDeviceSetting**
```swift
    open class func updateDeviceSetting(id: String, updateDeviceSettingRequest: UpdateDeviceSettingRequest, completion: @escaping (_ data: UpdateDeviceSettingResponse?, _ error: Error?) -> Void)
```

Change a paired computer's controls. Any subset; null resets a field to Crossly's default.

keepWarmAccountIds: null = every eligible connected account, [] = none. The computer picks the change up on its next policy refresh (within the hour); print defaults apply to the next job queued.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let updateDeviceSettingRequest = UpdateDeviceSettingRequest(keepWarmAccountIds: [123], backupSchedule: "backupSchedule_example", backupRetention: 123, defaultLabelPrinter: "defaultLabelPrinter_example", defaultLabelSize: "defaultLabelSize_example") // UpdateDeviceSettingRequest | 

// Change a paired computer's controls. Any subset; null resets a field to Crossly's default.
ConnectionsAPI.updateDeviceSetting(id: id, updateDeviceSettingRequest: updateDeviceSettingRequest) { (response, error) in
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
 **updateDeviceSettingRequest** | **UpdateDeviceSettingRequest** |  | 

### Return type

**UpdateDeviceSettingResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

