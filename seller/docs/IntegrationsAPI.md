# IntegrationsAPI

All URIs are relative to *https://crossly.net/api*

Method | HTTP request | Description
------------- | ------------- | -------------
[**createCrmIntegration**](IntegrationsAPI.md#createcrmintegration) | **POST** /v1/crm/integrations | Connect a custom webhook CRM or Mailchimp. HubSpot, Salesforce, Pipedrive and Zoho connect by signing in from the dashboard.
[**createCrmIntegrationTest**](IntegrationsAPI.md#createcrmintegrationtest) | **POST** /v1/crm/integrations/{id}/test | Send a sample buyer to the CRM and report whether it arrived, in one sanitized line.
[**createDesignToolImport**](IntegrationsAPI.md#createdesigntoolimport) | **POST** /v1/design-tools/import | Import Figma frames or Canva pages as images on the Crossly CDN, for the site editor, share cards, ad creatives, Branding drops or lookbooks.
[**createEmailProvider**](IntegrationsAPI.md#createemailprovider) | **POST** /v1/email-providers | Connect an email sender (16 providers). The key is encrypted; the event webhook URL is returned once.
[**createEmailProviderTest**](IntegrationsAPI.md#createemailprovidertest) | **POST** /v1/email-providers/{id}/test | Send a real test email through the sender; the result is one sanitized line.
[**createEmailProviderWebhookUrl**](IntegrationsAPI.md#createemailproviderwebhookurl) | **POST** /v1/email-providers/{id}/webhook-url | Make a new event webhook URL for the sender (the old one stops working). It is returned once.
[**createNotificationIntegration**](IntegrationsAPI.md#createnotificationintegration) | **POST** /v1/notification-integrations | Deprecated alias: add a Slack/Discord/JSON webhook for automations. Use POST /api/v1/webhooks with kind.
[**createNotificationIntegrationTest**](IntegrationsAPI.md#createnotificationintegrationtest) | **POST** /v1/notification-integrations/{id}/test | Deprecated alias: send a test message to a destination. Use POST /api/v1/webhooks/{id}/test.
[**createNotifyAction**](IntegrationsAPI.md#createnotifyaction) | **POST** /v1/notify/actions | Decide a notification action from its signed token (an offer, a reprice, a label buy, a workflow approval). Single use; the token must be your own. Errors: expired (410), already decided (409).
[**createPrintMailCredential**](IntegrationsAPI.md#createprintmailcredential) | **POST** /v1/print-mail/credentials | Save a Lob or PostGrid key (tested against the provider first), with the return address and your per-piece prices.
[**createPrintMailCredentialTest**](IntegrationsAPI.md#createprintmailcredentialtest) | **POST** /v1/print-mail/credentials/test | Check a Lob or PostGrid key with the provider before saving it. Saves nothing, mails nothing.
[**createPrintMailCredentialTestById**](IntegrationsAPI.md#createprintmailcredentialtestbyid) | **POST** /v1/print-mail/credentials/{id}/test | Re-check a saved Lob or PostGrid key; the result is one sanitized line.
[**deleteCrmIntegration**](IntegrationsAPI.md#deletecrmintegration) | **DELETE** /v1/crm/integrations/{id} | Disconnect a CRM. Buyers stop flowing to it; its delivery log goes with it.
[**deleteDesignTool**](IntegrationsAPI.md#deletedesigntool) | **DELETE** /v1/design-tools/{tool} | Disconnect Figma or Canva for the store.
[**deleteEmailProvider**](IntegrationsAPI.md#deleteemailprovider) | **DELETE** /v1/email-providers/{id} | Disconnect an email sender. The next newest becomes the default.
[**deleteNotificationIntegration**](IntegrationsAPI.md#deletenotificationintegration) | **DELETE** /v1/notification-integrations/{id} | Deprecated alias: delete a notification destination. Use DELETE /api/v1/webhooks/{id}.
[**deletePrintMailCredential**](IntegrationsAPI.md#deleteprintmailcredential) | **DELETE** /v1/print-mail/credentials/{id} | Remove a print and mail account.
[**getDesignTool**](IntegrationsAPI.md#getdesigntool) | **GET** /v1/design-tools/{tool} | Whether Figma or Canva is connected for the store, and as whom. Never the token.
[**getIntegration**](IntegrationsAPI.md#getintegration) | **GET** /v1/integrations | Every connected integration of the store (AI, CRM, email senders, design apps) as uniform rows.
[**getPrintMailEstimate**](IntegrationsAPI.md#getprintmailestimate) | **GET** /v1/print-mail/estimate | Estimate a printed lookbook send: pieces × the seller&#39;s own per-piece price, per format the account&#39;s provider prints.
[**listCrmIntegrationLogs**](IntegrationsAPI.md#listcrmintegrationlogs) | **GET** /v1/crm/integrations/{id}/logs | A CRM connection&#39;s delivery log, newest first, paged; filter by status.
[**listCrmIntegrations**](IntegrationsAPI.md#listcrmintegrations) | **GET** /v1/crm/integrations | The store&#39;s CRM connections: provider, name, sync settings, health. Secrets are redacted.
[**listNotificationIntegrations**](IntegrationsAPI.md#listnotificationintegrations) | **GET** /v1/notification-integrations | Deprecated (one release; use GET /api/v1/webhooks): every webhook of the seller as an old-style notification destination (provider slack/discord/webhook, plus kind), and any destination not yet copied to webhooks.
[**listPrintMailCredentials**](IntegrationsAPI.md#listprintmailcredentials) | **GET** /v1/print-mail/credentials | The store&#39;s Lob and PostGrid accounts: mode, key as last 4, return address, per-piece prices.
[**updateCrmIntegration**](IntegrationsAPI.md#updatecrmintegration) | **PATCH** /v1/crm/integrations/{id} | Rename, pause, re-key or change what a CRM receives (sources, opted-in only, field mapping). Blank secrets keep the stored ones.
[**updateDesignTool**](IntegrationsAPI.md#updatedesigntool) | **PUT** /v1/design-tools/{tool} | Connect Figma with a personal access token, or save your own Canva Connect app (client id + secret; finish the Canva sign-in in the dashboard).
[**updateEmailProvider**](IntegrationsAPI.md#updateemailprovider) | **PATCH** /v1/email-providers/{id} | Edit an email sender: label, from address, reply-to, default, settings. Blank secrets keep the stored ones.
[**updateNotificationIntegration**](IntegrationsAPI.md#updatenotificationintegration) | **PATCH** /v1/notification-integrations/{id} | Deprecated alias: edit a notification destination. Use PATCH /api/v1/webhooks/{id}.
[**updatePrintMailCredential**](IntegrationsAPI.md#updateprintmailcredential) | **PATCH** /v1/print-mail/credentials/{id} | Change a print and mail account: label, return address, per-piece prices (cents per format).


# **createCrmIntegration**
```swift
    open class func createCrmIntegration(createCrmIntegrationRequest: CreateCrmIntegrationRequest? = nil, completion: @escaping (_ data: CreateCrmIntegrationResponse?, _ error: Error?) -> Void)
```

Connect a custom webhook CRM or Mailchimp. HubSpot, Salesforce, Pipedrive and Zoho connect by signing in from the dashboard.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createCrmIntegrationRequest = CreateCrmIntegrationRequest(provider: "provider_example", name: "name_example", enabled: false, config: "TODO", sync: CreateCrmIntegrationRequestSync(sources: [CreateCrmIntegrationRequestSyncSourcesItem()], marketingConsentOnly: false, fieldMap: "TODO")) // CreateCrmIntegrationRequest |  (optional)

// Connect a custom webhook CRM or Mailchimp. HubSpot, Salesforce, Pipedrive and Zoho connect by signing in from the dashboard.
IntegrationsAPI.createCrmIntegration(createCrmIntegrationRequest: createCrmIntegrationRequest) { (response, error) in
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
 **createCrmIntegrationRequest** | **CreateCrmIntegrationRequest** |  | [optional] 

### Return type

**CreateCrmIntegrationResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createCrmIntegrationTest**
```swift
    open class func createCrmIntegrationTest(id: String, completion: @escaping (_ data: CreateCrmIntegrationTestResponse?, _ error: Error?) -> Void)
```

Send a sample buyer to the CRM and report whether it arrived, in one sanitized line.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Send a sample buyer to the CRM and report whether it arrived, in one sanitized line.
IntegrationsAPI.createCrmIntegrationTest(id: id) { (response, error) in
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

**CreateCrmIntegrationTestResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createDesignToolImport**
```swift
    open class func createDesignToolImport(createDesignToolImportRequest: CreateDesignToolImportRequest? = nil, completion: @escaping (_ data: CreateDesignToolImportResponse?, _ error: Error?) -> Void)
```

Import Figma frames or Canva pages as images on the Crossly CDN, for the site editor, share cards, ad creatives, Branding drops or lookbooks.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createDesignToolImportRequest = CreateDesignToolImportRequest(file: "file_example", nodeIds: ["nodeIds_example"], tool: "tool_example", use: "use_example", design: "design_example") // CreateDesignToolImportRequest |  (optional)

// Import Figma frames or Canva pages as images on the Crossly CDN, for the site editor, share cards, ad creatives, Branding drops or lookbooks.
IntegrationsAPI.createDesignToolImport(createDesignToolImportRequest: createDesignToolImportRequest) { (response, error) in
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
 **createDesignToolImportRequest** | **CreateDesignToolImportRequest** |  | [optional] 

### Return type

**CreateDesignToolImportResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createEmailProvider**
```swift
    open class func createEmailProvider(createEmailProviderRequest: CreateEmailProviderRequest? = nil, completion: @escaping (_ data: CreateEmailProviderResponse?, _ error: Error?) -> Void)
```

Connect an email sender (16 providers). The key is encrypted; the event webhook URL is returned once.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createEmailProviderRequest = CreateEmailProviderRequest(provider: "provider_example", fromEmail: "fromEmail_example", label: "label_example", fromName: "fromName_example", replyTo: "replyTo_example", config: "TODO", makeDefault: false) // CreateEmailProviderRequest |  (optional)

// Connect an email sender (16 providers). The key is encrypted; the event webhook URL is returned once.
IntegrationsAPI.createEmailProvider(createEmailProviderRequest: createEmailProviderRequest) { (response, error) in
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
 **createEmailProviderRequest** | **CreateEmailProviderRequest** |  | [optional] 

### Return type

**CreateEmailProviderResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createEmailProviderTest**
```swift
    open class func createEmailProviderTest(id: String, createEmailProviderTestRequest: CreateEmailProviderTestRequest? = nil, completion: @escaping (_ data: CreateEmailProviderTestResponse?, _ error: Error?) -> Void)
```

Send a real test email through the sender; the result is one sanitized line.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let createEmailProviderTestRequest = CreateEmailProviderTestRequest(to: "to_example") // CreateEmailProviderTestRequest |  (optional)

// Send a real test email through the sender; the result is one sanitized line.
IntegrationsAPI.createEmailProviderTest(id: id, createEmailProviderTestRequest: createEmailProviderTestRequest) { (response, error) in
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
 **createEmailProviderTestRequest** | **CreateEmailProviderTestRequest** |  | [optional] 

### Return type

**CreateEmailProviderTestResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createEmailProviderWebhookUrl**
```swift
    open class func createEmailProviderWebhookUrl(id: String, completion: @escaping (_ data: CreateEmailProviderWebhookUrlResponse?, _ error: Error?) -> Void)
```

Make a new event webhook URL for the sender (the old one stops working). It is returned once.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Make a new event webhook URL for the sender (the old one stops working). It is returned once.
IntegrationsAPI.createEmailProviderWebhookUrl(id: id) { (response, error) in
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

**CreateEmailProviderWebhookUrlResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createNotificationIntegration**
```swift
    open class func createNotificationIntegration(createNotificationIntegrationRequest: CreateNotificationIntegrationRequest, completion: @escaping (_ data: CreateNotificationIntegrationResponse?, _ error: Error?) -> Void)
```

Deprecated alias: add a Slack/Discord/JSON webhook for automations. Use POST /api/v1/webhooks with kind.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createNotificationIntegrationRequest = CreateNotificationIntegrationRequest(provider: "provider_example", name: "name_example", enabled: false, config: "TODO") // CreateNotificationIntegrationRequest | 

// Deprecated alias: add a Slack/Discord/JSON webhook for automations. Use POST /api/v1/webhooks with kind.
IntegrationsAPI.createNotificationIntegration(createNotificationIntegrationRequest: createNotificationIntegrationRequest) { (response, error) in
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
 **createNotificationIntegrationRequest** | **CreateNotificationIntegrationRequest** |  | 

### Return type

**CreateNotificationIntegrationResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createNotificationIntegrationTest**
```swift
    open class func createNotificationIntegrationTest(id: UUID, completion: @escaping (_ data: CreateNotificationIntegrationTestResponse?, _ error: Error?) -> Void)
```

Deprecated alias: send a test message to a destination. Use POST /api/v1/webhooks/{id}/test.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// Deprecated alias: send a test message to a destination. Use POST /api/v1/webhooks/{id}/test.
IntegrationsAPI.createNotificationIntegrationTest(id: id) { (response, error) in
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

**CreateNotificationIntegrationTestResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createNotifyAction**
```swift
    open class func createNotifyAction(tokenObject: TokenObject, completion: @escaping (_ data: CreateNotifyActionResponse?, _ error: Error?) -> Void)
```

Decide a notification action from its signed token (an offer, a reprice, a label buy, a workflow approval). Single use; the token must be your own. Errors: expired (410), already decided (409).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let tokenObject = TokenObject(token: "token_example") // TokenObject | 

// Decide a notification action from its signed token (an offer, a reprice, a label buy, a workflow approval). Single use; the token must be your own. Errors: expired (410), already decided (409).
IntegrationsAPI.createNotifyAction(tokenObject: tokenObject) { (response, error) in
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
 **tokenObject** | **TokenObject** |  | 

### Return type

**CreateNotifyActionResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createPrintMailCredential**
```swift
    open class func createPrintMailCredential(createPrintMailCredentialRequest: CreatePrintMailCredentialRequest? = nil, completion: @escaping (_ data: CreatePrintMailCredentialResponse?, _ error: Error?) -> Void)
```

Save a Lob or PostGrid key (tested against the provider first), with the return address and your per-piece prices.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createPrintMailCredentialRequest = CreatePrintMailCredentialRequest(provider: "provider_example", apiKey: "apiKey_example", label: "label_example", returnAddress: "TODO", piecePriceCents: "TODO") // CreatePrintMailCredentialRequest |  (optional)

// Save a Lob or PostGrid key (tested against the provider first), with the return address and your per-piece prices.
IntegrationsAPI.createPrintMailCredential(createPrintMailCredentialRequest: createPrintMailCredentialRequest) { (response, error) in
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
 **createPrintMailCredentialRequest** | **CreatePrintMailCredentialRequest** |  | [optional] 

### Return type

**CreatePrintMailCredentialResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createPrintMailCredentialTest**
```swift
    open class func createPrintMailCredentialTest(createPrintMailCredentialTestRequest: CreatePrintMailCredentialTestRequest? = nil, completion: @escaping (_ data: CreatePrintMailCredentialTestResponse?, _ error: Error?) -> Void)
```

Check a Lob or PostGrid key with the provider before saving it. Saves nothing, mails nothing.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createPrintMailCredentialTestRequest = CreatePrintMailCredentialTestRequest(provider: "provider_example", apiKey: "apiKey_example") // CreatePrintMailCredentialTestRequest |  (optional)

// Check a Lob or PostGrid key with the provider before saving it. Saves nothing, mails nothing.
IntegrationsAPI.createPrintMailCredentialTest(createPrintMailCredentialTestRequest: createPrintMailCredentialTestRequest) { (response, error) in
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
 **createPrintMailCredentialTestRequest** | **CreatePrintMailCredentialTestRequest** |  | [optional] 

### Return type

**CreatePrintMailCredentialTestResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createPrintMailCredentialTestById**
```swift
    open class func createPrintMailCredentialTestById(id: String, completion: @escaping (_ data: CreatePrintMailCredentialTestByIdResponse?, _ error: Error?) -> Void)
```

Re-check a saved Lob or PostGrid key; the result is one sanitized line.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Re-check a saved Lob or PostGrid key; the result is one sanitized line.
IntegrationsAPI.createPrintMailCredentialTestById(id: id) { (response, error) in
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

**CreatePrintMailCredentialTestByIdResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deleteCrmIntegration**
```swift
    open class func deleteCrmIntegration(id: String, completion: @escaping (_ data: UpdateGroupBuyResponse?, _ error: Error?) -> Void)
```

Disconnect a CRM. Buyers stop flowing to it; its delivery log goes with it.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Disconnect a CRM. Buyers stop flowing to it; its delivery log goes with it.
IntegrationsAPI.deleteCrmIntegration(id: id) { (response, error) in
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

**UpdateGroupBuyResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deleteDesignTool**
```swift
    open class func deleteDesignTool(tool: String, completion: @escaping (_ data: UpdateGroupBuyResponse?, _ error: Error?) -> Void)
```

Disconnect Figma or Canva for the store.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let tool = "tool_example" // String | 

// Disconnect Figma or Canva for the store.
IntegrationsAPI.deleteDesignTool(tool: tool) { (response, error) in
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
 **tool** | **String** |  | 

### Return type

**UpdateGroupBuyResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deleteEmailProvider**
```swift
    open class func deleteEmailProvider(id: String, completion: @escaping (_ data: UpdateGroupBuyResponse?, _ error: Error?) -> Void)
```

Disconnect an email sender. The next newest becomes the default.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Disconnect an email sender. The next newest becomes the default.
IntegrationsAPI.deleteEmailProvider(id: id) { (response, error) in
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

**UpdateGroupBuyResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deleteNotificationIntegration**
```swift
    open class func deleteNotificationIntegration(id: UUID, completion: @escaping (_ data: OkResponse?, _ error: Error?) -> Void)
```

Deprecated alias: delete a notification destination. Use DELETE /api/v1/webhooks/{id}.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// Deprecated alias: delete a notification destination. Use DELETE /api/v1/webhooks/{id}.
IntegrationsAPI.deleteNotificationIntegration(id: id) { (response, error) in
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

# **deletePrintMailCredential**
```swift
    open class func deletePrintMailCredential(id: String, completion: @escaping (_ data: UpdateGroupBuyResponse?, _ error: Error?) -> Void)
```

Remove a print and mail account.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Remove a print and mail account.
IntegrationsAPI.deletePrintMailCredential(id: id) { (response, error) in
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

**UpdateGroupBuyResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getDesignTool**
```swift
    open class func getDesignTool(tool: String, completion: @escaping (_ data: GetDesignToolResponse?, _ error: Error?) -> Void)
```

Whether Figma or Canva is connected for the store, and as whom. Never the token.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let tool = "tool_example" // String | 

// Whether Figma or Canva is connected for the store, and as whom. Never the token.
IntegrationsAPI.getDesignTool(tool: tool) { (response, error) in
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
 **tool** | **String** |  | 

### Return type

**GetDesignToolResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getIntegration**
```swift
    open class func getIntegration(completion: @escaping (_ data: GetIntegrationResponse?, _ error: Error?) -> Void)
```

Every connected integration of the store (AI, CRM, email senders, design apps) as uniform rows.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Every connected integration of the store (AI, CRM, email senders, design apps) as uniform rows.
IntegrationsAPI.getIntegration() { (response, error) in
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

**GetIntegrationResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getPrintMailEstimate**
```swift
    open class func getPrintMailEstimate(lookbookId: String, count: Double, credentialId: String? = nil, format: Format_getPrintMailEstimate? = nil, completion: @escaping (_ data: GetPrintMailEstimateResponse?, _ error: Error?) -> Void)
```

Estimate a printed lookbook send: pieces × the seller's own per-piece price, per format the account's provider prints.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let lookbookId = "lookbookId_example" // String | 
let count = 987 // Double | 
let credentialId = "credentialId_example" // String |  (optional)
let format = "format_example" // String |  (optional)

// Estimate a printed lookbook send: pieces × the seller's own per-piece price, per format the account's provider prints.
IntegrationsAPI.getPrintMailEstimate(lookbookId: lookbookId, count: count, credentialId: credentialId, format: format) { (response, error) in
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
 **lookbookId** | **String** |  | 
 **count** | **Double** |  | 
 **credentialId** | **String** |  | [optional] 
 **format** | **String** |  | [optional] 

### Return type

**GetPrintMailEstimateResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listCrmIntegrationLogs**
```swift
    open class func listCrmIntegrationLogs(id: String, page: Double? = nil, pageSize: Double? = nil, status: Status_listCrmIntegrationLogs? = nil, completion: @escaping (_ data: ListCrmIntegrationLogsResponse?, _ error: Error?) -> Void)
```

A CRM connection's delivery log, newest first, paged; filter by status.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let page = 987 // Double |  (optional)
let pageSize = 987 // Double |  (optional)
let status = "status_example" // String |  (optional)

// A CRM connection's delivery log, newest first, paged; filter by status.
IntegrationsAPI.listCrmIntegrationLogs(id: id, page: page, pageSize: pageSize, status: status) { (response, error) in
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
 **page** | **Double** |  | [optional] 
 **pageSize** | **Double** |  | [optional] 
 **status** | **String** |  | [optional] 

### Return type

**ListCrmIntegrationLogsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listCrmIntegrations**
```swift
    open class func listCrmIntegrations(completion: @escaping (_ data: ListCrmIntegrationsResponse?, _ error: Error?) -> Void)
```

The store's CRM connections: provider, name, sync settings, health. Secrets are redacted.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// The store's CRM connections: provider, name, sync settings, health. Secrets are redacted.
IntegrationsAPI.listCrmIntegrations() { (response, error) in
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

**ListCrmIntegrationsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listNotificationIntegrations**
```swift
    open class func listNotificationIntegrations(completion: @escaping (_ data: ListNotificationIntegrationsResponse?, _ error: Error?) -> Void)
```

Deprecated (one release; use GET /api/v1/webhooks): every webhook of the seller as an old-style notification destination (provider slack/discord/webhook, plus kind), and any destination not yet copied to webhooks.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Deprecated (one release; use GET /api/v1/webhooks): every webhook of the seller as an old-style notification destination (provider slack/discord/webhook, plus kind), and any destination not yet copied to webhooks.
IntegrationsAPI.listNotificationIntegrations() { (response, error) in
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

**ListNotificationIntegrationsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listPrintMailCredentials**
```swift
    open class func listPrintMailCredentials(completion: @escaping (_ data: ListPrintMailCredentialsResponse?, _ error: Error?) -> Void)
```

The store's Lob and PostGrid accounts: mode, key as last 4, return address, per-piece prices.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// The store's Lob and PostGrid accounts: mode, key as last 4, return address, per-piece prices.
IntegrationsAPI.listPrintMailCredentials() { (response, error) in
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

**ListPrintMailCredentialsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateCrmIntegration**
```swift
    open class func updateCrmIntegration(id: String, updateCrmIntegrationRequest: UpdateCrmIntegrationRequest? = nil, completion: @escaping (_ data: CreateCrmIntegrationResponse?, _ error: Error?) -> Void)
```

Rename, pause, re-key or change what a CRM receives (sources, opted-in only, field mapping). Blank secrets keep the stored ones.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let updateCrmIntegrationRequest = UpdateCrmIntegrationRequest(name: "name_example", enabled: false, config: "TODO", sync: CreateCrmIntegrationRequestSync(sources: [CreateCrmIntegrationRequestSyncSourcesItem()], marketingConsentOnly: false, fieldMap: "TODO")) // UpdateCrmIntegrationRequest |  (optional)

// Rename, pause, re-key or change what a CRM receives (sources, opted-in only, field mapping). Blank secrets keep the stored ones.
IntegrationsAPI.updateCrmIntegration(id: id, updateCrmIntegrationRequest: updateCrmIntegrationRequest) { (response, error) in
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
 **updateCrmIntegrationRequest** | **UpdateCrmIntegrationRequest** |  | [optional] 

### Return type

**CreateCrmIntegrationResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateDesignTool**
```swift
    open class func updateDesignTool(tool: String, tokenObject: TokenObject? = nil, completion: @escaping (_ data: UpdateDesignToolResponse?, _ error: Error?) -> Void)
```

Connect Figma with a personal access token, or save your own Canva Connect app (client id + secret; finish the Canva sign-in in the dashboard).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let tool = "tool_example" // String | 
let tokenObject = TokenObject(token: "token_example") // TokenObject |  (optional)

// Connect Figma with a personal access token, or save your own Canva Connect app (client id + secret; finish the Canva sign-in in the dashboard).
IntegrationsAPI.updateDesignTool(tool: tool, tokenObject: tokenObject) { (response, error) in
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
 **tool** | **String** |  | 
 **tokenObject** | **TokenObject** |  | [optional] 

### Return type

**UpdateDesignToolResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateEmailProvider**
```swift
    open class func updateEmailProvider(id: String, updateEmailProviderRequest: UpdateEmailProviderRequest? = nil, completion: @escaping (_ data: UpdateEmailProviderResponse?, _ error: Error?) -> Void)
```

Edit an email sender: label, from address, reply-to, default, settings. Blank secrets keep the stored ones.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let updateEmailProviderRequest = UpdateEmailProviderRequest(provider: "provider_example", label: "label_example", fromEmail: "fromEmail_example", fromName: "fromName_example", replyTo: "replyTo_example", config: "TODO", makeDefault: false) // UpdateEmailProviderRequest |  (optional)

// Edit an email sender: label, from address, reply-to, default, settings. Blank secrets keep the stored ones.
IntegrationsAPI.updateEmailProvider(id: id, updateEmailProviderRequest: updateEmailProviderRequest) { (response, error) in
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
 **updateEmailProviderRequest** | **UpdateEmailProviderRequest** |  | [optional] 

### Return type

**UpdateEmailProviderResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateNotificationIntegration**
```swift
    open class func updateNotificationIntegration(id: UUID, updateNotificationIntegrationRequest: UpdateNotificationIntegrationRequest, completion: @escaping (_ data: OkResponse?, _ error: Error?) -> Void)
```

Deprecated alias: edit a notification destination. Use PATCH /api/v1/webhooks/{id}.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let updateNotificationIntegrationRequest = UpdateNotificationIntegrationRequest(name: "name_example", enabled: false, config: "TODO") // UpdateNotificationIntegrationRequest | 

// Deprecated alias: edit a notification destination. Use PATCH /api/v1/webhooks/{id}.
IntegrationsAPI.updateNotificationIntegration(id: id, updateNotificationIntegrationRequest: updateNotificationIntegrationRequest) { (response, error) in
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
 **updateNotificationIntegrationRequest** | **UpdateNotificationIntegrationRequest** |  | 

### Return type

**OkResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updatePrintMailCredential**
```swift
    open class func updatePrintMailCredential(id: String, updatePrintMailCredentialRequest: UpdatePrintMailCredentialRequest? = nil, completion: @escaping (_ data: CreatePrintMailCredentialResponse?, _ error: Error?) -> Void)
```

Change a print and mail account: label, return address, per-piece prices (cents per format).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let updatePrintMailCredentialRequest = UpdatePrintMailCredentialRequest(label: "label_example", returnAddress: "TODO", piecePriceCents: "TODO") // UpdatePrintMailCredentialRequest |  (optional)

// Change a print and mail account: label, return address, per-piece prices (cents per format).
IntegrationsAPI.updatePrintMailCredential(id: id, updatePrintMailCredentialRequest: updatePrintMailCredentialRequest) { (response, error) in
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
 **updatePrintMailCredentialRequest** | **UpdatePrintMailCredentialRequest** |  | [optional] 

### Return type

**CreatePrintMailCredentialResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

