# WebhooksAPI

All URIs are relative to *https://crossly.net/api*

Method | HTTP request | Description
------------- | ------------- | -------------
[**createWebhook**](WebhooksAPI.md#createwebhook) | **POST** /v1/webhooks | Register a webhook of any type (kind: json|slack|discord|teams|telegram|google_chat|mattermost|basecamp|zapier; default json). eventDelivery false &#x3D; automation only (notify.* steps). Returns the signing secret once (json).
[**createWebhookDeliveryRedeliver**](WebhooksAPI.md#createwebhookdeliveryredeliver) | **POST** /v1/webhooks/{id}/deliveries/{deliveryId}/redeliver | Redeliver one past delivery: a new delivery (new Crossly-Delivery-Id) of the same event id and payload.
[**createWebhookRotateSecret**](WebhooksAPI.md#createwebhookrotatesecret) | **POST** /v1/webhooks/{id}/rotate-secret | Rotate a signed (json) webhook’s signing secret. Returns the new secret once; for 24 h every delivery is signed with the old and the new secret (two v1 values in Crossly-Signature), so you can swap it without missing a delivery.
[**createWebhookTest**](WebhooksAPI.md#createwebhooktest) | **POST** /v1/webhooks/{id}/test | Fire a test to one webhook: test.ping (json/zapier) or a test message (chat types), or a sample of any event (body {\&quot;event\&quot;:\&quot;order.created\&quot;}, payload marked test: true).
[**deleteWebhook**](WebhooksAPI.md#deletewebhook) | **DELETE** /v1/webhooks/{id} | Delete a webhook endpoint.
[**getWebhookDelivery**](WebhooksAPI.md#getwebhookdelivery) | **GET** /v1/webhooks/{id}/deliveries/{deliveryId} | Get one delivery to a webhook: event, status, attempts, the request sent (body and non-secret headers) and the response (HTTP status, body truncated to 2,000 characters, latency).
[**getWebhookStream**](WebhooksAPI.md#getwebhookstream) | **GET** /v1/webhooks/stream | Stream this account&#39;s webhook events as they happen (SSE).
[**listWebhookDeliveries**](WebhooksAPI.md#listwebhookdeliveries) | **GET** /v1/webhooks/{id}/deliveries | List deliveries to one webhook (30 days, newest first): event, status, attempts, last HTTP status and error, payload.
[**listWebhookEvents**](WebhooksAPI.md#listwebhookevents) | **GET** /v1/webhooks/events | List every webhook event you can subscribe to: id, group (family), label, description, and whether a workflow can start on it.
[**listWebhookTypes**](WebhooksAPI.md#listwebhooktypes) | **GET** /v1/webhooks/types | List webhook types (json, slack, discord, teams, telegram, google_chat, mattermost, basecamp, zapier) with their fields and hosts.
[**listWebhooks**](WebhooksAPI.md#listwebhooks) | **GET** /v1/webhooks | List your webhooks of every type. Optional: q (url, name, label or app), status (healthy|failing|disabled), event, kind, failing&#x3D;true, page, pageSize.
[**updateWebhook**](WebhooksAPI.md#updatewebhook) | **PATCH** /v1/webhooks/{id} | Edit a webhook: name, description, events, enabled, eventDelivery, and its destination fields (url, botToken, chatId, channel, headers). The type never changes.


# **createWebhook**
```swift
    open class func createWebhook(createWebhookRequest: CreateWebhookRequest, completion: @escaping (_ data: CreateWebhookResponse?, _ error: Error?) -> Void)
```

Register a webhook of any type (kind: json|slack|discord|teams|telegram|google_chat|mattermost|basecamp|zapier; default json). eventDelivery false = automation only (notify.* steps). Returns the signing secret once (json).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createWebhookRequest = CreateWebhookRequest(kind: "kind_example", url: "url_example", botToken: "botToken_example", chatId: "chatId_example", channel: "channel_example", headers: "TODO", events: ["events_example"], description: "description_example", name: "name_example", eventDelivery: false) // CreateWebhookRequest | 

// Register a webhook of any type (kind: json|slack|discord|teams|telegram|google_chat|mattermost|basecamp|zapier; default json). eventDelivery false = automation only (notify.* steps). Returns the signing secret once (json).
WebhooksAPI.createWebhook(createWebhookRequest: createWebhookRequest) { (response, error) in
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
 **createWebhookRequest** | **CreateWebhookRequest** |  | 

### Return type

**CreateWebhookResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createWebhookDeliveryRedeliver**
```swift
    open class func createWebhookDeliveryRedeliver(id: UUID, deliveryId: UUID, completion: @escaping (_ data: CreateWebhookDeliveryRedeliverResponse?, _ error: Error?) -> Void)
```

Redeliver one past delivery: a new delivery (new Crossly-Delivery-Id) of the same event id and payload.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let deliveryId = 987 // UUID | 

// Redeliver one past delivery: a new delivery (new Crossly-Delivery-Id) of the same event id and payload.
WebhooksAPI.createWebhookDeliveryRedeliver(id: id, deliveryId: deliveryId) { (response, error) in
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
 **deliveryId** | **UUID** |  | 

### Return type

**CreateWebhookDeliveryRedeliverResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createWebhookRotateSecret**
```swift
    open class func createWebhookRotateSecret(id: UUID, completion: @escaping (_ data: CreateWebhookRotateSecretResponse?, _ error: Error?) -> Void)
```

Rotate a signed (json) webhook’s signing secret. Returns the new secret once; for 24 h every delivery is signed with the old and the new secret (two v1 values in Crossly-Signature), so you can swap it without missing a delivery.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// Rotate a signed (json) webhook’s signing secret. Returns the new secret once; for 24 h every delivery is signed with the old and the new secret (two v1 values in Crossly-Signature), so you can swap it without missing a delivery.
WebhooksAPI.createWebhookRotateSecret(id: id) { (response, error) in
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

**CreateWebhookRotateSecretResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createWebhookTest**
```swift
    open class func createWebhookTest(id: UUID, createWebhookTestRequest: CreateWebhookTestRequest? = nil, completion: @escaping (_ data: CreateWebhookTestResponse?, _ error: Error?) -> Void)
```

Fire a test to one webhook: test.ping (json/zapier) or a test message (chat types), or a sample of any event (body {\"event\":\"order.created\"}, payload marked test: true).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let createWebhookTestRequest = CreateWebhookTestRequest(event: "event_example") // CreateWebhookTestRequest |  (optional)

// Fire a test to one webhook: test.ping (json/zapier) or a test message (chat types), or a sample of any event (body {\"event\":\"order.created\"}, payload marked test: true).
WebhooksAPI.createWebhookTest(id: id, createWebhookTestRequest: createWebhookTestRequest) { (response, error) in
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
 **createWebhookTestRequest** | **CreateWebhookTestRequest** |  | [optional] 

### Return type

**CreateWebhookTestResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deleteWebhook**
```swift
    open class func deleteWebhook(id: UUID, completion: @escaping (_ data: OkResponse?, _ error: Error?) -> Void)
```

Delete a webhook endpoint.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// Delete a webhook endpoint.
WebhooksAPI.deleteWebhook(id: id) { (response, error) in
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

# **getWebhookDelivery**
```swift
    open class func getWebhookDelivery(id: UUID, deliveryId: UUID, completion: @escaping (_ data: GetWebhookDeliveryResponse?, _ error: Error?) -> Void)
```

Get one delivery to a webhook: event, status, attempts, the request sent (body and non-secret headers) and the response (HTTP status, body truncated to 2,000 characters, latency).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let deliveryId = 987 // UUID | 

// Get one delivery to a webhook: event, status, attempts, the request sent (body and non-secret headers) and the response (HTTP status, body truncated to 2,000 characters, latency).
WebhooksAPI.getWebhookDelivery(id: id, deliveryId: deliveryId) { (response, error) in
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
 **deliveryId** | **UUID** |  | 

### Return type

**GetWebhookDeliveryResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getWebhookStream**
```swift
    open class func getWebhookStream(completion: @escaping (_ data: String?, _ error: Error?) -> Void)
```

Stream this account's webhook events as they happen (SSE).

A long-lived text/event-stream. Each event is one `data:` line of JSON: {eventName, eventId, createdAt, payload}. Used by `crossly dev` to forward live events to a local URL without exposing the machine to the internet. Does not replay history — you see what happens from the moment you connect.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Stream this account's webhook events as they happen (SSE).
WebhooksAPI.getWebhookStream() { (response, error) in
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

**String**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: text/event-stream, application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listWebhookDeliveries**
```swift
    open class func listWebhookDeliveries(id: UUID, status: Status_listWebhookDeliveries? = nil, limit: Int? = nil, completion: @escaping (_ data: ListWebhookDeliveriesResponse?, _ error: Error?) -> Void)
```

List deliveries to one webhook (30 days, newest first): event, status, attempts, last HTTP status and error, payload.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let status = "status_example" // String |  (optional)
let limit = 987 // Int |  (optional) (default to 25)

// List deliveries to one webhook (30 days, newest first): event, status, attempts, last HTTP status and error, payload.
WebhooksAPI.listWebhookDeliveries(id: id, status: status, limit: limit) { (response, error) in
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
 **status** | **String** |  | [optional] 
 **limit** | **Int** |  | [optional] [default to 25]

### Return type

**ListWebhookDeliveriesResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listWebhookEvents**
```swift
    open class func listWebhookEvents(completion: @escaping (_ data: ListWebhookEventsResponse?, _ error: Error?) -> Void)
```

List every webhook event you can subscribe to: id, group (family), label, description, and whether a workflow can start on it.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// List every webhook event you can subscribe to: id, group (family), label, description, and whether a workflow can start on it.
WebhooksAPI.listWebhookEvents() { (response, error) in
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

**ListWebhookEventsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listWebhookTypes**
```swift
    open class func listWebhookTypes(completion: @escaping (_ data: ListWebhookTypesResponse?, _ error: Error?) -> Void)
```

List webhook types (json, slack, discord, teams, telegram, google_chat, mattermost, basecamp, zapier) with their fields and hosts.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// List webhook types (json, slack, discord, teams, telegram, google_chat, mattermost, basecamp, zapier) with their fields and hosts.
WebhooksAPI.listWebhookTypes() { (response, error) in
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

**ListWebhookTypesResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listWebhooks**
```swift
    open class func listWebhooks(completion: @escaping (_ data: ListWebhooksResponse?, _ error: Error?) -> Void)
```

List your webhooks of every type. Optional: q (url, name, label or app), status (healthy|failing|disabled), event, kind, failing=true, page, pageSize.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// List your webhooks of every type. Optional: q (url, name, label or app), status (healthy|failing|disabled), event, kind, failing=true, page, pageSize.
WebhooksAPI.listWebhooks() { (response, error) in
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

**ListWebhooksResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateWebhook**
```swift
    open class func updateWebhook(id: UUID, updateWebhookRequest: UpdateWebhookRequest? = nil, completion: @escaping (_ data: UpdateWebhookResponse?, _ error: Error?) -> Void)
```

Edit a webhook: name, description, events, enabled, eventDelivery, and its destination fields (url, botToken, chatId, channel, headers). The type never changes.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let updateWebhookRequest = UpdateWebhookRequest(kind: "kind_example", url: "url_example", botToken: "botToken_example", chatId: "chatId_example", channel: "channel_example", headers: "TODO", events: ["events_example"], description: "description_example", name: "name_example", eventDelivery: false, enabled: false) // UpdateWebhookRequest |  (optional)

// Edit a webhook: name, description, events, enabled, eventDelivery, and its destination fields (url, botToken, chatId, channel, headers). The type never changes.
WebhooksAPI.updateWebhook(id: id, updateWebhookRequest: updateWebhookRequest) { (response, error) in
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
 **updateWebhookRequest** | **UpdateWebhookRequest** |  | [optional] 

### Return type

**UpdateWebhookResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

