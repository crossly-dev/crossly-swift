# ReturnsAPI

All URIs are relative to *https://crossly.net/api*

Method | HTTP request | Description
------------- | ------------- | -------------
[**createPolicyReturnReceived**](ReturnsAPI.md#createpolicyreturnreceived) | **POST** /v1/policy-returns/{id}/received | Mark a return received: refunds the buyer, less the restocking or try fee you keep. &#x60;refundAs: \&quot;store_credit\&quot;&#x60; refunds it as store credit at your store (plus your return bonus) instead of to the card.
[**createReturn**](ReturnsAPI.md#createreturn) | **POST** /v1/returns | Open a return record on an order (rejects if another open return exists).
[**createReturnAccept**](ReturnsAPI.md#createreturnaccept) | **POST** /v1/returns/{id}/accept | Accept a Crossly-marketplace return request: a prepaid return label to your return address (the buyer has 14 days to ship), a return record linked to it, and optionally a refund now (refund: { amount? } in dollars; needs orders:refund). Without one, the rest is refunded when the return is delivered. Safe to repeat. Crossposted orders: not_supported_on_platform.
[**createReturnDecline**](ReturnsAPI.md#createreturndecline) | **POST** /v1/returns/{id}/decline | Decline a Crossly-marketplace return request with a reason (required, 8-2000 chars), posted to the buyer as your response. It does not close the request: the buyer can reply or ask Crossly to decide. Not after the label is issued.
[**createReturnLabel**](ReturnsAPI.md#createreturnlabel) | **POST** /v1/returns/{id}/label | Buy a prepaid return label for a return record on any order (the order addresses swapped, paid from the shipping wallet). Returns the buyer-shareable label link; sendToBuyer posts it to the buyer through the order messages. A return that has its label returns it (alreadyPurchased).
[**createReturnLabelSend**](ReturnsAPI.md#createreturnlabelsend) | **POST** /v1/returns/{id}/label/send | Send a return record&#39;s label link to the buyer through the order messages.
[**getReturn**](ReturnsAPI.md#getreturn) | **GET** /v1/returns/{id} | Get one return record.
[**getReturnBackToSelling**](ReturnsAPI.md#getreturnbacktoselling) | **GET** /v1/returns/{id}/back-to-selling | What an inspected or restocked return can do next (\&quot;Back to selling\&quot;): relist on the marketplaces it came off (restockPrompt: republish with POST /v1/restock-prompts/{id}/republish), the condition downgrades (apply with the listing bulk update), and whether grading (worth &gt;&#x3D; $100), rentals and wholesale apply. choices lists what applies now. Read-only.
[**getReturnRefundQuote**](ReturnsAPI.md#getreturnrefundquote) | **GET** /v1/returns/{id}/refund-quote | What a refund on this return sends back, in cents: what is left on the order (capCents less refundedCents) less the restocking fee, plus the fee the store return policy would set (policy.percent / policy.cents).
[**listPolicyReturns**](ReturnsAPI.md#listpolicyreturns) | **GET** /v1/policy-returns | Returns Crossly buyers opened under your return policy or try at home; filter by orderId.
[**listReturns**](ReturnsAPI.md#listreturns) | **GET** /v1/returns | List returns. Default: your return records (the physical-return workflow), status&#x3D;open|closed|&lt;exact&gt;. source&#x3D;request: the OPEN return requests buyers made on the Crossly marketplace, newest first; accept or decline each with POST /v1/returns/{id}/accept | decline.
[**updateReturn**](ReturnsAPI.md#updatereturn) | **PATCH** /v1/returns/{id} | Transition return status (received/inspected/restocked) and bump inventory on restock.
[**updateReturnAssignee**](ReturnsAPI.md#updatereturnassignee) | **PATCH** /v1/returns/assignee | Assign many returns to a teammate, round robin across several, or unassign them (null).
[**updateReturnAssigneeById**](ReturnsAPI.md#updatereturnassigneebyid) | **PATCH** /v1/returns/{id}/assignee | Assign one return to a teammate, or unassign it (null).


# **createPolicyReturnReceived**
```swift
    open class func createPolicyReturnReceived(id: String, createPolicyReturnReceivedRequest: CreatePolicyReturnReceivedRequest? = nil, completion: @escaping (_ data: CreatePolicyReturnReceivedResponse?, _ error: Error?) -> Void)
```

Mark a return received: refunds the buyer, less the restocking or try fee you keep. `refundAs: \"store_credit\"` refunds it as store credit at your store (plus your return bonus) instead of to the card.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let createPolicyReturnReceivedRequest = CreatePolicyReturnReceivedRequest(refundAs: "refundAs_example") // CreatePolicyReturnReceivedRequest |  (optional)

// Mark a return received: refunds the buyer, less the restocking or try fee you keep. `refundAs: \"store_credit\"` refunds it as store credit at your store (plus your return bonus) instead of to the card.
ReturnsAPI.createPolicyReturnReceived(id: id, createPolicyReturnReceivedRequest: createPolicyReturnReceivedRequest) { (response, error) in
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
 **createPolicyReturnReceivedRequest** | **CreatePolicyReturnReceivedRequest** |  | [optional] 

### Return type

**CreatePolicyReturnReceivedResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createReturn**
```swift
    open class func createReturn(createReturnRequest: CreateReturnRequest, completion: @escaping (_ data: GetReturnResponse?, _ error: Error?) -> Void)
```

Open a return record on an order (rejects if another open return exists).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createReturnRequest = CreateReturnRequest(orderId: "orderId_example", reasonCode: "reasonCode_example", restockingFeeCents: 123, refundOnReceipt: false, reason: "reason_example") // CreateReturnRequest | 

// Open a return record on an order (rejects if another open return exists).
ReturnsAPI.createReturn(createReturnRequest: createReturnRequest) { (response, error) in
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
 **createReturnRequest** | **CreateReturnRequest** |  | 

### Return type

**GetReturnResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createReturnAccept**
```swift
    open class func createReturnAccept(id: UUID, createReturnAcceptRequest: CreateReturnAcceptRequest? = nil, completion: @escaping (_ data: CreateReturnAcceptResponse?, _ error: Error?) -> Void)
```

Accept a Crossly-marketplace return request: a prepaid return label to your return address (the buyer has 14 days to ship), a return record linked to it, and optionally a refund now (refund: { amount? } in dollars; needs orders:refund). Without one, the rest is refunded when the return is delivered. Safe to repeat. Crossposted orders: not_supported_on_platform.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let createReturnAcceptRequest = CreateReturnAcceptRequest(refund: CreateOrderRefundRequest(amount: 123, reason: "reason_example")) // CreateReturnAcceptRequest |  (optional)

// Accept a Crossly-marketplace return request: a prepaid return label to your return address (the buyer has 14 days to ship), a return record linked to it, and optionally a refund now (refund: { amount? } in dollars; needs orders:refund). Without one, the rest is refunded when the return is delivered. Safe to repeat. Crossposted orders: not_supported_on_platform.
ReturnsAPI.createReturnAccept(id: id, createReturnAcceptRequest: createReturnAcceptRequest) { (response, error) in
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
 **createReturnAcceptRequest** | **CreateReturnAcceptRequest** |  | [optional] 

### Return type

**CreateReturnAcceptResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createReturnDecline**
```swift
    open class func createReturnDecline(id: UUID, createReturnDeclineRequest: CreateReturnDeclineRequest, completion: @escaping (_ data: ListReturnsItem?, _ error: Error?) -> Void)
```

Decline a Crossly-marketplace return request with a reason (required, 8-2000 chars), posted to the buyer as your response. It does not close the request: the buyer can reply or ask Crossly to decide. Not after the label is issued.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let createReturnDeclineRequest = CreateReturnDeclineRequest(reason: "reason_example") // CreateReturnDeclineRequest | 

// Decline a Crossly-marketplace return request with a reason (required, 8-2000 chars), posted to the buyer as your response. It does not close the request: the buyer can reply or ask Crossly to decide. Not after the label is issued.
ReturnsAPI.createReturnDecline(id: id, createReturnDeclineRequest: createReturnDeclineRequest) { (response, error) in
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
 **createReturnDeclineRequest** | **CreateReturnDeclineRequest** |  | 

### Return type

**ListReturnsItem**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createReturnLabel**
```swift
    open class func createReturnLabel(id: UUID, createReturnLabelRequest: CreateReturnLabelRequest? = nil, completion: @escaping (_ data: CreateReturnLabelResponse?, _ error: Error?) -> Void)
```

Buy a prepaid return label for a return record on any order (the order addresses swapped, paid from the shipping wallet). Returns the buyer-shareable label link; sendToBuyer posts it to the buyer through the order messages. A return that has its label returns it (alreadyPurchased).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let createReturnLabelRequest = CreateReturnLabelRequest(sendToBuyer: false) // CreateReturnLabelRequest |  (optional)

// Buy a prepaid return label for a return record on any order (the order addresses swapped, paid from the shipping wallet). Returns the buyer-shareable label link; sendToBuyer posts it to the buyer through the order messages. A return that has its label returns it (alreadyPurchased).
ReturnsAPI.createReturnLabel(id: id, createReturnLabelRequest: createReturnLabelRequest) { (response, error) in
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
 **createReturnLabelRequest** | **CreateReturnLabelRequest** |  | [optional] 

### Return type

**CreateReturnLabelResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createReturnLabelSend**
```swift
    open class func createReturnLabelSend(id: UUID, completion: @escaping (_ data: CreateReturnLabelResponse?, _ error: Error?) -> Void)
```

Send a return record's label link to the buyer through the order messages.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// Send a return record's label link to the buyer through the order messages.
ReturnsAPI.createReturnLabelSend(id: id) { (response, error) in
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

**CreateReturnLabelResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getReturn**
```swift
    open class func getReturn(id: UUID, completion: @escaping (_ data: GetReturnResponse?, _ error: Error?) -> Void)
```

Get one return record.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// Get one return record.
ReturnsAPI.getReturn(id: id) { (response, error) in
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

**GetReturnResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getReturnBackToSelling**
```swift
    open class func getReturnBackToSelling(id: UUID, completion: @escaping (_ data: GetReturnBackToSellingResponse?, _ error: Error?) -> Void)
```

What an inspected or restocked return can do next (\"Back to selling\"): relist on the marketplaces it came off (restockPrompt: republish with POST /v1/restock-prompts/{id}/republish), the condition downgrades (apply with the listing bulk update), and whether grading (worth >= $100), rentals and wholesale apply. choices lists what applies now. Read-only.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// What an inspected or restocked return can do next (\"Back to selling\"): relist on the marketplaces it came off (restockPrompt: republish with POST /v1/restock-prompts/{id}/republish), the condition downgrades (apply with the listing bulk update), and whether grading (worth >= $100), rentals and wholesale apply. choices lists what applies now. Read-only.
ReturnsAPI.getReturnBackToSelling(id: id) { (response, error) in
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

**GetReturnBackToSellingResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getReturnRefundQuote**
```swift
    open class func getReturnRefundQuote(id: UUID, completion: @escaping (_ data: GetReturnRefundQuoteResponse?, _ error: Error?) -> Void)
```

What a refund on this return sends back, in cents: what is left on the order (capCents less refundedCents) less the restocking fee, plus the fee the store return policy would set (policy.percent / policy.cents).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// What a refund on this return sends back, in cents: what is left on the order (capCents less refundedCents) less the restocking fee, plus the fee the store return policy would set (policy.percent / policy.cents).
ReturnsAPI.getReturnRefundQuote(id: id) { (response, error) in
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

**GetReturnRefundQuoteResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listPolicyReturns**
```swift
    open class func listPolicyReturns(orderId: String? = nil, completion: @escaping (_ data: ListPolicyReturnsResponse?, _ error: Error?) -> Void)
```

Returns Crossly buyers opened under your return policy or try at home; filter by orderId.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let orderId = "orderId_example" // String |  (optional)

// Returns Crossly buyers opened under your return policy or try at home; filter by orderId.
ReturnsAPI.listPolicyReturns(orderId: orderId) { (response, error) in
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
 **orderId** | **String** |  | [optional] 

### Return type

**ListPolicyReturnsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listReturns**
```swift
    open class func listReturns(status: String? = nil, source: Source_listReturns? = nil, page: Int? = nil, limit: Int? = nil, assignee: String? = nil, completion: @escaping (_ data: ListReturnsResponse?, _ error: Error?) -> Void)
```

List returns. Default: your return records (the physical-return workflow), status=open|closed|<exact>. source=request: the OPEN return requests buyers made on the Crossly marketplace, newest first; accept or decline each with POST /v1/returns/{id}/accept | decline.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let status = "status_example" // String | 'open' (requested … inspected), 'closed' (restocked, damaged, resold, cancelled) or one exact status. (optional)
let source = "source_example" // String | 'request': the open buyer return requests from the Crossly marketplace instead of your return records. (optional)
let page = 987 // Int |  (optional) (default to 1)
let limit = 987 // Int | Page size, at most 100. (optional) (default to 25)
let assignee = "assignee_example" // String | Work assignment: 'me' (your own seat), 'none' (unassigned), 'any' (assigned to someone) or a team member id. (optional)

// List returns. Default: your return records (the physical-return workflow), status=open|closed|<exact>. source=request: the OPEN return requests buyers made on the Crossly marketplace, newest first; accept or decline each with POST /v1/returns/{id}/accept | decline.
ReturnsAPI.listReturns(status: status, source: source, page: page, limit: limit, assignee: assignee) { (response, error) in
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
 **status** | **String** | &#39;open&#39; (requested … inspected), &#39;closed&#39; (restocked, damaged, resold, cancelled) or one exact status. | [optional] 
 **source** | **String** | &#39;request&#39;: the open buyer return requests from the Crossly marketplace instead of your return records. | [optional] 
 **page** | **Int** |  | [optional] [default to 1]
 **limit** | **Int** | Page size, at most 100. | [optional] [default to 25]
 **assignee** | **String** | Work assignment: &#39;me&#39; (your own seat), &#39;none&#39; (unassigned), &#39;any&#39; (assigned to someone) or a team member id. | [optional] 

### Return type

**ListReturnsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateReturn**
```swift
    open class func updateReturn(id: UUID, updateReturnRequest: UpdateReturnRequest, completion: @escaping (_ data: GetReturnResponse?, _ error: Error?) -> Void)
```

Transition return status (received/inspected/restocked) and bump inventory on restock.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let updateReturnRequest = UpdateReturnRequest(reasonCode: "reasonCode_example", restockingFeeCents: 123, refundOnReceipt: false, status: "status_example", reason: "reason_example", notes: "notes_example", restockedToInventoryItemId: "restockedToInventoryItemId_example") // UpdateReturnRequest | 

// Transition return status (received/inspected/restocked) and bump inventory on restock.
ReturnsAPI.updateReturn(id: id, updateReturnRequest: updateReturnRequest) { (response, error) in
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
 **updateReturnRequest** | **UpdateReturnRequest** |  | 

### Return type

**GetReturnResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateReturnAssignee**
```swift
    open class func updateReturnAssignee(completion: @escaping (_ data: UpdateOrderAssigneeResponse?, _ error: Error?) -> Void)
```

Assign many returns to a teammate, round robin across several, or unassign them (null).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Assign many returns to a teammate, round robin across several, or unassign them (null).
ReturnsAPI.updateReturnAssignee() { (response, error) in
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

**UpdateOrderAssigneeResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateReturnAssigneeById**
```swift
    open class func updateReturnAssigneeById(id: String, completion: @escaping (_ data: UpdateOrderAssigneeByIdResponse?, _ error: Error?) -> Void)
```

Assign one return to a teammate, or unassign it (null).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Assign one return to a teammate, or unassign it (null).
ReturnsAPI.updateReturnAssigneeById(id: id) { (response, error) in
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

**UpdateOrderAssigneeByIdResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

