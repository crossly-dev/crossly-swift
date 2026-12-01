# AccountsAPI

All URIs are relative to *https://crossly.net/api*

Method | HTTP request | Description
------------- | ------------- | -------------
[**createAccount**](AccountsAPI.md#createaccount) | **POST** /v1/accounts | Connect a new platform account (kicks off OAuth or extension handshake).
[**createConnectionCardnexusApiKey**](AccountsAPI.md#createconnectioncardnexusapikey) | **POST** /v1/connections/cardnexus/api-key | Connect CardNexus with a personal API key (validated live before it is stored).
[**createConnectionEmailCheck**](AccountsAPI.md#createconnectionemailcheck) | **POST** /v1/connections/email/{id}/check | Check an email connection now: sign in to it live (IMAP login, or a working Gmail / Outlook token) and, when that works and it is not paused, scan it straight away. data.ok false carries a plain reason.
[**createConnectionEmailImap**](AccountsAPI.md#createconnectionemailimap) | **POST** /v1/connections/email/imap | Add an IMAP mailbox. The sign-in is verified before it is saved; most providers need an app password. watchedPlatforms picks the marketplaces it is read for (null &#x3D; all).
[**createConnectionEmailImapTest**](AccountsAPI.md#createconnectionemailimaptest) | **POST** /v1/connections/email/imap/test | Check IMAP credentials without saving them. A failure is a 400 with a plain reason.
[**createConnectionLightspeedXToken**](AccountsAPI.md#createconnectionlightspeedxtoken) | **POST** /v1/connections/lightspeed_x/token | Connect Lightspeed X-Series with a personal token (Setup → Personal tokens, Plus plan) and the store prefix.
[**createConnectionSettingAction**](AccountsAPI.md#createconnectionsettingaction) | **POST** /v1/connections/{accountId}/settings/{panelId}/actions/{actionId} | Run a settings panel&#39;s action (sync_business_policies: import the eBay account&#39;s business policies as Crossly policies).
[**createConnectionStoreAttach**](AccountsAPI.md#createconnectionstoreattach) | **POST** /v1/connections/stores/attach | Let this store (X-Storefront-Id) use one of your marketplace accounts.
[**createConnectionStoreCopy**](AccountsAPI.md#createconnectionstorecopy) | **POST** /v1/connections/stores/copy | Let several of your stores use a marketplace account at once.
[**createConnectionStoreDetach**](AccountsAPI.md#createconnectionstoredetach) | **POST** /v1/connections/stores/detach | Stop this store using a marketplace account. The account stays connected for your other stores.
[**createPlatformAccountConnect**](AccountsAPI.md#createplatformaccountconnect) | **POST** /v1/platform-accounts/{platform}/connect | Revive or initiate connection for a cookie platform.
[**createPlatformAccountDisconnect**](AccountsAPI.md#createplatformaccountdisconnect) | **POST** /v1/platform-accounts/{platform}/disconnect | Disconnect every account of a platform (archives the rows and deletes their stored sessions).
[**createPlatformAccountHistoryImport**](AccountsAPI.md#createplatformaccounthistoryimport) | **POST** /v1/platform-accounts/{platform}/history-import | Set how far back to backfill order history + active listings for a platform account (or every pending account of the platform), and run it now.
[**createPlatformAccountRefreshStatus**](AccountsAPI.md#createplatformaccountrefreshstatus) | **POST** /v1/platform-accounts/refresh-status | Run on-demand healthchecks across cookie accounts.
[**deleteAccount**](AccountsAPI.md#deleteaccount) | **DELETE** /v1/accounts/{id} | Disconnect a platform account.
[**deleteConnectionById**](AccountsAPI.md#deleteconnectionbyid) | **DELETE** /v1/connections/by-id/{id} | Disconnect a specific OAuth connection by id.
[**deleteConnectionEmail**](AccountsAPI.md#deleteconnectionemail) | **DELETE** /v1/connections/email/{id} | Disconnect an email connection.
[**deleteConnectionEmailImap**](AccountsAPI.md#deleteconnectionemailimap) | **DELETE** /v1/connections/email/imap/{id} | Disconnect an email connection.
[**deleteConnectionOwnApp**](AccountsAPI.md#deleteconnectionownapp) | **DELETE** /v1/connections/own-apps/{platform} | Remove your own developer app for a marketplace; the connections it authorized are switched off.
[**getChannelAccountHistoryImport**](AccountsAPI.md#getchannelaccounthistoryimport) | **GET** /v1/channel-accounts/{accountId}/history-import | Get one platform account&#39;s order-history import window (how far back its past sales and active listings import): days null &#x3D; All time, 0 &#x3D; None, N &#x3D; the last N days; chosen&#x3D;false &#x3D; never chosen.
[**getConnectionEmail**](AccountsAPI.md#getconnectionemail) | **GET** /v1/connections/email/{id} | One email connection: health, last scan, the marketplaces it watches and its 7-day counts.
[**getConnectionExtensionOnline**](AccountsAPI.md#getconnectionextensiononline) | **GET** /v1/connections/extension-online | Check if the browser extension is online.
[**getConnectionPolicyManagementOption**](AccountsAPI.md#getconnectionpolicymanagementoption) | **GET** /v1/connections/policy-management/{connectionId}/options/{source} | List the live options a marketplace policy field offers (e.g. Allegro delivery methods).
[**getConnectionSetting**](AccountsAPI.md#getconnectionsetting) | **GET** /v1/connections/{accountId}/settings/{panelId} | One of a marketplace account&#39;s settings panels: every field&#39;s saved value, else its default.
[**getConnectionStore**](AccountsAPI.md#getconnectionstore) | **GET** /v1/connections/stores | Your stores and which marketplace accounts each may use (its default per platform, and the store each account was connected from).
[**getOauthInit**](AccountsAPI.md#getoauthinit) | **GET** /v1/oauth/{platform}/init | Return the OAuth authorize URL for an API-track platform.
[**getPlatformLimit**](AccountsAPI.md#getplatformlimit) | **GET** /v1/platforms/limits | eBay free-tier + Etsy fees aggregate.
[**listAccounts**](AccountsAPI.md#listaccounts) | **GET** /v1/accounts | List your connected platform accounts.
[**listConnectionEmail**](AccountsAPI.md#listconnectionemail) | **GET** /v1/connections/email | List email connections (mailboxes Crossly reads marketplace email from).
[**listConnectionEmailEmails**](AccountsAPI.md#listconnectionemailemails) | **GET** /v1/connections/email/{id}/emails | An email connection&#39;s inbox: the marketplace emails Crossly picked up from it and what it did with each, newest first. Filter by platform, type, matched/unmatched and date; page with next_cursor.
[**listConnectionHealth**](AccountsAPI.md#listconnectionhealth) | **GET** /v1/connections/health | Each marketplace account with its expiry forecast and what depends on it (automations, detection rules, listings at risk).
[**listConnectionOwnApps**](AccountsAPI.md#listconnectionownapps) | **GET** /v1/connections/own-apps | List the marketplaces you can connect with your own developer app, and what you&#39;ve saved.
[**listConnectionPolicyManagement**](AccountsAPI.md#listconnectionpolicymanagement) | **GET** /v1/connections/policy-management | List eBay and Etsy accounts with whether Crossly manages their policies.
[**listConnections**](AccountsAPI.md#listconnections) | **GET** /v1/connections | List OAuth-connected API platforms, each flagged with whether this store (X-Storefront-Id) uses it.
[**listPlatforms**](AccountsAPI.md#listplatforms) | **GET** /v1/platforms | List marketplaces with their availability (connect, own_app, coming_soon) and capability chips.
[**updateChannelAccountHistoryImport**](AccountsAPI.md#updatechannelaccounthistoryimport) | **PUT** /v1/channel-accounts/{accountId}/history-import | Set one platform account&#39;s order-history import window (how far back its past sales and active listings import). Runs the one-time backfill now when the account has not had it yet.
[**updateConnectionEmail**](AccountsAPI.md#updateconnectionemail) | **PATCH** /v1/connections/email/{id} | Change an email connection: label, watchedPlatforms (null &#x3D; every marketplace), isActive (false pauses it), or an IMAP server / username / password (the sign-in is verified first).
[**updateConnectionEmailImap**](AccountsAPI.md#updateconnectionemailimap) | **PATCH** /v1/connections/email/imap/{id} | Change an email connection: label, watchedPlatforms (null &#x3D; every marketplace), isActive (false pauses it), or an IMAP server / username / password (the sign-in is verified first).
[**updateConnectionOwnApp**](AccountsAPI.md#updateconnectionownapp) | **PUT** /v1/connections/own-apps/{platform} | Save your own developer app for a marketplace (client id, secret and any required parameters).
[**updateConnectionPolicyManagement**](AccountsAPI.md#updateconnectionpolicymanagement) | **PUT** /v1/connections/policy-management/{connectionId} | Turn Crossly policy management on or off for one eBay or Etsy account.
[**updateConnectionSetting**](AccountsAPI.md#updateconnectionsetting) | **PATCH** /v1/connections/{accountId}/settings/{panelId} | Change some fields of a marketplace account&#39;s settings panel (null puts a field back to its default).
[**updatePlatformPreference**](AccountsAPI.md#updateplatformpreference) | **PATCH** /v1/platforms/{platform}/preferences | Update per-platform connection preferences.


# **createAccount**
```swift
    open class func createAccount(createAccountRequest: CreateAccountRequest, completion: @escaping (_ data: CreateAccountResponse?, _ error: Error?) -> Void)
```

Connect a new platform account (kicks off OAuth or extension handshake).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createAccountRequest = CreateAccountRequest(platform: "platform_example", label: "label_example", acceptOverage: false) // CreateAccountRequest | 

// Connect a new platform account (kicks off OAuth or extension handshake).
AccountsAPI.createAccount(createAccountRequest: createAccountRequest) { (response, error) in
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
 **createAccountRequest** | **CreateAccountRequest** |  | 

### Return type

**CreateAccountResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createConnectionCardnexusApiKey**
```swift
    open class func createConnectionCardnexusApiKey(updateWeb3MarketplaceKeyRequest: UpdateWeb3MarketplaceKeyRequest, completion: @escaping (_ data: CreateConnectionCardnexusApiKeyResponse?, _ error: Error?) -> Void)
```

Connect CardNexus with a personal API key (validated live before it is stored).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let updateWeb3MarketplaceKeyRequest = UpdateWeb3MarketplaceKeyRequest(apiKey: "apiKey_example") // UpdateWeb3MarketplaceKeyRequest | 

// Connect CardNexus with a personal API key (validated live before it is stored).
AccountsAPI.createConnectionCardnexusApiKey(updateWeb3MarketplaceKeyRequest: updateWeb3MarketplaceKeyRequest) { (response, error) in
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
 **updateWeb3MarketplaceKeyRequest** | **UpdateWeb3MarketplaceKeyRequest** |  | 

### Return type

**CreateConnectionCardnexusApiKeyResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createConnectionEmailCheck**
```swift
    open class func createConnectionEmailCheck(id: UUID, completion: @escaping (_ data: CreateConnectionEmailCheckResponse?, _ error: Error?) -> Void)
```

Check an email connection now: sign in to it live (IMAP login, or a working Gmail / Outlook token) and, when that works and it is not paused, scan it straight away. data.ok false carries a plain reason.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// Check an email connection now: sign in to it live (IMAP login, or a working Gmail / Outlook token) and, when that works and it is not paused, scan it straight away. data.ok false carries a plain reason.
AccountsAPI.createConnectionEmailCheck(id: id) { (response, error) in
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

**CreateConnectionEmailCheckResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createConnectionEmailImap**
```swift
    open class func createConnectionEmailImap(createConnectionEmailImapRequest: CreateConnectionEmailImapRequest, completion: @escaping (_ data: CreateConnectionEmailImapResponse?, _ error: Error?) -> Void)
```

Add an IMAP mailbox. The sign-in is verified before it is saved; most providers need an app password. watchedPlatforms picks the marketplaces it is read for (null = all).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createConnectionEmailImapRequest = CreateConnectionEmailImapRequest(host: "host_example", port: 123, username: "username_example", password: "password_example", preset: "preset_example", label: "label_example", watchedPlatforms: [CreateConnectionEmailImapRequestWatchedPlatformsItem()]) // CreateConnectionEmailImapRequest | 

// Add an IMAP mailbox. The sign-in is verified before it is saved; most providers need an app password. watchedPlatforms picks the marketplaces it is read for (null = all).
AccountsAPI.createConnectionEmailImap(createConnectionEmailImapRequest: createConnectionEmailImapRequest) { (response, error) in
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
 **createConnectionEmailImapRequest** | **CreateConnectionEmailImapRequest** |  | 

### Return type

**CreateConnectionEmailImapResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createConnectionEmailImapTest**
```swift
    open class func createConnectionEmailImapTest(createConnectionEmailImapTestRequest: CreateConnectionEmailImapTestRequest, completion: @escaping (_ data: CreateConnectionEmailImapTestResponse?, _ error: Error?) -> Void)
```

Check IMAP credentials without saving them. A failure is a 400 with a plain reason.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createConnectionEmailImapTestRequest = CreateConnectionEmailImapTestRequest(host: "host_example", port: 123, username: "username_example", password: "password_example") // CreateConnectionEmailImapTestRequest | 

// Check IMAP credentials without saving them. A failure is a 400 with a plain reason.
AccountsAPI.createConnectionEmailImapTest(createConnectionEmailImapTestRequest: createConnectionEmailImapTestRequest) { (response, error) in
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
 **createConnectionEmailImapTestRequest** | **CreateConnectionEmailImapTestRequest** |  | 

### Return type

**CreateConnectionEmailImapTestResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createConnectionLightspeedXToken**
```swift
    open class func createConnectionLightspeedXToken(createConnectionLightspeedXTokenRequest: CreateConnectionLightspeedXTokenRequest, completion: @escaping (_ data: CreateConnectionLightspeedXTokenResponse?, _ error: Error?) -> Void)
```

Connect Lightspeed X-Series with a personal token (Setup → Personal tokens, Plus plan) and the store prefix.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createConnectionLightspeedXTokenRequest = CreateConnectionLightspeedXTokenRequest(domainPrefix: "domainPrefix_example", accessToken: "accessToken_example") // CreateConnectionLightspeedXTokenRequest | 

// Connect Lightspeed X-Series with a personal token (Setup → Personal tokens, Plus plan) and the store prefix.
AccountsAPI.createConnectionLightspeedXToken(createConnectionLightspeedXTokenRequest: createConnectionLightspeedXTokenRequest) { (response, error) in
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
 **createConnectionLightspeedXTokenRequest** | **CreateConnectionLightspeedXTokenRequest** |  | 

### Return type

**CreateConnectionLightspeedXTokenResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createConnectionSettingAction**
```swift
    open class func createConnectionSettingAction(accountId: UUID, panelId: PanelId_createConnectionSettingAction, actionId: ActionId_createConnectionSettingAction, completion: @escaping (_ data: CreateConnectionSettingActionResponse?, _ error: Error?) -> Void)
```

Run a settings panel's action (sync_business_policies: import the eBay account's business policies as Crossly policies).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let accountId = 987 // UUID | A marketplace account id (browser-session account or OAuth / key connection).
let panelId = "panelId_example" // String | The settings panel; which ones an account has depends on its marketplace.
let actionId = "actionId_example" // String | 

// Run a settings panel's action (sync_business_policies: import the eBay account's business policies as Crossly policies).
AccountsAPI.createConnectionSettingAction(accountId: accountId, panelId: panelId, actionId: actionId) { (response, error) in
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
 **accountId** | **UUID** | A marketplace account id (browser-session account or OAuth / key connection). | 
 **panelId** | **String** | The settings panel; which ones an account has depends on its marketplace. | 
 **actionId** | **String** |  | 

### Return type

**CreateConnectionSettingActionResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createConnectionStoreAttach**
```swift
    open class func createConnectionStoreAttach(createConnectionStoreAttachRequest: CreateConnectionStoreAttachRequest? = nil, completion: @escaping (_ data: CreateConnectionStoreAttachResponse?, _ error: Error?) -> Void)
```

Let this store (X-Storefront-Id) use one of your marketplace accounts.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createConnectionStoreAttachRequest = CreateConnectionStoreAttachRequest(kind: "kind_example", connectionId: "connectionId_example", storefrontId: "storefrontId_example") // CreateConnectionStoreAttachRequest |  (optional)

// Let this store (X-Storefront-Id) use one of your marketplace accounts.
AccountsAPI.createConnectionStoreAttach(createConnectionStoreAttachRequest: createConnectionStoreAttachRequest) { (response, error) in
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
 **createConnectionStoreAttachRequest** | **CreateConnectionStoreAttachRequest** |  | [optional] 

### Return type

**CreateConnectionStoreAttachResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createConnectionStoreCopy**
```swift
    open class func createConnectionStoreCopy(createConnectionStoreCopyRequest: CreateConnectionStoreCopyRequest? = nil, completion: @escaping (_ data: CreateConnectionStoreCopyResponse?, _ error: Error?) -> Void)
```

Let several of your stores use a marketplace account at once.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createConnectionStoreCopyRequest = CreateConnectionStoreCopyRequest(kind: "kind_example", connectionId: "connectionId_example", storefrontIds: ["storefrontIds_example"]) // CreateConnectionStoreCopyRequest |  (optional)

// Let several of your stores use a marketplace account at once.
AccountsAPI.createConnectionStoreCopy(createConnectionStoreCopyRequest: createConnectionStoreCopyRequest) { (response, error) in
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
 **createConnectionStoreCopyRequest** | **CreateConnectionStoreCopyRequest** |  | [optional] 

### Return type

**CreateConnectionStoreCopyResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createConnectionStoreDetach**
```swift
    open class func createConnectionStoreDetach(createConnectionStoreAttachRequest: CreateConnectionStoreAttachRequest? = nil, completion: @escaping (_ data: CreateConnectionStoreDetachResponse?, _ error: Error?) -> Void)
```

Stop this store using a marketplace account. The account stays connected for your other stores.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createConnectionStoreAttachRequest = CreateConnectionStoreAttachRequest(kind: "kind_example", connectionId: "connectionId_example", storefrontId: "storefrontId_example") // CreateConnectionStoreAttachRequest |  (optional)

// Stop this store using a marketplace account. The account stays connected for your other stores.
AccountsAPI.createConnectionStoreDetach(createConnectionStoreAttachRequest: createConnectionStoreAttachRequest) { (response, error) in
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
 **createConnectionStoreAttachRequest** | **CreateConnectionStoreAttachRequest** |  | [optional] 

### Return type

**CreateConnectionStoreDetachResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createPlatformAccountConnect**
```swift
    open class func createPlatformAccountConnect(platform: String, createPlatformAccountConnectRequest: CreatePlatformAccountConnectRequest? = nil, completion: @escaping (_ data: CreatePlatformAccountConnectResponse?, _ error: Error?) -> Void)
```

Revive or initiate connection for a cookie platform.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let platform = "platform_example" // String | 
let createPlatformAccountConnectRequest = CreatePlatformAccountConnectRequest(accountId: "accountId_example") // CreatePlatformAccountConnectRequest |  (optional)

// Revive or initiate connection for a cookie platform.
AccountsAPI.createPlatformAccountConnect(platform: platform, createPlatformAccountConnectRequest: createPlatformAccountConnectRequest) { (response, error) in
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
 **platform** | **String** |  | 
 **createPlatformAccountConnectRequest** | **CreatePlatformAccountConnectRequest** |  | [optional] 

### Return type

**CreatePlatformAccountConnectResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createPlatformAccountDisconnect**
```swift
    open class func createPlatformAccountDisconnect(platform: String, completion: @escaping (_ data: CreatePlatformAccountDisconnectResponse?, _ error: Error?) -> Void)
```

Disconnect every account of a platform (archives the rows and deletes their stored sessions).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let platform = "platform_example" // String | 

// Disconnect every account of a platform (archives the rows and deletes their stored sessions).
AccountsAPI.createPlatformAccountDisconnect(platform: platform) { (response, error) in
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
 **platform** | **String** |  | 

### Return type

**CreatePlatformAccountDisconnectResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createPlatformAccountHistoryImport**
```swift
    open class func createPlatformAccountHistoryImport(platform: String, createPlatformAccountHistoryImportRequest: CreatePlatformAccountHistoryImportRequest, completion: @escaping (_ data: CreatePlatformAccountHistoryImportResponse?, _ error: Error?) -> Void)
```

Set how far back to backfill order history + active listings for a platform account (or every pending account of the platform), and run it now.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let platform = "platform_example" // String | 
let createPlatformAccountHistoryImportRequest = CreatePlatformAccountHistoryImportRequest(days: 123, accountId: 123) // CreatePlatformAccountHistoryImportRequest | 

// Set how far back to backfill order history + active listings for a platform account (or every pending account of the platform), and run it now.
AccountsAPI.createPlatformAccountHistoryImport(platform: platform, createPlatformAccountHistoryImportRequest: createPlatformAccountHistoryImportRequest) { (response, error) in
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
 **platform** | **String** |  | 
 **createPlatformAccountHistoryImportRequest** | **CreatePlatformAccountHistoryImportRequest** |  | 

### Return type

**CreatePlatformAccountHistoryImportResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createPlatformAccountRefreshStatus**
```swift
    open class func createPlatformAccountRefreshStatus(completion: @escaping (_ data: CreatePlatformAccountRefreshStatusResponse?, _ error: Error?) -> Void)
```

Run on-demand healthchecks across cookie accounts.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Run on-demand healthchecks across cookie accounts.
AccountsAPI.createPlatformAccountRefreshStatus() { (response, error) in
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

**CreatePlatformAccountRefreshStatusResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deleteAccount**
```swift
    open class func deleteAccount(id: UUID, completion: @escaping (_ data: OkResponse?, _ error: Error?) -> Void)
```

Disconnect a platform account.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// Disconnect a platform account.
AccountsAPI.deleteAccount(id: id) { (response, error) in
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

# **deleteConnectionById**
```swift
    open class func deleteConnectionById(id: UUID, completion: @escaping (_ data: SuccessResponse?, _ error: Error?) -> Void)
```

Disconnect a specific OAuth connection by id.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// Disconnect a specific OAuth connection by id.
AccountsAPI.deleteConnectionById(id: id) { (response, error) in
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

**SuccessResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deleteConnectionEmail**
```swift
    open class func deleteConnectionEmail(id: UUID, completion: @escaping (_ data: DeleteConnectionEmailResponse?, _ error: Error?) -> Void)
```

Disconnect an email connection.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// Disconnect an email connection.
AccountsAPI.deleteConnectionEmail(id: id) { (response, error) in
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

**DeleteConnectionEmailResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deleteConnectionEmailImap**
```swift
    open class func deleteConnectionEmailImap(id: UUID, completion: @escaping (_ data: DeleteConnectionEmailResponse?, _ error: Error?) -> Void)
```

Disconnect an email connection.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// Disconnect an email connection.
AccountsAPI.deleteConnectionEmailImap(id: id) { (response, error) in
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

**DeleteConnectionEmailResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deleteConnectionOwnApp**
```swift
    open class func deleteConnectionOwnApp(platform: String, completion: @escaping (_ data: DeleteConnectionOwnAppResponse?, _ error: Error?) -> Void)
```

Remove your own developer app for a marketplace; the connections it authorized are switched off.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let platform = "platform_example" // String | 

// Remove your own developer app for a marketplace; the connections it authorized are switched off.
AccountsAPI.deleteConnectionOwnApp(platform: platform) { (response, error) in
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
 **platform** | **String** |  | 

### Return type

**DeleteConnectionOwnAppResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getChannelAccountHistoryImport**
```swift
    open class func getChannelAccountHistoryImport(accountId: UUID, completion: @escaping (_ data: GetChannelAccountHistoryImportResponse?, _ error: Error?) -> Void)
```

Get one platform account's order-history import window (how far back its past sales and active listings import): days null = All time, 0 = None, N = the last N days; chosen=false = never chosen.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let accountId = 987 // UUID | 

// Get one platform account's order-history import window (how far back its past sales and active listings import): days null = All time, 0 = None, N = the last N days; chosen=false = never chosen.
AccountsAPI.getChannelAccountHistoryImport(accountId: accountId) { (response, error) in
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
 **accountId** | **UUID** |  | 

### Return type

**GetChannelAccountHistoryImportResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getConnectionEmail**
```swift
    open class func getConnectionEmail(id: UUID, completion: @escaping (_ data: GetConnectionEmailResponse?, _ error: Error?) -> Void)
```

One email connection: health, last scan, the marketplaces it watches and its 7-day counts.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// One email connection: health, last scan, the marketplaces it watches and its 7-day counts.
AccountsAPI.getConnectionEmail(id: id) { (response, error) in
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

**GetConnectionEmailResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getConnectionExtensionOnline**
```swift
    open class func getConnectionExtensionOnline(completion: @escaping (_ data: GetConnectionExtensionOnlineResponse?, _ error: Error?) -> Void)
```

Check if the browser extension is online.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Check if the browser extension is online.
AccountsAPI.getConnectionExtensionOnline() { (response, error) in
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

**GetConnectionExtensionOnlineResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getConnectionPolicyManagementOption**
```swift
    open class func getConnectionPolicyManagementOption(connectionId: String, source: String, completion: @escaping (_ data: GetConnectionPolicyManagementOptionResponse?, _ error: Error?) -> Void)
```

List the live options a marketplace policy field offers (e.g. Allegro delivery methods).

For one of your managed connections, the choices a preset's `platformFields` picker offers, from the marketplace (`source` is the field's `optionsSource`, e.g. `delivery-methods`). An unknown connection or source is a 404.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let connectionId = "connectionId_example" // String | 
let source = "source_example" // String | 

// List the live options a marketplace policy field offers (e.g. Allegro delivery methods).
AccountsAPI.getConnectionPolicyManagementOption(connectionId: connectionId, source: source) { (response, error) in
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
 **connectionId** | **String** |  | 
 **source** | **String** |  | 

### Return type

**GetConnectionPolicyManagementOptionResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getConnectionSetting**
```swift
    open class func getConnectionSetting(accountId: UUID, panelId: PanelId_getConnectionSetting, completion: @escaping (_ data: GetConnectionSettingResponse?, _ error: Error?) -> Void)
```

One of a marketplace account's settings panels: every field's saved value, else its default.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let accountId = 987 // UUID | A marketplace account id (browser-session account or OAuth / key connection).
let panelId = "panelId_example" // String | The settings panel; which ones an account has depends on its marketplace.

// One of a marketplace account's settings panels: every field's saved value, else its default.
AccountsAPI.getConnectionSetting(accountId: accountId, panelId: panelId) { (response, error) in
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
 **accountId** | **UUID** | A marketplace account id (browser-session account or OAuth / key connection). | 
 **panelId** | **String** | The settings panel; which ones an account has depends on its marketplace. | 

### Return type

**GetConnectionSettingResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getConnectionStore**
```swift
    open class func getConnectionStore(completion: @escaping (_ data: GetConnectionStoreResponse?, _ error: Error?) -> Void)
```

Your stores and which marketplace accounts each may use (its default per platform, and the store each account was connected from).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Your stores and which marketplace accounts each may use (its default per platform, and the store each account was connected from).
AccountsAPI.getConnectionStore() { (response, error) in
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

**GetConnectionStoreResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getOauthInit**
```swift
    open class func getOauthInit(platform: String, shop: String? = nil, region: String? = nil, siteUrl: String? = nil, completion: @escaping (_ data: GetOauthInitResponse?, _ error: Error?) -> Void)
```

Return the OAuth authorize URL for an API-track platform.

Most platforms return `{ url }` (Shopify, Etsy, Amazon and the other marketplaces Atlas Connections connects: the URL Atlas returns for this seller). Bonanza adds `{ oneShot: true }`. WooCommerce requires `?siteUrl=...`. Walmart (and CardNexus before its approval link) returns `{ status: \"own_credentials\", connectWith, docsUrl, message }`: connect with your own keys. An own_app marketplace (GET /api/v1/platforms) needs your app saved first (PUT /api/v1/connections/own-apps/:platform), else 400 own_app_required.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let platform = "platform_example" // String | 
let shop = "shop_example" // String |  (optional)
let region = "region_example" // String |  (optional)
let siteUrl = "siteUrl_example" // String |  (optional)

// Return the OAuth authorize URL for an API-track platform.
AccountsAPI.getOauthInit(platform: platform, shop: shop, region: region, siteUrl: siteUrl) { (response, error) in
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
 **platform** | **String** |  | 
 **shop** | **String** |  | [optional] 
 **region** | **String** |  | [optional] 
 **siteUrl** | **String** |  | [optional] 

### Return type

**GetOauthInitResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getPlatformLimit**
```swift
    open class func getPlatformLimit(completion: @escaping (_ data: GetPlatformLimitResponse?, _ error: Error?) -> Void)
```

eBay free-tier + Etsy fees aggregate.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// eBay free-tier + Etsy fees aggregate.
AccountsAPI.getPlatformLimit() { (response, error) in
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

**GetPlatformLimitResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listAccounts**
```swift
    open class func listAccounts(completion: @escaping (_ data: ListAccountsResponse?, _ error: Error?) -> Void)
```

List your connected platform accounts.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// List your connected platform accounts.
AccountsAPI.listAccounts() { (response, error) in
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

**ListAccountsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listConnectionEmail**
```swift
    open class func listConnectionEmail(completion: @escaping (_ data: ListConnectionEmailResponse?, _ error: Error?) -> Void)
```

List email connections (mailboxes Crossly reads marketplace email from).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// List email connections (mailboxes Crossly reads marketplace email from).
AccountsAPI.listConnectionEmail() { (response, error) in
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

**ListConnectionEmailResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listConnectionEmailEmails**
```swift
    open class func listConnectionEmailEmails(id: UUID, q: String? = nil, platform: String? = nil, type: ModelType_listConnectionEmailEmails? = nil, match: Match_listConnectionEmailEmails? = nil, from: Date? = nil, to: Date? = nil, cursor: String? = nil, limit: Int? = nil, completion: @escaping (_ data: ListConnectionEmailEmailsResponse?, _ error: Error?) -> Void)
```

An email connection's inbox: the marketplace emails Crossly picked up from it and what it did with each, newest first. Filter by platform, type, matched/unmatched and date; page with next_cursor.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let q = "q_example" // String |  (optional)
let platform = "platform_example" // String |  (optional)
let type = "type_example" // String |  (optional)
let match = "match_example" // String |  (optional)
let from = Date() // Date |  (optional)
let to = Date() // Date |  (optional)
let cursor = "cursor_example" // String |  (optional)
let limit = 987 // Int |  (optional) (default to 25)

// An email connection's inbox: the marketplace emails Crossly picked up from it and what it did with each, newest first. Filter by platform, type, matched/unmatched and date; page with next_cursor.
AccountsAPI.listConnectionEmailEmails(id: id, q: q, platform: platform, type: type, match: match, from: from, to: to, cursor: cursor, limit: limit) { (response, error) in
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
 **q** | **String** |  | [optional] 
 **platform** | **String** |  | [optional] 
 **type** | **String** |  | [optional] 
 **match** | **String** |  | [optional] 
 **from** | **Date** |  | [optional] 
 **to** | **Date** |  | [optional] 
 **cursor** | **String** |  | [optional] 
 **limit** | **Int** |  | [optional] [default to 25]

### Return type

**ListConnectionEmailEmailsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listConnectionHealth**
```swift
    open class func listConnectionHealth(completion: @escaping (_ data: ListConnectionHealthResponse?, _ error: Error?) -> Void)
```

Each marketplace account with its expiry forecast and what depends on it (automations, detection rules, listings at risk).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Each marketplace account with its expiry forecast and what depends on it (automations, detection rules, listings at risk).
AccountsAPI.listConnectionHealth() { (response, error) in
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

**ListConnectionHealthResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listConnectionOwnApps**
```swift
    open class func listConnectionOwnApps(completion: @escaping (_ data: ListConnectionOwnAppsResponse?, _ error: Error?) -> Void)
```

List the marketplaces you can connect with your own developer app, and what you've saved.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// List the marketplaces you can connect with your own developer app, and what you've saved.
AccountsAPI.listConnectionOwnApps() { (response, error) in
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

**ListConnectionOwnAppsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listConnectionPolicyManagement**
```swift
    open class func listConnectionPolicyManagement(completion: @escaping (_ data: ListConnectionPolicyManagementResponse?, _ error: Error?) -> Void)
```

List eBay and Etsy accounts with whether Crossly manages their policies.

One row per connected eBay or Etsy account: `eligible` (eBay only on EBAY_US), `managed` (Crossly keeps its policies / shipping profiles in step with your default presets) and sync `notes`.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// List eBay and Etsy accounts with whether Crossly manages their policies.
AccountsAPI.listConnectionPolicyManagement() { (response, error) in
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

**ListConnectionPolicyManagementResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listConnections**
```swift
    open class func listConnections(completion: @escaping (_ data: ListConnectionsResponse?, _ error: Error?) -> Void)
```

List OAuth-connected API platforms, each flagged with whether this store (X-Storefront-Id) uses it.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// List OAuth-connected API platforms, each flagged with whether this store (X-Storefront-Id) uses it.
AccountsAPI.listConnections() { (response, error) in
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

**ListConnectionsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listPlatforms**
```swift
    open class func listPlatforms(completion: @escaping (_ data: ListPlatformsResponse?, _ error: Error?) -> Void)
```

List marketplaces with their availability (connect, own_app, coming_soon) and capability chips.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// List marketplaces with their availability (connect, own_app, coming_soon) and capability chips.
AccountsAPI.listPlatforms() { (response, error) in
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

**ListPlatformsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateChannelAccountHistoryImport**
```swift
    open class func updateChannelAccountHistoryImport(accountId: UUID, updateChannelAccountHistoryImportRequest: UpdateChannelAccountHistoryImportRequest, completion: @escaping (_ data: UpdateChannelAccountHistoryImportResponse?, _ error: Error?) -> Void)
```

Set one platform account's order-history import window (how far back its past sales and active listings import). Runs the one-time backfill now when the account has not had it yet.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let accountId = 987 // UUID | 
let updateChannelAccountHistoryImportRequest = UpdateChannelAccountHistoryImportRequest(days: 123) // UpdateChannelAccountHistoryImportRequest | 

// Set one platform account's order-history import window (how far back its past sales and active listings import). Runs the one-time backfill now when the account has not had it yet.
AccountsAPI.updateChannelAccountHistoryImport(accountId: accountId, updateChannelAccountHistoryImportRequest: updateChannelAccountHistoryImportRequest) { (response, error) in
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
 **accountId** | **UUID** |  | 
 **updateChannelAccountHistoryImportRequest** | **UpdateChannelAccountHistoryImportRequest** |  | 

### Return type

**UpdateChannelAccountHistoryImportResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateConnectionEmail**
```swift
    open class func updateConnectionEmail(id: UUID, updateConnectionEmailImapRequest: UpdateConnectionEmailImapRequest, completion: @escaping (_ data: UpdateConnectionEmailResponse?, _ error: Error?) -> Void)
```

Change an email connection: label, watchedPlatforms (null = every marketplace), isActive (false pauses it), or an IMAP server / username / password (the sign-in is verified first).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let updateConnectionEmailImapRequest = UpdateConnectionEmailImapRequest(label: "label_example", watchedPlatforms: [UpdateConnectionEmailImapRequestWatchedPlatformsItem()], isActive: false, host: "host_example", port: 123, username: "username_example", password: "password_example", imapPreset: "imapPreset_example") // UpdateConnectionEmailImapRequest | 

// Change an email connection: label, watchedPlatforms (null = every marketplace), isActive (false pauses it), or an IMAP server / username / password (the sign-in is verified first).
AccountsAPI.updateConnectionEmail(id: id, updateConnectionEmailImapRequest: updateConnectionEmailImapRequest) { (response, error) in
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
 **updateConnectionEmailImapRequest** | **UpdateConnectionEmailImapRequest** |  | 

### Return type

**UpdateConnectionEmailResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateConnectionEmailImap**
```swift
    open class func updateConnectionEmailImap(id: UUID, updateConnectionEmailImapRequest: UpdateConnectionEmailImapRequest, completion: @escaping (_ data: UpdateConnectionEmailResponse?, _ error: Error?) -> Void)
```

Change an email connection: label, watchedPlatforms (null = every marketplace), isActive (false pauses it), or an IMAP server / username / password (the sign-in is verified first).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let updateConnectionEmailImapRequest = UpdateConnectionEmailImapRequest(label: "label_example", watchedPlatforms: [UpdateConnectionEmailImapRequestWatchedPlatformsItem()], isActive: false, host: "host_example", port: 123, username: "username_example", password: "password_example", imapPreset: "imapPreset_example") // UpdateConnectionEmailImapRequest | 

// Change an email connection: label, watchedPlatforms (null = every marketplace), isActive (false pauses it), or an IMAP server / username / password (the sign-in is verified first).
AccountsAPI.updateConnectionEmailImap(id: id, updateConnectionEmailImapRequest: updateConnectionEmailImapRequest) { (response, error) in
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
 **updateConnectionEmailImapRequest** | **UpdateConnectionEmailImapRequest** |  | 

### Return type

**UpdateConnectionEmailResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateConnectionOwnApp**
```swift
    open class func updateConnectionOwnApp(platform: String, updateConnectionOwnAppRequest: UpdateConnectionOwnAppRequest, completion: @escaping (_ data: UpdateConnectionOwnAppResponse?, _ error: Error?) -> Void)
```

Save your own developer app for a marketplace (client id, secret and any required parameters).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let platform = "platform_example" // String | 
let updateConnectionOwnAppRequest = UpdateConnectionOwnAppRequest(clientId: "clientId_example", clientSecret: "clientSecret_example", params: "TODO", secretParams: "TODO") // UpdateConnectionOwnAppRequest | 

// Save your own developer app for a marketplace (client id, secret and any required parameters).
AccountsAPI.updateConnectionOwnApp(platform: platform, updateConnectionOwnAppRequest: updateConnectionOwnAppRequest) { (response, error) in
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
 **platform** | **String** |  | 
 **updateConnectionOwnAppRequest** | **UpdateConnectionOwnAppRequest** |  | 

### Return type

**UpdateConnectionOwnAppResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateConnectionPolicyManagement**
```swift
    open class func updateConnectionPolicyManagement(connectionId: String, updateConnectionPolicyManagementRequest: UpdateConnectionPolicyManagementRequest, completion: @escaping (_ data: ListConnectionPolicyManagementItem?, _ error: Error?) -> Void)
```

Turn Crossly policy management on or off for one eBay or Etsy account.

Body `{ managed: boolean }`. On: Crossly may overwrite that account's own policies with your default presets and queues a sync now (409 for an ineligible account, e.g. non-US eBay). Off: Crossly stops touching them. A connection that is not yours (or not eBay/Etsy) is a 404.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let connectionId = "connectionId_example" // String | 
let updateConnectionPolicyManagementRequest = UpdateConnectionPolicyManagementRequest(managed: false) // UpdateConnectionPolicyManagementRequest | 

// Turn Crossly policy management on or off for one eBay or Etsy account.
AccountsAPI.updateConnectionPolicyManagement(connectionId: connectionId, updateConnectionPolicyManagementRequest: updateConnectionPolicyManagementRequest) { (response, error) in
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
 **connectionId** | **String** |  | 
 **updateConnectionPolicyManagementRequest** | **UpdateConnectionPolicyManagementRequest** |  | 

### Return type

**ListConnectionPolicyManagementItem**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateConnectionSetting**
```swift
    open class func updateConnectionSetting(accountId: UUID, panelId: PanelId_updateConnectionSetting, requestBody: [String: AnyCodable], completion: @escaping (_ data: GetConnectionSettingResponse?, _ error: Error?) -> Void)
```

Change some fields of a marketplace account's settings panel (null puts a field back to its default).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let accountId = 987 // UUID | A marketplace account id (browser-session account or OAuth / key connection).
let panelId = "panelId_example" // String | The settings panel; which ones an account has depends on its marketplace.
let requestBody = "TODO" // [String: AnyCodable] | 

// Change some fields of a marketplace account's settings panel (null puts a field back to its default).
AccountsAPI.updateConnectionSetting(accountId: accountId, panelId: panelId, requestBody: requestBody) { (response, error) in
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
 **accountId** | **UUID** | A marketplace account id (browser-session account or OAuth / key connection). | 
 **panelId** | **String** | The settings panel; which ones an account has depends on its marketplace. | 
 **requestBody** | [**[String: AnyCodable]**](AnyCodable.md) |  | 

### Return type

**GetConnectionSettingResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updatePlatformPreference**
```swift
    open class func updatePlatformPreference(platform: String, updatePlatformPreferenceRequest: UpdatePlatformPreferenceRequest, connectionId: UUID? = nil, completion: @escaping (_ data: UpdatePlatformPreferenceResponse?, _ error: Error?) -> Void)
```

Update per-platform connection preferences.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let platform = "platform_example" // String | 
let updatePlatformPreferenceRequest = UpdatePlatformPreferenceRequest(freeListingTier: 123, respectFreeQuota: false) // UpdatePlatformPreferenceRequest | 
let connectionId = 987 // UUID |  (optional)

// Update per-platform connection preferences.
AccountsAPI.updatePlatformPreference(platform: platform, updatePlatformPreferenceRequest: updatePlatformPreferenceRequest, connectionId: connectionId) { (response, error) in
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
 **platform** | **String** |  | 
 **updatePlatformPreferenceRequest** | **UpdatePlatformPreferenceRequest** |  | 
 **connectionId** | **UUID** |  | [optional] 

### Return type

**UpdatePlatformPreferenceResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

