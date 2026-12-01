# TeamAPI

All URIs are relative to *https://crossly.net/api*

Method | HTTP request | Description
------------- | ------------- | -------------
[**createTeamAccept**](TeamAPI.md#createteamaccept) | **POST** /v1/team/accept | Accept a team invitation by the raw token from its link.
[**createTeamInvite**](TeamAPI.md#createteaminvite) | **POST** /v1/team/invites | Invite someone to one or more stores, each with its permissions; returns the one-time accept URL.
[**createTeamInvite2**](TeamAPI.md#createteaminvite2) | **POST** /v1/team/invite | Issue a team invitation; returns the one-time accept URL (nothing is emailed).
[**createTeamLeave**](TeamAPI.md#createteamleave) | **POST** /v1/team/leave | Leave every team this user is currently a member of.
[**createTeamMemberStore**](TeamAPI.md#createteammemberstore) | **POST** /v1/team/members/{id}/stores | Add a team member to a store with its permissions.
[**createTeamRevoke**](TeamAPI.md#createteamrevoke) | **POST** /v1/team/revoke | Revoke a pending invite OR an active team member.
[**createTeamRole**](TeamAPI.md#createteamrole) | **POST** /v1/team/roles | Save a custom team role: a name and the store permissions it holds.
[**deleteTeamMemberStore**](TeamAPI.md#deleteteammemberstore) | **DELETE** /v1/team/members/{id}/stores/{store} | Remove a team member from one store (their other stores stay).
[**deleteTeamRole**](TeamAPI.md#deleteteamrole) | **DELETE** /v1/team/roles/{id} | Delete a saved team role; grants following it keep what they hold, as custom grants.
[**getAssignee**](TeamAPI.md#getassignee) | **GET** /v1/assignees | The teammates work can be assigned to (active seats; isMe marks yours).
[**getTeam**](TeamAPI.md#getteam) | **GET** /v1/team | List pending team invitations + active members.
[**getTeamAlertRouting**](TeamAPI.md#getteamalertrouting) | **GET** /v1/team/alert-routing | Who gets each alert group of a store: the owner, routed teammates, and the teammates&#39; channels.
[**getTeamMember**](TeamAPI.md#getteammember) | **GET** /v1/team/members/{id} | One team member: added, last active and the stores they staff.
[**getTeamMemberGovernance**](TeamAPI.md#getteammembergovernance) | **GET** /v1/team/members/{id}/governance | A teammate&#39;s access window (end date) and working hours.
[**getTeamMemberStore**](TeamAPI.md#getteammemberstore) | **GET** /v1/team/members/{id}/stores/{store} | A member&#39;s permissions and limits in one store (&#x60;all&#x60; &#x3D; all current and future stores).
[**getTeamRole**](TeamAPI.md#getteamrole) | **GET** /v1/team/roles/{id} | One saved team role with the store grants following it.
[**getTeamSecurity**](TeamAPI.md#getteamsecurity) | **GET** /v1/team/security | The team&#39;s two-step sign-in rule, with which teammates have a second factor.
[**listTeamInvites**](TeamAPI.md#listteaminvites) | **GET** /v1/team/invites | List team invitations with the stores each adds the person to.
[**listTeamMembers**](TeamAPI.md#listteammembers) | **GET** /v1/team/members | List team members with the stores each staffs (search, store, preset, permission, status, last active).
[**listTeamRoles**](TeamAPI.md#listteamroles) | **GET** /v1/team/roles | List the saved custom team roles, each with how many store grants follow it.
[**listTeamStores**](TeamAPI.md#listteamstores) | **GET** /v1/team/stores | The stores whose team you may see, invite to and manage.
[**updateTeam**](TeamAPI.md#updateteam) | **PATCH** /v1/team/{memberId} | Update a team member&#39;s scopes (owner only).
[**updateTeamAlertRouting**](TeamAPI.md#updateteamalertrouting) | **PATCH** /v1/team/alert-routing | Set who gets one alert group&#39;s alerts in a store (teammates, the owner, channels).
[**updateTeamMemberGovernance**](TeamAPI.md#updateteammembergovernance) | **PATCH** /v1/team/members/{id}/governance | Set or clear a teammate&#39;s access window (end date) and working hours.
[**updateTeamMemberStore**](TeamAPI.md#updateteammemberstore) | **PUT** /v1/team/members/{id}/stores/{store} | Set a member&#39;s permissions and limits in one store.
[**updateTeamRole**](TeamAPI.md#updateteamrole) | **PATCH** /v1/team/roles/{id} | Change a saved team role; a permission change reaches every store grant following it.
[**updateTeamSecurity**](TeamAPI.md#updateteamsecurity) | **PATCH** /v1/team/security | Require (or stop requiring) two-step sign-in of every teammate.


# **createTeamAccept**
```swift
    open class func createTeamAccept(tokenObject: TokenObject, completion: @escaping (_ data: CreateTeamAcceptResponse?, _ error: Error?) -> Void)
```

Accept a team invitation by the raw token from its link.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let tokenObject = TokenObject(token: "token_example") // TokenObject | 

// Accept a team invitation by the raw token from its link.
TeamAPI.createTeamAccept(tokenObject: tokenObject) { (response, error) in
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

**CreateTeamAcceptResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createTeamInvite**
```swift
    open class func createTeamInvite(createTeamInviteRequest: CreateTeamInviteRequest, completion: @escaping (_ data: CreateTeamInviteResponse?, _ error: Error?) -> Void)
```

Invite someone to one or more stores, each with its permissions; returns the one-time accept URL.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createTeamInviteRequest = CreateTeamInviteRequest(inviteeEmail: "inviteeEmail_example", stores: [CreateTeamMemberStoreRequest(store: "store_example", permissions: ["permissions_example"], limits: TeamMemberStoreResponseDataAccessLimits(refundCapCents: 123, discountCapPct: 123, adSpendCapCents: 123, marketplaces: ["marketplaces_example"]), roleId: "roleId_example")]) // CreateTeamInviteRequest | 

// Invite someone to one or more stores, each with its permissions; returns the one-time accept URL.
TeamAPI.createTeamInvite(createTeamInviteRequest: createTeamInviteRequest) { (response, error) in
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
 **createTeamInviteRequest** | **CreateTeamInviteRequest** |  | 

### Return type

**CreateTeamInviteResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createTeamInvite2**
```swift
    open class func createTeamInvite2(createTeamInvite2Request: CreateTeamInvite2Request, completion: @escaping (_ data: CreateTeamInvite2Response?, _ error: Error?) -> Void)
```

Issue a team invitation; returns the one-time accept URL (nothing is emailed).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createTeamInvite2Request = CreateTeamInvite2Request(inviteeEmail: "inviteeEmail_example", scopes: ["scopes_example"], role: "role_example") // CreateTeamInvite2Request | 

// Issue a team invitation; returns the one-time accept URL (nothing is emailed).
TeamAPI.createTeamInvite2(createTeamInvite2Request: createTeamInvite2Request) { (response, error) in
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
 **createTeamInvite2Request** | **CreateTeamInvite2Request** |  | 

### Return type

**CreateTeamInvite2Response**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createTeamLeave**
```swift
    open class func createTeamLeave(completion: @escaping (_ data: CreateTeamLeaveResponse?, _ error: Error?) -> Void)
```

Leave every team this user is currently a member of.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Leave every team this user is currently a member of.
TeamAPI.createTeamLeave() { (response, error) in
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

**CreateTeamLeaveResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createTeamMemberStore**
```swift
    open class func createTeamMemberStore(id: String, createTeamMemberStoreRequest: CreateTeamMemberStoreRequest, completion: @escaping (_ data: TeamMemberStoreResponse?, _ error: Error?) -> Void)
```

Add a team member to a store with its permissions.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let createTeamMemberStoreRequest = CreateTeamMemberStoreRequest(store: "store_example", permissions: ["permissions_example"], limits: TeamMemberStoreResponseDataAccessLimits(refundCapCents: 123, discountCapPct: 123, adSpendCapCents: 123, marketplaces: ["marketplaces_example"]), roleId: "roleId_example") // CreateTeamMemberStoreRequest | 

// Add a team member to a store with its permissions.
TeamAPI.createTeamMemberStore(id: id, createTeamMemberStoreRequest: createTeamMemberStoreRequest) { (response, error) in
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
 **createTeamMemberStoreRequest** | **CreateTeamMemberStoreRequest** |  | 

### Return type

**TeamMemberStoreResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createTeamRevoke**
```swift
    open class func createTeamRevoke(createTeamRevokeRequest: CreateTeamRevokeRequest, completion: @escaping (_ data: CreateTeamRevokeResponse?, _ error: Error?) -> Void)
```

Revoke a pending invite OR an active team member.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createTeamRevokeRequest = CreateTeamRevokeRequest(invitationId: "invitationId_example", memberId: "memberId_example") // CreateTeamRevokeRequest | 

// Revoke a pending invite OR an active team member.
TeamAPI.createTeamRevoke(createTeamRevokeRequest: createTeamRevokeRequest) { (response, error) in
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
 **createTeamRevokeRequest** | **CreateTeamRevokeRequest** |  | 

### Return type

**CreateTeamRevokeResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createTeamRole**
```swift
    open class func createTeamRole(createTeamRoleRequest: CreateTeamRoleRequest, completion: @escaping (_ data: CreateTeamRoleResponse?, _ error: Error?) -> Void)
```

Save a custom team role: a name and the store permissions it holds.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createTeamRoleRequest = CreateTeamRoleRequest(name: "name_example", permissions: ["permissions_example"], description: "description_example") // CreateTeamRoleRequest | 

// Save a custom team role: a name and the store permissions it holds.
TeamAPI.createTeamRole(createTeamRoleRequest: createTeamRoleRequest) { (response, error) in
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
 **createTeamRoleRequest** | **CreateTeamRoleRequest** |  | 

### Return type

**CreateTeamRoleResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deleteTeamMemberStore**
```swift
    open class func deleteTeamMemberStore(id: String, store: String, completion: @escaping (_ data: DeleteLiveClipResponse?, _ error: Error?) -> Void)
```

Remove a team member from one store (their other stores stay).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let store = "store_example" // String | 

// Remove a team member from one store (their other stores stay).
TeamAPI.deleteTeamMemberStore(id: id, store: store) { (response, error) in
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
 **store** | **String** |  | 

### Return type

**DeleteLiveClipResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deleteTeamRole**
```swift
    open class func deleteTeamRole(id: String, completion: @escaping (_ data: DeleteTeamRoleResponse?, _ error: Error?) -> Void)
```

Delete a saved team role; grants following it keep what they hold, as custom grants.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Delete a saved team role; grants following it keep what they hold, as custom grants.
TeamAPI.deleteTeamRole(id: id) { (response, error) in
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

**DeleteTeamRoleResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getAssignee**
```swift
    open class func getAssignee(completion: @escaping (_ data: GetAssigneeResponse?, _ error: Error?) -> Void)
```

The teammates work can be assigned to (active seats; isMe marks yours).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// The teammates work can be assigned to (active seats; isMe marks yours).
TeamAPI.getAssignee() { (response, error) in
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

**GetAssigneeResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getTeam**
```swift
    open class func getTeam(completion: @escaping (_ data: GetTeamResponse?, _ error: Error?) -> Void)
```

List pending team invitations + active members.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// List pending team invitations + active members.
TeamAPI.getTeam() { (response, error) in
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

**GetTeamResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getTeamAlertRouting**
```swift
    open class func getTeamAlertRouting(storefrontId: String? = nil, completion: @escaping (_ data: GetTeamAlertRoutingResponse?, _ error: Error?) -> Void)
```

Who gets each alert group of a store: the owner, routed teammates, and the teammates' channels.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let storefrontId = "storefrontId_example" // String |  (optional)

// Who gets each alert group of a store: the owner, routed teammates, and the teammates' channels.
TeamAPI.getTeamAlertRouting(storefrontId: storefrontId) { (response, error) in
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
 **storefrontId** | **String** |  | [optional] 

### Return type

**GetTeamAlertRoutingResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getTeamMember**
```swift
    open class func getTeamMember(id: String, completion: @escaping (_ data: GetTeamMemberResponse?, _ error: Error?) -> Void)
```

One team member: added, last active and the stores they staff.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// One team member: added, last active and the stores they staff.
TeamAPI.getTeamMember(id: id) { (response, error) in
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

**GetTeamMemberResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getTeamMemberGovernance**
```swift
    open class func getTeamMemberGovernance(id: String, completion: @escaping (_ data: GetTeamMemberGovernanceResponse?, _ error: Error?) -> Void)
```

A teammate's access window (end date) and working hours.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// A teammate's access window (end date) and working hours.
TeamAPI.getTeamMemberGovernance(id: id) { (response, error) in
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

**GetTeamMemberGovernanceResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getTeamMemberStore**
```swift
    open class func getTeamMemberStore(id: String, store: String, completion: @escaping (_ data: TeamMemberStoreResponse?, _ error: Error?) -> Void)
```

A member's permissions and limits in one store (`all` = all current and future stores).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let store = "store_example" // String | 

// A member's permissions and limits in one store (`all` = all current and future stores).
TeamAPI.getTeamMemberStore(id: id, store: store) { (response, error) in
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
 **store** | **String** |  | 

### Return type

**TeamMemberStoreResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getTeamRole**
```swift
    open class func getTeamRole(id: String, completion: @escaping (_ data: GetTeamRoleResponse?, _ error: Error?) -> Void)
```

One saved team role with the store grants following it.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// One saved team role with the store grants following it.
TeamAPI.getTeamRole(id: id) { (response, error) in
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

**GetTeamRoleResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getTeamSecurity**
```swift
    open class func getTeamSecurity(completion: @escaping (_ data: GetTeamSecurityResponse?, _ error: Error?) -> Void)
```

The team's two-step sign-in rule, with which teammates have a second factor.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// The team's two-step sign-in rule, with which teammates have a second factor.
TeamAPI.getTeamSecurity() { (response, error) in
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

**GetTeamSecurityResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listTeamInvites**
```swift
    open class func listTeamInvites(store: String? = nil, status: Status_listTeamInvites? = nil, sort: Sort_listTeamInvites? = nil, q: String? = nil, page: Double? = nil, pageSize: Double? = nil, completion: @escaping (_ data: ListTeamInvitesResponse?, _ error: Error?) -> Void)
```

List team invitations with the stores each adds the person to.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let store = "store_example" // String |  (optional)
let status = "status_example" // String |  (optional)
let sort = "sort_example" // String |  (optional)
let q = "q_example" // String |  (optional)
let page = 987 // Double |  (optional)
let pageSize = 987 // Double |  (optional)

// List team invitations with the stores each adds the person to.
TeamAPI.listTeamInvites(store: store, status: status, sort: sort, q: q, page: page, pageSize: pageSize) { (response, error) in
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
 **store** | **String** |  | [optional] 
 **status** | **String** |  | [optional] 
 **sort** | **String** |  | [optional] 
 **q** | **String** |  | [optional] 
 **page** | **Double** |  | [optional] 
 **pageSize** | **Double** |  | [optional] 

### Return type

**ListTeamInvitesResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listTeamMembers**
```swift
    open class func listTeamMembers(store: String? = nil, role: String? = nil, permission: String? = nil, status: Status_listTeamMembers? = nil, lastActive: LastActive_listTeamMembers? = nil, sort: Sort_listTeamMembers? = nil, q: String? = nil, page: Double? = nil, pageSize: Double? = nil, completion: @escaping (_ data: ListTeamMembersResponse?, _ error: Error?) -> Void)
```

List team members with the stores each staffs (search, store, preset, permission, status, last active).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let store = "store_example" // String | A store id, or 'all' (members holding the all-stores entry). (optional)
let role = "role_example" // String | A preset id (viewer…admin), 'custom', the account role 'account_admin', or `role:<id>` (a saved team role's followers). (optional)
let permission = "permission_example" // String |  (optional)
let status = "status_example" // String | active = reaches at least one store; no_stores = a seat with no store yet. (optional)
let lastActive = "lastActive_example" // String |  (optional)
let sort = "sort_example" // String |  (optional)
let q = "q_example" // String |  (optional)
let page = 987 // Double |  (optional)
let pageSize = 987 // Double |  (optional)

// List team members with the stores each staffs (search, store, preset, permission, status, last active).
TeamAPI.listTeamMembers(store: store, role: role, permission: permission, status: status, lastActive: lastActive, sort: sort, q: q, page: page, pageSize: pageSize) { (response, error) in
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
 **store** | **String** | A store id, or &#39;all&#39; (members holding the all-stores entry). | [optional] 
 **role** | **String** | A preset id (viewer…admin), &#39;custom&#39;, the account role &#39;account_admin&#39;, or &#x60;role:&lt;id&gt;&#x60; (a saved team role&#39;s followers). | [optional] 
 **permission** | **String** |  | [optional] 
 **status** | **String** | active &#x3D; reaches at least one store; no_stores &#x3D; a seat with no store yet. | [optional] 
 **lastActive** | **String** |  | [optional] 
 **sort** | **String** |  | [optional] 
 **q** | **String** |  | [optional] 
 **page** | **Double** |  | [optional] 
 **pageSize** | **Double** |  | [optional] 

### Return type

**ListTeamMembersResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listTeamRoles**
```swift
    open class func listTeamRoles(page: Double? = nil, pageSize: Double? = nil, completion: @escaping (_ data: ListTeamRolesResponse?, _ error: Error?) -> Void)
```

List the saved custom team roles, each with how many store grants follow it.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let page = 987 // Double |  (optional)
let pageSize = 987 // Double |  (optional)

// List the saved custom team roles, each with how many store grants follow it.
TeamAPI.listTeamRoles(page: page, pageSize: pageSize) { (response, error) in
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
 **page** | **Double** |  | [optional] 
 **pageSize** | **Double** |  | [optional] 

### Return type

**ListTeamRolesResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listTeamStores**
```swift
    open class func listTeamStores(completion: @escaping (_ data: ListTeamStoresResponse?, _ error: Error?) -> Void)
```

The stores whose team you may see, invite to and manage.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// The stores whose team you may see, invite to and manage.
TeamAPI.listTeamStores() { (response, error) in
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

**ListTeamStoresResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateTeam**
```swift
    open class func updateTeam(memberId: UUID, updateTeamRequest: UpdateTeamRequest, completion: @escaping (_ data: OkResponse?, _ error: Error?) -> Void)
```

Update a team member's scopes (owner only).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let memberId = 987 // UUID | 
let updateTeamRequest = UpdateTeamRequest(scopes: ["scopes_example"]) // UpdateTeamRequest | 

// Update a team member's scopes (owner only).
TeamAPI.updateTeam(memberId: memberId, updateTeamRequest: updateTeamRequest) { (response, error) in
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
 **memberId** | **UUID** |  | 
 **updateTeamRequest** | **UpdateTeamRequest** |  | 

### Return type

**OkResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateTeamAlertRouting**
```swift
    open class func updateTeamAlertRouting(updateTeamAlertRoutingRequest: UpdateTeamAlertRoutingRequest, completion: @escaping (_ data: UpdateTeamAlertRoutingResponse?, _ error: Error?) -> Void)
```

Set who gets one alert group's alerts in a store (teammates, the owner, channels).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let updateTeamAlertRoutingRequest = UpdateTeamAlertRoutingRequest(group: "group_example", memberUserIds: ["memberUserIds_example"], storefrontId: "storefrontId_example", includeOwner: false, channels: UpdateTeamAlertRoutingRequestChannels(email: false, push: false, inApp: false)) // UpdateTeamAlertRoutingRequest | 

// Set who gets one alert group's alerts in a store (teammates, the owner, channels).
TeamAPI.updateTeamAlertRouting(updateTeamAlertRoutingRequest: updateTeamAlertRoutingRequest) { (response, error) in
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
 **updateTeamAlertRoutingRequest** | **UpdateTeamAlertRoutingRequest** |  | 

### Return type

**UpdateTeamAlertRoutingResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateTeamMemberGovernance**
```swift
    open class func updateTeamMemberGovernance(id: String, updateTeamMemberGovernanceRequest: UpdateTeamMemberGovernanceRequest, completion: @escaping (_ data: GetTeamMemberGovernanceResponse?, _ error: Error?) -> Void)
```

Set or clear a teammate's access window (end date) and working hours.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let updateTeamMemberGovernanceRequest = UpdateTeamMemberGovernanceRequest(accessExpiresAt: "accessExpiresAt_example", workingHours: UpdateTeamMemberGovernanceRequestWorkingHours(tz: "tz_example", days: [123], start: "start_example", end: "end_example")) // UpdateTeamMemberGovernanceRequest | 

// Set or clear a teammate's access window (end date) and working hours.
TeamAPI.updateTeamMemberGovernance(id: id, updateTeamMemberGovernanceRequest: updateTeamMemberGovernanceRequest) { (response, error) in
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
 **updateTeamMemberGovernanceRequest** | **UpdateTeamMemberGovernanceRequest** |  | 

### Return type

**GetTeamMemberGovernanceResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateTeamMemberStore**
```swift
    open class func updateTeamMemberStore(id: String, store: String, updateTeamMemberStoreRequest: UpdateTeamMemberStoreRequest, completion: @escaping (_ data: TeamMemberStoreResponse?, _ error: Error?) -> Void)
```

Set a member's permissions and limits in one store.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let store = "store_example" // String | 
let updateTeamMemberStoreRequest = UpdateTeamMemberStoreRequest(permissions: ["permissions_example"], limits: TeamMemberStoreResponseDataAccessLimits(refundCapCents: 123, discountCapPct: 123, adSpendCapCents: 123, marketplaces: ["marketplaces_example"]), roleId: "roleId_example") // UpdateTeamMemberStoreRequest | 

// Set a member's permissions and limits in one store.
TeamAPI.updateTeamMemberStore(id: id, store: store, updateTeamMemberStoreRequest: updateTeamMemberStoreRequest) { (response, error) in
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
 **store** | **String** |  | 
 **updateTeamMemberStoreRequest** | **UpdateTeamMemberStoreRequest** |  | 

### Return type

**TeamMemberStoreResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateTeamRole**
```swift
    open class func updateTeamRole(id: String, updateTeamRoleRequest: UpdateTeamRoleRequest, completion: @escaping (_ data: CreateTeamRoleResponse?, _ error: Error?) -> Void)
```

Change a saved team role; a permission change reaches every store grant following it.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let updateTeamRoleRequest = UpdateTeamRoleRequest(name: "name_example", description: "description_example", permissions: ["permissions_example"]) // UpdateTeamRoleRequest | 

// Change a saved team role; a permission change reaches every store grant following it.
TeamAPI.updateTeamRole(id: id, updateTeamRoleRequest: updateTeamRoleRequest) { (response, error) in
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
 **updateTeamRoleRequest** | **UpdateTeamRoleRequest** |  | 

### Return type

**CreateTeamRoleResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateTeamSecurity**
```swift
    open class func updateTeamSecurity(updateTeamSecurityRequest: UpdateTeamSecurityRequest, completion: @escaping (_ data: GetTeamSecurityResponse?, _ error: Error?) -> Void)
```

Require (or stop requiring) two-step sign-in of every teammate.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let updateTeamSecurityRequest = UpdateTeamSecurityRequest(requireTwoFactor: false) // UpdateTeamSecurityRequest | 

// Require (or stop requiring) two-step sign-in of every teammate.
TeamAPI.updateTeamSecurity(updateTeamSecurityRequest: updateTeamSecurityRequest) { (response, error) in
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
 **updateTeamSecurityRequest** | **UpdateTeamSecurityRequest** |  | 

### Return type

**GetTeamSecurityResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

