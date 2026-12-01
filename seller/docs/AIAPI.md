# AIAPI

All URIs are relative to *https://crossly.net/api*

Method | HTTP request | Description
------------- | ------------- | -------------
[**createAiCategorize**](AIAPI.md#createaicategorize) | **POST** /v1/ai/categorize | Taxonomy guess from a single image URL.
[**createAiCategorizeFromImage**](AIAPI.md#createaicategorizefromimage) | **POST** /v1/ai/categorize-from-image | Taxonomy guess from a single base64 image.
[**createAiCopy**](AIAPI.md#createaicopy) | **POST** /v1/ai/copy | Draft store copy (ads, branding, policy wording, lookbook copy) from the facts you give, on your AI key.
[**createAiEnhanceDescription**](AIAPI.md#createaienhancedescription) | **POST** /v1/ai/enhance-description | SEO-rewrite a listing description.
[**createAiEnhanceListing**](AIAPI.md#createaienhancelisting) | **POST** /v1/ai/enhance-listing | Rewrite title + description + tags in one call.
[**createAiEnhanceTitle**](AIAPI.md#createaienhancetitle) | **POST** /v1/ai/enhance-title | SEO-rewrite a listing title.
[**createAiExtractReceipt**](AIAPI.md#createaiextractreceipt) | **POST** /v1/ai/extract-receipt | Structured data extraction from a receipt photo.
[**createAiGenerateListing**](AIAPI.md#createaigeneratelisting) | **POST** /v1/ai/generate-listing | Generate full listing fields from up to 4 image URLs.
[**createAiHelp**](AIAPI.md#createaihelp) | **POST** /v1/ai/help | In-app help Q&amp;A grounded in supplied docs.
[**createAiKey**](AIAPI.md#createaikey) | **POST** /v1/ai/keys | Connect an AI provider key to the store, with scopes and priority.
[**createAiKeyTest**](AIAPI.md#createaikeytest) | **POST** /v1/ai/keys/test | Test an AI provider key before saving it.
[**createAiKeyTestById**](AIAPI.md#createaikeytestbyid) | **POST** /v1/ai/keys/{id}/test | Re-test a saved AI key.
[**createAiMagicListing**](AIAPI.md#createaimagiclisting) | **POST** /v1/ai/magic-listing | Generate full listing fields from base64 photos.
[**createAiTestKey**](AIAPI.md#createaitestkey) | **POST** /v1/ai/test-key | Live-ping a candidate BYO-key.
[**createListingAiImage**](AIAPI.md#createlistingaiimage) | **POST** /v1/listings/ai-image | Generate a listing photo with the caller&#39;s own image-provider key; the result is marked AI-generated.
[**createListingAiImagePrompt**](AIAPI.md#createlistingaiimageprompt) | **POST** /v1/listings/ai-image/prompt | Build the AI product-photo prompt for a listing (no image is generated).
[**deleteAiKey**](AIAPI.md#deleteaikey) | **DELETE** /v1/ai/key | Remove the store&#39;s BYO-key for a provider.
[**deleteAiKeyById**](AIAPI.md#deleteaikeybyid) | **DELETE** /v1/ai/keys/{id} | Disconnect an AI provider key.
[**getAiKey**](AIAPI.md#getaikey) | **GET** /v1/ai/keys | The store&#39;s AI provider keys with their scopes and priority (never the key).
[**getAiKeyResolution**](AIAPI.md#getaikeyresolution) | **GET** /v1/ai/keys/resolution | Which key runs each AI feature (store providers, your personal key, Crossly credits) and its calls in the last 30 days.
[**getAiProvider**](AIAPI.md#getaiprovider) | **GET** /v1/ai/providers | Static catalog of supported AI providers.
[**getAiRouting**](AIAPI.md#getairouting) | **GET** /v1/ai/routing | Which AI provider serves each feature of the store, in order, and whether it is on.
[**getAiStatus**](AIAPI.md#getaistatus) | **GET** /v1/ai/status | BYO-key state for the calling user.
[**updateAiImageConfig**](AIAPI.md#updateaiimageconfig) | **PUT** /v1/ai/image-config | Choose the AI image provider/model, independently of the text provider.
[**updateAiKey**](AIAPI.md#updateaikey) | **PUT** /v1/ai/key | Save a BYO-key for an AI provider on the store and make it the store&#39;s default.
[**updateAiKeyById**](AIAPI.md#updateaikeybyid) | **PATCH** /v1/ai/keys/{id} | Edit an AI key: replace it, rename it, or change its scopes, priority and models.
[**updateAiRouting**](AIAPI.md#updateairouting) | **PUT** /v1/ai/routing/{scope} | Set one AI feature&#39;s provider chain, model or on/off.


# **createAiCategorize**
```swift
    open class func createAiCategorize(createAiCategorizeRequest: CreateAiCategorizeRequest, completion: @escaping (_ data: CreateAiCategorizeResponse?, _ error: Error?) -> Void)
```

Taxonomy guess from a single image URL.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createAiCategorizeRequest = CreateAiCategorizeRequest(imageUrl: "imageUrl_example") // CreateAiCategorizeRequest | 

// Taxonomy guess from a single image URL.
AIAPI.createAiCategorize(createAiCategorizeRequest: createAiCategorizeRequest) { (response, error) in
    guard error == nil else {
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
 **createAiCategorizeRequest** | **CreateAiCategorizeRequest** |  | 

### Return type

**CreateAiCategorizeResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createAiCategorizeFromImage**
```swift
    open class func createAiCategorizeFromImage(createAiExtractReceiptRequest: CreateAiExtractReceiptRequest, completion: @escaping (_ data: CreateAiCategorizeResponse?, _ error: Error?) -> Void)
```

Taxonomy guess from a single base64 image.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createAiExtractReceiptRequest = CreateAiExtractReceiptRequest(imageBase64: "imageBase64_example") // CreateAiExtractReceiptRequest | 

// Taxonomy guess from a single base64 image.
AIAPI.createAiCategorizeFromImage(createAiExtractReceiptRequest: createAiExtractReceiptRequest) { (response, error) in
    guard error == nil else {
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
 **createAiExtractReceiptRequest** | **CreateAiExtractReceiptRequest** |  | 

### Return type

**CreateAiCategorizeResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createAiCopy**
```swift
    open class func createAiCopy(createAiCopyRequest: CreateAiCopyRequest? = nil, completion: @escaping (_ data: CreateAiCopyResponse?, _ error: Error?) -> Void)
```

Draft store copy (ads, branding, policy wording, lookbook copy) from the facts you give, on your AI key.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createAiCopyRequest = CreateAiCopyRequest(action: "action_example", kind: "kind_example", facts: "TODO", current: "current_example", tone: "tone_example", variants: 123, maxChars: 123) // CreateAiCopyRequest |  (optional)

// Draft store copy (ads, branding, policy wording, lookbook copy) from the facts you give, on your AI key.
AIAPI.createAiCopy(createAiCopyRequest: createAiCopyRequest) { (response, error) in
    guard error == nil else {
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
 **createAiCopyRequest** | **CreateAiCopyRequest** |  | [optional] 

### Return type

**CreateAiCopyResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createAiEnhanceDescription**
```swift
    open class func createAiEnhanceDescription(createAiEnhanceDescriptionRequest: CreateAiEnhanceDescriptionRequest, completion: @escaping (_ data: CreateAiEnhanceDescriptionResponse?, _ error: Error?) -> Void)
```

SEO-rewrite a listing description.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createAiEnhanceDescriptionRequest = CreateAiEnhanceDescriptionRequest(title: "title_example", description: "description_example", brand: "brand_example", condition: "condition_example", category: "category_example", platformStyle: "platformStyle_example", templateId: "templateId_example") // CreateAiEnhanceDescriptionRequest | 

// SEO-rewrite a listing description.
AIAPI.createAiEnhanceDescription(createAiEnhanceDescriptionRequest: createAiEnhanceDescriptionRequest) { (response, error) in
    guard error == nil else {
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
 **createAiEnhanceDescriptionRequest** | **CreateAiEnhanceDescriptionRequest** |  | 

### Return type

**CreateAiEnhanceDescriptionResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createAiEnhanceListing**
```swift
    open class func createAiEnhanceListing(createAiEnhanceListingRequest: CreateAiEnhanceListingRequest, completion: @escaping (_ data: CreateAiEnhanceListingResponse?, _ error: Error?) -> Void)
```

Rewrite title + description + tags in one call.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createAiEnhanceListingRequest = CreateAiEnhanceListingRequest(title: "title_example", description: "description_example", category: "category_example", brand: "brand_example", condition: "condition_example", imageBase64: "imageBase64_example") // CreateAiEnhanceListingRequest | 

// Rewrite title + description + tags in one call.
AIAPI.createAiEnhanceListing(createAiEnhanceListingRequest: createAiEnhanceListingRequest) { (response, error) in
    guard error == nil else {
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
 **createAiEnhanceListingRequest** | **CreateAiEnhanceListingRequest** |  | 

### Return type

**CreateAiEnhanceListingResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createAiEnhanceTitle**
```swift
    open class func createAiEnhanceTitle(createAiEnhanceTitleRequest: CreateAiEnhanceTitleRequest, completion: @escaping (_ data: CreateAiEnhanceTitleResponse?, _ error: Error?) -> Void)
```

SEO-rewrite a listing title.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createAiEnhanceTitleRequest = CreateAiEnhanceTitleRequest(title: "title_example", brand: "brand_example", category: "category_example", templateId: "templateId_example") // CreateAiEnhanceTitleRequest | 

// SEO-rewrite a listing title.
AIAPI.createAiEnhanceTitle(createAiEnhanceTitleRequest: createAiEnhanceTitleRequest) { (response, error) in
    guard error == nil else {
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
 **createAiEnhanceTitleRequest** | **CreateAiEnhanceTitleRequest** |  | 

### Return type

**CreateAiEnhanceTitleResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createAiExtractReceipt**
```swift
    open class func createAiExtractReceipt(createAiExtractReceiptRequest: CreateAiExtractReceiptRequest, completion: @escaping (_ data: CreateAiExtractReceiptResponse?, _ error: Error?) -> Void)
```

Structured data extraction from a receipt photo.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createAiExtractReceiptRequest = CreateAiExtractReceiptRequest(imageBase64: "imageBase64_example") // CreateAiExtractReceiptRequest | 

// Structured data extraction from a receipt photo.
AIAPI.createAiExtractReceipt(createAiExtractReceiptRequest: createAiExtractReceiptRequest) { (response, error) in
    guard error == nil else {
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
 **createAiExtractReceiptRequest** | **CreateAiExtractReceiptRequest** |  | 

### Return type

**CreateAiExtractReceiptResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createAiGenerateListing**
```swift
    open class func createAiGenerateListing(createAiGenerateListingRequest: CreateAiGenerateListingRequest, completion: @escaping (_ data: CreateAiMagicListingResponse?, _ error: Error?) -> Void)
```

Generate full listing fields from up to 4 image URLs.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createAiGenerateListingRequest = CreateAiGenerateListingRequest(imageUrls: ["imageUrls_example"], brand: "brand_example", category: "category_example", condition: "condition_example", notes: "notes_example", model: "model_example", templateId: "templateId_example") // CreateAiGenerateListingRequest | 

// Generate full listing fields from up to 4 image URLs.
AIAPI.createAiGenerateListing(createAiGenerateListingRequest: createAiGenerateListingRequest) { (response, error) in
    guard error == nil else {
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
 **createAiGenerateListingRequest** | **CreateAiGenerateListingRequest** |  | 

### Return type

**CreateAiMagicListingResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createAiHelp**
```swift
    open class func createAiHelp(createAiHelpRequest: CreateAiHelpRequest, completion: @escaping (_ data: CreateAiHelpResponse?, _ error: Error?) -> Void)
```

In-app help Q&A grounded in supplied docs.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createAiHelpRequest = CreateAiHelpRequest(question: "question_example", context: [CreateAiHelpRequestContext(title: "title_example", slug: "slug_example", body: "body_example")], model: "model_example") // CreateAiHelpRequest | 

// In-app help Q&A grounded in supplied docs.
AIAPI.createAiHelp(createAiHelpRequest: createAiHelpRequest) { (response, error) in
    guard error == nil else {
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
 **createAiHelpRequest** | **CreateAiHelpRequest** |  | 

### Return type

**CreateAiHelpResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createAiKey**
```swift
    open class func createAiKey(createAiKeyRequest: CreateAiKeyRequest? = nil, completion: @escaping (_ data: CreateAiKeyResponse?, _ error: Error?) -> Void)
```

Connect an AI provider key to the store, with scopes and priority.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createAiKeyRequest = CreateAiKeyRequest(provider: "provider_example", apiKey: "apiKey_example", label: "label_example", customConfig: UpdateAiKeyRequestCustomConfig(baseUrl: "baseUrl_example", textModel: "textModel_example", visionModel: "visionModel_example", supportsVision: false, supportsJsonMode: false), grants: [CreateAiKeyResponseKeyGrants(scope: "scope_example", priority: 123, model: "model_example")], test: false) // CreateAiKeyRequest |  (optional)

// Connect an AI provider key to the store, with scopes and priority.
AIAPI.createAiKey(createAiKeyRequest: createAiKeyRequest) { (response, error) in
    guard error == nil else {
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
 **createAiKeyRequest** | **CreateAiKeyRequest** |  | [optional] 

### Return type

**CreateAiKeyResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createAiKeyTest**
```swift
    open class func createAiKeyTest(createAiKeyTestRequest: CreateAiKeyTestRequest? = nil, completion: @escaping (_ data: CreateAiKeyTestResponse?, _ error: Error?) -> Void)
```

Test an AI provider key before saving it.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createAiKeyTestRequest = CreateAiKeyTestRequest(provider: "provider_example", apiKey: "apiKey_example", customConfig: UpdateAiKeyRequestCustomConfig(baseUrl: "baseUrl_example", textModel: "textModel_example", visionModel: "visionModel_example", supportsVision: false, supportsJsonMode: false)) // CreateAiKeyTestRequest |  (optional)

// Test an AI provider key before saving it.
AIAPI.createAiKeyTest(createAiKeyTestRequest: createAiKeyTestRequest) { (response, error) in
    guard error == nil else {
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
 **createAiKeyTestRequest** | **CreateAiKeyTestRequest** |  | [optional] 

### Return type

**CreateAiKeyTestResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createAiKeyTestById**
```swift
    open class func createAiKeyTestById(id: String, completion: @escaping (_ data: CreateAiKeyTestResponse?, _ error: Error?) -> Void)
```

Re-test a saved AI key.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Re-test a saved AI key.
AIAPI.createAiKeyTestById(id: id) { (response, error) in
    guard error == nil else {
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

**CreateAiKeyTestResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createAiMagicListing**
```swift
    open class func createAiMagicListing(createAiMagicListingRequest: CreateAiMagicListingRequest, completion: @escaping (_ data: CreateAiMagicListingResponse?, _ error: Error?) -> Void)
```

Generate full listing fields from base64 photos.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createAiMagicListingRequest = CreateAiMagicListingRequest(imagesBase64: ["imagesBase64_example"], brandHint: "brandHint_example", conditionHint: "conditionHint_example") // CreateAiMagicListingRequest | 

// Generate full listing fields from base64 photos.
AIAPI.createAiMagicListing(createAiMagicListingRequest: createAiMagicListingRequest) { (response, error) in
    guard error == nil else {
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
 **createAiMagicListingRequest** | **CreateAiMagicListingRequest** |  | 

### Return type

**CreateAiMagicListingResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createAiTestKey**
```swift
    open class func createAiTestKey(updateAiKeyRequest: UpdateAiKeyRequest, completion: @escaping (_ data: CreateAiTestKeyResponse?, _ error: Error?) -> Void)
```

Live-ping a candidate BYO-key.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let updateAiKeyRequest = UpdateAiKeyRequest(apiKey: "apiKey_example", provider: "provider_example", customConfig: UpdateAiKeyRequestCustomConfig(baseUrl: "baseUrl_example", textModel: "textModel_example", visionModel: "visionModel_example", supportsVision: false, supportsJsonMode: false)) // UpdateAiKeyRequest | 

// Live-ping a candidate BYO-key.
AIAPI.createAiTestKey(updateAiKeyRequest: updateAiKeyRequest) { (response, error) in
    guard error == nil else {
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
 **updateAiKeyRequest** | **UpdateAiKeyRequest** |  | 

### Return type

**CreateAiTestKeyResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createListingAiImage**
```swift
    open class func createListingAiImage(createListingAiImageRequest: CreateListingAiImageRequest? = nil, completion: @escaping (_ data: CreateListingAiImageResponse?, _ error: Error?) -> Void)
```

Generate a listing photo with the caller's own image-provider key; the result is marked AI-generated.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createListingAiImageRequest = CreateListingAiImageRequest(listingId: "listingId_example", title: "title_example", brand: "brand_example", model: "model_example", color: "TODO", material: "material_example", size: "size_example", condition: "condition_example", category: "category_example", description: "description_example", style: "style_example", extra: "extra_example", referenceImageUrl: "referenceImageUrl_example", prompt: "prompt_example") // CreateListingAiImageRequest |  (optional)

// Generate a listing photo with the caller's own image-provider key; the result is marked AI-generated.
AIAPI.createListingAiImage(createListingAiImageRequest: createListingAiImageRequest) { (response, error) in
    guard error == nil else {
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
 **createListingAiImageRequest** | **CreateListingAiImageRequest** |  | [optional] 

### Return type

**CreateListingAiImageResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createListingAiImagePrompt**
```swift
    open class func createListingAiImagePrompt(createListingAiImagePromptRequest: CreateListingAiImagePromptRequest? = nil, completion: @escaping (_ data: CreateListingAiImagePromptResponse?, _ error: Error?) -> Void)
```

Build the AI product-photo prompt for a listing (no image is generated).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createListingAiImagePromptRequest = CreateListingAiImagePromptRequest(listingId: "listingId_example", title: "title_example", brand: "brand_example", model: "model_example", color: "TODO", material: "material_example", size: "size_example", condition: "condition_example", category: "category_example", description: "description_example", style: "style_example", extra: "extra_example", referenceImageUrl: "referenceImageUrl_example") // CreateListingAiImagePromptRequest |  (optional)

// Build the AI product-photo prompt for a listing (no image is generated).
AIAPI.createListingAiImagePrompt(createListingAiImagePromptRequest: createListingAiImagePromptRequest) { (response, error) in
    guard error == nil else {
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
 **createListingAiImagePromptRequest** | **CreateListingAiImagePromptRequest** |  | [optional] 

### Return type

**CreateListingAiImagePromptResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deleteAiKey**
```swift
    open class func deleteAiKey(provider: Provider_deleteAiKey? = nil, completion: @escaping (_ data: SuccessResponse?, _ error: Error?) -> Void)
```

Remove the store's BYO-key for a provider.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let provider = "provider_example" // String |  (optional)

// Remove the store's BYO-key for a provider.
AIAPI.deleteAiKey(provider: provider) { (response, error) in
    guard error == nil else {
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
 **provider** | **String** |  | [optional] 

### Return type

**SuccessResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deleteAiKeyById**
```swift
    open class func deleteAiKeyById(id: String, completion: @escaping (_ data: SuccessResponse?, _ error: Error?) -> Void)
```

Disconnect an AI provider key.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Disconnect an AI provider key.
AIAPI.deleteAiKeyById(id: id) { (response, error) in
    guard error == nil else {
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

# **getAiKey**
```swift
    open class func getAiKey(completion: @escaping (_ data: GetAiKeyResponse?, _ error: Error?) -> Void)
```

The store's AI provider keys with their scopes and priority (never the key).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// The store's AI provider keys with their scopes and priority (never the key).
AIAPI.getAiKey() { (response, error) in
    guard error == nil else {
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

**GetAiKeyResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getAiKeyResolution**
```swift
    open class func getAiKeyResolution(completion: @escaping (_ data: GetAiKeyResolutionResponse?, _ error: Error?) -> Void)
```

Which key runs each AI feature (store providers, your personal key, Crossly credits) and its calls in the last 30 days.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Which key runs each AI feature (store providers, your personal key, Crossly credits) and its calls in the last 30 days.
AIAPI.getAiKeyResolution() { (response, error) in
    guard error == nil else {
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

**GetAiKeyResolutionResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getAiProvider**
```swift
    open class func getAiProvider(completion: @escaping (_ data: GetAiProviderResponse?, _ error: Error?) -> Void)
```

Static catalog of supported AI providers.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Static catalog of supported AI providers.
AIAPI.getAiProvider() { (response, error) in
    guard error == nil else {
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

**GetAiProviderResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getAiRouting**
```swift
    open class func getAiRouting(completion: @escaping (_ data: GetAiRoutingResponse?, _ error: Error?) -> Void)
```

Which AI provider serves each feature of the store, in order, and whether it is on.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Which AI provider serves each feature of the store, in order, and whether it is on.
AIAPI.getAiRouting() { (response, error) in
    guard error == nil else {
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

**GetAiRoutingResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getAiStatus**
```swift
    open class func getAiStatus(completion: @escaping (_ data: GetAiStatusResponse?, _ error: Error?) -> Void)
```

BYO-key state for the calling user.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// BYO-key state for the calling user.
AIAPI.getAiStatus() { (response, error) in
    guard error == nil else {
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

**GetAiStatusResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateAiImageConfig**
```swift
    open class func updateAiImageConfig(updateAiImageConfigRequest: UpdateAiImageConfigRequest? = nil, completion: @escaping (_ data: UpdateAiImageConfigResponse?, _ error: Error?) -> Void)
```

Choose the AI image provider/model, independently of the text provider.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let updateAiImageConfigRequest = UpdateAiImageConfigRequest(provider: "provider_example", model: "model_example") // UpdateAiImageConfigRequest |  (optional)

// Choose the AI image provider/model, independently of the text provider.
AIAPI.updateAiImageConfig(updateAiImageConfigRequest: updateAiImageConfigRequest) { (response, error) in
    guard error == nil else {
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
 **updateAiImageConfigRequest** | **UpdateAiImageConfigRequest** |  | [optional] 

### Return type

**UpdateAiImageConfigResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateAiKey**
```swift
    open class func updateAiKey(updateAiKeyRequest: UpdateAiKeyRequest, completion: @escaping (_ data: SuccessResponse?, _ error: Error?) -> Void)
```

Save a BYO-key for an AI provider on the store and make it the store's default.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let updateAiKeyRequest = UpdateAiKeyRequest(apiKey: "apiKey_example", provider: "provider_example", customConfig: UpdateAiKeyRequestCustomConfig(baseUrl: "baseUrl_example", textModel: "textModel_example", visionModel: "visionModel_example", supportsVision: false, supportsJsonMode: false)) // UpdateAiKeyRequest | 

// Save a BYO-key for an AI provider on the store and make it the store's default.
AIAPI.updateAiKey(updateAiKeyRequest: updateAiKeyRequest) { (response, error) in
    guard error == nil else {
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
 **updateAiKeyRequest** | **UpdateAiKeyRequest** |  | 

### Return type

**SuccessResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateAiKeyById**
```swift
    open class func updateAiKeyById(id: String, updateAiKeyByIdRequest: UpdateAiKeyByIdRequest? = nil, completion: @escaping (_ data: CreateAiKeyResponse?, _ error: Error?) -> Void)
```

Edit an AI key: replace it, rename it, or change its scopes, priority and models.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let updateAiKeyByIdRequest = UpdateAiKeyByIdRequest(apiKey: "apiKey_example", label: "label_example", customConfig: UpdateAiKeyRequestCustomConfig(baseUrl: "baseUrl_example", textModel: "textModel_example", visionModel: "visionModel_example", supportsVision: false, supportsJsonMode: false), grants: [CreateAiKeyResponseKeyGrants(scope: "scope_example", priority: 123, model: "model_example")]) // UpdateAiKeyByIdRequest |  (optional)

// Edit an AI key: replace it, rename it, or change its scopes, priority and models.
AIAPI.updateAiKeyById(id: id, updateAiKeyByIdRequest: updateAiKeyByIdRequest) { (response, error) in
    guard error == nil else {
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
 **updateAiKeyByIdRequest** | **UpdateAiKeyByIdRequest** |  | [optional] 

### Return type

**CreateAiKeyResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateAiRouting**
```swift
    open class func updateAiRouting(scope: String, updateAiRoutingRequest: UpdateAiRoutingRequest? = nil, completion: @escaping (_ data: UpdateAiRoutingResponse?, _ error: Error?) -> Void)
```

Set one AI feature's provider chain, model or on/off.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let scope = "scope_example" // String | 
let updateAiRoutingRequest = UpdateAiRoutingRequest(chain: [UpdateAiRoutingRequestChain(keyId: "keyId_example", model: "model_example")], enabled: false, model: "model_example") // UpdateAiRoutingRequest |  (optional)

// Set one AI feature's provider chain, model or on/off.
AIAPI.updateAiRouting(scope: scope, updateAiRoutingRequest: updateAiRoutingRequest) { (response, error) in
    guard error == nil else {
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
 **scope** | **String** |  | 
 **updateAiRoutingRequest** | **UpdateAiRoutingRequest** |  | [optional] 

### Return type

**UpdateAiRoutingResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

