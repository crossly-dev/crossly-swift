# BillingAPI

All URIs are relative to *https://crossly.net/api*

Method | HTTP request | Description
------------- | ------------- | -------------
[**createBillingUpgrade**](BillingAPI.md#createbillingupgrade) | **POST** /v1/billing/upgrade | Start an upgrade of a store&#39;s plan.
[**getBillingUsage**](BillingAPI.md#getbillingusage) | **GET** /v1/billing/usage | A store&#39;s plan and its usage against the plan&#39;s limits (used of limit, per metered limit).
[**listBillingAppAllowances**](BillingAPI.md#listbillingappallowances) | **GET** /v1/billing/app-allowances | Your listing allowances through OAuth apps (used of limit, per app, with its platform scope).
[**listBillingInvoices**](BillingAPI.md#listbillinginvoices) | **GET** /v1/billing/invoices | List a store&#39;s plan invoices, newest first, with search and filters.
[**listBillingPlans**](BillingAPI.md#listbillingplans) | **GET** /v1/billing/plans | List the plans with their prices, limits and features.


# **createBillingUpgrade**
```swift
    open class func createBillingUpgrade(createBillingUpgradeRequest: CreateBillingUpgradeRequest, completion: @escaping (_ data: CreateBillingUpgradeResponse?, _ error: Error?) -> Void)
```

Start an upgrade of a store's plan.

Returns a Stripe Checkout URL. Nothing is charged by this call — a person completes the payment. Downgrades and cancellation are not available to a token at all; they stay with the account owner. Every store has its own plan: the store is `X-Storefront-Id` (omitted: the default store). A store already on a plan answers 409 (change it in Billing); a store sharing a grandfathered plan can pass `separate: true` to take its own.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createBillingUpgradeRequest = CreateBillingUpgradeRequest(tier: "tier_example", interval: "interval_example", separate: false) // CreateBillingUpgradeRequest | 

// Start an upgrade of a store's plan.
BillingAPI.createBillingUpgrade(createBillingUpgradeRequest: createBillingUpgradeRequest) { (response, error) in
    guard error == nil else {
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
 **createBillingUpgradeRequest** | **CreateBillingUpgradeRequest** |  | 

### Return type

**CreateBillingUpgradeResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getBillingUsage**
```swift
    open class func getBillingUsage(completion: @escaping (_ data: GetBillingUsageResponse?, _ error: Error?) -> Void)
```

A store's plan and its usage against the plan's limits (used of limit, per metered limit).

The store is `X-Storefront-Id` (omitted: the default store). `pooled` is true when one plan covers several stores and its limits are shared by them; `used` is then the sum across those stores. A null `limit` means no cap. `upgradeTier` is the cheapest plan that raises a limit; `resetsAt` is when a monthly count starts again (null for a standing count). A teammate's token needs a billing grant on that store.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// A store's plan and its usage against the plan's limits (used of limit, per metered limit).
BillingAPI.getBillingUsage() { (response, error) in
    guard error == nil else {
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

**GetBillingUsageResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listBillingAppAllowances**
```swift
    open class func listBillingAppAllowances(completion: @escaping (_ data: ListBillingAppAllowancesResponse?, _ error: Error?) -> Void)
```

Your listing allowances through OAuth apps (used of limit, per app, with its platform scope).

Staff can let an OAuth app list above a seller's plan, counted apart from the plan's itemsPerMonth and only on the allowance's platforms. `label` is the sentence to show (12 of 10,000 managed by Infinity; ... this month via Infinity (resets Dec 1); or counts toward your plan for limitMode shared).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Your listing allowances through OAuth apps (used of limit, per app, with its platform scope).
BillingAPI.listBillingAppAllowances() { (response, error) in
    guard error == nil else {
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

**ListBillingAppAllowancesResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listBillingInvoices**
```swift
    open class func listBillingInvoices(cursor: String? = nil, status: Status_listBillingInvoices? = nil, from: String? = nil, to: String? = nil, min: Int? = nil, max: Int? = nil, q: String? = nil, limit: Int? = nil, completion: @escaping (_ data: ListBillingInvoicesResponse?, _ error: Error?) -> Void)
```

List a store's plan invoices, newest first, with search and filters.

The store is `X-Storefront-Id` (omitted: the default store). Filters: `status`, `from`/`to` (YYYY-MM-DD, inclusive, UTC), `min`/`max` (amount in cents), `q` (part of the invoice number). Paged by `cursor`: pass `meta.nextCursor` of the previous page; null means the last page. Amounts are cents in `currency`.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let cursor = "cursor_example" // String |  (optional)
let status = "status_example" // String |  (optional)
let from = "from_example" // String |  (optional)
let to = "to_example" // String |  (optional)
let min = 987 // Int |  (optional)
let max = 987 // Int |  (optional)
let q = "q_example" // String |  (optional)
let limit = 987 // Int |  (optional) (default to 25)

// List a store's plan invoices, newest first, with search and filters.
BillingAPI.listBillingInvoices(cursor: cursor, status: status, from: from, to: to, min: min, max: max, q: q, limit: limit) { (response, error) in
    guard error == nil else {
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
 **cursor** | **String** |  | [optional] 
 **status** | **String** |  | [optional] 
 **from** | **String** |  | [optional] 
 **to** | **String** |  | [optional] 
 **min** | **Int** |  | [optional] 
 **max** | **Int** |  | [optional] 
 **q** | **String** |  | [optional] 
 **limit** | **Int** |  | [optional] [default to 25]

### Return type

**ListBillingInvoicesResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listBillingPlans**
```swift
    open class func listBillingPlans(completion: @escaping (_ data: ListBillingPlansResponse?, _ error: Error?) -> Void)
```

List the plans with their prices, limits and features.

Prices are the Stripe Prices checkout charges (whole USD). A null limit means no cap.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// List the plans with their prices, limits and features.
BillingAPI.listBillingPlans() { (response, error) in
    guard error == nil else {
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

**ListBillingPlansResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

