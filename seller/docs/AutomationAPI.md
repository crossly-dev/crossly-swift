# AutomationAPI

All URIs are relative to *https://crossly.net/api*

Method | HTTP request | Description
------------- | ------------- | -------------
[**createAutomationRule**](AutomationAPI.md#createautomationrule) | **POST** /v1/automation/rules | Create an automation rule.
[**createAutomationRuleImport**](AutomationAPI.md#createautomationruleimport) | **POST** /v1/automation/rules/import | Import one or more rules from recipe JSON (single or bundle).
[**createAutomationRuleRunNow**](AutomationAPI.md#createautomationrulerunnow) | **POST** /v1/automation/rules/{id}/run-now | Fire an automation rule immediately.
[**createAutomationRuleToggle**](AutomationAPI.md#createautomationruletoggle) | **POST** /v1/automation/rules/{id}/toggle | Flip an automation rule between active and inactive.
[**createAutomationRuleValidateRecipe**](AutomationAPI.md#createautomationrulevalidaterecipe) | **POST** /v1/automation/rules/validate-recipe | Dry-run validate one or more recipes against the live catalog.
[**createRepriceEventApprove**](AutomationAPI.md#createrepriceeventapprove) | **POST** /v1/reprice-events/{id}/approve | Apply a pending reprice proposal: the recorded price goes to the recorded platform listing. Proposals older than three days expire instead.
[**createRepriceEventSkip**](AutomationAPI.md#createrepriceeventskip) | **POST** /v1/reprice-events/{id}/skip | Skip a pending reprice proposal; the price stays as it is.
[**createRepricingAssignment**](AutomationAPI.md#createrepricingassignment) | **POST** /v1/repricing/assignments | Reprice a listing set, a saved listings view or a category with one strategy. The floor is never breached (breakEvenFloor raises it to cover cost); approvalMode \&quot;ask\&quot; records each change for approval instead of applying it.
[**deleteAutomationRule**](AutomationAPI.md#deleteautomationrule) | **DELETE** /v1/automation/rules/{id} | Delete an automation rule.
[**deleteRepricingAssignment**](AutomationAPI.md#deleterepricingassignment) | **DELETE** /v1/repricing/assignments/{id} | Stop a repricing assignment. Its past decisions stay in /v1/reprice-events.
[**getAutomationCatalog**](AutomationAPI.md#getautomationcatalog) | **GET** /v1/automation/catalog | Supported triggerType / actionType / conditionType values for automation rules.
[**getAutomationRule**](AutomationAPI.md#getautomationrule) | **GET** /v1/automation/rules/{id} | Get a single automation rule.
[**getAutomationRuleExport**](AutomationAPI.md#getautomationruleexport) | **GET** /v1/automation/rules/export | Export the user&#39;s full rule library as a portable recipe bundle.
[**getAutomationRuleExportById**](AutomationAPI.md#getautomationruleexportbyid) | **GET** /v1/automation/rules/{id}/export | Export a single automation rule as a portable recipe.
[**getRepricingStrategy**](AutomationAPI.md#getrepricingstrategy) | **GET** /v1/repricing/strategies | The repricing strategies with the settings each takes, the settings every strategy takes, how often an assignment can check, and the approval modes.
[**listAutomationRules**](AutomationAPI.md#listautomationrules) | **GET** /v1/automation/rules | List automation rules.
[**listAutomationRuns**](AutomationAPI.md#listautomationruns) | **GET** /v1/automation/runs | Per-fire history for automation rules and workflow chain runs.
[**listRepriceEvents**](AutomationAPI.md#listrepriceevents) | **GET** /v1/reprice-events | Reprice decisions, newest first: applied, held at a floor, or pending approval (pending&#x3D;true for only those waiting).
[**listRepricingAssignments**](AutomationAPI.md#listrepricingassignments) | **GET** /v1/repricing/assignments | Repricing assignments: which listings are repriced with which strategy, floor and approval mode, with the last price moved, the next check and how many changes wait for approval.
[**updateAutomationRule**](AutomationAPI.md#updateautomationrule) | **PUT** /v1/automation/rules/{id} | Update an automation rule (full replace).
[**updateRepricingAssignment**](AutomationAPI.md#updaterepricingassignment) | **PATCH** /v1/repricing/assignments/{id} | Change a repricing assignment (any field; a new strategy starts from the params sent with it), or pause / resume it with enabled.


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

