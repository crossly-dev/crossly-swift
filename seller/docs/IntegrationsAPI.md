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
[**createIntegrationLinearIssue**](IntegrationsAPI.md#createintegrationlinearissue) | **POST** /v1/integrations/linear/issues | Create a Linear issue from a listing, order, inventory item, workflow or marketplace connection, in the connection&#39;s team (or &#x60;teamId&#x60;). The body links back to the record in Crossly.
[**createIntegrationNotionConnectUrl**](IntegrationsAPI.md#createintegrationnotionconnecturl) | **POST** /v1/integrations/notion/connect-url | The Notion consent URL to open in a browser. Share one page in Notion&#39;s picker; Crossly makes its databases there.
[**createIntegrationNotionSync**](IntegrationsAPI.md#createintegrationnotionsync) | **POST** /v1/integrations/notion/sync | Sync now: queue a full sync (changed rows written, rows gone from Crossly moved to the Notion trash).
[**createIntegrationQuickbookAccountDefault**](IntegrationsAPI.md#createintegrationquickbookaccountdefault) | **POST** /v1/integrations/quickbooks/accounts/defaults | Create the default accounts and items the company is missing (Marketplace Sales, Marketplace Fees, …) and map them.
[**createIntegrationQuickbookConnectUrl**](IntegrationsAPI.md#createintegrationquickbookconnecturl) | **POST** /v1/integrations/quickbooks/connect-url | Intuit&#39;s consent URL to open in a browser. Connecting lands on the QuickBooks settings page.
[**createIntegrationQuickbookDocRepost**](IntegrationsAPI.md#createintegrationquickbookdocrepost) | **POST** /v1/integrations/quickbooks/docs/{id}/repost | Post a failed document, or one deleted or voided in QuickBooks, again (queued with the next sync).
[**createIntegrationQuickbookStart**](IntegrationsAPI.md#createintegrationquickbookstart) | **POST** /v1/integrations/quickbooks/start | Start syncing with the current settings: posts every sale since the start date, then keeps posting daily.
[**createIntegrationQuickbookSync**](IntegrationsAPI.md#createintegrationquickbooksync) | **POST** /v1/integrations/quickbooks/sync | Sync now: queue a sync (new sales and refunds assigned and posted, failed documents retried).
[**createIntegrationSlackTest**](IntegrationsAPI.md#createintegrationslacktest) | **POST** /v1/integrations/slack/{id}/test | Post a test message to the chosen channel.
[**createIntegrationSupabaseConnectUrl**](IntegrationsAPI.md#createintegrationsupabaseconnecturl) | **POST** /v1/integrations/supabase/connect-url | The Supabase consent URL to open in a browser. After consent the seller lands on Settings › Integrations › Supabase to pick a project.
[**createIntegrationSupabaseSync**](IntegrationsAPI.md#createintegrationsupabasesync) | **POST** /v1/integrations/supabase/sync | Sync now: queue a full sync (every row upserted, rows gone from Crossly removed).
[**createNotificationIntegration**](IntegrationsAPI.md#createnotificationintegration) | **POST** /v1/notification-integrations | Deprecated alias: add a Slack/Discord/JSON webhook for automations. Use POST /api/v1/webhooks with kind.
[**createNotificationIntegrationTest**](IntegrationsAPI.md#createnotificationintegrationtest) | **POST** /v1/notification-integrations/{id}/test | Deprecated alias: send a test message to a destination. Use POST /api/v1/webhooks/{id}/test.
[**createNotifyAction**](IntegrationsAPI.md#createnotifyaction) | **POST** /v1/notify/actions | Decide a notification action from its signed token (an offer, a reprice, a label buy, a workflow approval). Single use; the token must be your own. Errors: expired (410), already decided (409).
[**createPrintMailCredential**](IntegrationsAPI.md#createprintmailcredential) | **POST** /v1/print-mail/credentials | Save a Lob or PostGrid key (tested against the provider first), with the return address and your per-piece prices.
[**createPrintMailCredentialTest**](IntegrationsAPI.md#createprintmailcredentialtest) | **POST** /v1/print-mail/credentials/test | Check a Lob or PostGrid key with the provider before saving it. Saves nothing, mails nothing.
[**createPrintMailCredentialTestById**](IntegrationsAPI.md#createprintmailcredentialtestbyid) | **POST** /v1/print-mail/credentials/{id}/test | Re-check a saved Lob or PostGrid key; the result is one sanitized line.
[**deleteCrmIntegration**](IntegrationsAPI.md#deletecrmintegration) | **DELETE** /v1/crm/integrations/{id} | Disconnect a CRM. Buyers stop flowing to it; its delivery log goes with it.
[**deleteDesignTool**](IntegrationsAPI.md#deletedesigntool) | **DELETE** /v1/design-tools/{tool} | Disconnect Figma or Canva for the store.
[**deleteDiscord**](IntegrationsAPI.md#deletediscord) | **DELETE** /v1/discord | Disconnect your Discord account: alerts and store commands stop.
[**deleteDiscordFeed**](IntegrationsAPI.md#deletediscordfeed) | **DELETE** /v1/discord/feeds/{id} | Turn off a store feed you set up in a Discord channel.
[**deleteEmailProvider**](IntegrationsAPI.md#deleteemailprovider) | **DELETE** /v1/email-providers/{id} | Disconnect an email sender. The next newest becomes the default.
[**deleteIntegrationLinear**](IntegrationsAPI.md#deleteintegrationlinear) | **DELETE** /v1/integrations/linear | Disconnect Linear from the store: the token is revoked at Linear and deleted from Crossly.
[**deleteIntegrationNotion**](IntegrationsAPI.md#deleteintegrationnotion) | **DELETE** /v1/integrations/notion | Disconnect Notion for this store: Crossly revokes and forgets its token and stops syncing. The databases stay in Notion.
[**deleteIntegrationQuickbook**](IntegrationsAPI.md#deleteintegrationquickbook) | **DELETE** /v1/integrations/quickbooks | Disconnect QuickBooks for this store: Crossly revokes and forgets its tokens and stops posting. Posted documents stay in QuickBooks.
[**deleteIntegrationSentry**](IntegrationsAPI.md#deleteintegrationsentry) | **DELETE** /v1/integrations/sentry | Disconnect the store&#39;s Sentry integration (its tokens are deleted).
[**deleteIntegrationSentryLink**](IntegrationsAPI.md#deleteintegrationsentrylink) | **DELETE** /v1/integrations/sentry/links/{id} | Unlink one Sentry issue from its Crossly record.
[**deleteIntegrationSlack**](IntegrationsAPI.md#deleteintegrationslack) | **DELETE** /v1/integrations/slack/{id} | Disconnect a Slack workspace from the store: Slack revokes the bot token and Crossly deletes it.
[**deleteIntegrationSupabase**](IntegrationsAPI.md#deleteintegrationsupabase) | **DELETE** /v1/integrations/supabase | Disconnect Supabase: Crossly forgets its tokens and stops syncing. The crossly tables stay in the project.
[**deleteNotificationIntegration**](IntegrationsAPI.md#deletenotificationintegration) | **DELETE** /v1/notification-integrations/{id} | Deprecated alias: delete a notification destination. Use DELETE /api/v1/webhooks/{id}.
[**deletePrintMailCredential**](IntegrationsAPI.md#deleteprintmailcredential) | **DELETE** /v1/print-mail/credentials/{id} | Remove a print and mail account.
[**getDesignTool**](IntegrationsAPI.md#getdesigntool) | **GET** /v1/design-tools/{tool} | Whether Figma or Canva is connected for the store, and as whom. Never the token.
[**getDiscord**](IntegrationsAPI.md#getdiscord) | **GET** /v1/discord | Your Crossly Discord app link: Discord account, whether DMs reach you, install links, alert settings and channel feeds.
[**getIntegration**](IntegrationsAPI.md#getintegration) | **GET** /v1/integrations | Every connected integration of the store (AI, CRM, email senders, design apps) as uniform rows.
[**getIntegrationLinear**](IntegrationsAPI.md#getintegrationlinear) | **GET** /v1/integrations/linear | The store&#39;s Linear connection: workspace, team, project, labels, event toggles and status (never a token). &#x60;configured&#x60; is false when this deployment has no Linear app.
[**getIntegrationNotion**](IntegrationsAPI.md#getintegrationnotion) | **GET** /v1/integrations/notion | The store&#39;s Notion sync: workspace, parent page, the Crossly databases, last sync, rows per database, the last error.
[**getIntegrationQuickbook**](IntegrationsAPI.md#getintegrationquickbook) | **GET** /v1/integrations/quickbooks | The store&#39;s QuickBooks Online connection: company, settings, last sync, failed and out-of-sync documents, the last error.
[**getIntegrationSentry**](IntegrationsAPI.md#getintegrationsentry) | **GET** /v1/integrations/sentry | The store&#39;s Sentry integration: configured, install link, linked org and status.
[**getIntegrationSlack**](IntegrationsAPI.md#getintegrationslack) | **GET** /v1/integrations/slack | The store&#39;s Slack workspaces: channel, event toggles and status (never a token). &#x60;configured&#x60; is false when this deployment has no Slack app.
[**getIntegrationSlackChannel**](IntegrationsAPI.md#getintegrationslackchannel) | **GET** /v1/integrations/slack/{id}/channels | Channels the Crossly bot can see in that workspace (public, and private ones it was invited to).
[**getIntegrationSupabase**](IntegrationsAPI.md#getintegrationsupabase) | **GET** /v1/integrations/supabase | Supabase sync status: the project, the crossly schema version, last sync, row counts per table, the last error.
[**getPrintMailEstimate**](IntegrationsAPI.md#getprintmailestimate) | **GET** /v1/print-mail/estimate | Estimate a printed lookbook send: pieces × the seller&#39;s own per-piece price, per format the account&#39;s provider prints.
[**listCrmIntegrationLogs**](IntegrationsAPI.md#listcrmintegrationlogs) | **GET** /v1/crm/integrations/{id}/logs | A CRM connection&#39;s delivery log, newest first, paged; filter by status.
[**listCrmIntegrations**](IntegrationsAPI.md#listcrmintegrations) | **GET** /v1/crm/integrations | The store&#39;s CRM connections: provider, name, sync settings, health. Secrets are redacted.
[**listIntegrationLinearIssues**](IntegrationsAPI.md#listintegrationlinearissues) | **GET** /v1/integrations/linear/issues | Linear issues Crossly filed for the store (newest first): by store events and by hand. Filter by &#x60;recordType&#x60; + &#x60;recordId&#x60;, or &#x60;state&#x60;.
[**listIntegrationLinearTeamLabels**](IntegrationsAPI.md#listintegrationlinearteamlabels) | **GET** /v1/integrations/linear/teams/{teamId}/labels | A Linear team&#39;s labels and the workspace&#39;s labels, for &#x60;labelIds&#x60;.
[**listIntegrationLinearTeamProjects**](IntegrationsAPI.md#listintegrationlinearteamprojects) | **GET** /v1/integrations/linear/teams/{teamId}/projects | A Linear team&#39;s projects, for &#x60;projectId&#x60;.
[**listIntegrationLinearTeams**](IntegrationsAPI.md#listintegrationlinearteams) | **GET** /v1/integrations/linear/teams | Teams in the connected Linear workspace, for &#x60;teamId&#x60;.
[**listIntegrationNotionPages**](IntegrationsAPI.md#listintegrationnotionpages) | **GET** /v1/integrations/notion/pages | The Notion pages shared with Crossly (id, title, url, icon), to pick the one the databases go under.
[**listIntegrationQuickbookAccounts**](IntegrationsAPI.md#listintegrationquickbookaccounts) | **GET** /v1/integrations/quickbooks/accounts | The QuickBooks company&#39;s active accounts (id, name, type), for the account mapping.
[**listIntegrationQuickbookDocs**](IntegrationsAPI.md#listintegrationquickbookdocs) | **GET** /v1/integrations/quickbooks/docs | Sync history: the QuickBooks documents Crossly posted or will post, newest first, with status and error. Page with &#x60;cursor&#x60;.
[**listIntegrationQuickbookTaxCodes**](IntegrationsAPI.md#listintegrationquickbooktaxcodes) | **GET** /v1/integrations/quickbooks/tax-codes | The QuickBooks company&#39;s tax codes (companies outside the US pick the exempt one every line carries).
[**listIntegrationSentryActions**](IntegrationsAPI.md#listintegrationsentryactions) | **GET** /v1/integrations/sentry/actions | The Sentry Alert Action log: each alert event Crossly acted on and what it did.
[**listIntegrationSentryLinks**](IntegrationsAPI.md#listintegrationsentrylinks) | **GET** /v1/integrations/sentry/links | Sentry issues linked to the store&#39;s listings, orders and workflow runs.
[**listIntegrationSupabaseProjects**](IntegrationsAPI.md#listintegrationsupabaseprojects) | **GET** /v1/integrations/supabase/projects | The connected Supabase account&#39;s projects (ref, name, region, status), to pick one.
[**listNotificationIntegrations**](IntegrationsAPI.md#listnotificationintegrations) | **GET** /v1/notification-integrations | Deprecated (one release; use GET /api/v1/webhooks): every webhook of the seller as an old-style notification destination (provider slack/discord/webhook, plus kind), and any destination not yet copied to webhooks.
[**listPrintMailCredentials**](IntegrationsAPI.md#listprintmailcredentials) | **GET** /v1/print-mail/credentials | The store&#39;s Lob and PostGrid accounts: mode, key as last 4, return address, per-piece prices.
[**updateCrmIntegration**](IntegrationsAPI.md#updatecrmintegration) | **PATCH** /v1/crm/integrations/{id} | Rename, pause, re-key or change what a CRM receives (sources, opted-in only, field mapping). Blank secrets keep the stored ones.
[**updateDesignTool**](IntegrationsAPI.md#updatedesigntool) | **PUT** /v1/design-tools/{tool} | Connect Figma with a personal access token, or save your own Canva Connect app (client id + secret; finish the Canva sign-in in the dashboard).
[**updateDiscordAlert**](IntegrationsAPI.md#updatediscordalert) | **PATCH** /v1/discord/alerts | Which alerts reach you in Discord, and instant or one daily summary at an hour of your timezone.
[**updateEmailProvider**](IntegrationsAPI.md#updateemailprovider) | **PATCH** /v1/email-providers/{id} | Edit an email sender: label, from address, reply-to, default, settings. Blank secrets keep the stored ones.
[**updateIntegrationLinear**](IntegrationsAPI.md#updateintegrationlinear) | **PATCH** /v1/integrations/linear | Set the team issues are filed in (&#x60;teamId&#x60;, null stops automatic issues), the project and labels, and which store events file an issue (&#x60;events&#x60;).
[**updateIntegrationNotionPage**](IntegrationsAPI.md#updateintegrationnotionpage) | **PUT** /v1/integrations/notion/page | Sync under this Notion page: makes the Crossly Sales and Inventory databases (and Listings, when on) there now and queues the first full sync.
[**updateIntegrationNotionSetting**](IntegrationsAPI.md#updateintegrationnotionsetting) | **PATCH** /v1/integrations/notion/settings | Turn the optional Crossly Listings database on or off.
[**updateIntegrationQuickbookSetting**](IntegrationsAPI.md#updateintegrationquickbooksetting) | **PATCH** /v1/integrations/quickbooks/settings | Change the sync settings: summary or per-order mode, start date, time zone, clearing account mode, COGS posting, the account mapping (role → QuickBooks account id) and the tax code.
[**updateIntegrationSlack**](IntegrationsAPI.md#updateintegrationslack) | **PATCH** /v1/integrations/slack/{id} | Set the channel Crossly posts to (&#x60;channelId&#x60;, null to stop) and which events it posts (&#x60;notify&#x60;).
[**updateIntegrationSupabaseProject**](IntegrationsAPI.md#updateintegrationsupabaseproject) | **PUT** /v1/integrations/supabase/project | Sync into this Supabase project: creates the crossly schema there now and queues the first full sync.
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

# **createIntegrationLinearIssue**
```swift
    open class func createIntegrationLinearIssue(createIntegrationLinearIssueRequest: CreateIntegrationLinearIssueRequest? = nil, completion: @escaping (_ data: CreateIntegrationLinearIssueResponse?, _ error: Error?) -> Void)
```

Create a Linear issue from a listing, order, inventory item, workflow or marketplace connection, in the connection's team (or `teamId`). The body links back to the record in Crossly.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createIntegrationLinearIssueRequest = CreateIntegrationLinearIssueRequest(recordType: "recordType_example", recordId: "recordId_example", title: "title_example", description: "description_example", priority: 123, teamId: "teamId_example") // CreateIntegrationLinearIssueRequest |  (optional)

// Create a Linear issue from a listing, order, inventory item, workflow or marketplace connection, in the connection's team (or `teamId`). The body links back to the record in Crossly.
IntegrationsAPI.createIntegrationLinearIssue(createIntegrationLinearIssueRequest: createIntegrationLinearIssueRequest) { (response, error) in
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
 **createIntegrationLinearIssueRequest** | **CreateIntegrationLinearIssueRequest** |  | [optional] 

### Return type

**CreateIntegrationLinearIssueResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createIntegrationNotionConnectUrl**
```swift
    open class func createIntegrationNotionConnectUrl(completion: @escaping (_ data: IntegrationResponse?, _ error: Error?) -> Void)
```

The Notion consent URL to open in a browser. Share one page in Notion's picker; Crossly makes its databases there.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// The Notion consent URL to open in a browser. Share one page in Notion's picker; Crossly makes its databases there.
IntegrationsAPI.createIntegrationNotionConnectUrl() { (response, error) in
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

**IntegrationResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createIntegrationNotionSync**
```swift
    open class func createIntegrationNotionSync(completion: @escaping (_ data: IntegrationResponse2?, _ error: Error?) -> Void)
```

Sync now: queue a full sync (changed rows written, rows gone from Crossly moved to the Notion trash).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Sync now: queue a full sync (changed rows written, rows gone from Crossly moved to the Notion trash).
IntegrationsAPI.createIntegrationNotionSync() { (response, error) in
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

**IntegrationResponse2**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createIntegrationQuickbookAccountDefault**
```swift
    open class func createIntegrationQuickbookAccountDefault(completion: @escaping (_ data: CreateIntegrationQuickbookStartResponse?, _ error: Error?) -> Void)
```

Create the default accounts and items the company is missing (Marketplace Sales, Marketplace Fees, …) and map them.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Create the default accounts and items the company is missing (Marketplace Sales, Marketplace Fees, …) and map them.
IntegrationsAPI.createIntegrationQuickbookAccountDefault() { (response, error) in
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

**CreateIntegrationQuickbookStartResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createIntegrationQuickbookConnectUrl**
```swift
    open class func createIntegrationQuickbookConnectUrl(completion: @escaping (_ data: IntegrationResponse?, _ error: Error?) -> Void)
```

Intuit's consent URL to open in a browser. Connecting lands on the QuickBooks settings page.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Intuit's consent URL to open in a browser. Connecting lands on the QuickBooks settings page.
IntegrationsAPI.createIntegrationQuickbookConnectUrl() { (response, error) in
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

**IntegrationResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createIntegrationQuickbookDocRepost**
```swift
    open class func createIntegrationQuickbookDocRepost(id: String, completion: @escaping (_ data: CreateIntegrationQuickbookDocRepostResponse?, _ error: Error?) -> Void)
```

Post a failed document, or one deleted or voided in QuickBooks, again (queued with the next sync).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Post a failed document, or one deleted or voided in QuickBooks, again (queued with the next sync).
IntegrationsAPI.createIntegrationQuickbookDocRepost(id: id) { (response, error) in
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

**CreateIntegrationQuickbookDocRepostResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createIntegrationQuickbookStart**
```swift
    open class func createIntegrationQuickbookStart(completion: @escaping (_ data: CreateIntegrationQuickbookStartResponse?, _ error: Error?) -> Void)
```

Start syncing with the current settings: posts every sale since the start date, then keeps posting daily.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Start syncing with the current settings: posts every sale since the start date, then keeps posting daily.
IntegrationsAPI.createIntegrationQuickbookStart() { (response, error) in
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

**CreateIntegrationQuickbookStartResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createIntegrationQuickbookSync**
```swift
    open class func createIntegrationQuickbookSync(completion: @escaping (_ data: IntegrationResponse2?, _ error: Error?) -> Void)
```

Sync now: queue a sync (new sales and refunds assigned and posted, failed documents retried).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Sync now: queue a sync (new sales and refunds assigned and posted, failed documents retried).
IntegrationsAPI.createIntegrationQuickbookSync() { (response, error) in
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

**IntegrationResponse2**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createIntegrationSlackTest**
```swift
    open class func createIntegrationSlackTest(id: String, completion: @escaping (_ data: CreateIntegrationSlackTestResponse?, _ error: Error?) -> Void)
```

Post a test message to the chosen channel.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Post a test message to the chosen channel.
IntegrationsAPI.createIntegrationSlackTest(id: id) { (response, error) in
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

**CreateIntegrationSlackTestResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createIntegrationSupabaseConnectUrl**
```swift
    open class func createIntegrationSupabaseConnectUrl(completion: @escaping (_ data: IntegrationResponse?, _ error: Error?) -> Void)
```

The Supabase consent URL to open in a browser. After consent the seller lands on Settings › Integrations › Supabase to pick a project.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// The Supabase consent URL to open in a browser. After consent the seller lands on Settings › Integrations › Supabase to pick a project.
IntegrationsAPI.createIntegrationSupabaseConnectUrl() { (response, error) in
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

**IntegrationResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createIntegrationSupabaseSync**
```swift
    open class func createIntegrationSupabaseSync(completion: @escaping (_ data: IntegrationResponse2?, _ error: Error?) -> Void)
```

Sync now: queue a full sync (every row upserted, rows gone from Crossly removed).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Sync now: queue a full sync (every row upserted, rows gone from Crossly removed).
IntegrationsAPI.createIntegrationSupabaseSync() { (response, error) in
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

**IntegrationResponse2**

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
    open class func deleteCrmIntegration(id: String, completion: @escaping (_ data: DeleteLiveClipResponse?, _ error: Error?) -> Void)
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

**DeleteLiveClipResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deleteDesignTool**
```swift
    open class func deleteDesignTool(tool: String, completion: @escaping (_ data: DeleteLiveClipResponse?, _ error: Error?) -> Void)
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

**DeleteLiveClipResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deleteDiscord**
```swift
    open class func deleteDiscord(completion: @escaping (_ data: DeleteDiscordResponse?, _ error: Error?) -> Void)
```

Disconnect your Discord account: alerts and store commands stop.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Disconnect your Discord account: alerts and store commands stop.
IntegrationsAPI.deleteDiscord() { (response, error) in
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

**DeleteDiscordResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deleteDiscordFeed**
```swift
    open class func deleteDiscordFeed(id: String, completion: @escaping (_ data: DeleteLiveClipResponse?, _ error: Error?) -> Void)
```

Turn off a store feed you set up in a Discord channel.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Turn off a store feed you set up in a Discord channel.
IntegrationsAPI.deleteDiscordFeed(id: id) { (response, error) in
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

**DeleteLiveClipResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deleteEmailProvider**
```swift
    open class func deleteEmailProvider(id: String, completion: @escaping (_ data: DeleteLiveClipResponse?, _ error: Error?) -> Void)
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

**DeleteLiveClipResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deleteIntegrationLinear**
```swift
    open class func deleteIntegrationLinear(completion: @escaping (_ data: DeleteIntegrationLinearResponse?, _ error: Error?) -> Void)
```

Disconnect Linear from the store: the token is revoked at Linear and deleted from Crossly.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Disconnect Linear from the store: the token is revoked at Linear and deleted from Crossly.
IntegrationsAPI.deleteIntegrationLinear() { (response, error) in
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

**DeleteIntegrationLinearResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deleteIntegrationNotion**
```swift
    open class func deleteIntegrationNotion(completion: @escaping (_ data: IntegrationResponse3?, _ error: Error?) -> Void)
```

Disconnect Notion for this store: Crossly revokes and forgets its token and stops syncing. The databases stay in Notion.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Disconnect Notion for this store: Crossly revokes and forgets its token and stops syncing. The databases stay in Notion.
IntegrationsAPI.deleteIntegrationNotion() { (response, error) in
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

**IntegrationResponse3**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deleteIntegrationQuickbook**
```swift
    open class func deleteIntegrationQuickbook(completion: @escaping (_ data: IntegrationResponse3?, _ error: Error?) -> Void)
```

Disconnect QuickBooks for this store: Crossly revokes and forgets its tokens and stops posting. Posted documents stay in QuickBooks.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Disconnect QuickBooks for this store: Crossly revokes and forgets its tokens and stops posting. Posted documents stay in QuickBooks.
IntegrationsAPI.deleteIntegrationQuickbook() { (response, error) in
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

**IntegrationResponse3**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deleteIntegrationSentry**
```swift
    open class func deleteIntegrationSentry(completion: @escaping (_ data: DeleteIntegrationSentryResponse?, _ error: Error?) -> Void)
```

Disconnect the store's Sentry integration (its tokens are deleted).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Disconnect the store's Sentry integration (its tokens are deleted).
IntegrationsAPI.deleteIntegrationSentry() { (response, error) in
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

**DeleteIntegrationSentryResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deleteIntegrationSentryLink**
```swift
    open class func deleteIntegrationSentryLink(id: String, completion: @escaping (_ data: SuccessResponse?, _ error: Error?) -> Void)
```

Unlink one Sentry issue from its Crossly record.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Unlink one Sentry issue from its Crossly record.
IntegrationsAPI.deleteIntegrationSentryLink(id: id) { (response, error) in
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

**SuccessResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deleteIntegrationSlack**
```swift
    open class func deleteIntegrationSlack(id: String, completion: @escaping (_ data: OkResponse?, _ error: Error?) -> Void)
```

Disconnect a Slack workspace from the store: Slack revokes the bot token and Crossly deletes it.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Disconnect a Slack workspace from the store: Slack revokes the bot token and Crossly deletes it.
IntegrationsAPI.deleteIntegrationSlack(id: id) { (response, error) in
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

**OkResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deleteIntegrationSupabase**
```swift
    open class func deleteIntegrationSupabase(completion: @escaping (_ data: IntegrationResponse3?, _ error: Error?) -> Void)
```

Disconnect Supabase: Crossly forgets its tokens and stops syncing. The crossly tables stay in the project.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Disconnect Supabase: Crossly forgets its tokens and stops syncing. The crossly tables stay in the project.
IntegrationsAPI.deleteIntegrationSupabase() { (response, error) in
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

**IntegrationResponse3**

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
    open class func deletePrintMailCredential(id: String, completion: @escaping (_ data: DeleteLiveClipResponse?, _ error: Error?) -> Void)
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

**DeleteLiveClipResponse**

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

# **getDiscord**
```swift
    open class func getDiscord(completion: @escaping (_ data: GetDiscordResponse?, _ error: Error?) -> Void)
```

Your Crossly Discord app link: Discord account, whether DMs reach you, install links, alert settings and channel feeds.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Your Crossly Discord app link: Discord account, whether DMs reach you, install links, alert settings and channel feeds.
IntegrationsAPI.getDiscord() { (response, error) in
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

**GetDiscordResponse**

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

# **getIntegrationLinear**
```swift
    open class func getIntegrationLinear(completion: @escaping (_ data: GetIntegrationLinearResponse?, _ error: Error?) -> Void)
```

The store's Linear connection: workspace, team, project, labels, event toggles and status (never a token). `configured` is false when this deployment has no Linear app.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// The store's Linear connection: workspace, team, project, labels, event toggles and status (never a token). `configured` is false when this deployment has no Linear app.
IntegrationsAPI.getIntegrationLinear() { (response, error) in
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

**GetIntegrationLinearResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getIntegrationNotion**
```swift
    open class func getIntegrationNotion(completion: @escaping (_ data: IntegrationNotionResponse?, _ error: Error?) -> Void)
```

The store's Notion sync: workspace, parent page, the Crossly databases, last sync, rows per database, the last error.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// The store's Notion sync: workspace, parent page, the Crossly databases, last sync, rows per database, the last error.
IntegrationsAPI.getIntegrationNotion() { (response, error) in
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

**IntegrationNotionResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getIntegrationQuickbook**
```swift
    open class func getIntegrationQuickbook(completion: @escaping (_ data: GetIntegrationQuickbookResponse?, _ error: Error?) -> Void)
```

The store's QuickBooks Online connection: company, settings, last sync, failed and out-of-sync documents, the last error.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// The store's QuickBooks Online connection: company, settings, last sync, failed and out-of-sync documents, the last error.
IntegrationsAPI.getIntegrationQuickbook() { (response, error) in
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

**GetIntegrationQuickbookResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getIntegrationSentry**
```swift
    open class func getIntegrationSentry(completion: @escaping (_ data: GetIntegrationSentryResponse?, _ error: Error?) -> Void)
```

The store's Sentry integration: configured, install link, linked org and status.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// The store's Sentry integration: configured, install link, linked org and status.
IntegrationsAPI.getIntegrationSentry() { (response, error) in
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

**GetIntegrationSentryResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getIntegrationSlack**
```swift
    open class func getIntegrationSlack(completion: @escaping (_ data: GetIntegrationSlackResponse?, _ error: Error?) -> Void)
```

The store's Slack workspaces: channel, event toggles and status (never a token). `configured` is false when this deployment has no Slack app.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// The store's Slack workspaces: channel, event toggles and status (never a token). `configured` is false when this deployment has no Slack app.
IntegrationsAPI.getIntegrationSlack() { (response, error) in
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

**GetIntegrationSlackResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getIntegrationSlackChannel**
```swift
    open class func getIntegrationSlackChannel(id: String, completion: @escaping (_ data: GetIntegrationSlackChannelResponse?, _ error: Error?) -> Void)
```

Channels the Crossly bot can see in that workspace (public, and private ones it was invited to).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Channels the Crossly bot can see in that workspace (public, and private ones it was invited to).
IntegrationsAPI.getIntegrationSlackChannel(id: id) { (response, error) in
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

**GetIntegrationSlackChannelResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getIntegrationSupabase**
```swift
    open class func getIntegrationSupabase(completion: @escaping (_ data: GetIntegrationSupabaseResponse?, _ error: Error?) -> Void)
```

Supabase sync status: the project, the crossly schema version, last sync, row counts per table, the last error.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Supabase sync status: the project, the crossly schema version, last sync, row counts per table, the last error.
IntegrationsAPI.getIntegrationSupabase() { (response, error) in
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

**GetIntegrationSupabaseResponse**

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

# **listIntegrationLinearIssues**
```swift
    open class func listIntegrationLinearIssues(recordType: RecordType_listIntegrationLinearIssues? = nil, recordId: String? = nil, state: State_listIntegrationLinearIssues? = nil, limit: Double? = nil, completion: @escaping (_ data: ListIntegrationLinearIssuesResponse?, _ error: Error?) -> Void)
```

Linear issues Crossly filed for the store (newest first): by store events and by hand. Filter by `recordType` + `recordId`, or `state`.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let recordType = "recordType_example" // String |  (optional)
let recordId = "recordId_example" // String |  (optional)
let state = "state_example" // String |  (optional)
let limit = 987 // Double |  (optional)

// Linear issues Crossly filed for the store (newest first): by store events and by hand. Filter by `recordType` + `recordId`, or `state`.
IntegrationsAPI.listIntegrationLinearIssues(recordType: recordType, recordId: recordId, state: state, limit: limit) { (response, error) in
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
 **recordType** | **String** |  | [optional] 
 **recordId** | **String** |  | [optional] 
 **state** | **String** |  | [optional] 
 **limit** | **Double** |  | [optional] 

### Return type

**ListIntegrationLinearIssuesResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listIntegrationLinearTeamLabels**
```swift
    open class func listIntegrationLinearTeamLabels(teamId: String, completion: @escaping (_ data: ListIntegrationLinearTeamLabelsResponse?, _ error: Error?) -> Void)
```

A Linear team's labels and the workspace's labels, for `labelIds`.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let teamId = "teamId_example" // String | 

// A Linear team's labels and the workspace's labels, for `labelIds`.
IntegrationsAPI.listIntegrationLinearTeamLabels(teamId: teamId) { (response, error) in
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
 **teamId** | **String** |  | 

### Return type

**ListIntegrationLinearTeamLabelsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listIntegrationLinearTeamProjects**
```swift
    open class func listIntegrationLinearTeamProjects(teamId: String, completion: @escaping (_ data: ListIntegrationQuickbookTaxCodesResponse?, _ error: Error?) -> Void)
```

A Linear team's projects, for `projectId`.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let teamId = "teamId_example" // String | 

// A Linear team's projects, for `projectId`.
IntegrationsAPI.listIntegrationLinearTeamProjects(teamId: teamId) { (response, error) in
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
 **teamId** | **String** |  | 

### Return type

**ListIntegrationQuickbookTaxCodesResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listIntegrationLinearTeams**
```swift
    open class func listIntegrationLinearTeams(completion: @escaping (_ data: ListIntegrationLinearTeamsResponse?, _ error: Error?) -> Void)
```

Teams in the connected Linear workspace, for `teamId`.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Teams in the connected Linear workspace, for `teamId`.
IntegrationsAPI.listIntegrationLinearTeams() { (response, error) in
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

**ListIntegrationLinearTeamsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listIntegrationNotionPages**
```swift
    open class func listIntegrationNotionPages(completion: @escaping (_ data: ListIntegrationNotionPagesResponse?, _ error: Error?) -> Void)
```

The Notion pages shared with Crossly (id, title, url, icon), to pick the one the databases go under.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// The Notion pages shared with Crossly (id, title, url, icon), to pick the one the databases go under.
IntegrationsAPI.listIntegrationNotionPages() { (response, error) in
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

**ListIntegrationNotionPagesResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listIntegrationQuickbookAccounts**
```swift
    open class func listIntegrationQuickbookAccounts(completion: @escaping (_ data: ListIntegrationQuickbookAccountsResponse?, _ error: Error?) -> Void)
```

The QuickBooks company's active accounts (id, name, type), for the account mapping.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// The QuickBooks company's active accounts (id, name, type), for the account mapping.
IntegrationsAPI.listIntegrationQuickbookAccounts() { (response, error) in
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

**ListIntegrationQuickbookAccountsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listIntegrationQuickbookDocs**
```swift
    open class func listIntegrationQuickbookDocs(status: Status_listIntegrationQuickbookDocs? = nil, limit: Double? = nil, cursor: String? = nil, completion: @escaping (_ data: ListIntegrationQuickbookDocsResponse?, _ error: Error?) -> Void)
```

Sync history: the QuickBooks documents Crossly posted or will post, newest first, with status and error. Page with `cursor`.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let status = "status_example" // String |  (optional)
let limit = 987 // Double |  (optional)
let cursor = "cursor_example" // String |  (optional)

// Sync history: the QuickBooks documents Crossly posted or will post, newest first, with status and error. Page with `cursor`.
IntegrationsAPI.listIntegrationQuickbookDocs(status: status, limit: limit, cursor: cursor) { (response, error) in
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
 **status** | **String** |  | [optional] 
 **limit** | **Double** |  | [optional] 
 **cursor** | **String** |  | [optional] 

### Return type

**ListIntegrationQuickbookDocsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listIntegrationQuickbookTaxCodes**
```swift
    open class func listIntegrationQuickbookTaxCodes(completion: @escaping (_ data: ListIntegrationQuickbookTaxCodesResponse?, _ error: Error?) -> Void)
```

The QuickBooks company's tax codes (companies outside the US pick the exempt one every line carries).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// The QuickBooks company's tax codes (companies outside the US pick the exempt one every line carries).
IntegrationsAPI.listIntegrationQuickbookTaxCodes() { (response, error) in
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

**ListIntegrationQuickbookTaxCodesResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listIntegrationSentryActions**
```swift
    open class func listIntegrationSentryActions(completion: @escaping (_ data: ListIntegrationSentryActionsResponse?, _ error: Error?) -> Void)
```

The Sentry Alert Action log: each alert event Crossly acted on and what it did.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// The Sentry Alert Action log: each alert event Crossly acted on and what it did.
IntegrationsAPI.listIntegrationSentryActions() { (response, error) in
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

**ListIntegrationSentryActionsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listIntegrationSentryLinks**
```swift
    open class func listIntegrationSentryLinks(recordType: RecordType_listIntegrationSentryLinks? = nil, recordId: String? = nil, limit: Double? = nil, completion: @escaping (_ data: ListIntegrationSentryLinksResponse?, _ error: Error?) -> Void)
```

Sentry issues linked to the store's listings, orders and workflow runs.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let recordType = "recordType_example" // String |  (optional)
let recordId = "recordId_example" // String |  (optional)
let limit = 987 // Double |  (optional)

// Sentry issues linked to the store's listings, orders and workflow runs.
IntegrationsAPI.listIntegrationSentryLinks(recordType: recordType, recordId: recordId, limit: limit) { (response, error) in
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
 **recordType** | **String** |  | [optional] 
 **recordId** | **String** |  | [optional] 
 **limit** | **Double** |  | [optional] 

### Return type

**ListIntegrationSentryLinksResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listIntegrationSupabaseProjects**
```swift
    open class func listIntegrationSupabaseProjects(completion: @escaping (_ data: ListIntegrationSupabaseProjectsResponse?, _ error: Error?) -> Void)
```

The connected Supabase account's projects (ref, name, region, status), to pick one.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// The connected Supabase account's projects (ref, name, region, status), to pick one.
IntegrationsAPI.listIntegrationSupabaseProjects() { (response, error) in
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

**ListIntegrationSupabaseProjectsResponse**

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

# **updateDiscordAlert**
```swift
    open class func updateDiscordAlert(updateDiscordAlertRequest: UpdateDiscordAlertRequest? = nil, completion: @escaping (_ data: UpdateDiscordAlertResponse?, _ error: Error?) -> Void)
```

Which alerts reach you in Discord, and instant or one daily summary at an hour of your timezone.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let updateDiscordAlertRequest = UpdateDiscordAlertRequest(muted: [UpdateDiscordAlertRequestMutedItem()], mode: "mode_example", dailyHour: 123) // UpdateDiscordAlertRequest |  (optional)

// Which alerts reach you in Discord, and instant or one daily summary at an hour of your timezone.
IntegrationsAPI.updateDiscordAlert(updateDiscordAlertRequest: updateDiscordAlertRequest) { (response, error) in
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
 **updateDiscordAlertRequest** | **UpdateDiscordAlertRequest** |  | [optional] 

### Return type

**UpdateDiscordAlertResponse**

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

# **updateIntegrationLinear**
```swift
    open class func updateIntegrationLinear(updateIntegrationLinearRequest: UpdateIntegrationLinearRequest? = nil, completion: @escaping (_ data: UpdateIntegrationLinearResponse?, _ error: Error?) -> Void)
```

Set the team issues are filed in (`teamId`, null stops automatic issues), the project and labels, and which store events file an issue (`events`).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let updateIntegrationLinearRequest = UpdateIntegrationLinearRequest(teamId: "teamId_example", projectId: "projectId_example", labelIds: ["labelIds_example"], events: UpdateIntegrationLinearRequestEvents(connectionLost: false, publishFailed: false, automationFailed: false, lowStock: false, returnRequested: false)) // UpdateIntegrationLinearRequest |  (optional)

// Set the team issues are filed in (`teamId`, null stops automatic issues), the project and labels, and which store events file an issue (`events`).
IntegrationsAPI.updateIntegrationLinear(updateIntegrationLinearRequest: updateIntegrationLinearRequest) { (response, error) in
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
 **updateIntegrationLinearRequest** | **UpdateIntegrationLinearRequest** |  | [optional] 

### Return type

**UpdateIntegrationLinearResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateIntegrationNotionPage**
```swift
    open class func updateIntegrationNotionPage(updateIntegrationNotionPageRequest: UpdateIntegrationNotionPageRequest? = nil, completion: @escaping (_ data: IntegrationNotionResponse?, _ error: Error?) -> Void)
```

Sync under this Notion page: makes the Crossly Sales and Inventory databases (and Listings, when on) there now and queues the first full sync.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let updateIntegrationNotionPageRequest = UpdateIntegrationNotionPageRequest(pageId: "pageId_example") // UpdateIntegrationNotionPageRequest |  (optional)

// Sync under this Notion page: makes the Crossly Sales and Inventory databases (and Listings, when on) there now and queues the first full sync.
IntegrationsAPI.updateIntegrationNotionPage(updateIntegrationNotionPageRequest: updateIntegrationNotionPageRequest) { (response, error) in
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
 **updateIntegrationNotionPageRequest** | **UpdateIntegrationNotionPageRequest** |  | [optional] 

### Return type

**IntegrationNotionResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateIntegrationNotionSetting**
```swift
    open class func updateIntegrationNotionSetting(updateIntegrationNotionSettingRequest: UpdateIntegrationNotionSettingRequest? = nil, completion: @escaping (_ data: IntegrationNotionResponse?, _ error: Error?) -> Void)
```

Turn the optional Crossly Listings database on or off.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let updateIntegrationNotionSettingRequest = UpdateIntegrationNotionSettingRequest(listings: false) // UpdateIntegrationNotionSettingRequest |  (optional)

// Turn the optional Crossly Listings database on or off.
IntegrationsAPI.updateIntegrationNotionSetting(updateIntegrationNotionSettingRequest: updateIntegrationNotionSettingRequest) { (response, error) in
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
 **updateIntegrationNotionSettingRequest** | **UpdateIntegrationNotionSettingRequest** |  | [optional] 

### Return type

**IntegrationNotionResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateIntegrationQuickbookSetting**
```swift
    open class func updateIntegrationQuickbookSetting(updateIntegrationQuickbookSettingRequest: UpdateIntegrationQuickbookSettingRequest? = nil, completion: @escaping (_ data: GetIntegrationQuickbookResponse?, _ error: Error?) -> Void)
```

Change the sync settings: summary or per-order mode, start date, time zone, clearing account mode, COGS posting, the account mapping (role → QuickBooks account id) and the tax code.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let updateIntegrationQuickbookSettingRequest = UpdateIntegrationQuickbookSettingRequest(mode: "mode_example", startDate: "startDate_example", timezone: "timezone_example", clearing: "clearing_example", postCogs: false, accounts: UpdateIntegrationQuickbookSettingRequestAccounts(sales: "sales_example", shippingIncome: "shippingIncome_example", fees: "fees_example", shippingExpense: "shippingExpense_example", clearing: "clearing_example", cogs: "cogs_example", inventoryAsset: "inventoryAsset_example"), taxCodeId: "taxCodeId_example") // UpdateIntegrationQuickbookSettingRequest |  (optional)

// Change the sync settings: summary or per-order mode, start date, time zone, clearing account mode, COGS posting, the account mapping (role → QuickBooks account id) and the tax code.
IntegrationsAPI.updateIntegrationQuickbookSetting(updateIntegrationQuickbookSettingRequest: updateIntegrationQuickbookSettingRequest) { (response, error) in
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
 **updateIntegrationQuickbookSettingRequest** | **UpdateIntegrationQuickbookSettingRequest** |  | [optional] 

### Return type

**GetIntegrationQuickbookResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateIntegrationSlack**
```swift
    open class func updateIntegrationSlack(id: String, updateIntegrationSlackRequest: UpdateIntegrationSlackRequest? = nil, completion: @escaping (_ data: UpdateIntegrationSlackResponse?, _ error: Error?) -> Void)
```

Set the channel Crossly posts to (`channelId`, null to stop) and which events it posts (`notify`).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let updateIntegrationSlackRequest = UpdateIntegrationSlackRequest(channelId: "channelId_example", notify: "TODO") // UpdateIntegrationSlackRequest |  (optional)

// Set the channel Crossly posts to (`channelId`, null to stop) and which events it posts (`notify`).
IntegrationsAPI.updateIntegrationSlack(id: id, updateIntegrationSlackRequest: updateIntegrationSlackRequest) { (response, error) in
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
 **updateIntegrationSlackRequest** | **UpdateIntegrationSlackRequest** |  | [optional] 

### Return type

**UpdateIntegrationSlackResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateIntegrationSupabaseProject**
```swift
    open class func updateIntegrationSupabaseProject(updateIntegrationSupabaseProjectRequest: UpdateIntegrationSupabaseProjectRequest? = nil, completion: @escaping (_ data: GetIntegrationSupabaseResponse?, _ error: Error?) -> Void)
```

Sync into this Supabase project: creates the crossly schema there now and queues the first full sync.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let updateIntegrationSupabaseProjectRequest = UpdateIntegrationSupabaseProjectRequest(ref: "ref_example") // UpdateIntegrationSupabaseProjectRequest |  (optional)

// Sync into this Supabase project: creates the crossly schema there now and queues the first full sync.
IntegrationsAPI.updateIntegrationSupabaseProject(updateIntegrationSupabaseProjectRequest: updateIntegrationSupabaseProjectRequest) { (response, error) in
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
 **updateIntegrationSupabaseProjectRequest** | **UpdateIntegrationSupabaseProjectRequest** |  | [optional] 

### Return type

**GetIntegrationSupabaseResponse**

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

