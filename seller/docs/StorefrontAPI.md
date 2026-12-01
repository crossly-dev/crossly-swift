# StorefrontAPI

All URIs are relative to *https://crossly.net/api*

Method | HTTP request | Description
------------- | ------------- | -------------
[**createStorefrontConsignmentConsignor**](StorefrontAPI.md#createstorefrontconsignmentconsignor) | **POST** /v1/storefront/consignment/consignors | Add a consignor and their first agreement (the store’s default terms unless &#x60;agreement&#x60; is sent). A Stripe Connect payout method needs their &#x60;stripeAccountId&#x60;.
[**createStorefrontConsignmentConsignorAgreement**](StorefrontAPI.md#createstorefrontconsignmentconsignoragreement) | **POST** /v1/storefront/consignment/consignors/{id}/agreements | A new agreement for a consignor (new terms, or their signature: &#x60;signed&#x60; + &#x60;signatureName&#x60;). Items taken in from now on use it; items already in keep the split they came in on.
[**createStorefrontConsignmentConsignorItem**](StorefrontAPI.md#createstorefrontconsignmentconsignoritem) | **POST** /v1/storefront/consignment/consignors/{id}/items | Make one of your inventory items this consignor’s, on their current agreement (its sales then book their share as cost of goods).
[**createStorefrontConsignmentConsignorPayout**](StorefrontAPI.md#createstorefrontconsignmentconsignorpayout) | **POST** /v1/storefront/consignment/consignors/{id}/payouts | Mark money paid to a consignor (&#x60;amountCents&#x60;, at most what is owed). &#x60;method&#x60; manual (default) or stripe_connect_transfer with the &#x60;stripeTransferId&#x60; you made.
[**createStorefrontConsignmentIntakeAccept**](StorefrontAPI.md#createstorefrontconsignmentintakeaccept) | **POST** /v1/storefront/consignment/intakes/{id}/accept | Accept a lot into inventory: one item per &#x60;items&#x60; entry (else &#x60;itemCount&#x60; items from the description), for &#x60;consignorId&#x60; or a new consignor from the sender. Items with photos get a Magic List AI draft (&#x60;magicDraft&#x60;, default true); nothing is published.
[**createStorefrontConsignmentIntakeDecline**](StorefrontAPI.md#createstorefrontconsignmentintakedecline) | **POST** /v1/storefront/consignment/intakes/{id}/decline | Decline a lot, with an optional &#x60;reason&#x60;.
[**createStorefrontConsignmentItemResolve**](StorefrontAPI.md#createstorefrontconsignmentitemresolve) | **POST** /v1/storefront/consignment/items/{id}/resolve | Settle a consigned item (by inventory item id): returned or donated (archives it), bought_out (you buy it at the floor price: their share is owed), reduced or extended (due again in 30 days).
[**createStorefrontHighlight**](StorefrontAPI.md#createstorefronthighlight) | **POST** /v1/storefront/highlights | Create a highlight: title (up to 24 characters), optional coverUrl, and optional storyIds (your live or archived stories) to save into it. Up to 50 per store.
[**createStorefrontHighlightItem**](StorefrontAPI.md#createstorefronthighlightitem) | **POST** /v1/storefront/highlights/{id}/items | Save stories into a highlight (appended in the order given). Each is copied, so it stays after the story expires. A story already in the highlight is skipped.
[**createStorefrontProfileSuggestShelve**](StorefrontAPI.md#createstorefrontprofilesuggestshelve) | **POST** /v1/storefront/profile/suggest-shelves | Profile shelves proposed from your top tags and categories (not saved).
[**createStorefrontReviewImport**](StorefrontAPI.md#createstorefrontreviewimport) | **POST** /v1/storefront/reviews/import | Copy new feedback from eBay and Etsy now (or just &#x60;platform&#x60;). Each result says how many were added and updated, or why it did not run (not connected, already running).
[**createStorefrontReviewReply**](StorefrontAPI.md#createstorefrontreviewreply) | **POST** /v1/storefront/reviews/{id}/reply | Reply to a review in public (2-1000 characters). A Crossly buyer is told about your first reply; posting again edits it. A reply to imported feedback shows on Crossly only.
[**createStorefrontReviewSuggestReply**](StorefrontAPI.md#createstorefrontreviewsuggestreply) | **POST** /v1/storefront/reviews/{id}/suggest-reply | Up to three AI drafts of a reply to a review, on your store’s AI routing (scope review-reply). Nothing is posted.
[**createStorefrontSection**](StorefrontAPI.md#createstorefrontsection) | **POST** /v1/storefront/sections | Add a section at the bottom: kind hero | listings | collections | about | policies | social | announcement | faq (default listings), with its config.
[**createStorefrontSitePost**](StorefrontAPI.md#createstorefrontsitepost) | **POST** /v1/storefront/site/posts | Create a Journal post as a draft: {slug?, content?: {title, excerpt, coverImageUrl, tags, seo, sections}}. The slug comes from the title when omitted.
[**createStorefrontSitePostPublish**](StorefrontAPI.md#createstorefrontsitepostpublish) | **POST** /v1/storefront/site/posts/{id}/publish | Publish a Journal post: its draft goes live at /journal/:slug, in the RSS feed and the sitemap.
[**createStorefrontSitePostUnpublish**](StorefrontAPI.md#createstorefrontsitepostunpublish) | **POST** /v1/storefront/site/posts/{id}/unpublish | Take a Journal post down (its draft is kept).
[**createStorefrontSitePreview**](StorefrontAPI.md#createstorefrontsitepreview) | **POST** /v1/storefront/site/preview | Resolve an unsaved design page like the live site would: every section with its listings and extras (preview: true).
[**createStorefrontSitePublish**](StorefrontAPI.md#createstorefrontsitepublish) | **POST** /v1/storefront/site/publish | Publish the draft: it becomes the live site and a publish version is kept (the last 30 versions are kept).
[**createStorefrontSiteResolve**](StorefrontAPI.md#createstorefrontsiteresolve) | **POST** /v1/storefront/site/resolve | The live listings a ListingSource (manual, tags, category, smart rule or all) selects from your store, and how many match.
[**createStorefrontSiteStarter**](StorefrontAPI.md#createstorefrontsitestarter) | **POST** /v1/storefront/site/starter | Replace the draft with a starter site (vintage, sneakers, streetwear, collectibles, boutique, home, minimal, drop, general). The current draft is kept as a version first.
[**createStorefrontSiteSuggest**](StorefrontAPI.md#createstorefrontsitesuggest) | **POST** /v1/storefront/site/suggest | Auto-build: website sections proposed from your top tags and categories (not saved).
[**createStorefrontSiteVersionRestore**](StorefrontAPI.md#createstorefrontsiteversionrestore) | **POST** /v1/storefront/site/versions/{id}/restore | Copy a saved version into the draft (the current draft is kept as a version first). Publish to make it live.
[**createStorefrontTradeSitePublish**](StorefrontAPI.md#createstorefronttradesitepublish) | **POST** /v1/storefront/trade-site/publish | Publish the trade site draft (a version is kept).
[**createStorefrontTradeSiteResolve**](StorefrontAPI.md#createstorefronttradesiteresolve) | **POST** /v1/storefront/trade-site/resolve | The listings a ListingSource selects on your trade site: only items in your active wholesale catalogs (narrowed further by source.catalogIds), and how many match.
[**createStorefrontTradeSiteStarter**](StorefrontAPI.md#createstorefronttradesitestarter) | **POST** /v1/storefront/trade-site/starter | Replace the trade site draft with a trade starter (trade_classic, trade_line_sheet, trade_brand_house, trade_apply_first). The current draft is kept as a version first.
[**createStorefrontTradeSiteSuggest**](StorefrontAPI.md#createstorefronttradesitesuggest) | **POST** /v1/storefront/trade-site/suggest | Trade Auto-build: trade site sections proposed from your wholesale catalogs (a spotlight, a rail per catalog, terms, apply banner). Not saved.
[**deleteStorefrontHighlight**](StorefrontAPI.md#deletestorefronthighlight) | **DELETE** /v1/storefront/highlights/{id} | Delete a highlight and its saved stories. The original stories are unaffected.
[**deleteStorefrontHighlightItem**](StorefrontAPI.md#deletestorefronthighlightitem) | **DELETE** /v1/storefront/highlights/{id}/items/{itemId} | Remove one saved story from a highlight.
[**deleteStorefrontSection**](StorefrontAPI.md#deletestorefrontsection) | **DELETE** /v1/storefront/sections/{id} | Remove a section. Listings on a removed shelf stay live.
[**deleteStorefrontSitePost**](StorefrontAPI.md#deletestorefrontsitepost) | **DELETE** /v1/storefront/site/posts/{id} | Delete a Journal post.
[**getStorefront**](StorefrontAPI.md#getstorefront) | **GET** /v1/storefront | Your storefront design: banner, logo, tagline, bio, theme, SEO title and description, social links, and whether it is published.
[**getStorefrontConsignmentConsignor**](StorefrontAPI.md#getstorefrontconsignmentconsignor) | **GET** /v1/storefront/consignment/consignors/{id} | One consignor: their agreements (newest &#x3D; current), items (active, sold, ended, with share and due date) and payouts.
[**getStorefrontConsignmentConsignorStatement**](StorefrontAPI.md#getstorefrontconsignmentconsignorstatement) | **GET** /v1/storefront/consignment/consignors/{id}/statement | A consignor’s statement for &#x60;month&#x60; (YYYY-MM): opening owed, the month’s sales (gross and their share), buyouts and payouts, closing owed.
[**getStorefrontConsignmentNeedsYou**](StorefrontAPI.md#getstorefrontconsignmentneedsyou) | **GET** /v1/storefront/consignment/needs-you | What waits on you: intakes to review and consigned items unsold past their agreement’s duration (each with the action the agreement names).
[**getStorefrontConsignmentSetting**](StorefrontAPI.md#getstorefrontconsignmentsetting) | **GET** /v1/storefront/consignment/settings | Your store’s consignment settings: whether the public Consign with us page takes lots, whether the shop profile shows its block, the intro, and the default terms (consignor split in basis points, floor price, days kept, what happens when unsold).
[**getStorefrontMerch**](StorefrontAPI.md#getstorefrontmerch) | **GET** /v1/storefront/merch | Your store&#39;s live listings by tag, category, condition and brand, with the price range: what product sources can select.
[**getStorefrontProfile**](StorefrontAPI.md#getstorefrontprofile) | **GET** /v1/storefront/profile | Your shop profile (the Crossly Shop page): banner, logo, tagline, bio, accent, announcement, shelves, blocks and All items options.
[**getStorefrontReviewSummary**](StorefrontAPI.md#getstorefrontreviewsummary) | **GET** /v1/storefront/reviews/summary | The store’s rating across every source (average, count, per source) and, for eBay and Etsy, whether the store can import their feedback, how many reviews were copied and when.
[**getStorefrontShipping**](StorefrontAPI.md#getstorefrontshipping) | **GET** /v1/storefront/shipping | Your Crossly shipping policy (domestic and international services, which countries you ship to) and the default ship-from address of the store named by X-Storefront-Id (else your default store).
[**getStorefrontSite**](StorefrontAPI.md#getstorefrontsite) | **GET** /v1/storefront/site | Your store website: the draft design, what is live, when each changed, whether the site is switched on, and its custom domain.
[**getStorefrontSitePost**](StorefrontAPI.md#getstorefrontsitepost) | **GET** /v1/storefront/site/posts/{id} | One Journal post: its draft, what is live, status and dates.
[**getStorefrontTradeSite**](StorefrontAPI.md#getstorefronttradesite) | **GET** /v1/storefront/trade-site | Your store&#39;s trade (wholesale) site at /site/:slug/trade: the draft, what is live, whether it is on and its gating (public | prices_private | approved_only).
[**listStorefrontConsignmentConsignors**](StorefrontAPI.md#liststorefrontconsignmentconsignors) | **GET** /v1/storefront/consignment/consignors | Your consignors with items, sold and owed (cents). Filters: &#x60;q&#x60; (name, email, phone), &#x60;status&#x60; (active | archived | all), &#x60;owed&#x60; (owed | all), &#x60;page&#x60;, &#x60;pageSize&#x60; (≤ 100).
[**listStorefrontConsignmentIntakes**](StorefrontAPI.md#liststorefrontconsignmentintakes) | **GET** /v1/storefront/consignment/intakes | Lots sent through your public Consign with us page. &#x60;status&#x60; pending (default) | accepted | declined | all, &#x60;page&#x60;, &#x60;pageSize&#x60;.
[**listStorefrontHighlights**](StorefrontAPI.md#liststorefronthighlights) | **GET** /v1/storefront/highlights | Your store’s story highlights in display order, each with its saved stories (media, overlays, product tie-in, when posted). Empty highlights included.
[**listStorefrontReviews**](StorefrontAPI.md#liststorefrontreviews) | **GET** /v1/storefront/reviews | Your store’s reviews, Crossly and imported (eBay, Etsy), newest first. Filters: &#x60;q&#x60; (text or item), &#x60;source&#x60; (crossly | ebay | etsy | all), &#x60;rating&#x60; (1-5 | all), &#x60;reply&#x60; (needs | replied | all), &#x60;visibility&#x60; (shown | hidden | featured | all), &#x60;sort&#x60; (newest | oldest | lowest | highest), &#x60;page&#x60;, &#x60;pageSize&#x60; (≤ 100).
[**listStorefrontSections**](StorefrontAPI.md#liststorefrontsections) | **GET** /v1/storefront/sections | Your storefront sections in display order: kind, title, visible, config, and listing ids for listings shelves.
[**listStorefrontSitePosts**](StorefrontAPI.md#liststorefrontsiteposts) | **GET** /v1/storefront/site/posts | Your website&#39;s Journal posts (drafts and published), newest change first.
[**listStorefrontSiteVersions**](StorefrontAPI.md#liststorefrontsiteversions) | **GET** /v1/storefront/site/versions | Saved versions of the website, newest first (publish, restore and template points; up to 30).
[**listStorefrontStoryArchive**](StorefrontAPI.md#liststorefrontstoryarchive) | **GET** /v1/storefront/stories/archive | Your stories, live and expired, newest first: what can be saved to a highlight. Paginated: pass before &#x3D; meta.nextCursor of the previous page.
[**updateStorefront**](StorefrontAPI.md#updatestorefront) | **PUT** /v1/storefront | Update your storefront design. Omitted fields are unchanged, null clears. published&#x3D;false keeps the design as a draft and buyers see the standard storefront.
[**updateStorefrontConsignmentConsignor**](StorefrontAPI.md#updatestorefrontconsignmentconsignor) | **PATCH** /v1/storefront/consignment/consignors/{id} | Change a consignor’s contact, payout method, notes or default split, or archive them (&#x60;archived: true&#x60;).
[**updateStorefrontConsignmentSetting**](StorefrontAPI.md#updatestorefrontconsignmentsetting) | **PATCH** /v1/storefront/consignment/settings | Change the consignment settings: &#x60;accepting&#x60;, &#x60;showOnProfile&#x60;, &#x60;intro&#x60;, &#x60;terms&#x60; { splitBps, minPriceCents, durationDays, unsoldAction }.
[**updateStorefrontHighlight**](StorefrontAPI.md#updatestorefronthighlight) | **PATCH** /v1/storefront/highlights/{id} | Rename a highlight or change its cover (coverUrl null &#x3D; use the first story).
[**updateStorefrontHighlightItemOrder**](StorefrontAPI.md#updatestorefronthighlightitemorder) | **PUT** /v1/storefront/highlights/{id}/items/order | Set the order of a highlight’s saved stories: every item id, first to last.
[**updateStorefrontHighlightOrder**](StorefrontAPI.md#updatestorefronthighlightorder) | **PUT** /v1/storefront/highlights/order | Set the highlight order in one call: every highlight id, first to last.
[**updateStorefrontProfile**](StorefrontAPI.md#updatestorefrontprofile) | **PUT** /v1/storefront/profile | Replace your shop profile (a complete ShopProfile). Saved straight away.
[**updateStorefrontReview**](StorefrontAPI.md#updatestorefrontreview) | **PATCH** /v1/storefront/reviews/{id} | Take a review off your showcase (&#x60;hidden&#x60;) or pin it to its front (&#x60;featured&#x60;). Hiding never removes a review from your public list or your rating.
[**updateStorefrontSection**](StorefrontAPI.md#updatestorefrontsection) | **PATCH** /v1/storefront/sections/{id} | Rename, show/hide, refill (listings shelves) or reconfigure a section.
[**updateStorefrontSectionReorder**](StorefrontAPI.md#updatestorefrontsectionreorder) | **PUT** /v1/storefront/sections/reorder | Set the section order in one atomic call: every section id, top to bottom.
[**updateStorefrontShipping**](StorefrontAPI.md#updatestorefrontshipping) | **PUT** /v1/storefront/shipping | Set your shipping policy (international.enabled, shipsTo worldwide or ISO codes, excludes) and/or the default ship-from address of the store named by X-Storefront-Id, else your default store (any country; 422 for a sanctioned origin).
[**updateStorefrontSiteDraft**](StorefrontAPI.md#updatestorefrontsitedraft) | **PUT** /v1/storefront/site/draft | Save the website draft (a complete SiteDesign). Validated strictly (a bad field is a 400 naming its path) and sanitized; buyers see nothing until you publish.
[**updateStorefrontSiteEnabled**](StorefrontAPI.md#updatestorefrontsiteenabled) | **PUT** /v1/storefront/site/enabled | Switch the website on or off. On requires a publish first; off makes /site/:slug 404 and the custom domain show the shop profile.
[**updateStorefrontSitePost**](StorefrontAPI.md#updatestorefrontsitepost) | **PUT** /v1/storefront/site/posts/{id} | Save a Journal post&#39;s draft (complete content) and/or change its slug. Validated strictly and sanitized; buyers see nothing until you publish.
[**updateStorefrontTradeSiteDraft**](StorefrontAPI.md#updatestorefronttradesitedraft) | **PUT** /v1/storefront/trade-site/draft | Save the trade site draft (a complete SiteDesign; trade sections included). Validated strictly and sanitized.
[**updateStorefrontTradeSiteEnabled**](StorefrontAPI.md#updatestorefronttradesiteenabled) | **PUT** /v1/storefront/trade-site/enabled | Switch the trade site on (needs a publish first) or off.
[**updateStorefrontTradeSiteGating**](StorefrontAPI.md#updatestorefronttradesitegating) | **PUT** /v1/storefront/trade-site/gating | Who sees the trade site: public (everyone, with prices), prices_private (everyone, prices for approved buyers) or approved_only (approved buyers; others get the apply page).


# **createStorefrontConsignmentConsignor**
```swift
    open class func createStorefrontConsignmentConsignor(createStorefrontConsignmentConsignorRequest: CreateStorefrontConsignmentConsignorRequest? = nil, completion: @escaping (_ data: CreateStorefrontConsignmentConsignorResponse?, _ error: Error?) -> Void)
```

Add a consignor and their first agreement (the store’s default terms unless `agreement` is sent). A Stripe Connect payout method needs their `stripeAccountId`.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createStorefrontConsignmentConsignorRequest = CreateStorefrontConsignmentConsignorRequest(name: "name_example", email: "email_example", phone: "phone_example", payoutMethod: "payoutMethod_example", stripeAccountId: "stripeAccountId_example", notes: "notes_example", agreement: CreateStorefrontConsignmentConsignorAgreementRequest(terms: CreateStorefrontConsignmentConsignorAgreementRequestTerms(splitBps: 123, minPriceCents: 123, durationDays: 123, unsoldAction: "unsoldAction_example"), signatureName: "signatureName_example", signed: false)) // CreateStorefrontConsignmentConsignorRequest |  (optional)

// Add a consignor and their first agreement (the store’s default terms unless `agreement` is sent). A Stripe Connect payout method needs their `stripeAccountId`.
StorefrontAPI.createStorefrontConsignmentConsignor(createStorefrontConsignmentConsignorRequest: createStorefrontConsignmentConsignorRequest) { (response, error) in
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
 **createStorefrontConsignmentConsignorRequest** | **CreateStorefrontConsignmentConsignorRequest** |  | [optional] 

### Return type

**CreateStorefrontConsignmentConsignorResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createStorefrontConsignmentConsignorAgreement**
```swift
    open class func createStorefrontConsignmentConsignorAgreement(id: String, createStorefrontConsignmentConsignorAgreementRequest: CreateStorefrontConsignmentConsignorAgreementRequest? = nil, completion: @escaping (_ data: CreateStorefrontConsignmentConsignorAgreementResponse?, _ error: Error?) -> Void)
```

A new agreement for a consignor (new terms, or their signature: `signed` + `signatureName`). Items taken in from now on use it; items already in keep the split they came in on.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let createStorefrontConsignmentConsignorAgreementRequest = CreateStorefrontConsignmentConsignorAgreementRequest(terms: CreateStorefrontConsignmentConsignorAgreementRequestTerms(splitBps: 123, minPriceCents: 123, durationDays: 123, unsoldAction: "unsoldAction_example"), signatureName: "signatureName_example", signed: false) // CreateStorefrontConsignmentConsignorAgreementRequest |  (optional)

// A new agreement for a consignor (new terms, or their signature: `signed` + `signatureName`). Items taken in from now on use it; items already in keep the split they came in on.
StorefrontAPI.createStorefrontConsignmentConsignorAgreement(id: id, createStorefrontConsignmentConsignorAgreementRequest: createStorefrontConsignmentConsignorAgreementRequest) { (response, error) in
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
 **createStorefrontConsignmentConsignorAgreementRequest** | **CreateStorefrontConsignmentConsignorAgreementRequest** |  | [optional] 

### Return type

**CreateStorefrontConsignmentConsignorAgreementResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createStorefrontConsignmentConsignorItem**
```swift
    open class func createStorefrontConsignmentConsignorItem(id: String, listVaultMarketSupplyDeclaredValuesItem: ListVaultMarketSupplyDeclaredValuesItem? = nil, completion: @escaping (_ data: DeleteLiveClipResponse?, _ error: Error?) -> Void)
```

Make one of your inventory items this consignor’s, on their current agreement (its sales then book their share as cost of goods).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let listVaultMarketSupplyDeclaredValuesItem = ListVaultMarketSupplyDeclaredValuesItem(inventoryItemId: "inventoryItemId_example") // ListVaultMarketSupplyDeclaredValuesItem |  (optional)

// Make one of your inventory items this consignor’s, on their current agreement (its sales then book their share as cost of goods).
StorefrontAPI.createStorefrontConsignmentConsignorItem(id: id, listVaultMarketSupplyDeclaredValuesItem: listVaultMarketSupplyDeclaredValuesItem) { (response, error) in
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
 **listVaultMarketSupplyDeclaredValuesItem** | **ListVaultMarketSupplyDeclaredValuesItem** |  | [optional] 

### Return type

**DeleteLiveClipResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createStorefrontConsignmentConsignorPayout**
```swift
    open class func createStorefrontConsignmentConsignorPayout(id: String, createStorefrontConsignmentConsignorPayoutRequest: CreateStorefrontConsignmentConsignorPayoutRequest? = nil, completion: @escaping (_ data: CreateStorefrontConsignmentConsignorPayoutResponse?, _ error: Error?) -> Void)
```

Mark money paid to a consignor (`amountCents`, at most what is owed). `method` manual (default) or stripe_connect_transfer with the `stripeTransferId` you made.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let createStorefrontConsignmentConsignorPayoutRequest = CreateStorefrontConsignmentConsignorPayoutRequest(amountCents: 123, method: "method_example", stripeTransferId: "stripeTransferId_example", note: "note_example", paidAt: "paidAt_example") // CreateStorefrontConsignmentConsignorPayoutRequest |  (optional)

// Mark money paid to a consignor (`amountCents`, at most what is owed). `method` manual (default) or stripe_connect_transfer with the `stripeTransferId` you made.
StorefrontAPI.createStorefrontConsignmentConsignorPayout(id: id, createStorefrontConsignmentConsignorPayoutRequest: createStorefrontConsignmentConsignorPayoutRequest) { (response, error) in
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
 **createStorefrontConsignmentConsignorPayoutRequest** | **CreateStorefrontConsignmentConsignorPayoutRequest** |  | [optional] 

### Return type

**CreateStorefrontConsignmentConsignorPayoutResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createStorefrontConsignmentIntakeAccept**
```swift
    open class func createStorefrontConsignmentIntakeAccept(id: String, createStorefrontConsignmentIntakeAcceptRequest: CreateStorefrontConsignmentIntakeAcceptRequest? = nil, completion: @escaping (_ data: CreateStorefrontConsignmentIntakeAcceptResponse?, _ error: Error?) -> Void)
```

Accept a lot into inventory: one item per `items` entry (else `itemCount` items from the description), for `consignorId` or a new consignor from the sender. Items with photos get a Magic List AI draft (`magicDraft`, default true); nothing is published.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let createStorefrontConsignmentIntakeAcceptRequest = CreateStorefrontConsignmentIntakeAcceptRequest(consignorId: "consignorId_example", items: [CreateStorefrontConsignmentIntakeAcceptRequestItems(title: "title_example", photos: ["photos_example"])], magicDraft: false) // CreateStorefrontConsignmentIntakeAcceptRequest |  (optional)

// Accept a lot into inventory: one item per `items` entry (else `itemCount` items from the description), for `consignorId` or a new consignor from the sender. Items with photos get a Magic List AI draft (`magicDraft`, default true); nothing is published.
StorefrontAPI.createStorefrontConsignmentIntakeAccept(id: id, createStorefrontConsignmentIntakeAcceptRequest: createStorefrontConsignmentIntakeAcceptRequest) { (response, error) in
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
 **createStorefrontConsignmentIntakeAcceptRequest** | **CreateStorefrontConsignmentIntakeAcceptRequest** |  | [optional] 

### Return type

**CreateStorefrontConsignmentIntakeAcceptResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createStorefrontConsignmentIntakeDecline**
```swift
    open class func createStorefrontConsignmentIntakeDecline(id: String, createStorefrontConsignmentIntakeDeclineRequest: CreateStorefrontConsignmentIntakeDeclineRequest? = nil, completion: @escaping (_ data: CreateStorefrontConsignmentIntakeDeclineResponse?, _ error: Error?) -> Void)
```

Decline a lot, with an optional `reason`.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let createStorefrontConsignmentIntakeDeclineRequest = CreateStorefrontConsignmentIntakeDeclineRequest(reason: "reason_example") // CreateStorefrontConsignmentIntakeDeclineRequest |  (optional)

// Decline a lot, with an optional `reason`.
StorefrontAPI.createStorefrontConsignmentIntakeDecline(id: id, createStorefrontConsignmentIntakeDeclineRequest: createStorefrontConsignmentIntakeDeclineRequest) { (response, error) in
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
 **createStorefrontConsignmentIntakeDeclineRequest** | **CreateStorefrontConsignmentIntakeDeclineRequest** |  | [optional] 

### Return type

**CreateStorefrontConsignmentIntakeDeclineResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createStorefrontConsignmentItemResolve**
```swift
    open class func createStorefrontConsignmentItemResolve(id: String, createStorefrontConsignmentItemResolveRequest: CreateStorefrontConsignmentItemResolveRequest? = nil, completion: @escaping (_ data: CreateStorefrontConsignmentItemResolveResponse?, _ error: Error?) -> Void)
```

Settle a consigned item (by inventory item id): returned or donated (archives it), bought_out (you buy it at the floor price: their share is owed), reduced or extended (due again in 30 days).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let createStorefrontConsignmentItemResolveRequest = CreateStorefrontConsignmentItemResolveRequest(resolution: "resolution_example") // CreateStorefrontConsignmentItemResolveRequest |  (optional)

// Settle a consigned item (by inventory item id): returned or donated (archives it), bought_out (you buy it at the floor price: their share is owed), reduced or extended (due again in 30 days).
StorefrontAPI.createStorefrontConsignmentItemResolve(id: id, createStorefrontConsignmentItemResolveRequest: createStorefrontConsignmentItemResolveRequest) { (response, error) in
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
 **createStorefrontConsignmentItemResolveRequest** | **CreateStorefrontConsignmentItemResolveRequest** |  | [optional] 

### Return type

**CreateStorefrontConsignmentItemResolveResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createStorefrontHighlight**
```swift
    open class func createStorefrontHighlight(createStorefrontHighlightRequest: CreateStorefrontHighlightRequest? = nil, completion: @escaping (_ data: CreateStorefrontHighlightResponse?, _ error: Error?) -> Void)
```

Create a highlight: title (up to 24 characters), optional coverUrl, and optional storyIds (your live or archived stories) to save into it. Up to 50 per store.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createStorefrontHighlightRequest = CreateStorefrontHighlightRequest(title: "title_example", coverUrl: "coverUrl_example", storyIds: ["storyIds_example"]) // CreateStorefrontHighlightRequest |  (optional)

// Create a highlight: title (up to 24 characters), optional coverUrl, and optional storyIds (your live or archived stories) to save into it. Up to 50 per store.
StorefrontAPI.createStorefrontHighlight(createStorefrontHighlightRequest: createStorefrontHighlightRequest) { (response, error) in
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
 **createStorefrontHighlightRequest** | **CreateStorefrontHighlightRequest** |  | [optional] 

### Return type

**CreateStorefrontHighlightResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createStorefrontHighlightItem**
```swift
    open class func createStorefrontHighlightItem(id: String, createStorefrontHighlightItemRequest: CreateStorefrontHighlightItemRequest? = nil, completion: @escaping (_ data: StorefrontHighlightResponse?, _ error: Error?) -> Void)
```

Save stories into a highlight (appended in the order given). Each is copied, so it stays after the story expires. A story already in the highlight is skipped.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let createStorefrontHighlightItemRequest = CreateStorefrontHighlightItemRequest(storyIds: ["storyIds_example"]) // CreateStorefrontHighlightItemRequest |  (optional)

// Save stories into a highlight (appended in the order given). Each is copied, so it stays after the story expires. A story already in the highlight is skipped.
StorefrontAPI.createStorefrontHighlightItem(id: id, createStorefrontHighlightItemRequest: createStorefrontHighlightItemRequest) { (response, error) in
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
 **createStorefrontHighlightItemRequest** | **CreateStorefrontHighlightItemRequest** |  | [optional] 

### Return type

**StorefrontHighlightResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createStorefrontProfileSuggestShelve**
```swift
    open class func createStorefrontProfileSuggestShelve(completion: @escaping (_ data: CreateStorefrontProfileSuggestShelveResponse?, _ error: Error?) -> Void)
```

Profile shelves proposed from your top tags and categories (not saved).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Profile shelves proposed from your top tags and categories (not saved).
StorefrontAPI.createStorefrontProfileSuggestShelve() { (response, error) in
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

**CreateStorefrontProfileSuggestShelveResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createStorefrontReviewImport**
```swift
    open class func createStorefrontReviewImport(createStorefrontReviewImportRequest: CreateStorefrontReviewImportRequest? = nil, completion: @escaping (_ data: CreateStorefrontReviewImportResponse?, _ error: Error?) -> Void)
```

Copy new feedback from eBay and Etsy now (or just `platform`). Each result says how many were added and updated, or why it did not run (not connected, already running).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createStorefrontReviewImportRequest = CreateStorefrontReviewImportRequest(platform: "platform_example") // CreateStorefrontReviewImportRequest |  (optional)

// Copy new feedback from eBay and Etsy now (or just `platform`). Each result says how many were added and updated, or why it did not run (not connected, already running).
StorefrontAPI.createStorefrontReviewImport(createStorefrontReviewImportRequest: createStorefrontReviewImportRequest) { (response, error) in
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
 **createStorefrontReviewImportRequest** | **CreateStorefrontReviewImportRequest** |  | [optional] 

### Return type

**CreateStorefrontReviewImportResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createStorefrontReviewReply**
```swift
    open class func createStorefrontReviewReply(id: String, bodyRequest: BodyRequest? = nil, completion: @escaping (_ data: UpdateStorefrontReviewResponse?, _ error: Error?) -> Void)
```

Reply to a review in public (2-1000 characters). A Crossly buyer is told about your first reply; posting again edits it. A reply to imported feedback shows on Crossly only.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let bodyRequest = BodyRequest(body: "body_example") // BodyRequest |  (optional)

// Reply to a review in public (2-1000 characters). A Crossly buyer is told about your first reply; posting again edits it. A reply to imported feedback shows on Crossly only.
StorefrontAPI.createStorefrontReviewReply(id: id, bodyRequest: bodyRequest) { (response, error) in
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
 **bodyRequest** | **BodyRequest** |  | [optional] 

### Return type

**UpdateStorefrontReviewResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createStorefrontReviewSuggestReply**
```swift
    open class func createStorefrontReviewSuggestReply(id: String, createStorefrontReviewSuggestReplyRequest: CreateStorefrontReviewSuggestReplyRequest? = nil, completion: @escaping (_ data: CreateStorefrontReviewSuggestReplyResponse?, _ error: Error?) -> Void)
```

Up to three AI drafts of a reply to a review, on your store’s AI routing (scope review-reply). Nothing is posted.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let createStorefrontReviewSuggestReplyRequest = CreateStorefrontReviewSuggestReplyRequest(tone: "tone_example") // CreateStorefrontReviewSuggestReplyRequest |  (optional)

// Up to three AI drafts of a reply to a review, on your store’s AI routing (scope review-reply). Nothing is posted.
StorefrontAPI.createStorefrontReviewSuggestReply(id: id, createStorefrontReviewSuggestReplyRequest: createStorefrontReviewSuggestReplyRequest) { (response, error) in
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
 **createStorefrontReviewSuggestReplyRequest** | **CreateStorefrontReviewSuggestReplyRequest** |  | [optional] 

### Return type

**CreateStorefrontReviewSuggestReplyResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createStorefrontSection**
```swift
    open class func createStorefrontSection(createStorefrontSectionRequest: CreateStorefrontSectionRequest? = nil, completion: @escaping (_ data: StorefrontSectionResponse?, _ error: Error?) -> Void)
```

Add a section at the bottom: kind hero | listings | collections | about | policies | social | announcement | faq (default listings), with its config.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createStorefrontSectionRequest = CreateStorefrontSectionRequest(kind: "kind_example", title: "title_example", listingIds: ["listingIds_example"], config: "TODO", visible: false) // CreateStorefrontSectionRequest |  (optional)

// Add a section at the bottom: kind hero | listings | collections | about | policies | social | announcement | faq (default listings), with its config.
StorefrontAPI.createStorefrontSection(createStorefrontSectionRequest: createStorefrontSectionRequest) { (response, error) in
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
 **createStorefrontSectionRequest** | **CreateStorefrontSectionRequest** |  | [optional] 

### Return type

**StorefrontSectionResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createStorefrontSitePost**
```swift
    open class func createStorefrontSitePost(createStorefrontSitePostRequest: CreateStorefrontSitePostRequest? = nil, completion: @escaping (_ data: StorefrontSitePostResponse?, _ error: Error?) -> Void)
```

Create a Journal post as a draft: {slug?, content?: {title, excerpt, coverImageUrl, tags, seo, sections}}. The slug comes from the title when omitted.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createStorefrontSitePostRequest = CreateStorefrontSitePostRequest(slug: "slug_example", content: "TODO") // CreateStorefrontSitePostRequest |  (optional)

// Create a Journal post as a draft: {slug?, content?: {title, excerpt, coverImageUrl, tags, seo, sections}}. The slug comes from the title when omitted.
StorefrontAPI.createStorefrontSitePost(createStorefrontSitePostRequest: createStorefrontSitePostRequest) { (response, error) in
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
 **createStorefrontSitePostRequest** | **CreateStorefrontSitePostRequest** |  | [optional] 

### Return type

**StorefrontSitePostResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createStorefrontSitePostPublish**
```swift
    open class func createStorefrontSitePostPublish(id: String, completion: @escaping (_ data: StorefrontSitePostResponse?, _ error: Error?) -> Void)
```

Publish a Journal post: its draft goes live at /journal/:slug, in the RSS feed and the sitemap.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Publish a Journal post: its draft goes live at /journal/:slug, in the RSS feed and the sitemap.
StorefrontAPI.createStorefrontSitePostPublish(id: id) { (response, error) in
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

**StorefrontSitePostResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createStorefrontSitePostUnpublish**
```swift
    open class func createStorefrontSitePostUnpublish(id: String, completion: @escaping (_ data: StorefrontSitePostResponse?, _ error: Error?) -> Void)
```

Take a Journal post down (its draft is kept).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Take a Journal post down (its draft is kept).
StorefrontAPI.createStorefrontSitePostUnpublish(id: id) { (response, error) in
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

**StorefrontSitePostResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createStorefrontSitePreview**
```swift
    open class func createStorefrontSitePreview(completion: @escaping (_ data: CreateStorefrontSitePreviewResponse?, _ error: Error?) -> Void)
```

Resolve an unsaved design page like the live site would: every section with its listings and extras (preview: true).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Resolve an unsaved design page like the live site would: every section with its listings and extras (preview: true).
StorefrontAPI.createStorefrontSitePreview() { (response, error) in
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

**CreateStorefrontSitePreviewResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createStorefrontSitePublish**
```swift
    open class func createStorefrontSitePublish(completion: @escaping (_ data: StorefrontResponse2?, _ error: Error?) -> Void)
```

Publish the draft: it becomes the live site and a publish version is kept (the last 30 versions are kept).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Publish the draft: it becomes the live site and a publish version is kept (the last 30 versions are kept).
StorefrontAPI.createStorefrontSitePublish() { (response, error) in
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

**StorefrontResponse2**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createStorefrontSiteResolve**
```swift
    open class func createStorefrontSiteResolve(completion: @escaping (_ data: CreateStorefrontSiteResolveResponse?, _ error: Error?) -> Void)
```

The live listings a ListingSource (manual, tags, category, smart rule or all) selects from your store, and how many match.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// The live listings a ListingSource (manual, tags, category, smart rule or all) selects from your store, and how many match.
StorefrontAPI.createStorefrontSiteResolve() { (response, error) in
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

**CreateStorefrontSiteResolveResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createStorefrontSiteStarter**
```swift
    open class func createStorefrontSiteStarter(completion: @escaping (_ data: StorefrontResponse2?, _ error: Error?) -> Void)
```

Replace the draft with a starter site (vintage, sneakers, streetwear, collectibles, boutique, home, minimal, drop, general). The current draft is kept as a version first.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Replace the draft with a starter site (vintage, sneakers, streetwear, collectibles, boutique, home, minimal, drop, general). The current draft is kept as a version first.
StorefrontAPI.createStorefrontSiteStarter() { (response, error) in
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

**StorefrontResponse2**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createStorefrontSiteSuggest**
```swift
    open class func createStorefrontSiteSuggest(completion: @escaping (_ data: CreateStorefrontSiteSuggestResponse?, _ error: Error?) -> Void)
```

Auto-build: website sections proposed from your top tags and categories (not saved).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Auto-build: website sections proposed from your top tags and categories (not saved).
StorefrontAPI.createStorefrontSiteSuggest() { (response, error) in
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

**CreateStorefrontSiteSuggestResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createStorefrontSiteVersionRestore**
```swift
    open class func createStorefrontSiteVersionRestore(id: String, completion: @escaping (_ data: StorefrontResponse3?, _ error: Error?) -> Void)
```

Copy a saved version into the draft (the current draft is kept as a version first). Publish to make it live.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Copy a saved version into the draft (the current draft is kept as a version first). Publish to make it live.
StorefrontAPI.createStorefrontSiteVersionRestore(id: id) { (response, error) in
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

**StorefrontResponse3**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createStorefrontTradeSitePublish**
```swift
    open class func createStorefrontTradeSitePublish(createStorefrontTradeSitePublishRequest: CreateStorefrontTradeSitePublishRequest? = nil, completion: @escaping (_ data: StorefrontResponse2?, _ error: Error?) -> Void)
```

Publish the trade site draft (a version is kept).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createStorefrontTradeSitePublishRequest = CreateStorefrontTradeSitePublishRequest(label: "label_example") // CreateStorefrontTradeSitePublishRequest |  (optional)

// Publish the trade site draft (a version is kept).
StorefrontAPI.createStorefrontTradeSitePublish(createStorefrontTradeSitePublishRequest: createStorefrontTradeSitePublishRequest) { (response, error) in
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
 **createStorefrontTradeSitePublishRequest** | **CreateStorefrontTradeSitePublishRequest** |  | [optional] 

### Return type

**StorefrontResponse2**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createStorefrontTradeSiteResolve**
```swift
    open class func createStorefrontTradeSiteResolve(createStorefrontTradeSiteResolveRequest: CreateStorefrontTradeSiteResolveRequest? = nil, completion: @escaping (_ data: CreateStorefrontSiteResolveResponse?, _ error: Error?) -> Void)
```

The listings a ListingSource selects on your trade site: only items in your active wholesale catalogs (narrowed further by source.catalogIds), and how many match.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createStorefrontTradeSiteResolveRequest = CreateStorefrontTradeSiteResolveRequest(source: "TODO") // CreateStorefrontTradeSiteResolveRequest |  (optional)

// The listings a ListingSource selects on your trade site: only items in your active wholesale catalogs (narrowed further by source.catalogIds), and how many match.
StorefrontAPI.createStorefrontTradeSiteResolve(createStorefrontTradeSiteResolveRequest: createStorefrontTradeSiteResolveRequest) { (response, error) in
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
 **createStorefrontTradeSiteResolveRequest** | **CreateStorefrontTradeSiteResolveRequest** |  | [optional] 

### Return type

**CreateStorefrontSiteResolveResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createStorefrontTradeSiteStarter**
```swift
    open class func createStorefrontTradeSiteStarter(createStorefrontTradeSiteStarterRequest: CreateStorefrontTradeSiteStarterRequest? = nil, completion: @escaping (_ data: StorefrontResponse2?, _ error: Error?) -> Void)
```

Replace the trade site draft with a trade starter (trade_classic, trade_line_sheet, trade_brand_house, trade_apply_first). The current draft is kept as a version first.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createStorefrontTradeSiteStarterRequest = CreateStorefrontTradeSiteStarterRequest(starterId: "starterId_example") // CreateStorefrontTradeSiteStarterRequest |  (optional)

// Replace the trade site draft with a trade starter (trade_classic, trade_line_sheet, trade_brand_house, trade_apply_first). The current draft is kept as a version first.
StorefrontAPI.createStorefrontTradeSiteStarter(createStorefrontTradeSiteStarterRequest: createStorefrontTradeSiteStarterRequest) { (response, error) in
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
 **createStorefrontTradeSiteStarterRequest** | **CreateStorefrontTradeSiteStarterRequest** |  | [optional] 

### Return type

**StorefrontResponse2**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createStorefrontTradeSiteSuggest**
```swift
    open class func createStorefrontTradeSiteSuggest(completion: @escaping (_ data: CreateStorefrontSiteSuggestResponse?, _ error: Error?) -> Void)
```

Trade Auto-build: trade site sections proposed from your wholesale catalogs (a spotlight, a rail per catalog, terms, apply banner). Not saved.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Trade Auto-build: trade site sections proposed from your wholesale catalogs (a spotlight, a rail per catalog, terms, apply banner). Not saved.
StorefrontAPI.createStorefrontTradeSiteSuggest() { (response, error) in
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

**CreateStorefrontSiteSuggestResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deleteStorefrontHighlight**
```swift
    open class func deleteStorefrontHighlight(id: String, completion: @escaping (_ data: DeleteStoryResponse?, _ error: Error?) -> Void)
```

Delete a highlight and its saved stories. The original stories are unaffected.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Delete a highlight and its saved stories. The original stories are unaffected.
StorefrontAPI.deleteStorefrontHighlight(id: id) { (response, error) in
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

# **deleteStorefrontHighlightItem**
```swift
    open class func deleteStorefrontHighlightItem(id: String, itemId: String, completion: @escaping (_ data: StorefrontHighlightResponse?, _ error: Error?) -> Void)
```

Remove one saved story from a highlight.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let itemId = "itemId_example" // String | 

// Remove one saved story from a highlight.
StorefrontAPI.deleteStorefrontHighlightItem(id: id, itemId: itemId) { (response, error) in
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
 **itemId** | **String** |  | 

### Return type

**StorefrontHighlightResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deleteStorefrontSection**
```swift
    open class func deleteStorefrontSection(id: String, completion: @escaping (_ data: DeleteLiveClipResponse?, _ error: Error?) -> Void)
```

Remove a section. Listings on a removed shelf stay live.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Remove a section. Listings on a removed shelf stay live.
StorefrontAPI.deleteStorefrontSection(id: id) { (response, error) in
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

**DeleteLiveClipResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deleteStorefrontSitePost**
```swift
    open class func deleteStorefrontSitePost(id: String, completion: @escaping (_ data: DeleteLiveClipResponse?, _ error: Error?) -> Void)
```

Delete a Journal post.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Delete a Journal post.
StorefrontAPI.deleteStorefrontSitePost(id: id) { (response, error) in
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

**DeleteLiveClipResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getStorefront**
```swift
    open class func getStorefront(completion: @escaping (_ data: GetStorefrontResponse?, _ error: Error?) -> Void)
```

Your storefront design: banner, logo, tagline, bio, theme, SEO title and description, social links, and whether it is published.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Your storefront design: banner, logo, tagline, bio, theme, SEO title and description, social links, and whether it is published.
StorefrontAPI.getStorefront() { (response, error) in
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

**GetStorefrontResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getStorefrontConsignmentConsignor**
```swift
    open class func getStorefrontConsignmentConsignor(id: String, completion: @escaping (_ data: GetStorefrontConsignmentConsignorResponse?, _ error: Error?) -> Void)
```

One consignor: their agreements (newest = current), items (active, sold, ended, with share and due date) and payouts.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// One consignor: their agreements (newest = current), items (active, sold, ended, with share and due date) and payouts.
StorefrontAPI.getStorefrontConsignmentConsignor(id: id) { (response, error) in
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

**GetStorefrontConsignmentConsignorResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getStorefrontConsignmentConsignorStatement**
```swift
    open class func getStorefrontConsignmentConsignorStatement(id: String, month: String, completion: @escaping (_ data: GetStorefrontConsignmentConsignorStatementResponse?, _ error: Error?) -> Void)
```

A consignor’s statement for `month` (YYYY-MM): opening owed, the month’s sales (gross and their share), buyouts and payouts, closing owed.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let month = "month_example" // String | 

// A consignor’s statement for `month` (YYYY-MM): opening owed, the month’s sales (gross and their share), buyouts and payouts, closing owed.
StorefrontAPI.getStorefrontConsignmentConsignorStatement(id: id, month: month) { (response, error) in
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
 **month** | **String** |  | 

### Return type

**GetStorefrontConsignmentConsignorStatementResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getStorefrontConsignmentNeedsYou**
```swift
    open class func getStorefrontConsignmentNeedsYou(limit: Double? = nil, completion: @escaping (_ data: GetStorefrontConsignmentNeedsYouResponse?, _ error: Error?) -> Void)
```

What waits on you: intakes to review and consigned items unsold past their agreement’s duration (each with the action the agreement names).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let limit = 987 // Double |  (optional)

// What waits on you: intakes to review and consigned items unsold past their agreement’s duration (each with the action the agreement names).
StorefrontAPI.getStorefrontConsignmentNeedsYou(limit: limit) { (response, error) in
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
 **limit** | **Double** |  | [optional] 

### Return type

**GetStorefrontConsignmentNeedsYouResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getStorefrontConsignmentSetting**
```swift
    open class func getStorefrontConsignmentSetting(completion: @escaping (_ data: GetStorefrontConsignmentSettingResponse?, _ error: Error?) -> Void)
```

Your store’s consignment settings: whether the public Consign with us page takes lots, whether the shop profile shows its block, the intro, and the default terms (consignor split in basis points, floor price, days kept, what happens when unsold).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Your store’s consignment settings: whether the public Consign with us page takes lots, whether the shop profile shows its block, the intro, and the default terms (consignor split in basis points, floor price, days kept, what happens when unsold).
StorefrontAPI.getStorefrontConsignmentSetting() { (response, error) in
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

**GetStorefrontConsignmentSettingResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getStorefrontMerch**
```swift
    open class func getStorefrontMerch(completion: @escaping (_ data: GetStorefrontMerchResponse?, _ error: Error?) -> Void)
```

Your store's live listings by tag, category, condition and brand, with the price range: what product sources can select.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Your store's live listings by tag, category, condition and brand, with the price range: what product sources can select.
StorefrontAPI.getStorefrontMerch() { (response, error) in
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

**GetStorefrontMerchResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getStorefrontProfile**
```swift
    open class func getStorefrontProfile(completion: @escaping (_ data: GetStorefrontProfileResponse?, _ error: Error?) -> Void)
```

Your shop profile (the Crossly Shop page): banner, logo, tagline, bio, accent, announcement, shelves, blocks and All items options.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Your shop profile (the Crossly Shop page): banner, logo, tagline, bio, accent, announcement, shelves, blocks and All items options.
StorefrontAPI.getStorefrontProfile() { (response, error) in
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

**GetStorefrontProfileResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getStorefrontReviewSummary**
```swift
    open class func getStorefrontReviewSummary(completion: @escaping (_ data: GetStorefrontReviewSummaryResponse?, _ error: Error?) -> Void)
```

The store’s rating across every source (average, count, per source) and, for eBay and Etsy, whether the store can import their feedback, how many reviews were copied and when.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// The store’s rating across every source (average, count, per source) and, for eBay and Etsy, whether the store can import their feedback, how many reviews were copied and when.
StorefrontAPI.getStorefrontReviewSummary() { (response, error) in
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

**GetStorefrontReviewSummaryResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getStorefrontShipping**
```swift
    open class func getStorefrontShipping(completion: @escaping (_ data: GetStorefrontShippingResponse?, _ error: Error?) -> Void)
```

Your Crossly shipping policy (domestic and international services, which countries you ship to) and the default ship-from address of the store named by X-Storefront-Id (else your default store).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Your Crossly shipping policy (domestic and international services, which countries you ship to) and the default ship-from address of the store named by X-Storefront-Id (else your default store).
StorefrontAPI.getStorefrontShipping() { (response, error) in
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

**GetStorefrontShippingResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getStorefrontSite**
```swift
    open class func getStorefrontSite(completion: @escaping (_ data: StorefrontResponse3?, _ error: Error?) -> Void)
```

Your store website: the draft design, what is live, when each changed, whether the site is switched on, and its custom domain.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Your store website: the draft design, what is live, when each changed, whether the site is switched on, and its custom domain.
StorefrontAPI.getStorefrontSite() { (response, error) in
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

**StorefrontResponse3**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getStorefrontSitePost**
```swift
    open class func getStorefrontSitePost(id: String, completion: @escaping (_ data: StorefrontSitePostResponse?, _ error: Error?) -> Void)
```

One Journal post: its draft, what is live, status and dates.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// One Journal post: its draft, what is live, status and dates.
StorefrontAPI.getStorefrontSitePost(id: id) { (response, error) in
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

**StorefrontSitePostResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getStorefrontTradeSite**
```swift
    open class func getStorefrontTradeSite(completion: @escaping (_ data: StorefrontResponse3?, _ error: Error?) -> Void)
```

Your store's trade (wholesale) site at /site/:slug/trade: the draft, what is live, whether it is on and its gating (public | prices_private | approved_only).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Your store's trade (wholesale) site at /site/:slug/trade: the draft, what is live, whether it is on and its gating (public | prices_private | approved_only).
StorefrontAPI.getStorefrontTradeSite() { (response, error) in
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

**StorefrontResponse3**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listStorefrontConsignmentConsignors**
```swift
    open class func listStorefrontConsignmentConsignors(q: String? = nil, status: Status_listStorefrontConsignmentConsignors? = nil, owed: Owed_listStorefrontConsignmentConsignors? = nil, page: Double? = nil, pageSize: Double? = nil, completion: @escaping (_ data: ListStorefrontConsignmentConsignorsResponse?, _ error: Error?) -> Void)
```

Your consignors with items, sold and owed (cents). Filters: `q` (name, email, phone), `status` (active | archived | all), `owed` (owed | all), `page`, `pageSize` (≤ 100).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let q = "q_example" // String |  (optional)
let status = "status_example" // String |  (optional)
let owed = "owed_example" // String | owed = something is owed to them right now. (optional)
let page = 987 // Double |  (optional)
let pageSize = 987 // Double |  (optional)

// Your consignors with items, sold and owed (cents). Filters: `q` (name, email, phone), `status` (active | archived | all), `owed` (owed | all), `page`, `pageSize` (≤ 100).
StorefrontAPI.listStorefrontConsignmentConsignors(q: q, status: status, owed: owed, page: page, pageSize: pageSize) { (response, error) in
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
 **owed** | **String** | owed &#x3D; something is owed to them right now. | [optional] 
 **page** | **Double** |  | [optional] 
 **pageSize** | **Double** |  | [optional] 

### Return type

**ListStorefrontConsignmentConsignorsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listStorefrontConsignmentIntakes**
```swift
    open class func listStorefrontConsignmentIntakes(status: Status_listStorefrontConsignmentIntakes? = nil, page: Double? = nil, pageSize: Double? = nil, completion: @escaping (_ data: ListStorefrontConsignmentIntakesResponse?, _ error: Error?) -> Void)
```

Lots sent through your public Consign with us page. `status` pending (default) | accepted | declined | all, `page`, `pageSize`.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let status = "status_example" // String |  (optional)
let page = 987 // Double |  (optional)
let pageSize = 987 // Double |  (optional)

// Lots sent through your public Consign with us page. `status` pending (default) | accepted | declined | all, `page`, `pageSize`.
StorefrontAPI.listStorefrontConsignmentIntakes(status: status, page: page, pageSize: pageSize) { (response, error) in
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
 **status** | **String** |  | [optional] 
 **page** | **Double** |  | [optional] 
 **pageSize** | **Double** |  | [optional] 

### Return type

**ListStorefrontConsignmentIntakesResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listStorefrontHighlights**
```swift
    open class func listStorefrontHighlights(completion: @escaping (_ data: ListStorefrontHighlightsResponse?, _ error: Error?) -> Void)
```

Your store’s story highlights in display order, each with its saved stories (media, overlays, product tie-in, when posted). Empty highlights included.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Your store’s story highlights in display order, each with its saved stories (media, overlays, product tie-in, when posted). Empty highlights included.
StorefrontAPI.listStorefrontHighlights() { (response, error) in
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

**ListStorefrontHighlightsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listStorefrontReviews**
```swift
    open class func listStorefrontReviews(q: String? = nil, source: Source_listStorefrontReviews? = nil, rating: Rating_listStorefrontReviews? = nil, reply: Reply_listStorefrontReviews? = nil, visibility: Visibility_listStorefrontReviews? = nil, sort: Sort_listStorefrontReviews? = nil, page: Double? = nil, pageSize: Double? = nil, completion: @escaping (_ data: ListStorefrontReviewsResponse?, _ error: Error?) -> Void)
```

Your store’s reviews, Crossly and imported (eBay, Etsy), newest first. Filters: `q` (text or item), `source` (crossly | ebay | etsy | all), `rating` (1-5 | all), `reply` (needs | replied | all), `visibility` (shown | hidden | featured | all), `sort` (newest | oldest | lowest | highest), `page`, `pageSize` (≤ 100).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let q = "q_example" // String |  (optional)
let source = "source_example" // String | REVIEW_SOURCES, or all. (optional)
let rating = "rating_example" // String |  (optional)
let reply = "reply_example" // String | needs = no reply yet; replied = has one. (optional)
let visibility = "visibility_example" // String | shown = on the showcase; hidden = taken off it; featured = pinned. (optional)
let sort = "sort_example" // String |  (optional)
let page = 987 // Double |  (optional)
let pageSize = 987 // Double |  (optional)

// Your store’s reviews, Crossly and imported (eBay, Etsy), newest first. Filters: `q` (text or item), `source` (crossly | ebay | etsy | all), `rating` (1-5 | all), `reply` (needs | replied | all), `visibility` (shown | hidden | featured | all), `sort` (newest | oldest | lowest | highest), `page`, `pageSize` (≤ 100).
StorefrontAPI.listStorefrontReviews(q: q, source: source, rating: rating, reply: reply, visibility: visibility, sort: sort, page: page, pageSize: pageSize) { (response, error) in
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
 **source** | **String** | REVIEW_SOURCES, or all. | [optional] 
 **rating** | **String** |  | [optional] 
 **reply** | **String** | needs &#x3D; no reply yet; replied &#x3D; has one. | [optional] 
 **visibility** | **String** | shown &#x3D; on the showcase; hidden &#x3D; taken off it; featured &#x3D; pinned. | [optional] 
 **sort** | **String** |  | [optional] 
 **page** | **Double** |  | [optional] 
 **pageSize** | **Double** |  | [optional] 

### Return type

**ListStorefrontReviewsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listStorefrontSections**
```swift
    open class func listStorefrontSections(completion: @escaping (_ data: StorefrontResponse4?, _ error: Error?) -> Void)
```

Your storefront sections in display order: kind, title, visible, config, and listing ids for listings shelves.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Your storefront sections in display order: kind, title, visible, config, and listing ids for listings shelves.
StorefrontAPI.listStorefrontSections() { (response, error) in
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

**StorefrontResponse4**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listStorefrontSitePosts**
```swift
    open class func listStorefrontSitePosts(completion: @escaping (_ data: ListStorefrontSitePostsResponse?, _ error: Error?) -> Void)
```

Your website's Journal posts (drafts and published), newest change first.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Your website's Journal posts (drafts and published), newest change first.
StorefrontAPI.listStorefrontSitePosts() { (response, error) in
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

**ListStorefrontSitePostsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listStorefrontSiteVersions**
```swift
    open class func listStorefrontSiteVersions(completion: @escaping (_ data: ListStorefrontSiteVersionsResponse?, _ error: Error?) -> Void)
```

Saved versions of the website, newest first (publish, restore and template points; up to 30).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Saved versions of the website, newest first (publish, restore and template points; up to 30).
StorefrontAPI.listStorefrontSiteVersions() { (response, error) in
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

**ListStorefrontSiteVersionsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listStorefrontStoryArchive**
```swift
    open class func listStorefrontStoryArchive(before: String? = nil, limit: Double? = nil, completion: @escaping (_ data: ListStorefrontStoryArchiveResponse?, _ error: Error?) -> Void)
```

Your stories, live and expired, newest first: what can be saved to a highlight. Paginated: pass before = meta.nextCursor of the previous page.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let before = "before_example" // String |  (optional)
let limit = 987 // Double |  (optional)

// Your stories, live and expired, newest first: what can be saved to a highlight. Paginated: pass before = meta.nextCursor of the previous page.
StorefrontAPI.listStorefrontStoryArchive(before: before, limit: limit) { (response, error) in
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
 **before** | **String** |  | [optional] 
 **limit** | **Double** |  | [optional] 

### Return type

**ListStorefrontStoryArchiveResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateStorefront**
```swift
    open class func updateStorefront(updateStorefrontRequest: UpdateStorefrontRequest? = nil, completion: @escaping (_ data: GetStorefrontResponse?, _ error: Error?) -> Void)
```

Update your storefront design. Omitted fields are unchanged, null clears. published=false keeps the design as a draft and buyers see the standard storefront.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let updateStorefrontRequest = UpdateStorefrontRequest(bannerImageUrl: "bannerImageUrl_example", logoImageUrl: "logoImageUrl_example", tagline: "tagline_example", bio: "bio_example", theme: UpdateStorefrontRequestTheme(primaryColor: "primaryColor_example", accentColor: "accentColor_example", backgroundColor: "backgroundColor_example", textColor: "textColor_example", font: "font_example", density: "density_example", buttonStyle: "buttonStyle_example"), seoTitle: "seoTitle_example", seoDescription: "seoDescription_example", socialLinks: GetStorefrontResponseDataSocialLinks(facebook: "facebook_example", website: "website_example", x: "x_example", instagram: "instagram_example", tiktok: "tiktok_example", youtube: "youtube_example", pinterest: "pinterest_example"), published: false) // UpdateStorefrontRequest |  (optional)

// Update your storefront design. Omitted fields are unchanged, null clears. published=false keeps the design as a draft and buyers see the standard storefront.
StorefrontAPI.updateStorefront(updateStorefrontRequest: updateStorefrontRequest) { (response, error) in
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
 **updateStorefrontRequest** | **UpdateStorefrontRequest** |  | [optional] 

### Return type

**GetStorefrontResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateStorefrontConsignmentConsignor**
```swift
    open class func updateStorefrontConsignmentConsignor(id: String, updateStorefrontConsignmentConsignorRequest: UpdateStorefrontConsignmentConsignorRequest? = nil, completion: @escaping (_ data: CreateStorefrontConsignmentConsignorResponse?, _ error: Error?) -> Void)
```

Change a consignor’s contact, payout method, notes or default split, or archive them (`archived: true`).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let updateStorefrontConsignmentConsignorRequest = UpdateStorefrontConsignmentConsignorRequest(name: "name_example", email: "email_example", notes: "notes_example", phone: "phone_example", payoutMethod: "payoutMethod_example", stripeAccountId: "stripeAccountId_example", defaultSplitBps: 123, archived: false) // UpdateStorefrontConsignmentConsignorRequest |  (optional)

// Change a consignor’s contact, payout method, notes or default split, or archive them (`archived: true`).
StorefrontAPI.updateStorefrontConsignmentConsignor(id: id, updateStorefrontConsignmentConsignorRequest: updateStorefrontConsignmentConsignorRequest) { (response, error) in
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
 **updateStorefrontConsignmentConsignorRequest** | **UpdateStorefrontConsignmentConsignorRequest** |  | [optional] 

### Return type

**CreateStorefrontConsignmentConsignorResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateStorefrontConsignmentSetting**
```swift
    open class func updateStorefrontConsignmentSetting(updateStorefrontConsignmentSettingRequest: UpdateStorefrontConsignmentSettingRequest? = nil, completion: @escaping (_ data: GetStorefrontConsignmentSettingResponse?, _ error: Error?) -> Void)
```

Change the consignment settings: `accepting`, `showOnProfile`, `intro`, `terms` { splitBps, minPriceCents, durationDays, unsoldAction }.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let updateStorefrontConsignmentSettingRequest = UpdateStorefrontConsignmentSettingRequest(accepting: false, showOnProfile: false, intro: "intro_example", terms: CreateStorefrontConsignmentConsignorAgreementRequestTerms(splitBps: 123, minPriceCents: 123, durationDays: 123, unsoldAction: "unsoldAction_example")) // UpdateStorefrontConsignmentSettingRequest |  (optional)

// Change the consignment settings: `accepting`, `showOnProfile`, `intro`, `terms` { splitBps, minPriceCents, durationDays, unsoldAction }.
StorefrontAPI.updateStorefrontConsignmentSetting(updateStorefrontConsignmentSettingRequest: updateStorefrontConsignmentSettingRequest) { (response, error) in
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
 **updateStorefrontConsignmentSettingRequest** | **UpdateStorefrontConsignmentSettingRequest** |  | [optional] 

### Return type

**GetStorefrontConsignmentSettingResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateStorefrontHighlight**
```swift
    open class func updateStorefrontHighlight(id: String, updateStorefrontHighlightRequest: UpdateStorefrontHighlightRequest? = nil, completion: @escaping (_ data: StorefrontHighlightResponse?, _ error: Error?) -> Void)
```

Rename a highlight or change its cover (coverUrl null = use the first story).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let updateStorefrontHighlightRequest = UpdateStorefrontHighlightRequest(title: "title_example", coverUrl: "coverUrl_example") // UpdateStorefrontHighlightRequest |  (optional)

// Rename a highlight or change its cover (coverUrl null = use the first story).
StorefrontAPI.updateStorefrontHighlight(id: id, updateStorefrontHighlightRequest: updateStorefrontHighlightRequest) { (response, error) in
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
 **updateStorefrontHighlightRequest** | **UpdateStorefrontHighlightRequest** |  | [optional] 

### Return type

**StorefrontHighlightResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateStorefrontHighlightItemOrder**
```swift
    open class func updateStorefrontHighlightItemOrder(id: String, createSaleBulkDeleteRequest: CreateSaleBulkDeleteRequest? = nil, completion: @escaping (_ data: StorefrontHighlightResponse?, _ error: Error?) -> Void)
```

Set the order of a highlight’s saved stories: every item id, first to last.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let createSaleBulkDeleteRequest = CreateSaleBulkDeleteRequest(ids: ["ids_example"]) // CreateSaleBulkDeleteRequest |  (optional)

// Set the order of a highlight’s saved stories: every item id, first to last.
StorefrontAPI.updateStorefrontHighlightItemOrder(id: id, createSaleBulkDeleteRequest: createSaleBulkDeleteRequest) { (response, error) in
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
 **createSaleBulkDeleteRequest** | **CreateSaleBulkDeleteRequest** |  | [optional] 

### Return type

**StorefrontHighlightResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateStorefrontHighlightOrder**
```swift
    open class func updateStorefrontHighlightOrder(createSaleBulkDeleteRequest: CreateSaleBulkDeleteRequest? = nil, completion: @escaping (_ data: ListStorefrontHighlightsResponse?, _ error: Error?) -> Void)
```

Set the highlight order in one call: every highlight id, first to last.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createSaleBulkDeleteRequest = CreateSaleBulkDeleteRequest(ids: ["ids_example"]) // CreateSaleBulkDeleteRequest |  (optional)

// Set the highlight order in one call: every highlight id, first to last.
StorefrontAPI.updateStorefrontHighlightOrder(createSaleBulkDeleteRequest: createSaleBulkDeleteRequest) { (response, error) in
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
 **createSaleBulkDeleteRequest** | **CreateSaleBulkDeleteRequest** |  | [optional] 

### Return type

**ListStorefrontHighlightsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateStorefrontProfile**
```swift
    open class func updateStorefrontProfile(completion: @escaping (_ data: UpdateStorefrontProfileResponse?, _ error: Error?) -> Void)
```

Replace your shop profile (a complete ShopProfile). Saved straight away.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Replace your shop profile (a complete ShopProfile). Saved straight away.
StorefrontAPI.updateStorefrontProfile() { (response, error) in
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

**UpdateStorefrontProfileResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateStorefrontReview**
```swift
    open class func updateStorefrontReview(id: String, updateStorefrontReviewRequest: UpdateStorefrontReviewRequest? = nil, completion: @escaping (_ data: UpdateStorefrontReviewResponse?, _ error: Error?) -> Void)
```

Take a review off your showcase (`hidden`) or pin it to its front (`featured`). Hiding never removes a review from your public list or your rating.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let updateStorefrontReviewRequest = UpdateStorefrontReviewRequest(hidden: false, featured: false) // UpdateStorefrontReviewRequest |  (optional)

// Take a review off your showcase (`hidden`) or pin it to its front (`featured`). Hiding never removes a review from your public list or your rating.
StorefrontAPI.updateStorefrontReview(id: id, updateStorefrontReviewRequest: updateStorefrontReviewRequest) { (response, error) in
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
 **updateStorefrontReviewRequest** | **UpdateStorefrontReviewRequest** |  | [optional] 

### Return type

**UpdateStorefrontReviewResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateStorefrontSection**
```swift
    open class func updateStorefrontSection(id: String, updateStorefrontSectionRequest: UpdateStorefrontSectionRequest? = nil, completion: @escaping (_ data: StorefrontSectionResponse?, _ error: Error?) -> Void)
```

Rename, show/hide, refill (listings shelves) or reconfigure a section.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let updateStorefrontSectionRequest = UpdateStorefrontSectionRequest(title: "title_example", listingIds: ["listingIds_example"], visible: false, position: 123, config: "TODO") // UpdateStorefrontSectionRequest |  (optional)

// Rename, show/hide, refill (listings shelves) or reconfigure a section.
StorefrontAPI.updateStorefrontSection(id: id, updateStorefrontSectionRequest: updateStorefrontSectionRequest) { (response, error) in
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
 **updateStorefrontSectionRequest** | **UpdateStorefrontSectionRequest** |  | [optional] 

### Return type

**StorefrontSectionResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateStorefrontSectionReorder**
```swift
    open class func updateStorefrontSectionReorder(createSaleBulkDeleteRequest: CreateSaleBulkDeleteRequest, completion: @escaping (_ data: StorefrontResponse4?, _ error: Error?) -> Void)
```

Set the section order in one atomic call: every section id, top to bottom.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createSaleBulkDeleteRequest = CreateSaleBulkDeleteRequest(ids: ["ids_example"]) // CreateSaleBulkDeleteRequest | 

// Set the section order in one atomic call: every section id, top to bottom.
StorefrontAPI.updateStorefrontSectionReorder(createSaleBulkDeleteRequest: createSaleBulkDeleteRequest) { (response, error) in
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
 **createSaleBulkDeleteRequest** | **CreateSaleBulkDeleteRequest** |  | 

### Return type

**StorefrontResponse4**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateStorefrontShipping**
```swift
    open class func updateStorefrontShipping(updateStorefrontShippingRequest: UpdateStorefrontShippingRequest, completion: @escaping (_ data: GetStorefrontShippingResponse?, _ error: Error?) -> Void)
```

Set your shipping policy (international.enabled, shipsTo worldwide or ISO codes, excludes) and/or the default ship-from address of the store named by X-Storefront-Id, else your default store (any country; 422 for a sanctioned origin).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let updateStorefrontShippingRequest = UpdateStorefrontShippingRequest(shippingPolicy: UpdateStorefrontShippingRequestShippingPolicy(handlingTimeDays: 123, domestic: UpdateStorefrontShippingRequestShippingPolicyDomestic(costType: "costType_example", carriers: [UpdateStorefrontShippingRequestShippingPolicyDomesticCarriersItem()], flatRateCents: 123, additionalItemCents: 123, services: ["TODO"], calculated: UpdateStorefrontShippingRequestShippingPolicyDomesticCalculated(enabled: false, services: ["services_example"], handlingFeeCents: 123, autoPurchaseLabel: false), freeOverCents: 123), international: UpdateStorefrontShippingRequestShippingPolicyInternational(costType: "costType_example", flatRateCents: 123, additionalItemCents: 123, carriers: [UpdateStorefrontShippingRequestShippingPolicyInternationalCarriersItem()], excludedRegions: ["excludedRegions_example"], enabled: false, shipsTo: "TODO", excludes: ["excludes_example"], services: ["TODO"], importChargesNote: false), localPickup: false, pickupInstructions: "pickupInstructions_example", courier: UpdateStorefrontShippingRequestShippingPolicyCourier(enabled: false, radiusMiles: 123, feeCents: 123, cutoffLocal: "cutoffLocal_example"), freight: UpdateStorefrontShippingRequestShippingPolicyFreight(enabled: false, palletThresholdLbs: 123, quoteOnly: false), origin: UpdateStorefrontShippingRequestShippingPolicyOrigin(postalCode: "postalCode_example", country: "country_example"), packageInfo: UpdateStorefrontShippingRequestShippingPolicyPackageInfo(weightOz: 123, lengthIn: 123, widthIn: 123, heightIn: 123), locationRules: UpdateStorefrontShippingRequestShippingPolicyLocationRules(version: 123, include: ["TODO"], exclude: ["TODO"], onUnsupported: "onUnsupported_example", source: "source_example")), shipFrom: UpdateStorefrontShippingRequestShipFrom(fullName: "fullName_example", street1: "street1_example", city: "city_example", company: "company_example", street2: "street2_example", state: "state_example", zip: "zip_example", country: "country_example", phone: "phone_example")) // UpdateStorefrontShippingRequest | 

// Set your shipping policy (international.enabled, shipsTo worldwide or ISO codes, excludes) and/or the default ship-from address of the store named by X-Storefront-Id, else your default store (any country; 422 for a sanctioned origin).
StorefrontAPI.updateStorefrontShipping(updateStorefrontShippingRequest: updateStorefrontShippingRequest) { (response, error) in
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
 **updateStorefrontShippingRequest** | **UpdateStorefrontShippingRequest** |  | 

### Return type

**GetStorefrontShippingResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateStorefrontSiteDraft**
```swift
    open class func updateStorefrontSiteDraft(completion: @escaping (_ data: StorefrontResponse2?, _ error: Error?) -> Void)
```

Save the website draft (a complete SiteDesign). Validated strictly (a bad field is a 400 naming its path) and sanitized; buyers see nothing until you publish.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Save the website draft (a complete SiteDesign). Validated strictly (a bad field is a 400 naming its path) and sanitized; buyers see nothing until you publish.
StorefrontAPI.updateStorefrontSiteDraft() { (response, error) in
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

**StorefrontResponse2**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateStorefrontSiteEnabled**
```swift
    open class func updateStorefrontSiteEnabled(completion: @escaping (_ data: StorefrontResponse3?, _ error: Error?) -> Void)
```

Switch the website on or off. On requires a publish first; off makes /site/:slug 404 and the custom domain show the shop profile.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Switch the website on or off. On requires a publish first; off makes /site/:slug 404 and the custom domain show the shop profile.
StorefrontAPI.updateStorefrontSiteEnabled() { (response, error) in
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

**StorefrontResponse3**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateStorefrontSitePost**
```swift
    open class func updateStorefrontSitePost(id: String, createStorefrontSitePostRequest: CreateStorefrontSitePostRequest? = nil, completion: @escaping (_ data: StorefrontSitePostResponse?, _ error: Error?) -> Void)
```

Save a Journal post's draft (complete content) and/or change its slug. Validated strictly and sanitized; buyers see nothing until you publish.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let createStorefrontSitePostRequest = CreateStorefrontSitePostRequest(slug: "slug_example", content: "TODO") // CreateStorefrontSitePostRequest |  (optional)

// Save a Journal post's draft (complete content) and/or change its slug. Validated strictly and sanitized; buyers see nothing until you publish.
StorefrontAPI.updateStorefrontSitePost(id: id, createStorefrontSitePostRequest: createStorefrontSitePostRequest) { (response, error) in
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
 **createStorefrontSitePostRequest** | **CreateStorefrontSitePostRequest** |  | [optional] 

### Return type

**StorefrontSitePostResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateStorefrontTradeSiteDraft**
```swift
    open class func updateStorefrontTradeSiteDraft(updateStorefrontTradeSiteDraftRequest: UpdateStorefrontTradeSiteDraftRequest? = nil, completion: @escaping (_ data: StorefrontResponse2?, _ error: Error?) -> Void)
```

Save the trade site draft (a complete SiteDesign; trade sections included). Validated strictly and sanitized.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let updateStorefrontTradeSiteDraftRequest = UpdateStorefrontTradeSiteDraftRequest(design: "TODO") // UpdateStorefrontTradeSiteDraftRequest |  (optional)

// Save the trade site draft (a complete SiteDesign; trade sections included). Validated strictly and sanitized.
StorefrontAPI.updateStorefrontTradeSiteDraft(updateStorefrontTradeSiteDraftRequest: updateStorefrontTradeSiteDraftRequest) { (response, error) in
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
 **updateStorefrontTradeSiteDraftRequest** | **UpdateStorefrontTradeSiteDraftRequest** |  | [optional] 

### Return type

**StorefrontResponse2**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateStorefrontTradeSiteEnabled**
```swift
    open class func updateStorefrontTradeSiteEnabled(enabledRequest: EnabledRequest? = nil, completion: @escaping (_ data: StorefrontResponse3?, _ error: Error?) -> Void)
```

Switch the trade site on (needs a publish first) or off.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let enabledRequest = EnabledRequest(enabled: false) // EnabledRequest |  (optional)

// Switch the trade site on (needs a publish first) or off.
StorefrontAPI.updateStorefrontTradeSiteEnabled(enabledRequest: enabledRequest) { (response, error) in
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
 **enabledRequest** | **EnabledRequest** |  | [optional] 

### Return type

**StorefrontResponse3**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateStorefrontTradeSiteGating**
```swift
    open class func updateStorefrontTradeSiteGating(updateStorefrontTradeSiteGatingRequest: UpdateStorefrontTradeSiteGatingRequest? = nil, completion: @escaping (_ data: StorefrontResponse3?, _ error: Error?) -> Void)
```

Who sees the trade site: public (everyone, with prices), prices_private (everyone, prices for approved buyers) or approved_only (approved buyers; others get the apply page).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let updateStorefrontTradeSiteGatingRequest = UpdateStorefrontTradeSiteGatingRequest(gating: "gating_example") // UpdateStorefrontTradeSiteGatingRequest |  (optional)

// Who sees the trade site: public (everyone, with prices), prices_private (everyone, prices for approved buyers) or approved_only (approved buyers; others get the apply page).
StorefrontAPI.updateStorefrontTradeSiteGating(updateStorefrontTradeSiteGatingRequest: updateStorefrontTradeSiteGatingRequest) { (response, error) in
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
 **updateStorefrontTradeSiteGatingRequest** | **UpdateStorefrontTradeSiteGatingRequest** |  | [optional] 

### Return type

**StorefrontResponse3**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

