# AutomationAPI

All URIs are relative to *https://crossly.net/api*

Method | HTTP request | Description
------------- | ------------- | -------------
[**createAutomationPause**](AutomationAPI.md#createautomationpause) | **POST** /v1/automation/pause | Pause every automation of the store.
[**createAutomationResume**](AutomationAPI.md#createautomationresume) | **POST** /v1/automation/resume | Resume the store&#39;s automations.
[**createAutomationRule**](AutomationAPI.md#createautomationrule) | **POST** /v1/automation/rules | Create an automation rule.
[**createAutomationRuleImport**](AutomationAPI.md#createautomationruleimport) | **POST** /v1/automation/rules/import | Import one or more rules from recipe JSON (single or bundle).
[**createAutomationRuleRunNow**](AutomationAPI.md#createautomationrulerunnow) | **POST** /v1/automation/rules/{id}/run-now | Fire an automation rule immediately.
[**createAutomationRuleToggle**](AutomationAPI.md#createautomationruletoggle) | **POST** /v1/automation/rules/{id}/toggle | Flip an automation rule between active and inactive.
[**createAutomationRuleValidateRecipe**](AutomationAPI.md#createautomationrulevalidaterecipe) | **POST** /v1/automation/rules/validate-recipe | Dry-run validate one or more recipes against the live catalog.
[**createAutomationSharingSchedule**](AutomationAPI.md#createautomationsharingschedule) | **POST** /v1/automation/sharing-schedules | Create a sharing schedule for one marketplace: action (share | bump), source (closet | party with partyIds), order, pace, perRunCap, dailyCap, window { start, end }, days (0 &#x3D; Sunday), roundsPerDay, timezone, filters, followBack, returnShare. Unsent settings default; it starts on unless enabled is false.
[**createAutomationSharingScheduleRun**](AutomationAPI.md#createautomationsharingschedulerun) | **POST** /v1/automation/sharing-schedules/{id}/run | Share now: run one round of the schedule right away (the store&#39;s automation guardrails still apply).
[**createRepriceEventApprove**](AutomationAPI.md#createrepriceeventapprove) | **POST** /v1/reprice-events/{id}/approve | Apply a pending reprice proposal: the recorded price goes to the recorded platform listing. Proposals older than three days expire instead.
[**createRepriceEventSkip**](AutomationAPI.md#createrepriceeventskip) | **POST** /v1/reprice-events/{id}/skip | Skip a pending reprice proposal; the price stays as it is.
[**createRepricingAssignment**](AutomationAPI.md#createrepricingassignment) | **POST** /v1/repricing/assignments | Reprice a listing set, a saved listings view or a category with one strategy. The floor is never breached (breakEvenFloor raises it to cover cost); approvalMode \&quot;ask\&quot; records each change for approval instead of applying it.
[**deleteAutomationRule**](AutomationAPI.md#deleteautomationrule) | **DELETE** /v1/automation/rules/{id} | Delete an automation rule.
[**deleteAutomationSharingSchedule**](AutomationAPI.md#deleteautomationsharingschedule) | **DELETE** /v1/automation/sharing-schedules/{id} | Remove a sharing schedule. Its workflow is archived; its runs stay readable.
[**deleteRepricingAssignment**](AutomationAPI.md#deleterepricingassignment) | **DELETE** /v1/repricing/assignments/{id} | Stop a repricing assignment. Its past decisions stay in /v1/reprice-events.
[**getAutomationActivity**](AutomationAPI.md#getautomationactivity) | **GET** /v1/automation/activity | What your sharing and engagement bots did, what runs next, and today&#39;s cap usage.
[**getAutomationActivityOutcome**](AutomationAPI.md#getautomationactivityoutcome) | **GET** /v1/automation/activity/outcomes | What sharing and relisting earned: likes, offers and sales in the 72 hours after.
[**getAutomationCatalog**](AutomationAPI.md#getautomationcatalog) | **GET** /v1/automation/catalog | Supported triggerType / actionType / conditionType values for automation rules.
[**getAutomationGuardrail**](AutomationAPI.md#getautomationguardrail) | **GET** /v1/automation/guardrails | Get the store&#39;s automation guardrails.
[**getAutomationGuardrailUsage**](AutomationAPI.md#getautomationguardrailusage) | **GET** /v1/automation/guardrails/usage | Get today&#39;s automation usage against the daily limits.
[**getAutomationRule**](AutomationAPI.md#getautomationrule) | **GET** /v1/automation/rules/{id} | Get a single automation rule.
[**getAutomationRuleExport**](AutomationAPI.md#getautomationruleexport) | **GET** /v1/automation/rules/export | Export the user&#39;s full rule library as a portable recipe bundle.
[**getAutomationRuleExportById**](AutomationAPI.md#getautomationruleexportbyid) | **GET** /v1/automation/rules/{id}/export | Export a single automation rule as a portable recipe.
[**getAutomationSharingSchedule**](AutomationAPI.md#getautomationsharingschedule) | **GET** /v1/automation/sharing-schedules/{id} | One sharing schedule.
[**getRepricingStrategy**](AutomationAPI.md#getrepricingstrategy) | **GET** /v1/repricing/strategies | The repricing strategies with the settings each takes, the settings every strategy takes, how often an assignment can check, and the approval modes.
[**listAutomationActivityEvents**](AutomationAPI.md#listautomationactivityevents) | **GET** /v1/automation/activity/events | The activity tracker: every share, relist, bump, offer and follow your automations made.
[**listAutomationRules**](AutomationAPI.md#listautomationrules) | **GET** /v1/automation/rules | List automation rules.
[**listAutomationRuns**](AutomationAPI.md#listautomationruns) | **GET** /v1/automation/runs | Per-fire history for automation rules and workflow chain runs.
[**listAutomationSharingScheduleOptions**](AutomationAPI.md#listautomationsharingscheduleoptions) | **GET** /v1/automation/sharing-schedules/options | Every marketplace a sharing schedule can run on, with what it supports: share and/or bump, parties, follow-back and return shares.
[**listAutomationSharingSchedules**](AutomationAPI.md#listautomationsharingschedules) | **GET** /v1/automation/sharing-schedules | Sharing schedules: per marketplace, what is shared or bumped, in which order and pace, in which active window, how many rounds a day, with on/off, the last and the next run.
[**listRepriceEvents**](AutomationAPI.md#listrepriceevents) | **GET** /v1/reprice-events | Reprice decisions, newest first: applied, held at a floor, or pending approval (pending&#x3D;true for only those waiting).
[**listRepricingAssignments**](AutomationAPI.md#listrepricingassignments) | **GET** /v1/repricing/assignments | Repricing assignments: which listings are repriced with which strategy, floor and approval mode, with the last price moved, the next check and how many changes wait for approval.
[**updateAutomationGuardrail**](AutomationAPI.md#updateautomationguardrail) | **PUT** /v1/automation/guardrails | Update the store&#39;s automation guardrails.
[**updateAutomationRule**](AutomationAPI.md#updateautomationrule) | **PUT** /v1/automation/rules/{id} | Update an automation rule (full replace).
[**updateAutomationSharingSchedule**](AutomationAPI.md#updateautomationsharingschedule) | **PATCH** /v1/automation/sharing-schedules/{id} | Change a sharing schedule (any setting; the marketplace is fixed), or pause / resume it with enabled.
[**updateRepricingAssignment**](AutomationAPI.md#updaterepricingassignment) | **PATCH** /v1/repricing/assignments/{id} | Change a repricing assignment (any field; a new strategy starts from the params sent with it), or pause / resume it with enabled.


# **createAutomationPause**
```swift
    open class func createAutomationPause(createAutomationPauseRequest: CreateAutomationPauseRequest? = nil, completion: @escaping (_ data: AutomationResponse?, _ error: Error?) -> Void)
```

Pause every automation of the store.

Runs still start and queue, but every step that shares, follows, relists, sends offers or changes prices skips with \"Paused\". `until` (ISO time) lifts the pause by itself; without it the pause holds until resumed.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createAutomationPauseRequest = CreateAutomationPauseRequest(until: "until_example") // CreateAutomationPauseRequest |  (optional)

// Pause every automation of the store.
AutomationAPI.createAutomationPause(createAutomationPauseRequest: createAutomationPauseRequest) { (response, error) in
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
 **createAutomationPauseRequest** | **CreateAutomationPauseRequest** |  | [optional] 

### Return type

**AutomationResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createAutomationResume**
```swift
    open class func createAutomationResume(completion: @escaping (_ data: AutomationResponse?, _ error: Error?) -> Void)
```

Resume the store's automations.

Lifts the pause.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Resume the store's automations.
AutomationAPI.createAutomationResume() { (response, error) in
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

**AutomationResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createAutomationRule**
```swift
    open class func createAutomationRule(completion: @escaping (_ data: ListAutomationRulesItem?, _ error: Error?) -> Void)
```

Create an automation rule.

Deprecated: automation rules are workflows now. Use /v1/workflows.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Create an automation rule.
AutomationAPI.createAutomationRule() { (response, error) in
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

**ListAutomationRulesItem**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createAutomationRuleImport**
```swift
    open class func createAutomationRuleImport(createAutomationRuleImportRequest: CreateAutomationRuleImportRequest, activate: Bool? = nil, completion: @escaping (_ data: CreateAutomationRuleImportResponse?, _ error: Error?) -> Void)
```

Import one or more rules from recipe JSON (single or bundle).

Deprecated: automation rules are workflows now. Use /v1/workflows.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createAutomationRuleImportRequest = CreateAutomationRuleImportRequest(schemaVersion: 123, name: "name_example", trigger: CreateAutomationRuleImportRequestOneOfTrigger(type: "type_example", config: "TODO"), action: nil, schema: "schema_example", description: "description_example", condition: nil, platforms: ["platforms_example"], metadata: CreateAutomationRuleImportRequestOneOfMetadata(author: "author_example", sourceUrl: "sourceUrl_example", tags: ["tags_example"]), recipes: [CreateAutomationRuleImportRequestOneOf1Recipes(schemaVersion: 123, name: "name_example", trigger: "TODO", action: "TODO", schema: "schema_example", description: "description_example", condition: "TODO", platforms: ["platforms_example"], metadata: "TODO")], exportedAt: "exportedAt_example") // CreateAutomationRuleImportRequest | 
let activate = true // Bool |  (optional) (default to false)

// Import one or more rules from recipe JSON (single or bundle).
AutomationAPI.createAutomationRuleImport(createAutomationRuleImportRequest: createAutomationRuleImportRequest, activate: activate) { (response, error) in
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
 **createAutomationRuleImportRequest** | **CreateAutomationRuleImportRequest** |  | 
 **activate** | **Bool** |  | [optional] [default to false]

### Return type

**CreateAutomationRuleImportResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createAutomationRuleRunNow**
```swift
    open class func createAutomationRuleRunNow(id: UUID, completion: @escaping (_ data: CreateAutomationRuleRunNowResponse?, _ error: Error?) -> Void)
```

Fire an automation rule immediately.

Deprecated: automation rules are workflows now. Use /v1/workflows.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// Fire an automation rule immediately.
AutomationAPI.createAutomationRuleRunNow(id: id) { (response, error) in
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

**CreateAutomationRuleRunNowResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createAutomationRuleToggle**
```swift
    open class func createAutomationRuleToggle(id: UUID, completion: @escaping (_ data: GetAutomationRuleResponse?, _ error: Error?) -> Void)
```

Flip an automation rule between active and inactive.

Deprecated: automation rules are workflows now. Use /v1/workflows.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// Flip an automation rule between active and inactive.
AutomationAPI.createAutomationRuleToggle(id: id) { (response, error) in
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

**GetAutomationRuleResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createAutomationRuleValidateRecipe**
```swift
    open class func createAutomationRuleValidateRecipe(createAutomationRuleValidateRecipeRequest: CreateAutomationRuleValidateRecipeRequest, completion: @escaping (_ data: CreateAutomationRuleValidateRecipeResponse?, _ error: Error?) -> Void)
```

Dry-run validate one or more recipes against the live catalog.

Deprecated: automation rules are workflows now. Use /v1/workflows.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createAutomationRuleValidateRecipeRequest = CreateAutomationRuleValidateRecipeRequest(schemaVersion: 123, name: "name_example", trigger: CreateAutomationRuleImportRequestOneOfTrigger(type: "type_example", config: "TODO"), action: nil, schema: "schema_example", description: "description_example", condition: nil, platforms: ["platforms_example"], metadata: CreateAutomationRuleImportRequestOneOfMetadata(author: "author_example", sourceUrl: "sourceUrl_example", tags: ["tags_example"]), recipes: [CreateAutomationRuleImportRequestOneOf1Recipes(schemaVersion: 123, name: "name_example", trigger: "TODO", action: "TODO", schema: "schema_example", description: "description_example", condition: "TODO", platforms: ["platforms_example"], metadata: "TODO")], exportedAt: "exportedAt_example") // CreateAutomationRuleValidateRecipeRequest | 

// Dry-run validate one or more recipes against the live catalog.
AutomationAPI.createAutomationRuleValidateRecipe(createAutomationRuleValidateRecipeRequest: createAutomationRuleValidateRecipeRequest) { (response, error) in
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
 **createAutomationRuleValidateRecipeRequest** | **CreateAutomationRuleValidateRecipeRequest** |  | 

### Return type

**CreateAutomationRuleValidateRecipeResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createAutomationSharingSchedule**
```swift
    open class func createAutomationSharingSchedule(createAutomationSharingScheduleRequest: CreateAutomationSharingScheduleRequest? = nil, completion: @escaping (_ data: AutomationSharingScheduleResponse?, _ error: Error?) -> Void)
```

Create a sharing schedule for one marketplace: action (share | bump), source (closet | party with partyIds), order, pace, perRunCap, dailyCap, window { start, end }, days (0 = Sunday), roundsPerDay, timezone, filters, followBack, returnShare. Unsent settings default; it starts on unless enabled is false.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createAutomationSharingScheduleRequest = CreateAutomationSharingScheduleRequest(platform: "platform_example", action: "action_example", source: "source_example", partyIds: ["partyIds_example"], order: "order_example", pace: "pace_example", perRunCap: 123, dailyCap: 123, window: StartEnd(start: "start_example", end: "end_example"), days: [123], roundsPerDay: 123, timezone: "timezone_example", filters: ListAutomationSharingSchedulesItemConfigFilters(priceMinCents: 123, priceMaxCents: 123, minAgeDays: 123, maxAgeDays: 123, category: "category_example"), followBack: false, returnShare: false, name: "name_example", enabled: false) // CreateAutomationSharingScheduleRequest |  (optional)

// Create a sharing schedule for one marketplace: action (share | bump), source (closet | party with partyIds), order, pace, perRunCap, dailyCap, window { start, end }, days (0 = Sunday), roundsPerDay, timezone, filters, followBack, returnShare. Unsent settings default; it starts on unless enabled is false.
AutomationAPI.createAutomationSharingSchedule(createAutomationSharingScheduleRequest: createAutomationSharingScheduleRequest) { (response, error) in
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
 **createAutomationSharingScheduleRequest** | **CreateAutomationSharingScheduleRequest** |  | [optional] 

### Return type

**AutomationSharingScheduleResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createAutomationSharingScheduleRun**
```swift
    open class func createAutomationSharingScheduleRun(id: String, completion: @escaping (_ data: CreateAutomationSharingScheduleRunResponse?, _ error: Error?) -> Void)
```

Share now: run one round of the schedule right away (the store's automation guardrails still apply).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Share now: run one round of the schedule right away (the store's automation guardrails still apply).
AutomationAPI.createAutomationSharingScheduleRun(id: id) { (response, error) in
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

**CreateAutomationSharingScheduleRunResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createRepriceEventApprove**
```swift
    open class func createRepriceEventApprove(id: String, completion: @escaping (_ data: CreateRepriceEventSkipResponse?, _ error: Error?) -> Void)
```

Apply a pending reprice proposal: the recorded price goes to the recorded platform listing. Proposals older than three days expire instead.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Apply a pending reprice proposal: the recorded price goes to the recorded platform listing. Proposals older than three days expire instead.
AutomationAPI.createRepriceEventApprove(id: id) { (response, error) in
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

**CreateRepriceEventSkipResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createRepriceEventSkip**
```swift
    open class func createRepriceEventSkip(id: String, completion: @escaping (_ data: CreateRepriceEventSkipResponse?, _ error: Error?) -> Void)
```

Skip a pending reprice proposal; the price stays as it is.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Skip a pending reprice proposal; the price stays as it is.
AutomationAPI.createRepriceEventSkip(id: id) { (response, error) in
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

**CreateRepriceEventSkipResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createRepricingAssignment**
```swift
    open class func createRepricingAssignment(createRepricingAssignmentRequest: CreateRepricingAssignmentRequest? = nil, completion: @escaping (_ data: CreateRepricingAssignmentResponse?, _ error: Error?) -> Void)
```

Reprice a listing set, a saved listings view or a category with one strategy. The floor is never breached (breakEvenFloor raises it to cover cost); approvalMode \"ask\" records each change for approval instead of applying it.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createRepricingAssignmentRequest = CreateRepricingAssignmentRequest(scope: CreateRepricingAssignmentRequestScope(kind: "kind_example", listingIds: ["listingIds_example"], category: "category_example", savedViewId: "savedViewId_example"), strategy: "strategy_example", name: "name_example", params: "TODO", floorCents: 123, breakEvenFloor: false, approvalMode: "approvalMode_example", checkEveryHours: 123, enabled: false) // CreateRepricingAssignmentRequest |  (optional)

// Reprice a listing set, a saved listings view or a category with one strategy. The floor is never breached (breakEvenFloor raises it to cover cost); approvalMode \"ask\" records each change for approval instead of applying it.
AutomationAPI.createRepricingAssignment(createRepricingAssignmentRequest: createRepricingAssignmentRequest) { (response, error) in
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
 **createRepricingAssignmentRequest** | **CreateRepricingAssignmentRequest** |  | [optional] 

### Return type

**CreateRepricingAssignmentResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deleteAutomationRule**
```swift
    open class func deleteAutomationRule(id: UUID, completion: @escaping (_ data: OkResponse?, _ error: Error?) -> Void)
```

Delete an automation rule.

Deprecated: automation rules are workflows now. Use /v1/workflows.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// Delete an automation rule.
AutomationAPI.deleteAutomationRule(id: id) { (response, error) in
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

# **deleteAutomationSharingSchedule**
```swift
    open class func deleteAutomationSharingSchedule(id: String, completion: @escaping (_ data: DeleteStoryResponse?, _ error: Error?) -> Void)
```

Remove a sharing schedule. Its workflow is archived; its runs stay readable.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Remove a sharing schedule. Its workflow is archived; its runs stay readable.
AutomationAPI.deleteAutomationSharingSchedule(id: id) { (response, error) in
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

**DeleteStoryResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deleteRepricingAssignment**
```swift
    open class func deleteRepricingAssignment(id: String, completion: @escaping (_ data: DeleteStoryResponse?, _ error: Error?) -> Void)
```

Stop a repricing assignment. Its past decisions stay in /v1/reprice-events.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Stop a repricing assignment. Its past decisions stay in /v1/reprice-events.
AutomationAPI.deleteRepricingAssignment(id: id) { (response, error) in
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

**DeleteStoryResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getAutomationActivity**
```swift
    open class func getAutomationActivity(range: ModelRange_getAutomationActivity? = nil, completion: @escaping (_ data: GetAutomationActivityResponse?, _ error: Error?) -> Void)
```

What your sharing and engagement bots did, what runs next, and today's cap usage.

`summary`: per marketplace, how many closet / community / party shares, relists, bumps, offers sent, follows and unfollows went out in the range (`counts`), with `failed` and `skipped`. `next`: the next scheduled fires of the workflows that take those actions. `caps`: today's counters against the daily limits (`used` / `cap`). `summary.partial` is true when the range held more steps than one read covers.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let range = "range_example" // String | The window: last 24 hours, 7 days or 30 days. (optional) (default to ._24h)

// What your sharing and engagement bots did, what runs next, and today's cap usage.
AutomationAPI.getAutomationActivity(range: range) { (response, error) in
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
 **range** | **String** | The window: last 24 hours, 7 days or 30 days. | [optional] [default to ._24h]

### Return type

**GetAutomationActivityResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getAutomationActivityOutcome**
```swift
    open class func getAutomationActivityOutcome(range: ModelRange_getAutomationActivityOutcome? = nil, completion: @escaping (_ data: GetAutomationActivityOutcomeResponse?, _ error: Error?) -> Void)
```

What sharing and relisting earned: likes, offers and sales in the 72 hours after.

`treated`: listings shared, relisted or bumped in the range, with likes, offers and sales `per` action in the 72 hours after it (`byKind` splits share / relist / bump). `untreated`: listings live somewhere with none of those in the range, `per` listing per 72 hours. `lift` = treated ÷ untreated (null when there is nothing to compare).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let range = "range_example" // String | The window: last 24 hours, 7 days or 30 days. (optional) (default to ._24h)

// What sharing and relisting earned: likes, offers and sales in the 72 hours after.
AutomationAPI.getAutomationActivityOutcome(range: range) { (response, error) in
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
 **range** | **String** | The window: last 24 hours, 7 days or 30 days. | [optional] [default to ._24h]

### Return type

**GetAutomationActivityOutcomeResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getAutomationCatalog**
```swift
    open class func getAutomationCatalog(completion: @escaping (_ data: GetAutomationCatalogResponse?, _ error: Error?) -> Void)
```

Supported triggerType / actionType / conditionType values for automation rules.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Supported triggerType / actionType / conditionType values for automation rules.
AutomationAPI.getAutomationCatalog() { (response, error) in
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

**GetAutomationCatalogResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getAutomationGuardrail**
```swift
    open class func getAutomationGuardrail(completion: @escaping (_ data: AutomationResponse?, _ error: Error?) -> Void)
```

Get the store's automation guardrails.

`paused` / `pausedUntil` (and `pausedNow`, whether the pause is in force), `quietHours` ({ start, end, tz, days }), `platformCaps` (the seller's own daily limits; missing = recommended), `limits` (every daily limit in force with its recommended value), and price safety: `maxSingleDropBps`, `maxDropPer30dBps`, `protectedTags`, `minMarginBps` (basis points; null = off). `timezone` is the zone days and quiet hours are counted in.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Get the store's automation guardrails.
AutomationAPI.getAutomationGuardrail() { (response, error) in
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

**AutomationResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getAutomationGuardrailUsage**
```swift
    open class func getAutomationGuardrailUsage(completion: @escaping (_ data: GetAutomationGuardrailUsageResponse?, _ error: Error?) -> Void)
```

Get today's automation usage against the daily limits.

One row per marketplace and action (`shares`, `follows`, `relists`, `offers`, `price_changes`) with `used` today, the `cap` in force and the `recommended` value. `day` is the local day in `timezone`; counters reset at local midnight.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Get today's automation usage against the daily limits.
AutomationAPI.getAutomationGuardrailUsage() { (response, error) in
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

**GetAutomationGuardrailUsageResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getAutomationRule**
```swift
    open class func getAutomationRule(id: UUID, completion: @escaping (_ data: GetAutomationRuleResponse?, _ error: Error?) -> Void)
```

Get a single automation rule.

Deprecated: automation rules are workflows now. Use /v1/workflows.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// Get a single automation rule.
AutomationAPI.getAutomationRule(id: id) { (response, error) in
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

**GetAutomationRuleResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getAutomationRuleExport**
```swift
    open class func getAutomationRuleExport(completion: @escaping (_ data: GetAutomationRuleExportResponse?, _ error: Error?) -> Void)
```

Export the user's full rule library as a portable recipe bundle.

Deprecated: automation rules are workflows now. Use /v1/workflows.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Export the user's full rule library as a portable recipe bundle.
AutomationAPI.getAutomationRuleExport() { (response, error) in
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

**GetAutomationRuleExportResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getAutomationRuleExportById**
```swift
    open class func getAutomationRuleExportById(id: UUID, completion: @escaping (_ data: GetAutomationRuleExportByIdResponse?, _ error: Error?) -> Void)
```

Export a single automation rule as a portable recipe.

Deprecated: automation rules are workflows now. Use /v1/workflows.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// Export a single automation rule as a portable recipe.
AutomationAPI.getAutomationRuleExportById(id: id) { (response, error) in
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

**GetAutomationRuleExportByIdResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getAutomationSharingSchedule**
```swift
    open class func getAutomationSharingSchedule(id: String, completion: @escaping (_ data: AutomationSharingScheduleResponse?, _ error: Error?) -> Void)
```

One sharing schedule.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// One sharing schedule.
AutomationAPI.getAutomationSharingSchedule(id: id) { (response, error) in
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

**AutomationSharingScheduleResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getRepricingStrategy**
```swift
    open class func getRepricingStrategy(completion: @escaping (_ data: GetRepricingStrategyResponse?, _ error: Error?) -> Void)
```

The repricing strategies with the settings each takes, the settings every strategy takes, how often an assignment can check, and the approval modes.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// The repricing strategies with the settings each takes, the settings every strategy takes, how often an assignment can check, and the approval modes.
AutomationAPI.getRepricingStrategy() { (response, error) in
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

**GetRepricingStrategyResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listAutomationActivityEvents**
```swift
    open class func listAutomationActivityEvents(range: ModelRange_listAutomationActivityEvents? = nil, view: View_listAutomationActivityEvents? = nil, action: Action_listAutomationActivityEvents? = nil, platform: String? = nil, status: Status_listAutomationActivityEvents? = nil, workflowId: UUID? = nil, page: Int? = nil, limit: Int? = nil, completion: @escaping (_ data: ListAutomationActivityEventsResponse?, _ error: Error?) -> Void)
```

The activity tracker: every share, relist, bump, offer and follow your automations made.

Newest first. Each row: `at`, `platform`, `action`, `status` (done | failed | skipped), the `listingId` and `listingTitle` (or the follow `target`), `reason` + `reasonLabel` when skipped (excluded by filter, daily cap reached, likers got an offer recently…), `error` when failed, and the workflow and run.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let range = "range_example" // String | The window: last 24 hours, 7 days or 30 days. (optional) (default to ._24h)
let view = "view_example" // String | Only one family of actions. (optional)
let action = "action_example" // String |  (optional)
let platform = "platform_example" // String | A marketplace id, e.g. poshmark. (optional)
let status = "status_example" // String |  (optional)
let workflowId = 987 // UUID |  (optional)
let page = 987 // Int |  (optional) (default to 1)
let limit = 987 // Int |  (optional) (default to 25)

// The activity tracker: every share, relist, bump, offer and follow your automations made.
AutomationAPI.listAutomationActivityEvents(range: range, view: view, action: action, platform: platform, status: status, workflowId: workflowId, page: page, limit: limit) { (response, error) in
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
 **range** | **String** | The window: last 24 hours, 7 days or 30 days. | [optional] [default to ._24h]
 **view** | **String** | Only one family of actions. | [optional] 
 **action** | **String** |  | [optional] 
 **platform** | **String** | A marketplace id, e.g. poshmark. | [optional] 
 **status** | **String** |  | [optional] 
 **workflowId** | **UUID** |  | [optional] 
 **page** | **Int** |  | [optional] [default to 1]
 **limit** | **Int** |  | [optional] [default to 25]

### Return type

**ListAutomationActivityEventsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listAutomationRules**
```swift
    open class func listAutomationRules(completion: @escaping (_ data: ListAutomationRulesResponse?, _ error: Error?) -> Void)
```

List automation rules.

Deprecated: automation rules are workflows now. Use /v1/workflows.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// List automation rules.
AutomationAPI.listAutomationRules() { (response, error) in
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

**ListAutomationRulesResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listAutomationRuns**
```swift
    open class func listAutomationRuns(ruleId: UUID? = nil, chainId: UUID? = nil, limit: Int? = nil, completion: @escaping (_ data: ListAutomationRunsResponse?, _ error: Error?) -> Void)
```

Per-fire history for automation rules and workflow chain runs.

Deprecated: use /v1/workflow-runs.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let ruleId = 987 // UUID |  (optional)
let chainId = 987 // UUID |  (optional)
let limit = 987 // Int |  (optional) (default to 100)

// Per-fire history for automation rules and workflow chain runs.
AutomationAPI.listAutomationRuns(ruleId: ruleId, chainId: chainId, limit: limit) { (response, error) in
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
 **ruleId** | **UUID** |  | [optional] 
 **chainId** | **UUID** |  | [optional] 
 **limit** | **Int** |  | [optional] [default to 100]

### Return type

**ListAutomationRunsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listAutomationSharingScheduleOptions**
```swift
    open class func listAutomationSharingScheduleOptions(completion: @escaping (_ data: ListAutomationSharingScheduleOptionsResponse?, _ error: Error?) -> Void)
```

Every marketplace a sharing schedule can run on, with what it supports: share and/or bump, parties, follow-back and return shares.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Every marketplace a sharing schedule can run on, with what it supports: share and/or bump, parties, follow-back and return shares.
AutomationAPI.listAutomationSharingScheduleOptions() { (response, error) in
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

**ListAutomationSharingScheduleOptionsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listAutomationSharingSchedules**
```swift
    open class func listAutomationSharingSchedules(completion: @escaping (_ data: ListAutomationSharingSchedulesResponse?, _ error: Error?) -> Void)
```

Sharing schedules: per marketplace, what is shared or bumped, in which order and pace, in which active window, how many rounds a day, with on/off, the last and the next run.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Sharing schedules: per marketplace, what is shared or bumped, in which order and pace, in which active window, how many rounds a day, with on/off, the last and the next run.
AutomationAPI.listAutomationSharingSchedules() { (response, error) in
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

**ListAutomationSharingSchedulesResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listRepriceEvents**
```swift
    open class func listRepriceEvents(pending: Pending_listRepriceEvents? = nil, listingId: String? = nil, limit: Double? = nil, completion: @escaping (_ data: ListRepriceEventsResponse?, _ error: Error?) -> Void)
```

Reprice decisions, newest first: applied, held at a floor, or pending approval (pending=true for only those waiting).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let pending = "pending_example" // String |  (optional)
let listingId = "listingId_example" // String |  (optional)
let limit = 987 // Double |  (optional)

// Reprice decisions, newest first: applied, held at a floor, or pending approval (pending=true for only those waiting).
AutomationAPI.listRepriceEvents(pending: pending, listingId: listingId, limit: limit) { (response, error) in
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
 **pending** | **String** |  | [optional] 
 **listingId** | **String** |  | [optional] 
 **limit** | **Double** |  | [optional] 

### Return type

**ListRepriceEventsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listRepricingAssignments**
```swift
    open class func listRepricingAssignments(completion: @escaping (_ data: ListRepricingAssignmentsResponse?, _ error: Error?) -> Void)
```

Repricing assignments: which listings are repriced with which strategy, floor and approval mode, with the last price moved, the next check and how many changes wait for approval.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Repricing assignments: which listings are repriced with which strategy, floor and approval mode, with the last price moved, the next check and how many changes wait for approval.
AutomationAPI.listRepricingAssignments() { (response, error) in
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

**ListRepricingAssignmentsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateAutomationGuardrail**
```swift
    open class func updateAutomationGuardrail(updateAutomationGuardrailRequest: UpdateAutomationGuardrailRequest? = nil, completion: @escaping (_ data: AutomationResponse?, _ error: Error?) -> Void)
```

Update the store's automation guardrails.

Only the fields sent change. `platformCaps` replaces the seller's own daily limits (`{ poshmark: { shares: 6000 } }`; a missing action uses the recommended limit, max 100000). `quietHours` is `{ start: \"HH:MM\", end: \"HH:MM\", tz?, days? }` (days 0 = Sunday) or null. Price safety is in basis points (2500 = 25%), null = off. Returns the guardrails.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let updateAutomationGuardrailRequest = UpdateAutomationGuardrailRequest(paused: false, pausedUntil: "pausedUntil_example", quietHours: AutomationResponseDataQuietHours(start: "start_example", end: "end_example", tz: "tz_example", days: [123]), platformCaps: "TODO", maxSingleDropBps: 123, maxDropPer30dBps: 123, protectedTags: ["protectedTags_example"], minMarginBps: 123) // UpdateAutomationGuardrailRequest |  (optional)

// Update the store's automation guardrails.
AutomationAPI.updateAutomationGuardrail(updateAutomationGuardrailRequest: updateAutomationGuardrailRequest) { (response, error) in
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
 **updateAutomationGuardrailRequest** | **UpdateAutomationGuardrailRequest** |  | [optional] 

### Return type

**AutomationResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateAutomationRule**
```swift
    open class func updateAutomationRule(id: UUID, completion: @escaping (_ data: GetAutomationRuleResponse?, _ error: Error?) -> Void)
```

Update an automation rule (full replace).

Deprecated: automation rules are workflows now. Use /v1/workflows.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// Update an automation rule (full replace).
AutomationAPI.updateAutomationRule(id: id) { (response, error) in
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

**GetAutomationRuleResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateAutomationSharingSchedule**
```swift
    open class func updateAutomationSharingSchedule(id: String, updateAutomationSharingScheduleRequest: UpdateAutomationSharingScheduleRequest? = nil, completion: @escaping (_ data: AutomationSharingScheduleResponse?, _ error: Error?) -> Void)
```

Change a sharing schedule (any setting; the marketplace is fixed), or pause / resume it with enabled.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let updateAutomationSharingScheduleRequest = UpdateAutomationSharingScheduleRequest(action: "action_example", source: "source_example", partyIds: ["partyIds_example"], order: "order_example", pace: "pace_example", perRunCap: 123, dailyCap: 123, window: StartEnd(start: "start_example", end: "end_example"), days: [123], roundsPerDay: 123, timezone: "timezone_example", filters: ListAutomationSharingSchedulesItemConfigFilters(priceMinCents: 123, priceMaxCents: 123, minAgeDays: 123, maxAgeDays: 123, category: "category_example"), followBack: false, returnShare: false, name: "name_example", enabled: false) // UpdateAutomationSharingScheduleRequest |  (optional)

// Change a sharing schedule (any setting; the marketplace is fixed), or pause / resume it with enabled.
AutomationAPI.updateAutomationSharingSchedule(id: id, updateAutomationSharingScheduleRequest: updateAutomationSharingScheduleRequest) { (response, error) in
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
 **updateAutomationSharingScheduleRequest** | **UpdateAutomationSharingScheduleRequest** |  | [optional] 

### Return type

**AutomationSharingScheduleResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateRepricingAssignment**
```swift
    open class func updateRepricingAssignment(id: String, updateRepricingAssignmentRequest: UpdateRepricingAssignmentRequest? = nil, completion: @escaping (_ data: CreateRepricingAssignmentResponse?, _ error: Error?) -> Void)
```

Change a repricing assignment (any field; a new strategy starts from the params sent with it), or pause / resume it with enabled.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let updateRepricingAssignmentRequest = UpdateRepricingAssignmentRequest(name: "name_example", scope: UpdateRepricingAssignmentRequestScope(kind: "kind_example", listingIds: ["listingIds_example"], category: "category_example", savedViewId: "savedViewId_example"), strategy: "strategy_example", params: "TODO", floorCents: 123, breakEvenFloor: false, approvalMode: "approvalMode_example", checkEveryHours: 123, enabled: false) // UpdateRepricingAssignmentRequest |  (optional)

// Change a repricing assignment (any field; a new strategy starts from the params sent with it), or pause / resume it with enabled.
AutomationAPI.updateRepricingAssignment(id: id, updateRepricingAssignmentRequest: updateRepricingAssignmentRequest) { (response, error) in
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
 **updateRepricingAssignmentRequest** | **UpdateRepricingAssignmentRequest** |  | [optional] 

### Return type

**CreateRepricingAssignmentResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

