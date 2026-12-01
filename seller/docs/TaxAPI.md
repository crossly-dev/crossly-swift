# TaxAPI

All URIs are relative to *https://crossly.net/api*

Method | HTTP request | Description
------------- | ------------- | -------------
[**createMileage**](TaxAPI.md#createmileage) | **POST** /v1/mileage | Create a mileage entry. roundTrip doubles miles (miles is then one way); fromPlaceId/toPlaceId name saved places (miles may be left out when the pair was driven before); repeatWeeklyUntil writes one trip per week up to that date (not past today); sourcingLogRef ties the trip to a sourcing receipt (one trip per receipt, else 409).
[**createMileageFromSourcing**](TaxAPI.md#createmileagefromsourcing) | **POST** /v1/mileage/from-sourcing | Suggested round trips for sourcing-log receipts that name a vendor: each with a ready POST /v1/mileage draft (from the home place to the saved place the vendor names) and the trip already logged for it, if any. Writes nothing.
[**createMileagePlace**](TaxAPI.md#createmileageplace) | **POST** /v1/mileage/places | Save a mileage place (name, address, optional lat/lng; isHome makes it the one home).
[**deleteMileage**](TaxAPI.md#deletemileage) | **DELETE** /v1/mileage/{id} | Delete a mileage entry.
[**deleteMileagePlace**](TaxAPI.md#deletemileageplace) | **DELETE** /v1/mileage/places/{id} | Delete a saved mileage place.
[**getMileagePlace**](TaxAPI.md#getmileageplace) | **GET** /v1/mileage/places/{id} | One saved mileage place.
[**getMileagePlaceRoute**](TaxAPI.md#getmileageplaceroute) | **GET** /v1/mileage/places/route | The one-way miles of the newest trip logged between two saved places (either direction); legMiles null when never driven.
[**getMileageSummary**](TaxAPI.md#getmileagesummary) | **GET** /v1/mileage/summary | Annual mileage totals + IRS deduction. Each trip is priced at the IRS rate on its own date (2026 has two rates, listed in &#x60;rates&#x60;); &#x60;ratePerMile&#x60; is the January rate.
[**getTaxSalesTax**](TaxAPI.md#gettaxsalestax) | **GET** /v1/tax/sales-tax | Crossly marketplace sales Crossly did not collect sales tax on, by jurisdiction.
[**getTaxScheduleC**](TaxAPI.md#gettaxschedulec) | **GET** /v1/tax/schedule-c | Schedule C JSON for a tax year (default the current year), from the same P&amp;L as GET /v1/books: line 1 gross receipts before refunds, line 2 refunds, COGS in Part III, completed sales only. GET /v1/books has the full P&amp;L by period.
[**listMileage**](TaxAPI.md#listmileage) | **GET** /v1/mileage | List mileage entries, newest trip first, paged (limit up to 500). Narrow by year and/or an inclusive from/to date range.
[**listMileagePlaces**](TaxAPI.md#listmileageplaces) | **GET** /v1/mileage/places | List saved mileage places (home first).
[**listTaxCrosslyCollects**](TaxAPI.md#listtaxcrosslycollects) | **GET** /v1/tax/crossly-collects | Where Crossly collects sales tax today (its active Stripe Tax registrations).
[**listTaxSalesTaxNotCollected**](TaxAPI.md#listtaxsalestaxnotcollected) | **GET** /v1/tax/sales-tax/not-collected | The individual Crossly sales Crossly did not collect sales tax on, newest first.
[**updateMileage**](TaxAPI.md#updatemileage) | **PATCH** /v1/mileage/{id} | Update a mileage entry. Toggling roundTrip without miles keeps the one-way leg and recomputes the total.
[**updateMileagePlace**](TaxAPI.md#updatemileageplace) | **PATCH** /v1/mileage/places/{id} | Update a saved mileage place.


# **createMileage**
```swift
    open class func createMileage(createMileageRequest: CreateMileageRequest, completion: @escaping (_ data: CreateMileageResponse?, _ error: Error?) -> Void)
```

Create a mileage entry. roundTrip doubles miles (miles is then one way); fromPlaceId/toPlaceId name saved places (miles may be left out when the pair was driven before); repeatWeeklyUntil writes one trip per week up to that date (not past today); sourcingLogRef ties the trip to a sourcing receipt (one trip per receipt, else 409).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createMileageRequest = CreateMileageRequest(date: "date_example", purpose: "purpose_example", miles: "TODO", repeatWeeklyUntil: "repeatWeeklyUntil_example", clientEntryId: "clientEntryId_example", startLocation: "startLocation_example", endLocation: "endLocation_example", notes: "notes_example", roundTrip: false, fromPlaceId: "fromPlaceId_example", toPlaceId: "toPlaceId_example", sourcingLogRef: "sourcingLogRef_example") // CreateMileageRequest | 

// Create a mileage entry. roundTrip doubles miles (miles is then one way); fromPlaceId/toPlaceId name saved places (miles may be left out when the pair was driven before); repeatWeeklyUntil writes one trip per week up to that date (not past today); sourcingLogRef ties the trip to a sourcing receipt (one trip per receipt, else 409).
TaxAPI.createMileage(createMileageRequest: createMileageRequest) { (response, error) in
    guard error == nil else {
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
 **createMileageRequest** | **CreateMileageRequest** |  | 

### Return type

**CreateMileageResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createMileageFromSourcing**
```swift
    open class func createMileageFromSourcing(createMileageFromSourcingRequest: CreateMileageFromSourcingRequest? = nil, completion: @escaping (_ data: CreateMileageFromSourcingResponse?, _ error: Error?) -> Void)
```

Suggested round trips for sourcing-log receipts that name a vendor: each with a ready POST /v1/mileage draft (from the home place to the saved place the vendor names) and the trip already logged for it, if any. Writes nothing.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createMileageFromSourcingRequest = CreateMileageFromSourcingRequest(sourcingLogRefs: ["sourcingLogRefs_example"]) // CreateMileageFromSourcingRequest |  (optional)

// Suggested round trips for sourcing-log receipts that name a vendor: each with a ready POST /v1/mileage draft (from the home place to the saved place the vendor names) and the trip already logged for it, if any. Writes nothing.
TaxAPI.createMileageFromSourcing(createMileageFromSourcingRequest: createMileageFromSourcingRequest) { (response, error) in
    guard error == nil else {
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
 **createMileageFromSourcingRequest** | **CreateMileageFromSourcingRequest** |  | [optional] 

### Return type

**CreateMileageFromSourcingResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createMileagePlace**
```swift
    open class func createMileagePlace(createMileagePlaceRequest: CreateMileagePlaceRequest, completion: @escaping (_ data: ListMileagePlacesItem?, _ error: Error?) -> Void)
```

Save a mileage place (name, address, optional lat/lng; isHome makes it the one home).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createMileagePlaceRequest = CreateMileagePlaceRequest(name: "name_example", address: "address_example", lat: "TODO", lng: "TODO", isHome: false) // CreateMileagePlaceRequest | 

// Save a mileage place (name, address, optional lat/lng; isHome makes it the one home).
TaxAPI.createMileagePlace(createMileagePlaceRequest: createMileagePlaceRequest) { (response, error) in
    guard error == nil else {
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
 **createMileagePlaceRequest** | **CreateMileagePlaceRequest** |  | 

### Return type

**ListMileagePlacesItem**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deleteMileage**
```swift
    open class func deleteMileage(id: UUID, completion: @escaping (_ data: OkResponse?, _ error: Error?) -> Void)
```

Delete a mileage entry.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// Delete a mileage entry.
TaxAPI.deleteMileage(id: id) { (response, error) in
    guard error == nil else {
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

# **deleteMileagePlace**
```swift
    open class func deleteMileagePlace(id: UUID, completion: @escaping (_ data: OkResponse?, _ error: Error?) -> Void)
```

Delete a saved mileage place.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// Delete a saved mileage place.
TaxAPI.deleteMileagePlace(id: id) { (response, error) in
    guard error == nil else {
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

# **getMileagePlace**
```swift
    open class func getMileagePlace(id: UUID, completion: @escaping (_ data: ListMileagePlacesItem?, _ error: Error?) -> Void)
```

One saved mileage place.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// One saved mileage place.
TaxAPI.getMileagePlace(id: id) { (response, error) in
    guard error == nil else {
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

**ListMileagePlacesItem**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getMileagePlaceRoute**
```swift
    open class func getMileagePlaceRoute(fromPlaceId: UUID, toPlaceId: UUID, completion: @escaping (_ data: GetMileagePlaceRouteResponse?, _ error: Error?) -> Void)
```

The one-way miles of the newest trip logged between two saved places (either direction); legMiles null when never driven.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let fromPlaceId = 987 // UUID | 
let toPlaceId = 987 // UUID | 

// The one-way miles of the newest trip logged between two saved places (either direction); legMiles null when never driven.
TaxAPI.getMileagePlaceRoute(fromPlaceId: fromPlaceId, toPlaceId: toPlaceId) { (response, error) in
    guard error == nil else {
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
 **fromPlaceId** | **UUID** |  | 
 **toPlaceId** | **UUID** |  | 

### Return type

**GetMileagePlaceRouteResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getMileageSummary**
```swift
    open class func getMileageSummary(year: Int? = nil, completion: @escaping (_ data: GetMileageSummaryResponse?, _ error: Error?) -> Void)
```

Annual mileage totals + IRS deduction. Each trip is priced at the IRS rate on its own date (2026 has two rates, listed in `rates`); `ratePerMile` is the January rate.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let year = 987 // Int | Calendar tax year. Default the current year. (optional)

// Annual mileage totals + IRS deduction. Each trip is priced at the IRS rate on its own date (2026 has two rates, listed in `rates`); `ratePerMile` is the January rate.
TaxAPI.getMileageSummary(year: year) { (response, error) in
    guard error == nil else {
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
 **year** | **Int** | Calendar tax year. Default the current year. | [optional] 

### Return type

**GetMileageSummaryResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getTaxSalesTax**
```swift
    open class func getTaxSalesTax(from: String? = nil, to: String? = nil, completion: @escaping (_ data: GetTaxSalesTaxResponse?, _ error: Error?) -> Void)
```

Crossly marketplace sales Crossly did not collect sales tax on, by jurisdiction.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let from = "from_example" // String | YYYY-MM-DD, inclusive. Default 1 January this year. (optional)
let to = "to_example" // String | YYYY-MM-DD, inclusive. Default now. (optional)

// Crossly marketplace sales Crossly did not collect sales tax on, by jurisdiction.
TaxAPI.getTaxSalesTax(from: from, to: to) { (response, error) in
    guard error == nil else {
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
 **from** | **String** | YYYY-MM-DD, inclusive. Default 1 January this year. | [optional] 
 **to** | **String** | YYYY-MM-DD, inclusive. Default now. | [optional] 

### Return type

**GetTaxSalesTaxResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getTaxScheduleC**
```swift
    open class func getTaxScheduleC(year: Double? = nil, completion: @escaping (_ data: GetTaxScheduleCResponse?, _ error: Error?) -> Void)
```

Schedule C JSON for a tax year (default the current year), from the same P&L as GET /v1/books: line 1 gross receipts before refunds, line 2 refunds, COGS in Part III, completed sales only. GET /v1/books has the full P&L by period.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let year = 987 // Double |  (optional)

// Schedule C JSON for a tax year (default the current year), from the same P&L as GET /v1/books: line 1 gross receipts before refunds, line 2 refunds, COGS in Part III, completed sales only. GET /v1/books has the full P&L by period.
TaxAPI.getTaxScheduleC(year: year) { (response, error) in
    guard error == nil else {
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
 **year** | **Double** |  | [optional] 

### Return type

**GetTaxScheduleCResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listMileage**
```swift
    open class func listMileage(year: Int? = nil, from: String? = nil, to: String? = nil, page: Int? = nil, limit: Int? = nil, completion: @escaping (_ data: ListMileageResponse?, _ error: Error?) -> Void)
```

List mileage entries, newest trip first, paged (limit up to 500). Narrow by year and/or an inclusive from/to date range.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let year = 987 // Int | Only trips dated in this calendar year. (optional)
let from = "from_example" // String | YYYY-MM-DD, inclusive. Only trips on or after this date. Combines with year. (optional)
let to = "to_example" // String | YYYY-MM-DD, inclusive. Only trips on or before this date; from <= to. (optional)
let page = 987 // Int | 1-indexed page. Default 1. (optional)
let limit = 987 // Int | Rows per page, default 100, clamped to 500. (optional)

// List mileage entries, newest trip first, paged (limit up to 500). Narrow by year and/or an inclusive from/to date range.
TaxAPI.listMileage(year: year, from: from, to: to, page: page, limit: limit) { (response, error) in
    guard error == nil else {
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
 **year** | **Int** | Only trips dated in this calendar year. | [optional] 
 **from** | **String** | YYYY-MM-DD, inclusive. Only trips on or after this date. Combines with year. | [optional] 
 **to** | **String** | YYYY-MM-DD, inclusive. Only trips on or before this date; from &lt;&#x3D; to. | [optional] 
 **page** | **Int** | 1-indexed page. Default 1. | [optional] 
 **limit** | **Int** | Rows per page, default 100, clamped to 500. | [optional] 

### Return type

**ListMileageResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listMileagePlaces**
```swift
    open class func listMileagePlaces(completion: @escaping (_ data: ListMileagePlacesResponse?, _ error: Error?) -> Void)
```

List saved mileage places (home first).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// List saved mileage places (home first).
TaxAPI.listMileagePlaces() { (response, error) in
    guard error == nil else {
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

**ListMileagePlacesResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listTaxCrosslyCollects**
```swift
    open class func listTaxCrosslyCollects(completion: @escaping (_ data: ListTaxCrosslyCollectsResponse?, _ error: Error?) -> Void)
```

Where Crossly collects sales tax today (its active Stripe Tax registrations).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Where Crossly collects sales tax today (its active Stripe Tax registrations).
TaxAPI.listTaxCrosslyCollects() { (response, error) in
    guard error == nil else {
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

**ListTaxCrosslyCollectsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listTaxSalesTaxNotCollected**
```swift
    open class func listTaxSalesTaxNotCollected(from: String? = nil, to: String? = nil, page: Int? = nil, limit: Int? = nil, completion: @escaping (_ data: ListTaxSalesTaxNotCollectedResponse?, _ error: Error?) -> Void)
```

The individual Crossly sales Crossly did not collect sales tax on, newest first.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let from = "from_example" // String |  (optional)
let to = "to_example" // String |  (optional)
let page = 987 // Int |  (optional)
let limit = 987 // Int |  (optional)

// The individual Crossly sales Crossly did not collect sales tax on, newest first.
TaxAPI.listTaxSalesTaxNotCollected(from: from, to: to, page: page, limit: limit) { (response, error) in
    guard error == nil else {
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
 **from** | **String** |  | [optional] 
 **to** | **String** |  | [optional] 
 **page** | **Int** |  | [optional] 
 **limit** | **Int** |  | [optional] 

### Return type

**ListTaxSalesTaxNotCollectedResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateMileage**
```swift
    open class func updateMileage(id: UUID, updateMileageRequest: UpdateMileageRequest, completion: @escaping (_ data: UpdateMileageResponse?, _ error: Error?) -> Void)
```

Update a mileage entry. Toggling roundTrip without miles keeps the one-way leg and recomputes the total.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let updateMileageRequest = UpdateMileageRequest(date: "date_example", miles: "TODO", purpose: "purpose_example", startLocation: "startLocation_example", endLocation: "endLocation_example", notes: "notes_example", roundTrip: false, fromPlaceId: "fromPlaceId_example", toPlaceId: "toPlaceId_example", sourcingLogRef: "sourcingLogRef_example") // UpdateMileageRequest | 

// Update a mileage entry. Toggling roundTrip without miles keeps the one-way leg and recomputes the total.
TaxAPI.updateMileage(id: id, updateMileageRequest: updateMileageRequest) { (response, error) in
    guard error == nil else {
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
 **updateMileageRequest** | **UpdateMileageRequest** |  | 

### Return type

**UpdateMileageResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateMileagePlace**
```swift
    open class func updateMileagePlace(id: UUID, updateMileagePlaceRequest: UpdateMileagePlaceRequest, completion: @escaping (_ data: ListMileagePlacesItem?, _ error: Error?) -> Void)
```

Update a saved mileage place.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let updateMileagePlaceRequest = UpdateMileagePlaceRequest(name: "name_example", address: "address_example", lat: "TODO", lng: "TODO", isHome: false) // UpdateMileagePlaceRequest | 

// Update a saved mileage place.
TaxAPI.updateMileagePlace(id: id, updateMileagePlaceRequest: updateMileagePlaceRequest) { (response, error) in
    guard error == nil else {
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
 **updateMileagePlaceRequest** | **UpdateMileagePlaceRequest** |  | 

### Return type

**ListMileagePlacesItem**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

