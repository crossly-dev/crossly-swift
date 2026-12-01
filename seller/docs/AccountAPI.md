# AccountAPI

All URIs are relative to *https://crossly.net/api*

Method | HTTP request | Description
------------- | ------------- | -------------
[**createAccountCancelDeletion**](AccountAPI.md#createaccountcanceldeletion) | **POST** /v1/account/cancel-deletion | Cancel a pending account deletion.
[**createAccountIdentityVerificationStart**](AccountAPI.md#createaccountidentityverificationstart) | **POST** /v1/account/identity-verification/start | Start the identity check (photo ID + selfie). Returns a Stripe-hosted URL the person completes.
[**createAccountLogoutAll**](AccountAPI.md#createaccountlogoutall) | **POST** /v1/account/logout-all | Revoke every browser auth session for this user.
[**createAccountReconfirmDeletion**](AccountAPI.md#createaccountreconfirmdeletion) | **POST** /v1/account/reconfirm-deletion | Confirm again a deletion paused because the account was in use.
[**createAccountRequestDeletion**](AccountAPI.md#createaccountrequestdeletion) | **POST** /v1/account/request-deletion | Schedule account deletion after a grace period. Requires confirmEmail.
[**createAuthSessionSignOut**](AccountAPI.md#createauthsessionsignout) | **POST** /v1/auth/sessions/sign-out | Sign out several sessions at once.
[**deleteAuthSession**](AccountAPI.md#deleteauthsession) | **DELETE** /v1/auth/sessions | Revoke all active browser sessions.
[**deleteAuthSessionBySessionId**](AccountAPI.md#deleteauthsessionbysessionid) | **DELETE** /v1/auth/sessions/{sessionId} | Revoke a single browser session by id.
[**deleteConnectedApp**](AccountAPI.md#deleteconnectedapp) | **DELETE** /v1/connected-apps/{grantId} | Disconnect a third-party app. Its tokens stop working immediately.
[**getAccountClosureChecklist**](AccountAPI.md#getaccountclosurechecklist) | **GET** /v1/account/closure-checklist | What closing the account will and will not do, before you request it.
[**getAccountDeletionStatus**](AccountAPI.md#getaccountdeletionstatus) | **GET** /v1/account/deletion-status | Get the currently-pending deletion request, if any.
[**getAccountIdentityVerification**](AccountAPI.md#getaccountidentityverification) | **GET** /v1/account/identity-verification | Your identity verification: one status for the whole account, read by every feature that needs ID.
[**getAccountNotificationPreference**](AccountAPI.md#getaccountnotificationpreference) | **GET** /v1/account/notification-preferences | Which notifications reach you, per event and channel (email, push, in-app).
[**getAccountSignInIdentity**](AccountAPI.md#getaccountsigninidentity) | **GET** /v1/account/sign-in-identity | How you sign in (Atlas): linked providers, password, passkeys, two-step.
[**getMe**](AccountAPI.md#getme) | **GET** /v1/me | Identity check — authenticated user + PAT scopes + account state.
[**getMembership**](AccountAPI.md#getmembership) | **GET** /v1/membership | The caller&#39;s Crossly One membership status and benefits.
[**listAuthSessions**](AccountAPI.md#listauthsessions) | **GET** /v1/auth/sessions | List, search and filter your sign-in sessions.
[**listConnectedApps**](AccountAPI.md#listconnectedapps) | **GET** /v1/connected-apps | List third-party OAuth apps with access to this account, each with its publisher (the store that owns it). Optional: q, scope, lastUsed (7d|30d|90d|never|stale), page, pageSize.
[**updateAccountNotificationPreference**](AccountAPI.md#updateaccountnotificationpreference) | **PUT** /v1/account/notification-preferences | Turn notifications on or off per event and channel (email, push, in-app).
[**updateAccountNotificationPreference2**](AccountAPI.md#updateaccountnotificationpreference2) | **PATCH** /v1/account/notification-preferences | Set quiet hours and the daily or weekly digest, for you or for one store you work in.


# **createAccountCancelDeletion**
```swift
    open class func createAccountCancelDeletion(completion: @escaping (_ data: CreateAccountCancelDeletionResponse?, _ error: Error?) -> Void)
```

Cancel a pending account deletion.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Cancel a pending account deletion.
AccountAPI.createAccountCancelDeletion() { (response, error) in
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

**CreateAccountCancelDeletionResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createAccountIdentityVerificationStart**
```swift
    open class func createAccountIdentityVerificationStart(createAccountIdentityVerificationStartRequest: CreateAccountIdentityVerificationStartRequest, completion: @escaping (_ data: CreateWorldMatureVerifyResponse?, _ error: Error?) -> Void)
```

Start the identity check (photo ID + selfie). Returns a Stripe-hosted URL the person completes.

alreadyVerified:true when there is nothing to do. Nothing is verified until a person completes the link.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createAccountIdentityVerificationStartRequest = CreateAccountIdentityVerificationStartRequest(returnPath: "returnPath_example") // CreateAccountIdentityVerificationStartRequest | 

// Start the identity check (photo ID + selfie). Returns a Stripe-hosted URL the person completes.
AccountAPI.createAccountIdentityVerificationStart(createAccountIdentityVerificationStartRequest: createAccountIdentityVerificationStartRequest) { (response, error) in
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
 **createAccountIdentityVerificationStartRequest** | **CreateAccountIdentityVerificationStartRequest** |  | 

### Return type

**CreateWorldMatureVerifyResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createAccountLogoutAll**
```swift
    open class func createAccountLogoutAll(completion: @escaping (_ data: CreateAccountLogoutAllResponse?, _ error: Error?) -> Void)
```

Revoke every browser auth session for this user.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Revoke every browser auth session for this user.
AccountAPI.createAccountLogoutAll() { (response, error) in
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

**CreateAccountLogoutAllResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createAccountReconfirmDeletion**
```swift
    open class func createAccountReconfirmDeletion(createAccountReconfirmDeletionRequest: CreateAccountReconfirmDeletionRequest? = nil, completion: @escaping (_ data: CreateAccountReconfirmDeletionResponse?, _ error: Error?) -> Void)
```

Confirm again a deletion paused because the account was in use.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createAccountReconfirmDeletionRequest = CreateAccountReconfirmDeletionRequest(confirmEmail: "confirmEmail_example") // CreateAccountReconfirmDeletionRequest |  (optional)

// Confirm again a deletion paused because the account was in use.
AccountAPI.createAccountReconfirmDeletion(createAccountReconfirmDeletionRequest: createAccountReconfirmDeletionRequest) { (response, error) in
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
 **createAccountReconfirmDeletionRequest** | **CreateAccountReconfirmDeletionRequest** |  | [optional] 

### Return type

**CreateAccountReconfirmDeletionResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createAccountRequestDeletion**
```swift
    open class func createAccountRequestDeletion(createAccountRequestDeletionRequest: CreateAccountRequestDeletionRequest? = nil, completion: @escaping (_ data: CreateAccountRequestDeletionResponse?, _ error: Error?) -> Void)
```

Schedule account deletion after a grace period. Requires confirmEmail.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createAccountRequestDeletionRequest = CreateAccountRequestDeletionRequest(reason: "reason_example", confirmEmail: "confirmEmail_example") // CreateAccountRequestDeletionRequest |  (optional)

// Schedule account deletion after a grace period. Requires confirmEmail.
AccountAPI.createAccountRequestDeletion(createAccountRequestDeletionRequest: createAccountRequestDeletionRequest) { (response, error) in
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
 **createAccountRequestDeletionRequest** | **CreateAccountRequestDeletionRequest** |  | [optional] 

### Return type

**CreateAccountRequestDeletionResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createAuthSessionSignOut**
```swift
    open class func createAuthSessionSignOut(createAuthSessionSignOutRequest: CreateAuthSessionSignOutRequest, completion: @escaping (_ data: CreateAuthSessionSignOutResponse?, _ error: Error?) -> Void)
```

Sign out several sessions at once.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createAuthSessionSignOutRequest = CreateAuthSessionSignOutRequest(sessionIds: ["sessionIds_example"]) // CreateAuthSessionSignOutRequest | 

// Sign out several sessions at once.
AccountAPI.createAuthSessionSignOut(createAuthSessionSignOutRequest: createAuthSessionSignOutRequest) { (response, error) in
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
 **createAuthSessionSignOutRequest** | **CreateAuthSessionSignOutRequest** |  | 

### Return type

**CreateAuthSessionSignOutResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deleteAuthSession**
```swift
    open class func deleteAuthSession(completion: @escaping (_ data: DeleteAuthSessionResponse?, _ error: Error?) -> Void)
```

Revoke all active browser sessions.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Revoke all active browser sessions.
AccountAPI.deleteAuthSession() { (response, error) in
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

**DeleteAuthSessionResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deleteAuthSessionBySessionId**
```swift
    open class func deleteAuthSessionBySessionId(sessionId: String, completion: @escaping (_ data: SuccessResponse?, _ error: Error?) -> Void)
```

Revoke a single browser session by id.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let sessionId = "sessionId_example" // String | 

// Revoke a single browser session by id.
AccountAPI.deleteAuthSessionBySessionId(sessionId: sessionId) { (response, error) in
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
 **sessionId** | **String** |  | 

### Return type

**SuccessResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deleteConnectedApp**
```swift
    open class func deleteConnectedApp(grantId: String, completion: @escaping (_ data: OkResponse?, _ error: Error?) -> Void)
```

Disconnect a third-party app. Its tokens stop working immediately.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let grantId = "grantId_example" // String | 

// Disconnect a third-party app. Its tokens stop working immediately.
AccountAPI.deleteConnectedApp(grantId: grantId) { (response, error) in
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
 **grantId** | **String** |  | 

### Return type

**OkResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getAccountClosureChecklist**
```swift
    open class func getAccountClosureChecklist(completion: @escaping (_ data: GetAccountClosureChecklistResponse?, _ error: Error?) -> Void)
```

What closing the account will and will not do, before you request it.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// What closing the account will and will not do, before you request it.
AccountAPI.getAccountClosureChecklist() { (response, error) in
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

**GetAccountClosureChecklistResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getAccountDeletionStatus**
```swift
    open class func getAccountDeletionStatus(completion: @escaping (_ data: GetAccountDeletionStatusResponse?, _ error: Error?) -> Void)
```

Get the currently-pending deletion request, if any.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Get the currently-pending deletion request, if any.
AccountAPI.getAccountDeletionStatus() { (response, error) in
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

**GetAccountDeletionStatusResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getAccountIdentityVerification**
```swift
    open class func getAccountIdentityVerification(completion: @escaping (_ data: GetAccountIdentityVerificationResponse?, _ error: Error?) -> Void)
```

Your identity verification: one status for the whole account, read by every feature that needs ID.

status is unverified, requires_input, processing, verified or canceled. requires_input with a lastError { code, reason } is a failed try the person can redo on the same link (start returns it); processing is being reviewed; neither is a decline, only canceled is. attempts counts the failed tries. ageVerified passes the age-restricted checkout gate. message is the next step in words (null once verified).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Your identity verification: one status for the whole account, read by every feature that needs ID.
AccountAPI.getAccountIdentityVerification() { (response, error) in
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

**GetAccountIdentityVerificationResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getAccountNotificationPreference**
```swift
    open class func getAccountNotificationPreference(completion: @escaping (_ data: GetAccountNotificationPreferenceResponse?, _ error: Error?) -> Void)
```

Which notifications reach you, per event and channel (email, push, in-app).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Which notifications reach you, per event and channel (email, push, in-app).
AccountAPI.getAccountNotificationPreference() { (response, error) in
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

**GetAccountNotificationPreferenceResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getAccountSignInIdentity**
```swift
    open class func getAccountSignInIdentity(completion: @escaping (_ data: GetAccountSignInIdentityResponse?, _ error: Error?) -> Void)
```

How you sign in (Atlas): linked providers, password, passkeys, two-step.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// How you sign in (Atlas): linked providers, password, passkeys, two-step.
AccountAPI.getAccountSignInIdentity() { (response, error) in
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

**GetAccountSignInIdentityResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getMe**
```swift
    open class func getMe(completion: @escaping (_ data: GetMeResponse?, _ error: Error?) -> Void)
```

Identity check — authenticated user + PAT scopes + account state.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Identity check — authenticated user + PAT scopes + account state.
AccountAPI.getMe() { (response, error) in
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

**GetMeResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getMembership**
```swift
    open class func getMembership(completion: @escaping (_ data: GetMembershipResponse?, _ error: Error?) -> Void)
```

The caller's Crossly One membership status and benefits.

Returns the active tier (or null), the period end, and the concrete benefit values for that tier. Benefits are the single source of truth shared with the web and mobile clients.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// The caller's Crossly One membership status and benefits.
AccountAPI.getMembership() { (response, error) in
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

**GetMembershipResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listAuthSessions**
```swift
    open class func listAuthSessions(q: String? = nil, status: Status_listAuthSessions? = nil, deviceType: DeviceType_listAuthSessions? = nil, from: String? = nil, to: String? = nil, page: Int? = nil, limit: Int? = nil, completion: @escaping (_ data: ListAuthSessionsResponse?, _ error: Error?) -> Void)
```

List, search and filter your sign-in sessions.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let q = "q_example" // String |  (optional)
let status = "status_example" // String |  (optional)
let deviceType = "deviceType_example" // String |  (optional)
let from = "from_example" // String |  (optional)
let to = "to_example" // String |  (optional)
let page = 987 // Int |  (optional)
let limit = 987 // Int |  (optional)

// List, search and filter your sign-in sessions.
AccountAPI.listAuthSessions(q: q, status: status, deviceType: deviceType, from: from, to: to, page: page, limit: limit) { (response, error) in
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
 **q** | **String** |  | [optional] 
 **status** | **String** |  | [optional] 
 **deviceType** | **String** |  | [optional] 
 **from** | **String** |  | [optional] 
 **to** | **String** |  | [optional] 
 **page** | **Int** |  | [optional] 
 **limit** | **Int** |  | [optional] 

### Return type

**ListAuthSessionsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listConnectedApps**
```swift
    open class func listConnectedApps(completion: @escaping (_ data: ListConnectedAppsResponse?, _ error: Error?) -> Void)
```

List third-party OAuth apps with access to this account, each with its publisher (the store that owns it). Optional: q, scope, lastUsed (7d|30d|90d|never|stale), page, pageSize.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// List third-party OAuth apps with access to this account, each with its publisher (the store that owns it). Optional: q, scope, lastUsed (7d|30d|90d|never|stale), page, pageSize.
AccountAPI.listConnectedApps() { (response, error) in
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

**ListConnectedAppsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateAccountNotificationPreference**
```swift
    open class func updateAccountNotificationPreference(updateAccountNotificationPreferenceRequest: UpdateAccountNotificationPreferenceRequest, completion: @escaping (_ data: GetAccountNotificationPreferenceResponse?, _ error: Error?) -> Void)
```

Turn notifications on or off per event and channel (email, push, in-app).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let updateAccountNotificationPreferenceRequest = UpdateAccountNotificationPreferenceRequest(changes: [UpdateAccountNotificationPreferenceRequestChanges(eventId: "eventId_example", channel: "channel_example", on: false)]) // UpdateAccountNotificationPreferenceRequest | 

// Turn notifications on or off per event and channel (email, push, in-app).
AccountAPI.updateAccountNotificationPreference(updateAccountNotificationPreferenceRequest: updateAccountNotificationPreferenceRequest) { (response, error) in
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
 **updateAccountNotificationPreferenceRequest** | **UpdateAccountNotificationPreferenceRequest** |  | 

### Return type

**GetAccountNotificationPreferenceResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateAccountNotificationPreference2**
```swift
    open class func updateAccountNotificationPreference2(updateAccountNotificationPreference2Request: UpdateAccountNotificationPreference2Request, completion: @escaping (_ data: GetAccountNotificationPreferenceResponse?, _ error: Error?) -> Void)
```

Set quiet hours and the daily or weekly digest, for you or for one store you work in.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let updateAccountNotificationPreference2Request = UpdateAccountNotificationPreference2Request(storefrontId: "storefrontId_example", quietHours: UpdateAccountNotificationPreference2RequestQuietHours(start: "start_example", end: "end_example", tz: "tz_example", allowUrgent: ["allowUrgent_example"]), digest: UpdateAccountNotificationPreference2RequestDigest(mode: "mode_example", hour: 123, tz: "tz_example", groups: ["groups_example"], weekday: 123), inherit: [UpdateAccountNotificationPreference2RequestInheritItem()]) // UpdateAccountNotificationPreference2Request | 

// Set quiet hours and the daily or weekly digest, for you or for one store you work in.
AccountAPI.updateAccountNotificationPreference2(updateAccountNotificationPreference2Request: updateAccountNotificationPreference2Request) { (response, error) in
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
 **updateAccountNotificationPreference2Request** | **UpdateAccountNotificationPreference2Request** |  | 

### Return type

**GetAccountNotificationPreferenceResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

