# HubAPI

All URIs are relative to *https://crossly.net/api*

Method | HTTP request | Description
------------- | ------------- | -------------
[**createHubAgentChange**](HubAPI.md#createhubagentchange) | **POST** /v1/hub/agent-changes | Stage a Hub write for the seller to approve instead of running it: &#x60;tool&#x60; (discount_code_create, discount_code_update, discount_code_archive, promo_rule_create, sale_create, sale_end, drop_create, drop_schedule, live_show_create, campaign_send, gift_card_issue, review_reply, brand_kit_update, wholesale_lot_create, campaigns_create, campaigns_send), &#x60;params&#x60; (path ids the tool needs), &#x60;fields&#x60; (the body its own /v1 route takes), &#x60;summary&#x60; (one line the seller reads) and &#x60;reason&#x60;. Refused (400 agent_guardrail) past the store’s agent guardrails. The seller is asked on their phone; apply it once approved.
[**createHubAgentChangeApply**](HubAPI.md#createhubagentchangeapply) | **POST** /v1/hub/agent-changes/{id}/apply | Run an APPROVED agent change: its /v1 route runs now with this token (only the token that staged it). &#x60;statusCode&#x60; and &#x60;response&#x60; are that route’s answer; a 4xx marks the change failed, a 5xx leaves it approved to try again. 409 agent_change_state while it is not approved.
[**createHubAgentChangeWithdraw**](HubAPI.md#createhubagentchangewithdraw) | **POST** /v1/hub/agent-changes/{id}/withdraw | Withdraw an agent change nobody applied yet (pending or approved): it never runs.
[**getHubAgentChange**](HubAPI.md#gethubagentchange) | **GET** /v1/hub/agent-changes/{id} | One agent change: what it does, its status, the decision and, once applied, the route’s answer.
[**getHubAgentGuardrail**](HubAPI.md#gethubagentguardrail) | **GET** /v1/hub/agent-guardrails | The store’s agent guardrails: &#x60;maxDiscountPct&#x60; (the biggest discount an agent may stage), &#x60;offerFloorPct&#x60; (no price under this % of list), &#x60;maxBatchItems&#x60; (most items one change touches), &#x60;expiryHours&#x60; (how long a change waits for a decision). The seller sets them in the app.
[**listHubAgentChanges**](HubAPI.md#listhubagentchanges) | **GET** /v1/hub/agent-changes | The store’s agent changes, newest first: &#x60;status&#x60; open (pending + approved, default) | all | pending | approved | rejected | applied | failed | cancelled | expired; &#x60;page&#x60;, &#x60;pageSize&#x60; (≤ 100). This is the Hub’s attention queue for agents.


# **createHubAgentChange**
```swift
    open class func createHubAgentChange(createHubAgentChangeRequest: CreateHubAgentChangeRequest? = nil, completion: @escaping (_ data: HubAgentChangeResponse?, _ error: Error?) -> Void)
```

Stage a Hub write for the seller to approve instead of running it: `tool` (discount_code_create, discount_code_update, discount_code_archive, promo_rule_create, sale_create, sale_end, drop_create, drop_schedule, live_show_create, campaign_send, gift_card_issue, review_reply, brand_kit_update, wholesale_lot_create, campaigns_create, campaigns_send), `params` (path ids the tool needs), `fields` (the body its own /v1 route takes), `summary` (one line the seller reads) and `reason`. Refused (400 agent_guardrail) past the store’s agent guardrails. The seller is asked on their phone; apply it once approved.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createHubAgentChangeRequest = CreateHubAgentChangeRequest(tool: "tool_example", summary: "summary_example", params: "TODO", fields: "TODO", reason: "reason_example") // CreateHubAgentChangeRequest |  (optional)

// Stage a Hub write for the seller to approve instead of running it: `tool` (discount_code_create, discount_code_update, discount_code_archive, promo_rule_create, sale_create, sale_end, drop_create, drop_schedule, live_show_create, campaign_send, gift_card_issue, review_reply, brand_kit_update, wholesale_lot_create, campaigns_create, campaigns_send), `params` (path ids the tool needs), `fields` (the body its own /v1 route takes), `summary` (one line the seller reads) and `reason`. Refused (400 agent_guardrail) past the store’s agent guardrails. The seller is asked on their phone; apply it once approved.
HubAPI.createHubAgentChange(createHubAgentChangeRequest: createHubAgentChangeRequest) { (response, error) in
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
 **createHubAgentChangeRequest** | **CreateHubAgentChangeRequest** |  | [optional] 

### Return type

**HubAgentChangeResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createHubAgentChangeApply**
```swift
    open class func createHubAgentChangeApply(id: String, completion: @escaping (_ data: CreateHubAgentChangeApplyResponse?, _ error: Error?) -> Void)
```

Run an APPROVED agent change: its /v1 route runs now with this token (only the token that staged it). `statusCode` and `response` are that route’s answer; a 4xx marks the change failed, a 5xx leaves it approved to try again. 409 agent_change_state while it is not approved.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Run an APPROVED agent change: its /v1 route runs now with this token (only the token that staged it). `statusCode` and `response` are that route’s answer; a 4xx marks the change failed, a 5xx leaves it approved to try again. 409 agent_change_state while it is not approved.
HubAPI.createHubAgentChangeApply(id: id) { (response, error) in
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

**CreateHubAgentChangeApplyResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createHubAgentChangeWithdraw**
```swift
    open class func createHubAgentChangeWithdraw(id: String, completion: @escaping (_ data: HubAgentChangeResponse?, _ error: Error?) -> Void)
```

Withdraw an agent change nobody applied yet (pending or approved): it never runs.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Withdraw an agent change nobody applied yet (pending or approved): it never runs.
HubAPI.createHubAgentChangeWithdraw(id: id) { (response, error) in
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

**HubAgentChangeResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getHubAgentChange**
```swift
    open class func getHubAgentChange(id: String, completion: @escaping (_ data: HubAgentChangeResponse?, _ error: Error?) -> Void)
```

One agent change: what it does, its status, the decision and, once applied, the route’s answer.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// One agent change: what it does, its status, the decision and, once applied, the route’s answer.
HubAPI.getHubAgentChange(id: id) { (response, error) in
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

**HubAgentChangeResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getHubAgentGuardrail**
```swift
    open class func getHubAgentGuardrail(completion: @escaping (_ data: GetHubAgentGuardrailResponse?, _ error: Error?) -> Void)
```

The store’s agent guardrails: `maxDiscountPct` (the biggest discount an agent may stage), `offerFloorPct` (no price under this % of list), `maxBatchItems` (most items one change touches), `expiryHours` (how long a change waits for a decision). The seller sets them in the app.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// The store’s agent guardrails: `maxDiscountPct` (the biggest discount an agent may stage), `offerFloorPct` (no price under this % of list), `maxBatchItems` (most items one change touches), `expiryHours` (how long a change waits for a decision). The seller sets them in the app.
HubAPI.getHubAgentGuardrail() { (response, error) in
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

**GetHubAgentGuardrailResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listHubAgentChanges**
```swift
    open class func listHubAgentChanges(status: Status_listHubAgentChanges? = nil, page: Double? = nil, pageSize: Double? = nil, completion: @escaping (_ data: ListHubAgentChangesResponse?, _ error: Error?) -> Void)
```

The store’s agent changes, newest first: `status` open (pending + approved, default) | all | pending | approved | rejected | applied | failed | cancelled | expired; `page`, `pageSize` (≤ 100). This is the Hub’s attention queue for agents.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let status = "status_example" // String | open = pending + approved (default), all, or one status. (optional)
let page = 987 // Double |  (optional)
let pageSize = 987 // Double |  (optional)

// The store’s agent changes, newest first: `status` open (pending + approved, default) | all | pending | approved | rejected | applied | failed | cancelled | expired; `page`, `pageSize` (≤ 100). This is the Hub’s attention queue for agents.
HubAPI.listHubAgentChanges(status: status, page: page, pageSize: pageSize) { (response, error) in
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
 **status** | **String** | open &#x3D; pending + approved (default), all, or one status. | [optional] 
 **page** | **Double** |  | [optional] 
 **pageSize** | **Double** |  | [optional] 

### Return type

**ListHubAgentChangesResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

