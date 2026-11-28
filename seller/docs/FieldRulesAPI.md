# FieldRulesAPI

All URIs are relative to *https://crossly.net/api*

Method | HTTP request | Description
------------- | ------------- | -------------
[**createFieldRule**](FieldRulesAPI.md#createfieldrule) | **POST** /v1/field-rules | Create a per-channel field rule.
[**createFieldRulePreview**](FieldRulesAPI.md#createfieldrulepreview) | **POST** /v1/field-rules/preview | Preview field-rule output for a listing on one channel.
[**createFieldRuleReorder**](FieldRulesAPI.md#createfieldrulereorder) | **POST** /v1/field-rules/reorder | Set the run order of several field rules.
[**deleteFieldRule**](FieldRulesAPI.md#deletefieldrule) | **DELETE** /v1/field-rules/{id} | Delete a field rule.
[**getFieldRule**](FieldRulesAPI.md#getfieldrule) | **GET** /v1/field-rules/{id} | Get one field rule.
[**listFieldRules**](FieldRulesAPI.md#listfieldrules) | **GET** /v1/field-rules | List the seller&#39;s per-channel field rules.
[**updateFieldRule**](FieldRulesAPI.md#updatefieldrule) | **PATCH** /v1/field-rules/{id} | Update a field rule.


# **createFieldRule**
```swift
    open class func createFieldRule(createFieldRuleRequest: CreateFieldRuleRequest, completion: @escaping (_ data: ListFieldRulesItem?, _ error: Error?) -> Void)
```

Create a per-channel field rule.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createFieldRuleRequest = CreateFieldRuleRequest(name: "name_example", platform: "platform_example", target: "target_example", actions: [CreateFieldRuleRequestActionsItem(type: "type_example", value: "value_example", template: "template_example", separator: "separator_example", find: "find_example", replace: "replace_example", mode: "mode_example", caseSensitive: false, pattern: "pattern_example", group: 123, onNoMatch: "onNoMatch_example", entries: ["TODO"], match: "match_example", fallback: "fallback_example", max: 123, ellipsis: false)], accountSlot: 123, position: 123, enabled: false, targetKey: "targetKey_example", conditions: CreateFieldRuleRequestConditions(match: "match_example", items: [CreateFieldRuleRequestConditionsItems(field: "field_example", op: "op_example", value: "TODO", valueMax: 123)]), stopAfter: false) // CreateFieldRuleRequest | 

// Create a per-channel field rule.
FieldRulesAPI.createFieldRule(createFieldRuleRequest: createFieldRuleRequest) { (response, error) in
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
 **createFieldRuleRequest** | **CreateFieldRuleRequest** |  | 

### Return type

**ListFieldRulesItem**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createFieldRulePreview**
```swift
    open class func createFieldRulePreview(createFieldRulePreviewRequest: CreateFieldRulePreviewRequest, completion: @escaping (_ data: CreateFieldRulePreviewResponse?, _ error: Error?) -> Void)
```

Preview field-rule output for a listing on one channel.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createFieldRulePreviewRequest = CreateFieldRulePreviewRequest(platform: "platform_example", accountSlot: 123, listingId: "listingId_example", sample: "TODO", rules: [CreateFieldRulePreviewRequestRules(name: "name_example", platform: "platform_example", target: "target_example", actions: ["TODO"], accountSlot: 123, position: 123, enabled: false, targetKey: "targetKey_example", conditions: CreateFieldRulePreviewRequestRulesConditions(match: "match_example", items: ["TODO"]), stopAfter: false)]) // CreateFieldRulePreviewRequest | 

// Preview field-rule output for a listing on one channel.
FieldRulesAPI.createFieldRulePreview(createFieldRulePreviewRequest: createFieldRulePreviewRequest) { (response, error) in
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
 **createFieldRulePreviewRequest** | **CreateFieldRulePreviewRequest** |  | 

### Return type

**CreateFieldRulePreviewResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createFieldRuleReorder**
```swift
    open class func createFieldRuleReorder(createFieldRuleReorderRequest: CreateFieldRuleReorderRequest, completion: @escaping (_ data: OkResponse?, _ error: Error?) -> Void)
```

Set the run order of several field rules.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createFieldRuleReorderRequest = CreateFieldRuleReorderRequest(order: [CreateFieldRuleReorderRequestOrder(id: "id_example", position: 123)]) // CreateFieldRuleReorderRequest | 

// Set the run order of several field rules.
FieldRulesAPI.createFieldRuleReorder(createFieldRuleReorderRequest: createFieldRuleReorderRequest) { (response, error) in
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
 **createFieldRuleReorderRequest** | **CreateFieldRuleReorderRequest** |  | 

### Return type

**OkResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deleteFieldRule**
```swift
    open class func deleteFieldRule(id: UUID, completion: @escaping (_ data: OkResponse?, _ error: Error?) -> Void)
```

Delete a field rule.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// Delete a field rule.
FieldRulesAPI.deleteFieldRule(id: id) { (response, error) in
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

# **getFieldRule**
```swift
    open class func getFieldRule(id: UUID, completion: @escaping (_ data: ListFieldRulesItem?, _ error: Error?) -> Void)
```

Get one field rule.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// Get one field rule.
FieldRulesAPI.getFieldRule(id: id) { (response, error) in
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

**ListFieldRulesItem**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listFieldRules**
```swift
    open class func listFieldRules(platform: String? = nil, completion: @escaping (_ data: ListFieldRulesResponse?, _ error: Error?) -> Void)
```

List the seller's per-channel field rules.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let platform = "platform_example" // String |  (optional)

// List the seller's per-channel field rules.
FieldRulesAPI.listFieldRules(platform: platform) { (response, error) in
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
 **platform** | **String** |  | [optional] 

### Return type

**ListFieldRulesResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateFieldRule**
```swift
    open class func updateFieldRule(id: UUID, updateFieldRuleRequest: UpdateFieldRuleRequest, completion: @escaping (_ data: ListFieldRulesItem?, _ error: Error?) -> Void)
```

Update a field rule.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let updateFieldRuleRequest = UpdateFieldRuleRequest(name: "name_example", accountSlot: 123, position: 123, enabled: false, target: "target_example", targetKey: "targetKey_example", conditions: CreateFieldRuleRequestConditions(match: "match_example", items: [CreateFieldRuleRequestConditionsItems(field: "field_example", op: "op_example", value: "TODO", valueMax: 123)]), actions: [UpdateFieldRuleRequestActionsItem(type: "type_example", value: "value_example", template: "template_example", separator: "separator_example", find: "find_example", replace: "replace_example", mode: "mode_example", caseSensitive: false, pattern: "pattern_example", group: 123, onNoMatch: "onNoMatch_example", entries: ["TODO"], match: "match_example", fallback: "fallback_example", max: 123, ellipsis: false)], stopAfter: false) // UpdateFieldRuleRequest | 

// Update a field rule.
FieldRulesAPI.updateFieldRule(id: id, updateFieldRuleRequest: updateFieldRuleRequest) { (response, error) in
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
 **updateFieldRuleRequest** | **UpdateFieldRuleRequest** |  | 

### Return type

**ListFieldRulesItem**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

