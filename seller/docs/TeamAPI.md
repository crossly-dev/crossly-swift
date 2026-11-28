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
[**deleteTeamMemberStore**](TeamAPI.md#deleteteammemberstore) | **DELETE** /v1/team/members/{id}/stores/{store} | Remove a team member from one store (their other stores stay).
[**getAssignee**](TeamAPI.md#getassignee) | **GET** /v1/assignees | The teammates work can be assigned to (active seats; isMe marks yours).
[**getTeam**](TeamAPI.md#getteam) | **GET** /v1/team | List pending team invitations + active members.
[**getTeamMember**](TeamAPI.md#getteammember) | **GET** /v1/team/members/{id} | One team member: added, last active and the stores they staff.
[**getTeamMemberStore**](TeamAPI.md#getteammemberstore) | **GET** /v1/team/members/{id}/stores/{store} | A member&#39;s permissions and limits in one store (&#x60;all&#x60; &#x3D; all current and future stores).
[**listTeamInvites**](TeamAPI.md#listteaminvites) | **GET** /v1/team/invites | List team invitations with the stores each adds the person to.
[**listTeamMembers**](TeamAPI.md#listteammembers) | **GET** /v1/team/members | List team members with the stores each staffs (search, store, preset, permission, status, last active).
[**listTeamStores**](TeamAPI.md#listteamstores) | **GET** /v1/team/stores | The stores whose team you may see, invite to and manage.
[**updateTeam**](TeamAPI.md#updateteam) | **PATCH** /v1/team/{memberId} | Update a team member&#39;s scopes (owner only).
[**updateTeamMemberStore**](TeamAPI.md#updateteammemberstore) | **PUT** /v1/team/members/{id}/stores/{store} | Set a member&#39;s permissions and limits in one store.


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

let createTeamInviteRequest = CreateTeamInviteRequest(inviteeEmail: "inviteeEmail_example", stores: [CreateTeamMemberStoreRequest(permissions: ["permissions_example"], store: "store_example", limits: TeamMemberStoreResponseDataAccessLimits(refundCapCents: 123, discountCapPct: 123, adSpendCapCents: 123, marketplaces: ["marketplaces_example"]))]) // CreateTeamInviteRequest | 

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
let createTeamMemberStoreRequest = CreateTeamMemberStoreRequest(permissions: ["permissions_example"], store: "store_example", limits: TeamMemberStoreResponseDataAccessLimits(refundCapCents: 123, discountCapPct: 123, adSpendCapCents: 123, marketplaces: ["marketplaces_example"])) // CreateTeamMemberStoreRequest | 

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

# **deleteTeamMemberStore**
```swift
    open class func deleteTeamMemberStore(id: String, store: String, completion: @escaping (_ data: UpdateGroupBuyResponse?, _ error: Error?) -> Void)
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

**UpdateGroupBuyResponse**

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
let role = "role_example" // String | A preset id (viewer…admin), 'custom', or the account role 'account_admin'. (optional)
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
 **role** | **String** | A preset id (viewer…admin), &#39;custom&#39;, or the account role &#39;account_admin&#39;. | [optional] 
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
let updateTeamMemberStoreRequest = UpdateTeamMemberStoreRequest(permissions: ["permissions_example"], limits: TeamMemberStoreResponseDataAccessLimits(refundCapCents: 123, discountCapPct: 123, adSpendCapCents: 123, marketplaces: ["marketplaces_example"])) // UpdateTeamMemberStoreRequest | 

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

