# TemplatesAPI

All URIs are relative to *https://crossly.net/api*

Method | HTTP request | Description
------------- | ------------- | -------------
[**createMeTemplate**](TemplatesAPI.md#createmetemplate) | **POST** /v1/me/templates | Create a template.
[**createMeTemplateApplyBulk**](TemplatesAPI.md#createmetemplateapplybulk) | **POST** /v1/me/templates/{id}/apply-bulk | Apply a template to many listings.
[**createMeTemplateImport**](TemplatesAPI.md#createmetemplateimport) | **POST** /v1/me/templates/import | Bulk-create templates from an exported payload.
[**createMeTemplateRender**](TemplatesAPI.md#createmetemplaterender) | **POST** /v1/me/templates/{id}/render | Render a template&#39;s title + description against a context.
[**createMeTemplateShare**](TemplatesAPI.md#createmetemplateshare) | **POST** /v1/me/templates/{id}/share | Mint or return an existing share token for a template.
[**deleteMeTemplate**](TemplatesAPI.md#deletemetemplate) | **DELETE** /v1/me/templates/{id} | Delete a template.
[**deleteMeTemplateShare**](TemplatesAPI.md#deletemetemplateshare) | **DELETE** /v1/me/templates/{id}/share | Revoke a template share link.
[**getMeTemplate**](TemplatesAPI.md#getmetemplate) | **GET** /v1/me/templates/{id} | Fetch one template in full.
[**getMeTemplateSuggest**](TemplatesAPI.md#getmetemplatesuggest) | **GET** /v1/me/templates/suggest | The seller&#39;s default template for a category (no category: the default for all new listings).
[**getPublicTemplate**](TemplatesAPI.md#getpublictemplate) | **GET** /v1/public/templates/{token} | A shared template by its share token (public, no auth).
[**listMeTemplates**](TemplatesAPI.md#listmetemplates) | **GET** /v1/me/templates | List the seller&#39;s templates.
[**updateMeTemplate**](TemplatesAPI.md#updatemetemplate) | **PATCH** /v1/me/templates/{id} | Patch a template.


# **createMeTemplate**
```swift
    open class func createMeTemplate(createMeTemplateRequest: CreateMeTemplateRequest, completion: @escaping (_ data: ListMeTemplatesItem?, _ error: Error?) -> Void)
```

Create a template.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createMeTemplateRequest = CreateMeTemplateRequest(scope: "scope_example", name: "name_example", notes: "notes_example", description: "description_example", descriptionVariants: ["descriptionVariants_example"], title: "title_example", titleVariants: ["titleVariants_example"], brand: "brand_example", condition: "condition_example", color: "color_example", material: "material_example", size: "size_example", sizeSystem: "sizeSystem_example", weightOz: 123, dimensions: CreateMeTemplateRequestDimensions(lengthIn: 123, widthIn: 123, heightIn: 123), categoryPath: CreateMeTemplateRequestCategoryPath(main: "main_example", sub: "sub_example", sub2: "sub2_example"), department: "department_example", gender: "gender_example", style: "style_example", pattern: "pattern_example", itemType: "itemType_example", tags: ["tags_example"], platformOverrides: "TODO", defaultForCategory: "defaultForCategory_example", isDefault: false, defaultForAll: false, extras: "TODO", sortOrder: 123) // CreateMeTemplateRequest | 

// Create a template.
TemplatesAPI.createMeTemplate(createMeTemplateRequest: createMeTemplateRequest) { (response, error) in
    guard error == nil else {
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
 **createMeTemplateRequest** | **CreateMeTemplateRequest** |  | 

### Return type

**ListMeTemplatesItem**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createMeTemplateApplyBulk**
```swift
    open class func createMeTemplateApplyBulk(id: UUID, createMeTemplateApplyBulkRequest: CreateMeTemplateApplyBulkRequest? = nil, completion: @escaping (_ data: CreateMeTemplateApplyBulkResponse?, _ error: Error?) -> Void)
```

Apply a template to many listings.

Writes the template into each listing in `ids` (up to 500, the caller's own). `mode` fill_empty (the default) fills only the fields a listing has no value for; overwrite replaces every field the template fills. Title and description render against each listing ({brand}, {size}, …) and are pushed to the marketplaces the listing is live on through a bulk job (`bulkJobId`); the other fields land on the listing and go out with its next publish or sync. Returns { matched, updated, unchanged, bulkJobId }.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let createMeTemplateApplyBulkRequest = CreateMeTemplateApplyBulkRequest(ids: ["ids_example"], mode: "mode_example") // CreateMeTemplateApplyBulkRequest |  (optional)

// Apply a template to many listings.
TemplatesAPI.createMeTemplateApplyBulk(id: id, createMeTemplateApplyBulkRequest: createMeTemplateApplyBulkRequest) { (response, error) in
    guard error == nil else {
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
 **createMeTemplateApplyBulkRequest** | **CreateMeTemplateApplyBulkRequest** |  | [optional] 

### Return type

**CreateMeTemplateApplyBulkResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createMeTemplateImport**
```swift
    open class func createMeTemplateImport(completion: @escaping (_ data: CreateMeTemplateImportResponse?, _ error: Error?) -> Void)
```

Bulk-create templates from an exported payload.

Accepts one template object or an array of them. Entries that fail validation are SKIPPED rather than failing the batch — an import is usually someone else's export, and rejecting fifty good templates over one bad row helps nobody. The response reports how many landed, so a short count is visible rather than silent.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Bulk-create templates from an exported payload.
TemplatesAPI.createMeTemplateImport() { (response, error) in
    guard error == nil else {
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

**CreateMeTemplateImportResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createMeTemplateRender**
```swift
    open class func createMeTemplateRender(id: UUID, createMeTemplateRenderRequest: CreateMeTemplateRenderRequest? = nil, completion: @escaping (_ data: CreateMeTemplateRenderResponse?, _ error: Error?) -> Void)
```

Render a template's title + description against a context.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let createMeTemplateRenderRequest = CreateMeTemplateRenderRequest(context: "TODO", variantIndex: 123) // CreateMeTemplateRenderRequest |  (optional)

// Render a template's title + description against a context.
TemplatesAPI.createMeTemplateRender(id: id, createMeTemplateRenderRequest: createMeTemplateRenderRequest) { (response, error) in
    guard error == nil else {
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
 **createMeTemplateRenderRequest** | **CreateMeTemplateRenderRequest** |  | [optional] 

### Return type

**CreateMeTemplateRenderResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createMeTemplateShare**
```swift
    open class func createMeTemplateShare(id: UUID, completion: @escaping (_ data: TokenObject?, _ error: Error?) -> Void)
```

Mint or return an existing share token for a template.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// Mint or return an existing share token for a template.
TemplatesAPI.createMeTemplateShare(id: id) { (response, error) in
    guard error == nil else {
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

**TokenObject**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deleteMeTemplate**
```swift
    open class func deleteMeTemplate(id: UUID, completion: @escaping (_ data: OkResponse?, _ error: Error?) -> Void)
```

Delete a template.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// Delete a template.
TemplatesAPI.deleteMeTemplate(id: id) { (response, error) in
    guard error == nil else {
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

# **deleteMeTemplateShare**
```swift
    open class func deleteMeTemplateShare(id: UUID, completion: @escaping (_ data: SuccessResponse?, _ error: Error?) -> Void)
```

Revoke a template share link.

Clears the share token, so the public link stops resolving. The template itself is untouched. Sharing again mints a NEW token — the old link is dead for good, which is the point of revoking.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// Revoke a template share link.
TemplatesAPI.deleteMeTemplateShare(id: id) { (response, error) in
    guard error == nil else {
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

# **getMeTemplate**
```swift
    open class func getMeTemplate(id: UUID, completion: @escaping (_ data: ListMeTemplatesItem?, _ error: Error?) -> Void)
```

Fetch one template in full.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// Fetch one template in full.
TemplatesAPI.getMeTemplate(id: id) { (response, error) in
    guard error == nil else {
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

**ListMeTemplatesItem**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getMeTemplateSuggest**
```swift
    open class func getMeTemplateSuggest(completion: @escaping (_ data: GetMeTemplateSuggestResponse?, _ error: Error?) -> Void)
```

The seller's default template for a category (no category: the default for all new listings).

Returns { template: null } rather than 404 when the seller has no default for that category — \"no default\" is a normal answer, not an error, and callers hydrate a form from it.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// The seller's default template for a category (no category: the default for all new listings).
TemplatesAPI.getMeTemplateSuggest() { (response, error) in
    guard error == nil else {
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

**GetMeTemplateSuggestResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getPublicTemplate**
```swift
    open class func getPublicTemplate(token: String, completion: @escaping (_ data: GetPublicTemplateResponse?, _ error: Error?) -> Void)
```

A shared template by its share token (public, no auth).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let token = "token_example" // String | 

// A shared template by its share token (public, no auth).
TemplatesAPI.getPublicTemplate(token: token) { (response, error) in
    guard error == nil else {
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
 **token** | **String** |  | 

### Return type

**GetPublicTemplateResponse**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listMeTemplates**
```swift
    open class func listMeTemplates(scope: Scope_listMeTemplates? = nil, category: String? = nil, completion: @escaping (_ data: ListMeTemplatesResponse?, _ error: Error?) -> Void)
```

List the seller's templates.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let scope = "scope_example" // String |  (optional)
let category = "category_example" // String |  (optional)

// List the seller's templates.
TemplatesAPI.listMeTemplates(scope: scope, category: category) { (response, error) in
    guard error == nil else {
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
 **scope** | **String** |  | [optional] 
 **category** | **String** |  | [optional] 

### Return type

**ListMeTemplatesResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateMeTemplate**
```swift
    open class func updateMeTemplate(id: UUID, createMeTemplateRequest: CreateMeTemplateRequest, completion: @escaping (_ data: ListMeTemplatesItem?, _ error: Error?) -> Void)
```

Patch a template.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let createMeTemplateRequest = CreateMeTemplateRequest(scope: "scope_example", name: "name_example", notes: "notes_example", description: "description_example", descriptionVariants: ["descriptionVariants_example"], title: "title_example", titleVariants: ["titleVariants_example"], brand: "brand_example", condition: "condition_example", color: "color_example", material: "material_example", size: "size_example", sizeSystem: "sizeSystem_example", weightOz: 123, dimensions: CreateMeTemplateRequestDimensions(lengthIn: 123, widthIn: 123, heightIn: 123), categoryPath: CreateMeTemplateRequestCategoryPath(main: "main_example", sub: "sub_example", sub2: "sub2_example"), department: "department_example", gender: "gender_example", style: "style_example", pattern: "pattern_example", itemType: "itemType_example", tags: ["tags_example"], platformOverrides: "TODO", defaultForCategory: "defaultForCategory_example", isDefault: false, defaultForAll: false, extras: "TODO", sortOrder: 123) // CreateMeTemplateRequest | 

// Patch a template.
TemplatesAPI.updateMeTemplate(id: id, createMeTemplateRequest: createMeTemplateRequest) { (response, error) in
    guard error == nil else {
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
 **createMeTemplateRequest** | **CreateMeTemplateRequest** |  | 

### Return type

**ListMeTemplatesItem**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

