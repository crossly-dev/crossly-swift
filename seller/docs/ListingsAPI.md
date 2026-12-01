# ListingsAPI

All URIs are relative to *https://crossly.net/api*

Method | HTTP request | Description
------------- | ------------- | -------------
[**createAiDetectionDispute**](ListingsAPI.md#createaidetectiondispute) | **POST** /v1/ai-detections/{id}/dispute | Dispute an AI-image detection on your photo (sends it to Crossly review).
[**createEvent**](ListingsAPI.md#createevent) | **POST** /v1/events | Create an event. A draft unless publish:true. Linked listings, the live show, the drop and the discount code must all be yours.
[**createEventPublish**](ListingsAPI.md#createeventpublish) | **POST** /v1/events/{id}/publish | Publish an event: its page goes live, and with notifyFollowers your followers are told once.
[**createListing**](ListingsAPI.md#createlisting) | **POST** /v1/listings | Create a listing and fan out crosspost jobs across platforms.
[**createListingBulk**](ListingsAPI.md#createlistingbulk) | **POST** /v1/listings/bulk | Create up to 50 listings in one call, with a result per item.
[**createListingBulkAttachShow**](ListingsAPI.md#createlistingbulkattachshow) | **POST** /v1/listings/bulk-attach-show | Add listings to a show. source crossly: each listing’s Crossly copy joins the show’s lineup (mode lineup). source whatnot: the listing’s Whatnot tab records the show (mode lineup, reserved_for_live or flash_sale with flash.percent).
[**createListingBulkAutomation**](ListingsAPI.md#createlistingbulkautomation) | **POST** /v1/listings/bulk-automation | Run a one-click bulk automation (offers, share, relist, price drop) on a selection.
[**createListingBulkAutomationPreview**](ListingsAPI.md#createlistingbulkautomationpreview) | **POST** /v1/listings/bulk-automation/preview | Preview a one-click bulk automation: which listings are eligible and why the others are skipped.
[**createListingBulkCheckStatus**](ListingsAPI.md#createlistingbulkcheckstatus) | **POST** /v1/listings/bulk-check-status | Check listing status on platforms
[**createListingBulkCrosspost**](ListingsAPI.md#createlistingbulkcrosspost) | **POST** /v1/listings/bulk-crosspost | Bulk crosspost (no delist phase)
[**createListingBulkCrosspostPreflight**](ListingsAPI.md#createlistingbulkcrosspostpreflight) | **POST** /v1/listings/bulk-crosspost/preflight | Preflight a bulk crosspost: which marketplaces can take the selection
[**createListingBulkDelete**](ListingsAPI.md#createlistingbulkdelete) | **POST** /v1/listings/bulk-delete | Bulk archive + delist
[**createListingBulkDelist**](ListingsAPI.md#createlistingbulkdelist) | **POST** /v1/listings/bulk-delist | Bulk delist from platforms
[**createListingBulkDelistPreview**](ListingsAPI.md#createlistingbulkdelistpreview) | **POST** /v1/listings/bulk-delist-preview | Preview which marketplaces a delist would touch
[**createListingBulkDuplicate**](ListingsAPI.md#createlistingbulkduplicate) | **POST** /v1/listings/bulk-duplicate | One draft copy of each listing (1-100), titled like the original. A listing that cannot be copied is reported on its row; after a plan-limit refusal the rest are reported refused.
[**createListingBulkHardDelete**](ListingsAPI.md#createlistingbulkharddelete) | **POST** /v1/listings/bulk-hard-delete | Permanently delete listings (live ones need allowLive)
[**createListingBulkRelist**](ListingsAPI.md#createlistingbulkrelist) | **POST** /v1/listings/bulk-relist | Bulk relist across platforms
[**createListingBulkUpdate**](ListingsAPI.md#createlistingbulkupdate) | **POST** /v1/listings/bulk-update | Bulk update listing fields
[**createListingBulkUpdatePreview**](ListingsAPI.md#createlistingbulkupdatepreview) | **POST** /v1/listings/bulk-update/preview | Preview a bulk listing field update
[**createListingById**](ListingsAPI.md#createlistingbyid) | **POST** /v1/listings/by-ids | Fetch hydrated listings by ID
[**createListingChangeSetRevert**](ListingsAPI.md#createlistingchangesetrevert) | **POST** /v1/listings/change-sets/{id}/revert | Undo a change set.
[**createListingCheckDuplicate**](ListingsAPI.md#createlistingcheckduplicate) | **POST** /v1/listings/check-duplicates | Check whether the seller already owns something matching this title/photo, and what to do about it.
[**createListingCombine**](ListingsAPI.md#createlistingcombine) | **POST** /v1/listings/combine | Combine duplicate listings into one: sums their stock, delists and archives the rest.
[**createListingCsvExport**](ListingsAPI.md#createlistingcsvexport) | **POST** /v1/listings/csv/export | Export listings as CSV: the listings list query as &#x60;filter&#x60;, or &#x60;listingIds&#x60;, with &#x60;columns&#x60; [{ key, header }] (default: every column). Round-trips through csv/import (keep the Id column to update instead of adding).
[**createListingCsvImportCommit**](ListingsAPI.md#createlistingcsvimportcommit) | **POST** /v1/listings/csv/import/commit | Import a listings CSV, all or nothing: rows without an Id become drafts, rows with one update only the cells that changed (blank cells are left alone). Any row problem is a 400 and nothing is written.
[**createListingCsvImportValidate**](ListingsAPI.md#createlistingcsvimportvalidate) | **POST** /v1/listings/csv/import/validate | Check a listings CSV (at most 1000 rows) without writing: drafts it adds, listings it changes, row problems.
[**createListingDelistOutcomeRetry**](ListingsAPI.md#createlistingdelistoutcomeretry) | **POST** /v1/listings/delist-outcomes/{id}/retry | Retry a sale&#39;s failed delist on one marketplace.
[**createListingDiscrepancyResolve**](ListingsAPI.md#createlistingdiscrepancyresolve) | **POST** /v1/listings/{id}/discrepancies/{discrepancyId}/resolve | Resolve a detected marketplace-drift discrepancy: accept the platform value, push ours back, relist to apply it, or dismiss.
[**createListingDuplicate**](ListingsAPI.md#createlistingduplicate) | **POST** /v1/listings/{id}/duplicate | Copy a listing into 1-50 new drafts titled like the original (no \&quot;[COPY]\&quot; suffix; &#x60;duplicatedFromId&#x60; links back). Content, photos and overrides are copied; marketplace state, stats and sale state never are. Works on sold and archived listings too (list similar).
[**createListingImportByUrl**](ListingsAPI.md#createlistingimportbyurl) | **POST** /v1/listings/{id}/import-by-url | Attach a real platform listing to this listing by pasting its live URL.
[**createListingIssueDismiss**](ListingsAPI.md#createlistingissuedismiss) | **POST** /v1/listings/issues/{key}/dismiss | Dismiss a listing issue for 7 or 30 days, or for good.
[**createListingIssueFix**](ListingsAPI.md#createlistingissuefix) | **POST** /v1/listings/issues/{key}/fix | Run a listing issue&#39;s one-click fix.
[**createListingMagicFill**](ListingsAPI.md#createlistingmagicfill) | **POST** /v1/listings/{id}/magic-fill | Auto-fill empty fields on one platform tab from the master listing + AI/deterministic taxonomy resolution.
[**createListingMarketplaceFit**](ListingsAPI.md#createlistingmarketplacefit) | **POST** /v1/listings/marketplace-fit | Rank your marketplaces for an item: est. net after fees and price rules, days to sell, sell-through.
[**createListingMerge**](ListingsAPI.md#createlistingmerge) | **POST** /v1/listings/merge | Merge the same item listed on different marketplaces into one listing; all stay live.
[**createListingPhotoCleanup**](ListingsAPI.md#createlistingphotocleanup) | **POST** /v1/listings/photos/cleanup | Clean up listing photos in bulk: remove the background, white or colour background, auto-crop, square, shadow. Each edited photo becomes a new photo; the one it replaced is kept and can be put back. Metered against the plan&#39;s monthly photo edits (failed photos are free). Returns a jobId to poll.
[**createListingPhotoVariantRevert**](ListingsAPI.md#createlistingphotovariantrevert) | **POST** /v1/listings/photos/variants/{variantId}/revert | Put back the photo a cleanup replaced (409 when the edited photo is no longer on the listing).
[**createListingProposal**](ListingsAPI.md#createlistingproposal) | **POST** /v1/listings/proposals | Propose listing changes for review.
[**createListingProposalApply**](ListingsAPI.md#createlistingproposalapply) | **POST** /v1/listings/proposals/{id}/apply | Approve proposed changes.
[**createListingProposalRegenerate**](ListingsAPI.md#createlistingproposalregenerate) | **POST** /v1/listings/proposals/{id}/regenerate | Rewrite proposed changes with a new instruction.
[**createListingProposalReject**](ListingsAPI.md#createlistingproposalreject) | **POST** /v1/listings/proposals/{id}/reject | Reject proposed changes.
[**createListingPublishTaskDiscard**](ListingsAPI.md#createlistingpublishtaskdiscard) | **POST** /v1/listings/publish-tasks/{id}/discard | Discard a failed publish task.
[**createListingPublishTaskRetry**](ListingsAPI.md#createlistingpublishtaskretry) | **POST** /v1/listings/publish-tasks/retry | Retry failed publish tasks.
[**createListingRevisionRestore**](ListingsAPI.md#createlistingrevisionrestore) | **POST** /v1/listings/{id}/revisions/{revisionId}/restore | Restore a listing to an earlier version.
[**createListingSchedule**](ListingsAPI.md#createlistingschedule) | **POST** /v1/listings/schedule | Schedule a publish, delist or relist of listings for a time, or on a drip over days.
[**createListingSearchParse**](ListingsAPI.md#createlistingsearchparse) | **POST** /v1/listings/search/parse | Turn a request in words (\&quot;sold Nike over $50 this month\&quot;) into listings filters, a summary and a suggested saved-view name, on your AI key. Invalid filter keys are dropped and named in &#x60;dropped&#x60;.
[**createListingTagBulk**](ListingsAPI.md#createlistingtagbulk) | **POST** /v1/listings/tags/bulk | Add and/or remove tags on many listings (yours only; max 30 tags a listing, 40 chars a tag). &#x60;dryRun&#x60; reports what would change.
[**createListingTagRename**](ListingsAPI.md#createlistingtagrename) | **POST** /v1/listings/tags/rename | Rename a tag on every listing; merges into &#x60;to&#x60; when it already exists.
[**createListingUnschedule**](ListingsAPI.md#createlistingunschedule) | **POST** /v1/listings/{id}/unschedule | Take a listing off the scheduled queue.
[**createListingWordCheck**](ListingsAPI.md#createlistingwordcheck) | **POST** /v1/listings/word-check | Check a listing&#39;s words against the store&#39;s word alerts.
[**createListingWordRule**](ListingsAPI.md#createlistingwordrule) | **POST** /v1/listing-word-rules | Add a word alert to the store.
[**createLiveDestination**](ListingsAPI.md#createlivedestination) | **POST** /v1/live/destinations | Add a simulcast destination: platform (youtube | facebook | tiktok | instagram | custom), streamKey, optional label, rtmpUrl (rtmp:// or rtmps://; YouTube, Facebook and Instagram default to their standard server) and enabled (on for new shows, default true). The key is stored encrypted and never returned.
[**createLiveDestinationTest**](ListingsAPI.md#createlivedestinationtest) | **POST** /v1/live/destinations/{id}/test | Test a simulcast destination: connects to its server (TLS for rtmps) and saves the result as lastTestOk / lastTestError. Does not send the stream key or any video.
[**createLiveStream**](ListingsAPI.md#createlivestream) | **POST** /v1/live-streams | Schedule a live show: title, start time, optional cover, category and the listings to feature (becomes the lineup, in order); &#x60;fromVault&#x60; names those that ship from your Crossly vault.
[**createLiveStreamClip**](ListingsAPI.md#createlivestreamclip) | **POST** /v1/live-streams/{id}/clips | Cut a shoppable clip from an ended show’s replay: startSec / endSec (at most 180 s apart), optional title and up to 12 of your listing ids it sells. Needs a Cloudflare Stream replay; the clip shows in the store profile’s Clips block.
[**createLiveStreamConnection**](ListingsAPI.md#createlivestreamconnection) | **POST** /v1/live-streams/{id}/connection | The show’s video connection, minted on first call and identical after: RTMP(S) server + stream key, SRT URL, WHIP URL for browser publishing (null where the ingest has none) and the HLS playback URL. configured&#x3D;false (with a reason) when the deployment has no streaming provider.
[**createLiveStreamConnectionRotate**](ListingsAPI.md#createlivestreamconnectionrotate) | **POST** /v1/live-streams/{id}/connection/rotate | Replace the show’s stream key (e.g. after it was shown on screen). Refused while the show is live.
[**createLiveStreamEnd**](ListingsAPI.md#createlivestreamend) | **POST** /v1/live-streams/{id}/end | End the show. Idempotent.
[**createLiveStreamNextLineup**](ListingsAPI.md#createlivestreamnextlineup) | **POST** /v1/live-streams/next/lineup | Put a vaulted unit on the block: its Crossly listing joins the end of your next scheduled show, shipping from the vault when it sells. The unit must be one you sent in, on the shelf, with its item live on Crossly.
[**createLiveStreamPinLaunch**](ListingsAPI.md#createlivestreampinlaunch) | **POST** /v1/live-streams/{id}/pin-launch | Pin one of your live NFT launches on your live show; viewers mint it from the stream. Returns &#x60;{ ok }&#x60;.
[**createLiveStreamStart**](ListingsAPI.md#createlivestreamstart) | **POST** /v1/live-streams/{id}/start | Go live: the show’s status becomes live and followers are notified once. Idempotent while live; refused once ended.
[**createPassport**](ListingsAPI.md#createpassport) | **POST** /v1/passports | Register a product passport for a Crossly listing or an inventory item you sell, optionally bound to an NFC tag UID (hex). Active at once. Returns the URL to write to the NFC tag or print as a QR; ownership then follows the item’s sales. For several items with photos and labels, use the drafts flow (POST /passports/drafts).
[**createPassportDraft**](ListingsAPI.md#createpassportdraft) | **POST** /v1/passports/drafts | Start a passport draft for up to 100 inventory items (or Crossly listings): one draft passport per item with its code reserved. Items whose every unit already has a passport come back in skipped.
[**createPassportDraftActivate**](ListingsAPI.md#createpassportdraftactivate) | **POST** /v1/passports/drafts/{id}/activate | Activate every passport of a draft: their pages open for anyone who scans the tag or QR. Closes the draft’s capture link.
[**createPassportDraftCaptureLink**](ListingsAPI.md#createpassportdraftcapturelink) | **POST** /v1/passports/drafts/{id}/capture-link | A link (and its QR as SVG) any phone opens with no sign-in to add photos, serials and NFC tags to this draft. Open 30 minutes after its last use, 4 hours at most; minting a new one closes the old.
[**createPassportPrint**](ListingsAPI.md#createpassportprint) | **POST** /v1/passports/print | Print passport labels: sent to your printer agent (the Crossly desktop app includes one) when it is online and prints the template, else a signed PDF link with the reason. Templates: sticker-2in, sticker-1in, label-4x6, hang-tag, sheet-letter, sheet-a4, transfer-card.
[**createPassportRevoke**](ListingsAPI.md#createpassportrevoke) | **POST** /v1/passports/{id}/revoke | Revoke a passport (a lost or misprinted tag). Refused once the item has sold — the passport is then part of its history.
[**createPassportTag**](ListingsAPI.md#createpassporttag) | **POST** /v1/passports/{id}/tag | Bind (or re-bind) a passport to the NFC tag you wrote its nfcUrl to: the tag UID (hex), and whether you locked the tag read-only. Refused once the item has sold, for a locked tag, or a tag already on another item.
[**createRentalBulkRentable**](ListingsAPI.md#createrentalbulkrentable) | **POST** /v1/rentals/bulk-rentable | Make up to 200 Crossly listings rentable with the same options (a day rate, or a share of each price).
[**createShopLimitRequest**](ListingsAPI.md#createshoplimitrequest) | **POST** /v1/shop-limits/requests | Ask for a higher Crossly Shop selling limit.
[**createStory**](ListingsAPI.md#createstory) | **POST** /v1/stories | Share a story: 1–10 slides played in order. Each slide is a photo or video plus optional overlays (positions are fractions of the 9:16 frame). Listing stickers must be your own Crossly listings and also tag the slide; @mentions must be real shops. audience: everyone | followers; expiresInHours: 6, 12, 24 or 48; publishAt (ISO, up to 30 days ahead) schedules it: buyers see it from then, and it expires its hours after.
[**createVariationGroup**](ListingsAPI.md#createvariationgroup) | **POST** /v1/variation-groups | Group listings you already have: a variation (one product, an axis such as Size) or a purchase-rule group (\&quot;buy any 3\&quot;).
[**createVariationGroupGenerate**](ListingsAPI.md#createvariationgroupgenerate) | **POST** /v1/variation-groups/generate | Turn one listing into a variation group: each new value becomes its own listing (a copy, with its own price, quantity and SKU) and all of them one group.
[**createVariationGroupGenerateMatrix**](ListingsAPI.md#createvariationgroupgeneratematrix) | **POST** /v1/variation-groups/generate-matrix | Turn one listing into a variation group over up to three axes (Size × Color): each other cell is a listing you already have (listingId) or a new copy of this one with its own price, quantity and SKU.
[**createVariationGroupPublish**](ListingsAPI.md#createvariationgrouppublish) | **POST** /v1/variation-groups/{id}/publish | Publish a variation group per platform: one listing with a variation picker where the platform supports it (eBay, Shopify, Etsy), one per option elsewhere. Each platform reports its own outcome.
[**createVideoStudioFinalize**](ListingsAPI.md#createvideostudiofinalize) | **POST** /v1/video-studio/finalize | Check an uploaded listing video (exists, MP4, size) and, with listingId, set it as that listing&#39;s video.
[**createVideoStudioUploadUrl**](ListingsAPI.md#createvideostudiouploadurl) | **POST** /v1/video-studio/upload-url | Presign an R2 PUT (video/mp4, 15 min) for a listing video; finalize it after the upload.
[**deleteEvent**](ListingsAPI.md#deleteevent) | **DELETE** /v1/events/{id} | Delete a draft, or cancel a published event (its page then says it was called off).
[**deleteListing**](ListingsAPI.md#deletelisting) | **DELETE** /v1/listings/{id} | Delist a listing (optionally narrowed to specific platforms via ?platforms&#x3D;).
[**deleteListingTag**](ListingsAPI.md#deletelistingtag) | **DELETE** /v1/listings/tags/{tag} | Remove a tag (any case) from every listing.
[**deleteListingWordRule**](ListingsAPI.md#deletelistingwordrule) | **DELETE** /v1/listing-word-rules/{id} | Remove a word alert.
[**deleteLiveClip**](ListingsAPI.md#deleteliveclip) | **DELETE** /v1/live-clips/{clipId} | Take a clip down.
[**deleteLiveDestination**](ListingsAPI.md#deletelivedestination) | **DELETE** /v1/live/destinations/{id} | Remove a simulcast destination. Refused while a live show is sending to it.
[**deleteLiveStreamPinLaunch**](ListingsAPI.md#deletelivestreampinlaunch) | **DELETE** /v1/live-streams/{id}/pin-launch | Unpin the launch from your live show. Returns &#x60;{ ok }&#x60;.
[**deleteRentalOffer**](ListingsAPI.md#deleterentaloffer) | **DELETE** /v1/rentals/offers/{platformListingId} | Stop offering a listing for rent (existing bookings stand).
[**deleteStory**](ListingsAPI.md#deletestory) | **DELETE** /v1/stories/{id} | Take one story slide down before it expires.
[**deleteVariationGroup**](ListingsAPI.md#deletevariationgroup) | **DELETE** /v1/variation-groups/{id} | Dissolve a group. Its options stay as ordinary listings.
[**getEvent**](ListingsAPI.md#getevent) | **GET** /v1/events/{id} | One of your events.
[**getEventAnalytic**](ListingsAPI.md#geteventanalytic) | **GET** /v1/events/{id}/analytics | Views, RSVPs, and what the linked listings sold on Crossly during the event (orders, units, revenue in cents).
[**getListing**](ListingsAPI.md#getlisting) | **GET** /v1/listings/{id} | Get one listing with its platform rows.
[**getListingChangeSet**](ListingsAPI.md#getlistingchangeset) | **GET** /v1/listings/change-sets/{id} | Get a change set with its revisions.
[**getListingCsvColumn**](ListingsAPI.md#getlistingcsvcolumn) | **GET** /v1/listings/csv/columns | The columns a listings CSV export can carry (master fields + each connected marketplace) and the saved presets.
[**getListingDefault**](ListingsAPI.md#getlistingdefault) | **GET** /v1/listing-defaults | Get the store&#39;s listing defaults.
[**getListingFacet**](ListingsAPI.md#getlistingfacet) | **GET** /v1/listings/facets | Distinct brands + categories across listings + inventory.
[**getListingPhotoCleanup**](ListingsAPI.md#getlistingphotocleanup) | **GET** /v1/listings/photos/cleanup/{jobId} | A photo cleanup&#39;s progress and every photo it replaced (sourceUrl → url, with the variant id to revert).
[**getListingProposal**](ListingsAPI.md#getlistingproposal) | **GET** /v1/listings/proposals/{id} | Get a proposal with its items.
[**getListingReadiness**](ListingsAPI.md#getlistingreadiness) | **GET** /v1/listings/{id}/readiness | Check whether a listing has everything each marketplace requires before publishing.
[**getListingSkuExist**](ListingsAPI.md#getlistingskuexist) | **GET** /v1/listings/sku-exists | Check whether a SKU is already used by one of this user&#39;s items.
[**getListingWordRule**](ListingsAPI.md#getlistingwordrule) | **GET** /v1/listing-word-rules | List the store&#39;s word alerts.
[**getLiveDestination**](ListingsAPI.md#getlivedestination) | **GET** /v1/live/destinations | The store&#39;s simulcast destinations: your YouTube, Facebook, TikTok, Instagram or other RTMP channels a live show is re-broadcast to. Each has its server URL, the last four characters of its stream key, whether new shows use it, and its last test. supported&#x3D;false when this deployment&#39;s video provider cannot re-broadcast.
[**getLiveSetting**](ListingsAPI.md#getlivesetting) | **GET** /v1/live-settings | The store&#39;s live-show defaults: the control room&#39;s preselected auction length (seconds), the blocked chat words every new show starts with, and the giveaway tool&#39;s starting entry rule (follow | comment + keyword | tip) and winner count.
[**getLiveShowUpcoming**](ListingsAPI.md#getliveshowupcoming) | **GET** /v1/live/shows/upcoming | Your shows that can still take listings (scheduled or live), soonest first. include&#x3D;whatnot also says whether Whatnot shows can be listed (not yet: Whatnot has no show list wire).
[**getLiveStreamAnalytic**](ListingsAPI.md#getlivestreamanalytic) | **GET** /v1/live-streams/{id}/analytics | A show’s analytics: viewers and sales per minute (points), peak and average viewers, watch minutes, gross and net sales (cents), items sold, tips, new followers, chat messages, giveaway entries, a row per pinned / auctioned / sold item (pinned time, auctions, sold, gross, viewers while shown, conversion 0-1) and a timeline of pins, auctions and sales.
[**getLiveStreamDestination**](ListingsAPI.md#getlivestreamdestination) | **GET** /v1/live-streams/{id}/destinations | Where the show is re-broadcast: every destination of its store with on (sent there), status (off | pending | live | waiting | error | ended | unsupported) and error, plus the show page URL and the overlay line pointing viewers elsewhere back to Crossly&#39;s chat and checkout.
[**getLiveStreamPromote**](ListingsAPI.md#getlivestreampromote) | **GET** /v1/live-streams/{id}/promote | A show’s promo state: its own toggles (overrides), the store defaults, the effective toggles, when the 15-minute reminder is due and what was already sent (stories, pushes, email).
[**getLiveStreamPromoteSetting**](ListingsAPI.md#getlivestreampromotesetting) | **GET** /v1/live-streams/promote-settings | Your store’s live show promo defaults: story, push, email and shareCard toggles, the lookbook the subscriber email features and its postal footer (emailReady says whether email can send).
[**getLiveStreamRecap**](ListingsAPI.md#getlivestreamrecap) | **GET** /v1/live-streams/{id}/recap | The show’s numbers: duration, peak viewers, items sold and gross, tips, chat messages, auctions run, lineup size and the replay URL.
[**getPassport**](ListingsAPI.md#getpassport) | **GET** /v1/passports/{id} | One passport: its item and every listing of it, the event history (created, printed, tag bound, transferred, claimed…), scans per day for 30 days, custody, grading.
[**getPassportDraft**](ListingsAPI.md#getpassportdraft) | **GET** /v1/passports/drafts/{id} | A passport draft and its passports (photos, serial, tag and label state of each).
[**getPassportPrint**](ListingsAPI.md#getpassportprint) | **GET** /v1/passports/print/{jobId} | Where a passport print job sent to your agent is: queued, sent, done, failed, expired or duplicate.
[**getPricingSetting**](ListingsAPI.md#getpricingsetting) | **GET** /v1/pricing/settings | Selling options: own-price match (Crossly sells your items at your own lower price for the same item on another marketplace; dollar-priced copies only) and layaway (buyers may put items on layaway). Both on by default.
[**getPricingSoldComp**](ListingsAPI.md#getpricingsoldcomp) | **GET** /v1/pricing/sold-comps | What one catalog product (market_sku_id, in one condition) actually sold for across Crossly in the last 180 days: median, p25/p75, p10/p90 (null under 10 sales), sale count, last sold, and days from listing to sale (median, p25, p75). Pass marketSkuId (+ optional condition) or one of your listingIds. comps is null until there are 3+ sales from 2+ sellers; holdCode says why there is nothing (no_market_sku, mixed_inventory, below_privacy_floor) — the same reasons a sold_median reprice rule holds.
[**getRentalPolicy**](ListingsAPI.md#getrentalpolicy) | **GET** /v1/rentals/policy | The return and payment policies a rental inherits from Settings › Policies, resolved for the store (or for one listing with ?listingId): preset ids and names, the level each came from, the return line, protections, arrival photos, the deposit claim window in days, a required deposit in basis points, accepted methods, and editPath.
[**getRentalSetting**](ListingsAPI.md#getrentalsetting) | **GET** /v1/rentals/settings | The store’s rental defaults (every item inherits them) and its payout timing.
[**getShopLimit**](ListingsAPI.md#getshoplimit) | **GET** /v1/shop-limits | Your Crossly Shop selling limit: live listings and listed value, used of limit, per store, and the next step.
[**getStockxCatalog**](ListingsAPI.md#getstockxcatalog) | **GET** /v1/stockx/catalog | Search the StockX catalog (style code, SKU or words) to pick the product a StockX ask is on.
[**getStockxCatalogVariantMarketData**](ListingsAPI.md#getstockxcatalogvariantmarketdata) | **GET** /v1/stockx/catalog/{productId}/variants/{variantId}/market-data | Lowest ask, highest bid and suggested prices for one StockX size.
[**getStoryAnalytic**](ListingsAPI.md#getstoryanalytic) | **GET** /v1/stories/{id}/analytics | One story run’s numbers (the run the slide id belongs to, live or expired): views (distinct buyers on the first slide), completionPct (reached the last slide), stickerClicks / stickerClickers, addToCarts, attributedSales (Crossly purchases from you by a sticker tapper within 24 h of the tap: count, grossCents) and per slide viewers, reachedPct and dropOffPct. status: scheduled | live | expired.
[**listCalendar**](ListingsAPI.md#listcalendar) | **GET** /v1/calendar | Your store calendar: scheduled listings, drops, live shows, sales, events, rentals, workflow runs, vacation, tax deadlines and goal period ends.
[**listEventAttendees**](ListingsAPI.md#listeventattendees) | **GET** /v1/events/{id}/attendees | Who RSVPd: display name, avatar, going or interested, and when. No contact details.
[**listEvents**](ListingsAPI.md#listevents) | **GET** /v1/events | Your events (launches, sales, live shows, drops, meetups, pop-ups, workshops, parties): schedule, status, phase, and going/interested counts.
[**listListingAiDetections**](ListingsAPI.md#listlistingaidetections) | **GET** /v1/listings/{id}/ai-detections | Crossly&#39;s AI-image detections for a listing&#39;s photos.
[**listListingChangeSets**](ListingsAPI.md#listlistingchangesets) | **GET** /v1/listings/change-sets | List change sets (edits that can be undone).
[**listListingDelistOutcomes**](ListingsAPI.md#listlistingdelistoutcomes) | **GET** /v1/listings/delist-outcomes | List delist outcomes: per sale, what happened on every other marketplace.
[**listListingDiscrepancies**](ListingsAPI.md#listlistingdiscrepancies) | **GET** /v1/listings/{id}/discrepancies | List detected marketplace-drift discrepancies for a listing.
[**listListingIds**](ListingsAPI.md#listlistingids) | **GET** /v1/listings/ids | Filter listings → return matching id list (no pagination).
[**listListingIssues**](ListingsAPI.md#listlistingissues) | **GET** /v1/listings/issues | List listing issues: what needs attention across the inventory, each with a one-click fix.
[**listListingProposals**](ListingsAPI.md#listlistingproposals) | **GET** /v1/listings/proposals | List proposed listing changes.
[**listListingPublishTasks**](ListingsAPI.md#listlistingpublishtasks) | **GET** /v1/listings/publish-tasks | List publish tasks (the Publishing queue).
[**listListingRevisions**](ListingsAPI.md#listlistingrevisions) | **GET** /v1/listings/{id}/revisions | List a listing&#39;s revisions.
[**listListingScheduled**](ListingsAPI.md#listlistingscheduled) | **GET** /v1/listings/scheduled | List the scheduled queue: every publish, delist and relist booked in a window, soonest first.
[**listListingTagSuggest**](ListingsAPI.md#listlistingtagsuggest) | **GET** /v1/listings/tags/suggest | Deterministic tag suggestions for one listing (brand, category, size, condition, colors, style tags, era words in the title); &#x60;known&#x60; &#x3D; you already use the tag.
[**listListingTags**](ListingsAPI.md#listlistingtags) | **GET** /v1/listings/tags | Your listing tags with how many listings carry each, most used first (case-insensitive; &#x60;q&#x60; filters).
[**listListings**](ListingsAPI.md#listlistings) | **GET** /v1/listings | List active platform listings.
[**listLiveStreamClips**](ListingsAPI.md#listlivestreamclips) | **GET** /v1/live-streams/{id}/clips | The show’s shoppable clips, newest first: title, playback + thumbnail URLs, the range of the replay it was cut from and the listings it sells.
[**listLiveStreams**](ListingsAPI.md#listlivestreams) | **GET** /v1/live-streams | Your live shows, newest scheduled first: status, cover, category, connection method and peak viewers.
[**listPassportEvents**](ListingsAPI.md#listpassportevents) | **GET** /v1/passports/{id}/events | A passport’s event history, newest first (never a buyer or a price).
[**listPassportPrintTargets**](ListingsAPI.md#listpassportprinttargets) | **GET** /v1/passports/print-targets | Your printer agents (online, printers, default) and the passport label templates each can print.
[**listPassports**](ListingsAPI.md#listpassports) | **GET** /v1/passports | Product passports you registered (optionally for one Crossly listing): the code and URL each tag carries.
[**listRentalOffers**](ListingsAPI.md#listrentaloffers) | **GET** /v1/rentals/offers | What you offer for rent. Each offer carries &#x60;policy&#x60;: the return and payment policies it inherits from Settings › Policies, resolved (preset ids and names, the level they came from, protections, claim window, deposit, accepted methods, and editPath), with &#x60;returnPolicyOverride&#x60; when the offer writes its own return text.
[**listStockxCatalogVariants**](ListingsAPI.md#liststockxcatalogvariants) | **GET** /v1/stockx/catalog/{productId}/variants | List the sizes (variants) of a StockX catalog product.
[**listStories**](ListingsAPI.md#liststories) | **GET** /v1/stories | Your active story slides (newest run first, each run in play order), with their overlays: text, listing stickers, @mentions, links, emoji and drawing.
[**listStoryAuto**](ListingsAPI.md#liststoryauto) | **GET** /v1/stories/auto | Auto-stories: stories Crossly posts for you (new_listings: the day’s new listings each evening; drop_starting: a drop in its last hour; price_drops: 3+ markdowns in a day; going_live: a live show starting). Each kind with enabled and the workflow behind it.
[**updateEvent**](ListingsAPI.md#updateevent) | **PATCH** /v1/events/{id} | Edit an event. Omitted fields are unchanged; null clears.
[**updateHotspot**](ListingsAPI.md#updatehotspot) | **PUT** /v1/hotspots | Tag your listings at points on a story or lookbook photo (shop the look). Replaces that photo’s tags; at most 12.
[**updateListing**](ListingsAPI.md#updatelisting) | **PATCH** /v1/listings/{id} | Edit a listing and fan out update jobs to existing platform listings.
[**updateListingAssignee**](ListingsAPI.md#updatelistingassignee) | **PATCH** /v1/listings/assignee | Assign many listings to a teammate, round robin across several, or unassign them (null).
[**updateListingAssigneeById**](ListingsAPI.md#updatelistingassigneebyid) | **PATCH** /v1/listings/{id}/assignee | Assign one listing to a teammate, or unassign it (null).
[**updateListingCsvPreset**](ListingsAPI.md#updatelistingcsvpreset) | **PUT** /v1/listings/csv/presets | Replace the store&#39;s saved listings CSV column presets ({ presets: [{ id?, name, columns: [{ key, header }] }] }).
[**updateListingCustom**](ListingsAPI.md#updatelistingcustom) | **PUT** /v1/listings/{id}/customs | Set a listing’s customs: HS code (6–10 digits), country of origin, and countries this item must not ship to on Crossly. Omitted fields are left alone; null (or [] for restrictedCountries) clears.
[**updateListingDefault**](ListingsAPI.md#updatelistingdefault) | **PUT** /v1/listing-defaults | Update the store&#39;s listing defaults.
[**updateListingPlatformListing**](ListingsAPI.md#updatelistingplatformlisting) | **PATCH** /v1/listings/{id}/platform-listings/{plId} | Set one marketplace copy&#39;s price (e.g. the ebay.com copy of a listing also live on ebay.co.uk), in that copy&#39;s own currency.
[**updateListingWordRule**](ListingsAPI.md#updatelistingwordrule) | **PATCH** /v1/listing-word-rules/{id} | Change a word alert.
[**updateLiveDestination**](ListingsAPI.md#updatelivedestination) | **PATCH** /v1/live/destinations/{id} | Change a simulcast destination: label, rtmpUrl, streamKey (replaces the saved key) or enabled (on for new shows).
[**updateLiveSetting**](ListingsAPI.md#updatelivesetting) | **PUT** /v1/live-settings | Change the store’s live-show defaults (any subset): auctionSeconds (15, 30, 60, 120 or 300), chatBannedKeywords (replaces the list; copied onto shows scheduled after this), giveaway { entryMethod, entryKeyword (comment only), winnersCount 1–50 }.
[**updateLiveStream**](ListingsAPI.md#updatelivestream) | **PATCH** /v1/live-streams/{id} | Edit a show that has not ended: title, description, cover, category, start time (not once live) or connection method (browser | phone | encoder).
[**updateLiveStreamDestination**](ListingsAPI.md#updatelivestreamdestination) | **PUT** /v1/live-streams/{id}/destinations | Choose where the show is re-broadcast: destinationIds replaces the set. On a live show a newly chosen destination starts at once and a dropped one stops; refused once the show has ended.
[**updateLiveStreamLineup**](ListingsAPI.md#updatelivestreamlineup) | **PUT** /v1/live-streams/{id}/lineup | Set a live show’s lineup: your Crossly listings, in the order you will sell them. Buyers see it before they join; a sale of a lineup item while the show is live is recorded at its replay moment. &#x60;fromVault&#x60; names the items that ship from your Crossly vault (each listing’s inventory item needs a unit you sent in; omitted &#x3D; every item keeps its source): when one sells the vault ships it, you never pack it.
[**updateLiveStreamPromote**](ListingsAPI.md#updatelivestreampromote) | **PUT** /v1/live-streams/{id}/promote | Set a show’s own promo toggles (story, push, email, shareCard); null for a key goes back to the store default. Refused once the show has ended.
[**updateLiveStreamPromoteSetting**](ListingsAPI.md#updatelivestreampromotesetting) | **PUT** /v1/live-streams/promote-settings | Change your store’s live show promo defaults. Keys left out keep their value; email needs emailLookbookId (one of your lookbooks) and emailFooterAddress.
[**updatePassport**](ListingsAPI.md#updatepassport) | **PATCH** /v1/passports/{id} | Change what a passport says (title, condition, maker, year, materials, notes) or add photo URLs (photos append: a passport keeps the ones it was registered with).
[**updatePassportDraft**](ListingsAPI.md#updatepassportdraft) | **PATCH** /v1/passports/drafts/{id} | Move a draft to a step, pick its label template, add items or remove draft passports.
[**updatePricingSetting**](ListingsAPI.md#updatepricingsetting) | **PUT** /v1/pricing/settings | Turn own-price match and/or layaway on or off for every one of your stores. One store: PUT /v1/storefronts/{id}/settings.
[**updateRentalOffer**](ListingsAPI.md#updaterentaloffer) | **PUT** /v1/rentals/offers/{platformListingId} | Offer a Crossly listing for rent: day rate, optional week rate, deposit, min/max days, turnaround buffer, rent-only (off sale while offered), seller approval, unavailable date ranges (blackoutRanges, inclusive YYYY-MM-DD) and a return policy. Keeps the listing’s own rental terms in step. Needs a ship-from address.
[**updateRentalSetting**](ListingsAPI.md#updaterentalsetting) | **PUT** /v1/rentals/settings | Set the store’s rental defaults and payout timing (on_start needs 3 rentals that came back).
[**updateStoryAuto**](ListingsAPI.md#updatestoryauto) | **PUT** /v1/stories/auto/{kind} | Turn one auto-story kind on or off: { enabled }. The first switch-on creates its workflow from the template (active); later switches flip it, keeping your edits.
[**updateVariationGroup**](ListingsAPI.md#updatevariationgroup) | **PATCH** /v1/variation-groups/{id} | Retitle a group, rename its axis, or change a group&#39;s purchase rule (written into every member&#39;s description).


# **createAiDetectionDispute**
```swift
    open class func createAiDetectionDispute(id: String, completion: @escaping (_ data: CreateAiDetectionDisputeResponse?, _ error: Error?) -> Void)
```

Dispute an AI-image detection on your photo (sends it to Crossly review).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Dispute an AI-image detection on your photo (sends it to Crossly review).
ListingsAPI.createAiDetectionDispute(id: id) { (response, error) in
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

**CreateAiDetectionDisputeResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createEvent**
```swift
    open class func createEvent(createEventRequest: CreateEventRequest, completion: @escaping (_ data: EventResponse?, _ error: Error?) -> Void)
```

Create an event. A draft unless publish:true. Linked listings, the live show, the drop and the discount code must all be yours.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createEventRequest = CreateEventRequest(kind: "kind_example", title: "title_example", startsAt: "startsAt_example", publish: false, description: "description_example", coverImageUrl: "coverImageUrl_example", endsAt: "endsAt_example", locationType: "locationType_example", locationText: "locationText_example", locationUrl: "locationUrl_example", rsvpEnabled: false, capacity: 123, listingIds: ["listingIds_example"], liveStreamId: "liveStreamId_example", dropRef: TypeId2(type: "type_example", id: "id_example"), discountCodeId: "discountCodeId_example", featureOnStorefront: false, notifyFollowers: false, worldConfig: "TODO") // CreateEventRequest | 

// Create an event. A draft unless publish:true. Linked listings, the live show, the drop and the discount code must all be yours.
ListingsAPI.createEvent(createEventRequest: createEventRequest) { (response, error) in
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
 **createEventRequest** | **CreateEventRequest** |  | 

### Return type

**EventResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createEventPublish**
```swift
    open class func createEventPublish(id: String, completion: @escaping (_ data: EventResponse?, _ error: Error?) -> Void)
```

Publish an event: its page goes live, and with notifyFollowers your followers are told once.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Publish an event: its page goes live, and with notifyFollowers your followers are told once.
ListingsAPI.createEventPublish(id: id) { (response, error) in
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

**EventResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createListing**
```swift
    open class func createListing(createListingRequest: CreateListingRequest, completion: @escaping (_ data: CreateListingResponse?, _ error: Error?) -> Void)
```

Create a listing and fan out crosspost jobs across platforms.

Listing fields go in `data`. Channel apps can also send `categoryId` (GET /v1/categories/search), `itemSpecifics` (validated against GET /v1/categories/:id/aspects; `warnings` lists soft problems), `condition`, `brand`, per-marketplace `overrides` and `policies` (preset ids from GET /v1/policies), folded in the way the web form does: an override replaces the master value on that marketplace, anything derived only fills blanks.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createListingRequest = CreateListingRequest(platforms: ["platforms_example"], data: "TODO", clientReferenceId: "clientReferenceId_example", packageWeightAndSize: "TODO", listingPolicies: "TODO", shippingDetails: "TODO", dispatchTimeMax: "TODO", shippingPackageDetails: "TODO", policies: CreateListingRequestPolicies(returnPresetId: "returnPresetId_example", shippingPresetId: "shippingPresetId_example", paymentPresetId: "paymentPresetId_example"), categoryId: "categoryId_example", itemSpecifics: "TODO", strictItemSpecifics: false, condition: "condition_example", brand: "brand_example", overrides: "TODO", supplier: CreateListingRequestSupplier(name: "name_example", kind: "kind_example", productUrl: "productUrl_example", productId: "productId_example", sku: "sku_example", handlingTimeDays: 123, shipFromRegion: "shipFromRegion_example"), aiMediaUrls: ["aiMediaUrls_example"], aiMediaDeclared: false, inventoryItemId: "inventoryItemId_example", createInventoryItem: false, inventoryItemQuantity: 123, compositionQuantity: 123, storefrontId: "storefrontId_example", automationAssignedRuleIds: ["automationAssignedRuleIds_example"], automationBlockedRuleIds: ["automationBlockedRuleIds_example"], automationAssignedChainIds: ["automationAssignedChainIds_example"], automationBlockedChainIds: ["automationBlockedChainIds_example"], workflowAssignedIds: ["workflowAssignedIds_example"], workflowBlockedIds: ["workflowBlockedIds_example"]) // CreateListingRequest | 

// Create a listing and fan out crosspost jobs across platforms.
ListingsAPI.createListing(createListingRequest: createListingRequest) { (response, error) in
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
 **createListingRequest** | **CreateListingRequest** |  | 

### Return type

**CreateListingResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createListingBulk**
```swift
    open class func createListingBulk(createListingBulkRequest: CreateListingBulkRequest, completion: @escaping (_ data: CreateListingBulkResponse?, _ error: Error?) -> Void)
```

Create up to 50 listings in one call, with a result per item.

Each item is a POST /v1/listings body plus a required `clientReferenceId` (your id for it). Items run in order and independently: `data[i].status` is `created`, `existing` (that reference was already used — the listing is returned, nothing is created) or `error` with the code the single route would give. `error` means no listing exists for the item. A listing that was saved but could not be sent to a platform (e.g. no weight) is `created`, with that platform in `skipped` (reason, code, details). `meta` counts each. Retrying a batch only creates what is missing.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createListingBulkRequest = CreateListingBulkRequest(items: ["TODO"]) // CreateListingBulkRequest | 

// Create up to 50 listings in one call, with a result per item.
ListingsAPI.createListingBulk(createListingBulkRequest: createListingBulkRequest) { (response, error) in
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
 **createListingBulkRequest** | **CreateListingBulkRequest** |  | 

### Return type

**CreateListingBulkResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createListingBulkAttachShow**
```swift
    open class func createListingBulkAttachShow(completion: @escaping (_ data: CreateListingBulkAttachShowResponse?, _ error: Error?) -> Void)
```

Add listings to a show. source crossly: each listing’s Crossly copy joins the show’s lineup (mode lineup). source whatnot: the listing’s Whatnot tab records the show (mode lineup, reserved_for_live or flash_sale with flash.percent).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Add listings to a show. source crossly: each listing’s Crossly copy joins the show’s lineup (mode lineup). source whatnot: the listing’s Whatnot tab records the show (mode lineup, reserved_for_live or flash_sale with flash.percent).
ListingsAPI.createListingBulkAttachShow() { (response, error) in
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

**CreateListingBulkAttachShowResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createListingBulkAutomation**
```swift
    open class func createListingBulkAutomation(completion: @escaping (_ data: CreateListingBulkAutomationResponse?, _ error: Error?) -> Void)
```

Run a one-click bulk automation (offers, share, relist, price drop) on a selection.

Body `{ verb, listingIds, params, filters? }`. `verb`: `offer_likers` (params `{ percent | amountCents, base?: \"current\" | \"original\", shippingDiscount?, message?, platforms? }`: a private offer to likers, and to eBay watchers; each marketplace's minimum discount, cooldown and per-listing count apply, and no offer goes below the seller's offer floor or break-even), `share` (`{ platforms? }`), `relist` (`{ platforms?, minAgeDays? }`) or `price_drop` (`{ percent | amountCents, floorCents?, platforms? }`). Up to 500 listings. Each listing comes back with `eligible`, the `platforms` it runs on and why any copy was `skipped`; `skippedWhy` counts the reasons. Starts one workflow run per kind of step (listed in `runs`, visible in the seller's Automation run history); the automation guardrails and plan limits apply to every step.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Run a one-click bulk automation (offers, share, relist, price drop) on a selection.
ListingsAPI.createListingBulkAutomation() { (response, error) in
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

**CreateListingBulkAutomationResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createListingBulkAutomationPreview**
```swift
    open class func createListingBulkAutomationPreview(completion: @escaping (_ data: CreateAiExtractReceiptResponse?, _ error: Error?) -> Void)
```

Preview a one-click bulk automation: which listings are eligible and why the others are skipped.

Body `{ verb, listingIds, params, filters? }`. `verb`: `offer_likers` (params `{ percent | amountCents, base?: \"current\" | \"original\", shippingDiscount?, message?, platforms? }`: a private offer to likers, and to eBay watchers; each marketplace's minimum discount, cooldown and per-listing count apply, and no offer goes below the seller's offer floor or break-even), `share` (`{ platforms? }`), `relist` (`{ platforms?, minAgeDays? }`) or `price_drop` (`{ percent | amountCents, floorCents?, platforms? }`). Up to 500 listings. Each listing comes back with `eligible`, the `platforms` it runs on and why any copy was `skipped`; `skippedWhy` counts the reasons. Changes nothing.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Preview a one-click bulk automation: which listings are eligible and why the others are skipped.
ListingsAPI.createListingBulkAutomationPreview() { (response, error) in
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

**CreateAiExtractReceiptResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createListingBulkCheckStatus**
```swift
    open class func createListingBulkCheckStatus(createListingBulkDeleteRequest: CreateListingBulkDeleteRequest, completion: @escaping (_ data: CreateListingBulkDeleteResponse?, _ error: Error?) -> Void)
```

Check listing status on platforms

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createListingBulkDeleteRequest = CreateListingBulkDeleteRequest(listingIds: ["listingIds_example"], allowLive: false, dryRun: false, filters: CreateListingBulkDeleteRequestFilters(listedMoreThanDays: 123, noSaleDays: 123, priceMin: 123, priceMax: 123, viewsLessThan: 123, favoritesLessThan: 123, quantityAvailableLessThanOrEqual: 123, listedOnLessThan: 123, listedOnAtLeast: 123, brandContains: "brandContains_example", hasAnyLabels: ["hasAnyLabels_example"], hasNoneLabels: ["hasNoneLabels_example"], condition: "condition_example")) // CreateListingBulkDeleteRequest | 

// Check listing status on platforms
ListingsAPI.createListingBulkCheckStatus(createListingBulkDeleteRequest: createListingBulkDeleteRequest) { (response, error) in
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
 **createListingBulkDeleteRequest** | **CreateListingBulkDeleteRequest** |  | 

### Return type

**CreateListingBulkDeleteResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createListingBulkCrosspost**
```swift
    open class func createListingBulkCrosspost(createListingBulkCrosspostRequest: CreateListingBulkCrosspostRequest, completion: @escaping (_ data: CreateListingBulkCrosspostResponse?, _ error: Error?) -> Void)
```

Bulk crosspost (no delist phase)

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createListingBulkCrosspostRequest = CreateListingBulkCrosspostRequest(listingIds: ["listingIds_example"], platforms: ["platforms_example"], confirmOverFreeQuota: false, filters: CreateListingBulkDeleteRequestFilters(listedMoreThanDays: 123, noSaleDays: 123, priceMin: 123, priceMax: 123, viewsLessThan: 123, favoritesLessThan: 123, quantityAvailableLessThanOrEqual: 123, listedOnLessThan: 123, listedOnAtLeast: 123, brandContains: "brandContains_example", hasAnyLabels: ["hasAnyLabels_example"], hasNoneLabels: ["hasNoneLabels_example"], condition: "condition_example"), textMode: "textMode_example", policyPresetId: "policyPresetId_example", drip: CreateListingBulkCrosspostRequestDrip(perDay: 123, startAt: "startAt_example", tz: "tz_example", times: ["times_example"]), skipListed: false) // CreateListingBulkCrosspostRequest | 

// Bulk crosspost (no delist phase)
ListingsAPI.createListingBulkCrosspost(createListingBulkCrosspostRequest: createListingBulkCrosspostRequest) { (response, error) in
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
 **createListingBulkCrosspostRequest** | **CreateListingBulkCrosspostRequest** |  | 

### Return type

**CreateListingBulkCrosspostResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createListingBulkCrosspostPreflight**
```swift
    open class func createListingBulkCrosspostPreflight(createListingBulkCrosspostPreflightRequest: CreateListingBulkCrosspostPreflightRequest, completion: @escaping (_ data: CreateListingBulkCrosspostPreflightResponse?, _ error: Error?) -> Void)
```

Preflight a bulk crosspost: which marketplaces can take the selection

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createListingBulkCrosspostPreflightRequest = CreateListingBulkCrosspostPreflightRequest(listingIds: ["listingIds_example"], filters: CreateListingBulkDeleteRequestFilters(listedMoreThanDays: 123, noSaleDays: 123, priceMin: 123, priceMax: 123, viewsLessThan: 123, favoritesLessThan: 123, quantityAvailableLessThanOrEqual: 123, listedOnLessThan: 123, listedOnAtLeast: 123, brandContains: "brandContains_example", hasAnyLabels: ["hasAnyLabels_example"], hasNoneLabels: ["hasNoneLabels_example"], condition: "condition_example"), platforms: ["platforms_example"]) // CreateListingBulkCrosspostPreflightRequest | 

// Preflight a bulk crosspost: which marketplaces can take the selection
ListingsAPI.createListingBulkCrosspostPreflight(createListingBulkCrosspostPreflightRequest: createListingBulkCrosspostPreflightRequest) { (response, error) in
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
 **createListingBulkCrosspostPreflightRequest** | **CreateListingBulkCrosspostPreflightRequest** |  | 

### Return type

**CreateListingBulkCrosspostPreflightResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createListingBulkDelete**
```swift
    open class func createListingBulkDelete(createListingBulkDeleteRequest: CreateListingBulkDeleteRequest, completion: @escaping (_ data: CreateListingBulkDeleteResponse?, _ error: Error?) -> Void)
```

Bulk archive + delist

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createListingBulkDeleteRequest = CreateListingBulkDeleteRequest(listingIds: ["listingIds_example"], allowLive: false, dryRun: false, filters: CreateListingBulkDeleteRequestFilters(listedMoreThanDays: 123, noSaleDays: 123, priceMin: 123, priceMax: 123, viewsLessThan: 123, favoritesLessThan: 123, quantityAvailableLessThanOrEqual: 123, listedOnLessThan: 123, listedOnAtLeast: 123, brandContains: "brandContains_example", hasAnyLabels: ["hasAnyLabels_example"], hasNoneLabels: ["hasNoneLabels_example"], condition: "condition_example")) // CreateListingBulkDeleteRequest | 

// Bulk archive + delist
ListingsAPI.createListingBulkDelete(createListingBulkDeleteRequest: createListingBulkDeleteRequest) { (response, error) in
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
 **createListingBulkDeleteRequest** | **CreateListingBulkDeleteRequest** |  | 

### Return type

**CreateListingBulkDeleteResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createListingBulkDelist**
```swift
    open class func createListingBulkDelist(createListingBulkDeleteRequest: CreateListingBulkDeleteRequest, completion: @escaping (_ data: CreateListingBulkDeleteResponse?, _ error: Error?) -> Void)
```

Bulk delist from platforms

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createListingBulkDeleteRequest = CreateListingBulkDeleteRequest(listingIds: ["listingIds_example"], allowLive: false, dryRun: false, filters: CreateListingBulkDeleteRequestFilters(listedMoreThanDays: 123, noSaleDays: 123, priceMin: 123, priceMax: 123, viewsLessThan: 123, favoritesLessThan: 123, quantityAvailableLessThanOrEqual: 123, listedOnLessThan: 123, listedOnAtLeast: 123, brandContains: "brandContains_example", hasAnyLabels: ["hasAnyLabels_example"], hasNoneLabels: ["hasNoneLabels_example"], condition: "condition_example")) // CreateListingBulkDeleteRequest | 

// Bulk delist from platforms
ListingsAPI.createListingBulkDelist(createListingBulkDeleteRequest: createListingBulkDeleteRequest) { (response, error) in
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
 **createListingBulkDeleteRequest** | **CreateListingBulkDeleteRequest** |  | 

### Return type

**CreateListingBulkDeleteResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createListingBulkDelistPreview**
```swift
    open class func createListingBulkDelistPreview(createListingBulkDeleteRequest: CreateListingBulkDeleteRequest, completion: @escaping (_ data: CreateListingBulkDelistPreviewResponse?, _ error: Error?) -> Void)
```

Preview which marketplaces a delist would touch

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createListingBulkDeleteRequest = CreateListingBulkDeleteRequest(listingIds: ["listingIds_example"], allowLive: false, dryRun: false, filters: CreateListingBulkDeleteRequestFilters(listedMoreThanDays: 123, noSaleDays: 123, priceMin: 123, priceMax: 123, viewsLessThan: 123, favoritesLessThan: 123, quantityAvailableLessThanOrEqual: 123, listedOnLessThan: 123, listedOnAtLeast: 123, brandContains: "brandContains_example", hasAnyLabels: ["hasAnyLabels_example"], hasNoneLabels: ["hasNoneLabels_example"], condition: "condition_example")) // CreateListingBulkDeleteRequest | 

// Preview which marketplaces a delist would touch
ListingsAPI.createListingBulkDelistPreview(createListingBulkDeleteRequest: createListingBulkDeleteRequest) { (response, error) in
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
 **createListingBulkDeleteRequest** | **CreateListingBulkDeleteRequest** |  | 

### Return type

**CreateListingBulkDelistPreviewResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createListingBulkDuplicate**
```swift
    open class func createListingBulkDuplicate(createListingBulkDuplicateRequest: CreateListingBulkDuplicateRequest, completion: @escaping (_ data: CreateListingBulkDuplicateResponse?, _ error: Error?) -> Void)
```

One draft copy of each listing (1-100), titled like the original. A listing that cannot be copied is reported on its row; after a plan-limit refusal the rest are reported refused.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createListingBulkDuplicateRequest = CreateListingBulkDuplicateRequest(ids: [123], keepPhotos: false, keepPlatformOverrides: false, resetSku: false, inventory: "inventory_example") // CreateListingBulkDuplicateRequest | 

// One draft copy of each listing (1-100), titled like the original. A listing that cannot be copied is reported on its row; after a plan-limit refusal the rest are reported refused.
ListingsAPI.createListingBulkDuplicate(createListingBulkDuplicateRequest: createListingBulkDuplicateRequest) { (response, error) in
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
 **createListingBulkDuplicateRequest** | **CreateListingBulkDuplicateRequest** |  | 

### Return type

**CreateListingBulkDuplicateResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createListingBulkHardDelete**
```swift
    open class func createListingBulkHardDelete(createListingBulkDeleteRequest: CreateListingBulkDeleteRequest, completion: @escaping (_ data: CreateListingBulkHardDeleteResponse?, _ error: Error?) -> Void)
```

Permanently delete listings (live ones need allowLive)

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createListingBulkDeleteRequest = CreateListingBulkDeleteRequest(listingIds: ["listingIds_example"], allowLive: false, dryRun: false, filters: CreateListingBulkDeleteRequestFilters(listedMoreThanDays: 123, noSaleDays: 123, priceMin: 123, priceMax: 123, viewsLessThan: 123, favoritesLessThan: 123, quantityAvailableLessThanOrEqual: 123, listedOnLessThan: 123, listedOnAtLeast: 123, brandContains: "brandContains_example", hasAnyLabels: ["hasAnyLabels_example"], hasNoneLabels: ["hasNoneLabels_example"], condition: "condition_example")) // CreateListingBulkDeleteRequest | 

// Permanently delete listings (live ones need allowLive)
ListingsAPI.createListingBulkHardDelete(createListingBulkDeleteRequest: createListingBulkDeleteRequest) { (response, error) in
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
 **createListingBulkDeleteRequest** | **CreateListingBulkDeleteRequest** |  | 

### Return type

**CreateListingBulkHardDeleteResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createListingBulkRelist**
```swift
    open class func createListingBulkRelist(createListingBulkRelistRequest: CreateListingBulkRelistRequest, completion: @escaping (_ data: CreateListingBulkDeleteResponse?, _ error: Error?) -> Void)
```

Bulk relist across platforms

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createListingBulkRelistRequest = CreateListingBulkRelistRequest(listingIds: ["listingIds_example"], platforms: ["platforms_example"], confirmOverFreeQuota: false, filters: CreateListingBulkDeleteRequestFilters(listedMoreThanDays: 123, noSaleDays: 123, priceMin: 123, priceMax: 123, viewsLessThan: 123, favoritesLessThan: 123, quantityAvailableLessThanOrEqual: 123, listedOnLessThan: 123, listedOnAtLeast: 123, brandContains: "brandContains_example", hasAnyLabels: ["hasAnyLabels_example"], hasNoneLabels: ["hasNoneLabels_example"], condition: "condition_example")) // CreateListingBulkRelistRequest | 

// Bulk relist across platforms
ListingsAPI.createListingBulkRelist(createListingBulkRelistRequest: createListingBulkRelistRequest) { (response, error) in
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
 **createListingBulkRelistRequest** | **CreateListingBulkRelistRequest** |  | 

### Return type

**CreateListingBulkDeleteResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createListingBulkUpdate**
```swift
    open class func createListingBulkUpdate(createListingBulkUpdateRequest: CreateListingBulkUpdateRequest, completion: @escaping (_ data: CreateListingBulkUpdateResponse?, _ error: Error?) -> Void)
```

Bulk update listing fields

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createListingBulkUpdateRequest = CreateListingBulkUpdateRequest(rows: [CreateListingBulkUpdateRequestRows(id: "id_example", fields: CreateListingBulkUpdateRequestRowsFields(title: "TODO", description: "TODO", price: "TODO", condition: "TODO", brand: "TODO", size: "TODO", colors: "TODO", categoryId: "TODO", tags: "TODO", quantity: "TODO", cogs: "TODO", sku: "TODO", policyPresetId: "TODO", package: "TODO", acceptOffers: "TODO", offerFloor: "TODO", platformPrice: "TODO", descriptionFooter: "TODO"))]) // CreateListingBulkUpdateRequest | 

// Bulk update listing fields
ListingsAPI.createListingBulkUpdate(createListingBulkUpdateRequest: createListingBulkUpdateRequest) { (response, error) in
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
 **createListingBulkUpdateRequest** | **CreateListingBulkUpdateRequest** |  | 

### Return type

**CreateListingBulkUpdateResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createListingBulkUpdatePreview**
```swift
    open class func createListingBulkUpdatePreview(createListingBulkUpdatePreviewRequest: CreateListingBulkUpdatePreviewRequest, completion: @escaping (_ data: CreateListingBulkUpdatePreviewResponse?, _ error: Error?) -> Void)
```

Preview a bulk listing field update

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createListingBulkUpdatePreviewRequest = CreateListingBulkUpdatePreviewRequest(listingIds: ["listingIds_example"], updates: CreateListingBulkUpdatePreviewRequestUpdates(title: CreateListingBulkUpdatePreviewRequestUpdatesTitle(action: "action_example", value: "value_example", find: "find_example", replace: "replace_example"), description: nil, price: CreateListingBulkUpdatePreviewRequestUpdatesPrice(action: "action_example", value: 123, rounding: "rounding_example"), condition: CreateListingBulkUpdatePreviewRequestUpdatesCondition(_set: "_set_example"), brand: CreateListingBulkUpdatePreviewRequestUpdatesBrand(_set: "_set_example"), size: nil, colors: CreateListingBulkUpdatePreviewRequestUpdatesColors(_set: ["_set_example"]), categoryId: CreateListingBulkUpdatePreviewRequestUpdatesCategoryId(_set: "TODO", platform: "platform_example"), tags: CreateListingBulkUpdatePreviewRequestUpdatesTags(add: ["add_example"], remove: ["remove_example"], _set: ["_set_example"]), quantity: CreateListingBulkUpdatePreviewRequestUpdatesQuantity(_set: 123, adjust: 123), cogs: CreateListingBulkUpdatePreviewRequestUpdatesCogs(_set: 123), sku: CreateListingBulkUpdatePreviewRequestUpdatesSku(_set: "_set_example", fromPreset: "fromPreset_example"), policyPresetId: CreateListingBulkUpdatePreviewRequestUpdatesPolicyPresetId(_set: "_set_example", clear: "clear_example"), package: CreateListingBulkUpdatePreviewRequestUpdatesPackage(weightLb: 123, weightOz: 123, lengthIn: 123, widthIn: 123, heightIn: 123), acceptOffers: CreateListingBulkUpdatePreviewRequestUpdatesAcceptOffers(_set: false), offerFloor: CreateListingBulkUpdatePreviewRequestUpdatesOfferFloor(_set: 123, percentOfPrice: 123), platformPrice: CreateListingBulkUpdatePreviewRequestUpdatesPlatformPrice(platform: "platform_example", op: "op_example", value: 123, rounding: "rounding_example"), descriptionFooter: CreateListingBulkUpdatePreviewRequestUpdatesDescriptionFooter(append: "append_example", remove: "remove_example")), allowLive: false, dryRun: false, filters: CreateListingBulkDeleteRequestFilters(listedMoreThanDays: 123, noSaleDays: 123, priceMin: 123, priceMax: 123, viewsLessThan: 123, favoritesLessThan: 123, quantityAvailableLessThanOrEqual: 123, listedOnLessThan: 123, listedOnAtLeast: 123, brandContains: "brandContains_example", hasAnyLabels: ["hasAnyLabels_example"], hasNoneLabels: ["hasNoneLabels_example"], condition: "condition_example")) // CreateListingBulkUpdatePreviewRequest | 

// Preview a bulk listing field update
ListingsAPI.createListingBulkUpdatePreview(createListingBulkUpdatePreviewRequest: createListingBulkUpdatePreviewRequest) { (response, error) in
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
 **createListingBulkUpdatePreviewRequest** | **CreateListingBulkUpdatePreviewRequest** |  | 

### Return type

**CreateListingBulkUpdatePreviewResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createListingById**
```swift
    open class func createListingById(createListingByIdRequest: CreateListingByIdRequest, completion: @escaping (_ data: CreateListingByIdResponse?, _ error: Error?) -> Void)
```

Fetch hydrated listings by ID

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createListingByIdRequest = CreateListingByIdRequest(ids: [123]) // CreateListingByIdRequest | 

// Fetch hydrated listings by ID
ListingsAPI.createListingById(createListingByIdRequest: createListingByIdRequest) { (response, error) in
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
 **createListingByIdRequest** | **CreateListingByIdRequest** |  | 

### Return type

**CreateListingByIdResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createListingChangeSetRevert**
```swift
    open class func createListingChangeSetRevert(id: String, completion: @escaping (_ data: CreateListingChangeSetRevertResponse?, _ error: Error?) -> Void)
```

Undo a change set.

Puts every listing of the change set back to its old values and pushes them to the marketplaces. Returns `changeSetId` (the undo, itself undoable), `reverted`, `skipped` ([{ listingId, field }]) and `bulkJobId`. 409 `change_set_already_reverted` when it was undone already; 400 `change_set_nothing_to_revert` when every field was edited again since, `change_set_revert_too_large` over 100 listings for fields other than title / description / price.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Undo a change set.
ListingsAPI.createListingChangeSetRevert(id: id) { (response, error) in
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

**CreateListingChangeSetRevertResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createListingCheckDuplicate**
```swift
    open class func createListingCheckDuplicate(createListingCheckDuplicateRequest: CreateListingCheckDuplicateRequest? = nil, completion: @escaping (_ data: CreateListingCheckDuplicateResponse?, _ error: Error?) -> Void)
```

Check whether the seller already owns something matching this title/photo, and what to do about it.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createListingCheckDuplicateRequest = CreateListingCheckDuplicateRequest(title: "title_example", images: ["images_example"], size: "size_example") // CreateListingCheckDuplicateRequest |  (optional)

// Check whether the seller already owns something matching this title/photo, and what to do about it.
ListingsAPI.createListingCheckDuplicate(createListingCheckDuplicateRequest: createListingCheckDuplicateRequest) { (response, error) in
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
 **createListingCheckDuplicateRequest** | **CreateListingCheckDuplicateRequest** |  | [optional] 

### Return type

**CreateListingCheckDuplicateResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createListingCombine**
```swift
    open class func createListingCombine(createListingMergeRequest: CreateListingMergeRequest, completion: @escaping (_ data: CreateListingCombineResponse?, _ error: Error?) -> Void)
```

Combine duplicate listings into one: sums their stock, delists and archives the rest.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createListingMergeRequest = CreateListingMergeRequest(keepListingId: "keepListingId_example", mergeListingIds: ["mergeListingIds_example"]) // CreateListingMergeRequest | 

// Combine duplicate listings into one: sums their stock, delists and archives the rest.
ListingsAPI.createListingCombine(createListingMergeRequest: createListingMergeRequest) { (response, error) in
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
 **createListingMergeRequest** | **CreateListingMergeRequest** |  | 

### Return type

**CreateListingCombineResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createListingCsvExport**
```swift
    open class func createListingCsvExport(completion: @escaping (_ data: String?, _ error: Error?) -> Void)
```

Export listings as CSV: the listings list query as `filter`, or `listingIds`, with `columns` [{ key, header }] (default: every column). Round-trips through csv/import (keep the Id column to update instead of adding).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Export listings as CSV: the listings list query as `filter`, or `listingIds`, with `columns` [{ key, header }] (default: every column). Round-trips through csv/import (keep the Id column to update instead of adding).
ListingsAPI.createListingCsvExport() { (response, error) in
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

**String**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: text/csv, application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createListingCsvImportCommit**
```swift
    open class func createListingCsvImportCommit(createListingCsvImportCommitRequest: CreateListingCsvImportCommitRequest, completion: @escaping (_ data: CreateListingCsvImportCommitResponse?, _ error: Error?) -> Void)
```

Import a listings CSV, all or nothing: rows without an Id become drafts, rows with one update only the cells that changed (blank cells are left alone). Any row problem is a 400 and nothing is written.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createListingCsvImportCommitRequest = CreateListingCsvImportCommitRequest(csv: "csv_example", mapping: "TODO") // CreateListingCsvImportCommitRequest | 

// Import a listings CSV, all or nothing: rows without an Id become drafts, rows with one update only the cells that changed (blank cells are left alone). Any row problem is a 400 and nothing is written.
ListingsAPI.createListingCsvImportCommit(createListingCsvImportCommitRequest: createListingCsvImportCommitRequest) { (response, error) in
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
 **createListingCsvImportCommitRequest** | **CreateListingCsvImportCommitRequest** |  | 

### Return type

**CreateListingCsvImportCommitResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createListingCsvImportValidate**
```swift
    open class func createListingCsvImportValidate(createListingCsvImportCommitRequest: CreateListingCsvImportCommitRequest, completion: @escaping (_ data: CreateListingCsvImportValidateResponse?, _ error: Error?) -> Void)
```

Check a listings CSV (at most 1000 rows) without writing: drafts it adds, listings it changes, row problems.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createListingCsvImportCommitRequest = CreateListingCsvImportCommitRequest(csv: "csv_example", mapping: "TODO") // CreateListingCsvImportCommitRequest | 

// Check a listings CSV (at most 1000 rows) without writing: drafts it adds, listings it changes, row problems.
ListingsAPI.createListingCsvImportValidate(createListingCsvImportCommitRequest: createListingCsvImportCommitRequest) { (response, error) in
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
 **createListingCsvImportCommitRequest** | **CreateListingCsvImportCommitRequest** |  | 

### Return type

**CreateListingCsvImportValidateResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createListingDelistOutcomeRetry**
```swift
    open class func createListingDelistOutcomeRetry(id: UUID, createListingDelistOutcomeRetryRequest: CreateListingDelistOutcomeRetryRequest, completion: @escaping (_ data: CreateListingDelistOutcomeRetryResponse?, _ error: Error?) -> Void)
```

Retry a sale's failed delist on one marketplace.

Returns { saleId, platform, code, message }: `pending` when the delist was sent again, `already_delisted` when the listing is no longer live there. 404 `not_found` without that outcome; 409 `conflict` when it did not fail.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let createListingDelistOutcomeRetryRequest = CreateListingDelistOutcomeRetryRequest(platform: "platform_example", accountSlot: 123) // CreateListingDelistOutcomeRetryRequest | 

// Retry a sale's failed delist on one marketplace.
ListingsAPI.createListingDelistOutcomeRetry(id: id, createListingDelistOutcomeRetryRequest: createListingDelistOutcomeRetryRequest) { (response, error) in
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
 **createListingDelistOutcomeRetryRequest** | **CreateListingDelistOutcomeRetryRequest** |  | 

### Return type

**CreateListingDelistOutcomeRetryResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createListingDiscrepancyResolve**
```swift
    open class func createListingDiscrepancyResolve(id: UUID, discrepancyId: UUID, createListingDiscrepancyResolveRequest: CreateListingDiscrepancyResolveRequest, completion: @escaping (_ data: CreateListingDiscrepancyResolveResponse?, _ error: Error?) -> Void)
```

Resolve a detected marketplace-drift discrepancy: accept the platform value, push ours back, relist to apply it, or dismiss.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let discrepancyId = 987 // UUID | 
let createListingDiscrepancyResolveRequest = CreateListingDiscrepancyResolveRequest(action: "action_example") // CreateListingDiscrepancyResolveRequest | 

// Resolve a detected marketplace-drift discrepancy: accept the platform value, push ours back, relist to apply it, or dismiss.
ListingsAPI.createListingDiscrepancyResolve(id: id, discrepancyId: discrepancyId, createListingDiscrepancyResolveRequest: createListingDiscrepancyResolveRequest) { (response, error) in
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
 **discrepancyId** | **UUID** |  | 
 **createListingDiscrepancyResolveRequest** | **CreateListingDiscrepancyResolveRequest** |  | 

### Return type

**CreateListingDiscrepancyResolveResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createListingDuplicate**
```swift
    open class func createListingDuplicate(id: UUID, createListingDuplicateRequest: CreateListingDuplicateRequest, completion: @escaping (_ data: CreateListingDuplicateResponse?, _ error: Error?) -> Void)
```

Copy a listing into 1-50 new drafts titled like the original (no \"[COPY]\" suffix; `duplicatedFromId` links back). Content, photos and overrides are copied; marketplace state, stats and sale state never are. Works on sold and archived listings too (list similar).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let createListingDuplicateRequest = CreateListingDuplicateRequest(count: 123, keepPhotos: false, keepPlatformOverrides: false, resetSku: false, inventory: "inventory_example") // CreateListingDuplicateRequest | 

// Copy a listing into 1-50 new drafts titled like the original (no \"[COPY]\" suffix; `duplicatedFromId` links back). Content, photos and overrides are copied; marketplace state, stats and sale state never are. Works on sold and archived listings too (list similar).
ListingsAPI.createListingDuplicate(id: id, createListingDuplicateRequest: createListingDuplicateRequest) { (response, error) in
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
 **createListingDuplicateRequest** | **CreateListingDuplicateRequest** |  | 

### Return type

**CreateListingDuplicateResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createListingImportByUrl**
```swift
    open class func createListingImportByUrl(id: UUID, createListingImportByUrlRequest: CreateListingImportByUrlRequest, completion: @escaping (_ data: CreateListingImportByUrlResponse?, _ error: Error?) -> Void)
```

Attach a real platform listing to this listing by pasting its live URL.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let createListingImportByUrlRequest = CreateListingImportByUrlRequest(platform: "platform_example", url: "url_example", accountSlot: 123) // CreateListingImportByUrlRequest | 

// Attach a real platform listing to this listing by pasting its live URL.
ListingsAPI.createListingImportByUrl(id: id, createListingImportByUrlRequest: createListingImportByUrlRequest) { (response, error) in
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
 **createListingImportByUrlRequest** | **CreateListingImportByUrlRequest** |  | 

### Return type

**CreateListingImportByUrlResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createListingIssueDismiss**
```swift
    open class func createListingIssueDismiss(key: String, createListingIssueDismissRequest: CreateListingIssueDismissRequest, completion: @escaping (_ data: CreateListingIssueDismissResponse?, _ error: Error?) -> Void)
```

Dismiss a listing issue for 7 or 30 days, or for good.

Returns { key, until } (until null = for good). The issue leaves the queue while it lasts.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let key = "key_example" // String | The issue key (from GET /api/v1/listings/issues).
let createListingIssueDismissRequest = CreateListingIssueDismissRequest(days: "TODO") // CreateListingIssueDismissRequest | 

// Dismiss a listing issue for 7 or 30 days, or for good.
ListingsAPI.createListingIssueDismiss(key: key, createListingIssueDismissRequest: createListingIssueDismissRequest) { (response, error) in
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
 **key** | **String** | The issue key (from GET /api/v1/listings/issues). | 
 **createListingIssueDismissRequest** | **CreateListingIssueDismissRequest** |  | 

### Return type

**CreateListingIssueDismissResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createListingIssueFix**
```swift
    open class func createListingIssueFix(key: String, completion: @escaping (_ data: CreateListingIssueFixResponse?, _ error: Error?) -> Void)
```

Run a listing issue's one-click fix.

delist (sold_but_live, partially_delisted), push_quantity, apply_price (the suggested price), retry_publish, check_status or link_inventory. Returns { key, verb, status, message, bulkJobId }: status `queued` (sent to the marketplace), `done` or `cleared` (nothing left to fix). 400 `manual_fix` for add_sku.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let key = "key_example" // String | The issue key (from GET /api/v1/listings/issues).

// Run a listing issue's one-click fix.
ListingsAPI.createListingIssueFix(key: key) { (response, error) in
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
 **key** | **String** | The issue key (from GET /api/v1/listings/issues). | 

### Return type

**CreateListingIssueFixResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createListingMagicFill**
```swift
    open class func createListingMagicFill(id: UUID, createListingMagicFillRequest: CreateListingMagicFillRequest, completion: @escaping (_ data: CreateListingMagicFillResponse?, _ error: Error?) -> Void)
```

Auto-fill empty fields on one platform tab from the master listing + AI/deterministic taxonomy resolution.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let createListingMagicFillRequest = CreateListingMagicFillRequest(platform: "platform_example", note: "note_example") // CreateListingMagicFillRequest | 

// Auto-fill empty fields on one platform tab from the master listing + AI/deterministic taxonomy resolution.
ListingsAPI.createListingMagicFill(id: id, createListingMagicFillRequest: createListingMagicFillRequest) { (response, error) in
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
 **createListingMagicFillRequest** | **CreateListingMagicFillRequest** |  | 

### Return type

**CreateListingMagicFillResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createListingMarketplaceFit**
```swift
    open class func createListingMarketplaceFit(createListingMarketplaceFitRequest: CreateListingMarketplaceFitRequest, completion: @escaping (_ data: CreateListingMarketplaceFitResponse?, _ error: Error?) -> Void)
```

Rank your marketplaces for an item: est. net after fees and price rules, days to sell, sell-through.

Pass `listingIds` (up to 200), or describe the item with `categoryId` (master category), `brand` and `price` (major units); `platforms` narrows the marketplaces (default: every one you are connected to). Each row: `listPriceCents` (per-platform override, else your price rules), `feeCents` and `feeSource` (schedule | history | flat), `estNetCents`, your `medianDaysToSell` and 30-day `sellThrough` there over the last 365 days for that category/brand, `sampleSize`, `estimated` (the segment had fewer than 5 sales there, so your overall figures were used), `score`, `recommended` (top 3) and a plain-words `reason`. Best first. A listingIds set with none of yours is a 404.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createListingMarketplaceFitRequest = CreateListingMarketplaceFitRequest(listingIds: ["listingIds_example"], categoryId: "categoryId_example", brand: "brand_example", price: 123, platforms: ["platforms_example"]) // CreateListingMarketplaceFitRequest | 

// Rank your marketplaces for an item: est. net after fees and price rules, days to sell, sell-through.
ListingsAPI.createListingMarketplaceFit(createListingMarketplaceFitRequest: createListingMarketplaceFitRequest) { (response, error) in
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
 **createListingMarketplaceFitRequest** | **CreateListingMarketplaceFitRequest** |  | 

### Return type

**CreateListingMarketplaceFitResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createListingMerge**
```swift
    open class func createListingMerge(createListingMergeRequest: CreateListingMergeRequest, completion: @escaping (_ data: CreateListingMergeResponse?, _ error: Error?) -> Void)
```

Merge the same item listed on different marketplaces into one listing; all stay live.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createListingMergeRequest = CreateListingMergeRequest(keepListingId: "keepListingId_example", mergeListingIds: ["mergeListingIds_example"]) // CreateListingMergeRequest | 

// Merge the same item listed on different marketplaces into one listing; all stay live.
ListingsAPI.createListingMerge(createListingMergeRequest: createListingMergeRequest) { (response, error) in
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
 **createListingMergeRequest** | **CreateListingMergeRequest** |  | 

### Return type

**CreateListingMergeResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createListingPhotoCleanup**
```swift
    open class func createListingPhotoCleanup(createListingPhotoCleanupRequest: CreateListingPhotoCleanupRequest, completion: @escaping (_ data: CreateListingPhotoCleanupResponse?, _ error: Error?) -> Void)
```

Clean up listing photos in bulk: remove the background, white or colour background, auto-crop, square, shadow. Each edited photo becomes a new photo; the one it replaced is kept and can be put back. Metered against the plan's monthly photo edits (failed photos are free). Returns a jobId to poll.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createListingPhotoCleanupRequest = CreateListingPhotoCleanupRequest(listingIds: [123], bulkBatchId: 123, batchItemIds: [123], ops: ["ops_example"], photoScope: "photoScope_example", pushToMarketplaces: false) // CreateListingPhotoCleanupRequest | 

// Clean up listing photos in bulk: remove the background, white or colour background, auto-crop, square, shadow. Each edited photo becomes a new photo; the one it replaced is kept and can be put back. Metered against the plan's monthly photo edits (failed photos are free). Returns a jobId to poll.
ListingsAPI.createListingPhotoCleanup(createListingPhotoCleanupRequest: createListingPhotoCleanupRequest) { (response, error) in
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
 **createListingPhotoCleanupRequest** | **CreateListingPhotoCleanupRequest** |  | 

### Return type

**CreateListingPhotoCleanupResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createListingPhotoVariantRevert**
```swift
    open class func createListingPhotoVariantRevert(variantId: UUID, completion: @escaping (_ data: CreateListingPhotoVariantRevertResponse?, _ error: Error?) -> Void)
```

Put back the photo a cleanup replaced (409 when the edited photo is no longer on the listing).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let variantId = 987 // UUID | 

// Put back the photo a cleanup replaced (409 when the edited photo is no longer on the listing).
ListingsAPI.createListingPhotoVariantRevert(variantId: variantId) { (response, error) in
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
 **variantId** | **UUID** |  | 

### Return type

**CreateListingPhotoVariantRevertResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createListingProposal**
```swift
    open class func createListingProposal(createListingProposalRequest: CreateListingProposalRequest? = nil, completion: @escaping (_ data: ListingProposalResponse?, _ error: Error?) -> Void)
```

Propose listing changes for review.

Exactly one of: `{ listingIds, generate: { fields: [title, description, specifics, tags], instructions? } }` (the AI writes each listing in the background: 202 with `status: generating`, poll GET /:id), `{ items: [{ listingId, field, after }] }` (fields: title, description, price, condition, brand, size, colors, tags) or `{ rows }` (a bulk-update rows body with \"set\" ops only). Values equal to the listing's are dropped; ones the store's automation guardrails stop are `blocked` with a `reason`. 400 `ai_key_required` without a usable AI key, `proposal_not_stageable` for an op that is not a \"set\".

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createListingProposalRequest = CreateListingProposalRequest(listingIds: ["listingIds_example"], generate: CreateListingProposalRequestGenerate(fields: [CreateListingProposalRequestGenerateFieldsItem()], instructions: "instructions_example"), items: [CreateListingProposalRequestItems(listingId: "listingId_example", field: "field_example", after: "TODO")], rows: [CreateListingProposalRequestRows(id: "id_example", fields: "TODO")], label: "label_example") // CreateListingProposalRequest |  (optional)

// Propose listing changes for review.
ListingsAPI.createListingProposal(createListingProposalRequest: createListingProposalRequest) { (response, error) in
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
 **createListingProposalRequest** | **CreateListingProposalRequest** |  | [optional] 

### Return type

**ListingProposalResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createListingProposalApply**
```swift
    open class func createListingProposalApply(id: String, createListingProposalApplyRequest: CreateListingProposalApplyRequest? = nil, completion: @escaping (_ data: CreateListingProposalApplyResponse?, _ error: Error?) -> Void)
```

Approve proposed changes.

Writes the chosen pending items (`itemIds`, or `all: true`) to the listings and pushes them to the marketplaces. An item whose listing changed since it was proposed, or that the guardrails stop, is `blocked` instead. Returns `proposal`, `applied`, `blocked`, `failed` and `changeSetId` (undo it with POST /v1/listings/change-sets/:id/revert). 409 `proposal_not_ready` while the AI is still writing it; 400 `proposal_nothing_pending` when none of the items sent is still pending.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let createListingProposalApplyRequest = CreateListingProposalApplyRequest(itemIds: ["itemIds_example"], all: false) // CreateListingProposalApplyRequest |  (optional)

// Approve proposed changes.
ListingsAPI.createListingProposalApply(id: id, createListingProposalApplyRequest: createListingProposalApplyRequest) { (response, error) in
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
 **createListingProposalApplyRequest** | **CreateListingProposalApplyRequest** |  | [optional] 

### Return type

**CreateListingProposalApplyResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createListingProposalRegenerate**
```swift
    open class func createListingProposalRegenerate(id: String, createListingProposalRegenerateRequest: CreateListingProposalRegenerateRequest? = nil, completion: @escaping (_ data: ListingProposalResponse?, _ error: Error?) -> Void)
```

Rewrite proposed changes with a new instruction.

The AI writes the chosen pending items (`itemIds`; none = every pending one, at most 25 listings) again following `instructions`. Each counts as one AI enhancement. 409 `proposal_not_ready` while the AI is still writing it; 400 `proposal_nothing_pending` when none of the items sent is still pending.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let createListingProposalRegenerateRequest = CreateListingProposalRegenerateRequest(instructions: "instructions_example", itemIds: ["itemIds_example"]) // CreateListingProposalRegenerateRequest |  (optional)

// Rewrite proposed changes with a new instruction.
ListingsAPI.createListingProposalRegenerate(id: id, createListingProposalRegenerateRequest: createListingProposalRegenerateRequest) { (response, error) in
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
 **createListingProposalRegenerateRequest** | **CreateListingProposalRegenerateRequest** |  | [optional] 

### Return type

**ListingProposalResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createListingProposalReject**
```swift
    open class func createListingProposalReject(id: String, createInventoryCsvExportRequest: CreateInventoryCsvExportRequest? = nil, completion: @escaping (_ data: ListingProposalResponse?, _ error: Error?) -> Void)
```

Reject proposed changes.

Rejects the chosen pending items (`itemIds`; none = every pending item). Nothing is written. 409 `proposal_not_ready` while the AI is still writing it; 400 `proposal_nothing_pending` when none of the items sent is still pending.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let createInventoryCsvExportRequest = CreateInventoryCsvExportRequest(itemIds: ["itemIds_example"]) // CreateInventoryCsvExportRequest |  (optional)

// Reject proposed changes.
ListingsAPI.createListingProposalReject(id: id, createInventoryCsvExportRequest: createInventoryCsvExportRequest) { (response, error) in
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
 **createInventoryCsvExportRequest** | **CreateInventoryCsvExportRequest** |  | [optional] 

### Return type

**ListingProposalResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createListingPublishTaskDiscard**
```swift
    open class func createListingPublishTaskDiscard(id: String, completion: @escaping (_ data: CreateListingPublishTaskDiscardResponse?, _ error: Error?) -> Void)
```

Discard a failed publish task.

Moves a failed task to `done` as `discarded`; nothing is sent to the marketplace. 404 for a task that is not yours; 409 for one that is not failed or was already retried or discarded.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Discard a failed publish task.
ListingsAPI.createListingPublishTaskDiscard(id: id) { (response, error) in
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

**CreateListingPublishTaskDiscardResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createListingPublishTaskRetry**
```swift
    open class func createListingPublishTaskRetry(createListingPublishTaskRetryRequest: CreateListingPublishTaskRetryRequest, completion: @escaping (_ data: CreateListingPublishTaskRetryResponse?, _ error: Error?) -> Void)
```

Retry failed publish tasks.

Body `{ taskIds: uuid[] (1-200), confirmOverFreeQuota? }`. Returns `{ retried: [{ taskId, bulkJobId }], skipped: [{ taskId, reason }] }`: a task that is not failed, already live on the marketplace, or refused by a plan or marketplace limit is skipped with the reason, never an error for the whole call.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createListingPublishTaskRetryRequest = CreateListingPublishTaskRetryRequest(taskIds: ["taskIds_example"], confirmOverFreeQuota: false) // CreateListingPublishTaskRetryRequest | 

// Retry failed publish tasks.
ListingsAPI.createListingPublishTaskRetry(createListingPublishTaskRetryRequest: createListingPublishTaskRetryRequest) { (response, error) in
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
 **createListingPublishTaskRetryRequest** | **CreateListingPublishTaskRetryRequest** |  | 

### Return type

**CreateListingPublishTaskRetryResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createListingRevisionRestore**
```swift
    open class func createListingRevisionRestore(id: String, revisionId: String, completion: @escaping (_ data: CreateListingChangeSetRevertResponse?, _ error: Error?) -> Void)
```

Restore a listing to an earlier version.

Puts the listing back to how it was before that revision: every field it or a later revision changed. 400 `revision_nothing_to_restore` when the listing already matches.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let revisionId = "revisionId_example" // String | 

// Restore a listing to an earlier version.
ListingsAPI.createListingRevisionRestore(id: id, revisionId: revisionId) { (response, error) in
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
 **revisionId** | **String** |  | 

### Return type

**CreateListingChangeSetRevertResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createListingSchedule**
```swift
    open class func createListingSchedule(createListingScheduleRequest: CreateListingScheduleRequest, completion: @escaping (_ data: CreateListingScheduleResponse?, _ error: Error?) -> Void)
```

Schedule a publish, delist or relist of listings for a time, or on a drip over days.

`verb` publish (default), delist or relist. mode `at`: every listing at `at`. mode `drip`: `perDay` a day from `startAt`, or spread across `times` (\"HH:MM\" in `tz`) each day. publish: `platforms` = where to publish (omitted = keep the ones booked); new marketplaces pass the plan, the monthly crosspost cap and the fee check (`confirmOverFreeQuota`). delist / relist: `platforms` omitted = every marketplace it is live on. Booking a listing again moves it. Returns { verb, scheduled, skipped[], firstAt, lastAt, days, message }.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createListingScheduleRequest = CreateListingScheduleRequest(ids: [123], verb: "verb_example", mode: "mode_example", at: Date(), perDay: 123, startAt: Date(), times: ["times_example"], tz: "tz_example", platforms: ["platforms_example"], confirmOverFreeQuota: false) // CreateListingScheduleRequest | 

// Schedule a publish, delist or relist of listings for a time, or on a drip over days.
ListingsAPI.createListingSchedule(createListingScheduleRequest: createListingScheduleRequest) { (response, error) in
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
 **createListingScheduleRequest** | **CreateListingScheduleRequest** |  | 

### Return type

**CreateListingScheduleResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createListingSearchParse**
```swift
    open class func createListingSearchParse(createListingSearchParseRequest: CreateListingSearchParseRequest, completion: @escaping (_ data: CreateListingSearchParseResponse?, _ error: Error?) -> Void)
```

Turn a request in words (\"sold Nike over $50 this month\") into listings filters, a summary and a suggested saved-view name, on your AI key. Invalid filter keys are dropped and named in `dropped`.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createListingSearchParseRequest = CreateListingSearchParseRequest(q: "q_example") // CreateListingSearchParseRequest | 

// Turn a request in words (\"sold Nike over $50 this month\") into listings filters, a summary and a suggested saved-view name, on your AI key. Invalid filter keys are dropped and named in `dropped`.
ListingsAPI.createListingSearchParse(createListingSearchParseRequest: createListingSearchParseRequest) { (response, error) in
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
 **createListingSearchParseRequest** | **CreateListingSearchParseRequest** |  | 

### Return type

**CreateListingSearchParseResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createListingTagBulk**
```swift
    open class func createListingTagBulk(createListingTagBulkRequest: CreateListingTagBulkRequest, completion: @escaping (_ data: CreateListingTagBulkResponse?, _ error: Error?) -> Void)
```

Add and/or remove tags on many listings (yours only; max 30 tags a listing, 40 chars a tag). `dryRun` reports what would change.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createListingTagBulkRequest = CreateListingTagBulkRequest(listingIds: ["listingIds_example"], add: ["add_example"], remove: ["remove_example"], dryRun: false) // CreateListingTagBulkRequest | 

// Add and/or remove tags on many listings (yours only; max 30 tags a listing, 40 chars a tag). `dryRun` reports what would change.
ListingsAPI.createListingTagBulk(createListingTagBulkRequest: createListingTagBulkRequest) { (response, error) in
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
 **createListingTagBulkRequest** | **CreateListingTagBulkRequest** |  | 

### Return type

**CreateListingTagBulkResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createListingTagRename**
```swift
    open class func createListingTagRename(createListingTagRenameRequest: CreateListingTagRenameRequest, completion: @escaping (_ data: CreateListingTagRenameResponse?, _ error: Error?) -> Void)
```

Rename a tag on every listing; merges into `to` when it already exists.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createListingTagRenameRequest = CreateListingTagRenameRequest(from: "from_example", to: "to_example") // CreateListingTagRenameRequest | 

// Rename a tag on every listing; merges into `to` when it already exists.
ListingsAPI.createListingTagRename(createListingTagRenameRequest: createListingTagRenameRequest) { (response, error) in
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
 **createListingTagRenameRequest** | **CreateListingTagRenameRequest** |  | 

### Return type

**CreateListingTagRenameResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createListingUnschedule**
```swift
    open class func createListingUnschedule(id: UUID, createListingUnscheduleRequest: CreateListingUnscheduleRequest, completion: @escaping (_ data: CreateListingUnscheduleResponse?, _ error: Error?) -> Void)
```

Take a listing off the scheduled queue.

Clears its scheduled publish (a draft stays a draft) and cancels its pending delist / relist. `verb` or `actionId` clears only that booking. Returns { listingId, cleared, message }.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let createListingUnscheduleRequest = CreateListingUnscheduleRequest(verb: "verb_example", actionId: 123) // CreateListingUnscheduleRequest | 

// Take a listing off the scheduled queue.
ListingsAPI.createListingUnschedule(id: id, createListingUnscheduleRequest: createListingUnscheduleRequest) { (response, error) in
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
 **createListingUnscheduleRequest** | **CreateListingUnscheduleRequest** |  | 

### Return type

**CreateListingUnscheduleResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createListingWordCheck**
```swift
    open class func createListingWordCheck(completion: @escaping (_ data: CreateListingWordCheckResponse?, _ error: Error?) -> Void)
```

Check a listing's words against the store's word alerts.

Body: { title?, description?, tags?, brand?, platforms? (marketplace ids; omitted = only the rules that apply everywhere, reported as \"all\"), overrides? ({ <platform>: { title?, description?, tags?, brand? } }, checked instead for that marketplace) }. Returns `blocked` (marketplaces a block hit stops) and `results` [{ platform, blocked, reason, hits: [{ ruleId, pattern, match, field, tagIndex?, start, end, severity, note }] }]. Nothing is saved.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Check a listing's words against the store's word alerts.
ListingsAPI.createListingWordCheck() { (response, error) in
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

**CreateListingWordCheckResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createListingWordRule**
```swift
    open class func createListingWordRule(completion: @escaping (_ data: CreateListingWordRuleResponse?, _ error: Error?) -> Void)
```

Add a word alert to the store.

Body: { platform? (a marketplace id or \"all\", default all), pattern (≤ 200 characters), match? (word: the whole word or phrase, any case | regex: your own pattern, any case), fields? (title, description, tags, brand; [] = all), severity? (warn | block: a block hit stops that marketplace's publish), note?, enabled? }. A regex that matches empty text or nests repeats is a 400. Returns the rule.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Add a word alert to the store.
ListingsAPI.createListingWordRule() { (response, error) in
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

**CreateListingWordRuleResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createLiveDestination**
```swift
    open class func createLiveDestination(createLiveDestinationRequest: CreateLiveDestinationRequest? = nil, completion: @escaping (_ data: LiveDestinationResponse?, _ error: Error?) -> Void)
```

Add a simulcast destination: platform (youtube | facebook | tiktok | instagram | custom), streamKey, optional label, rtmpUrl (rtmp:// or rtmps://; YouTube, Facebook and Instagram default to their standard server) and enabled (on for new shows, default true). The key is stored encrypted and never returned.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createLiveDestinationRequest = CreateLiveDestinationRequest(platform: "platform_example", streamKey: "streamKey_example", label: "label_example", rtmpUrl: "rtmpUrl_example", enabled: false) // CreateLiveDestinationRequest |  (optional)

// Add a simulcast destination: platform (youtube | facebook | tiktok | instagram | custom), streamKey, optional label, rtmpUrl (rtmp:// or rtmps://; YouTube, Facebook and Instagram default to their standard server) and enabled (on for new shows, default true). The key is stored encrypted and never returned.
ListingsAPI.createLiveDestination(createLiveDestinationRequest: createLiveDestinationRequest) { (response, error) in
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
 **createLiveDestinationRequest** | **CreateLiveDestinationRequest** |  | [optional] 

### Return type

**LiveDestinationResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createLiveDestinationTest**
```swift
    open class func createLiveDestinationTest(id: String, completion: @escaping (_ data: LiveDestinationResponse?, _ error: Error?) -> Void)
```

Test a simulcast destination: connects to its server (TLS for rtmps) and saves the result as lastTestOk / lastTestError. Does not send the stream key or any video.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Test a simulcast destination: connects to its server (TLS for rtmps) and saves the result as lastTestOk / lastTestError. Does not send the stream key or any video.
ListingsAPI.createLiveDestinationTest(id: id) { (response, error) in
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

**LiveDestinationResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createLiveStream**
```swift
    open class func createLiveStream(createLiveStreamRequest: CreateLiveStreamRequest, completion: @escaping (_ data: LiveStreamResponse?, _ error: Error?) -> Void)
```

Schedule a live show: title, start time, optional cover, category and the listings to feature (becomes the lineup, in order); `fromVault` names those that ship from your Crossly vault.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createLiveStreamRequest = CreateLiveStreamRequest(title: "title_example", scheduledAt: "scheduledAt_example", description: "description_example", coverImageUrl: "coverImageUrl_example", category: "category_example", platformListingIds: ["platformListingIds_example"], fromVault: [CreateLiveStreamRequestFromVault(platformListingId: "platformListingId_example", vaultItemId: "vaultItemId_example")], promote: UpdateLiveStreamPromoteRequest(story: false, push: false, email: false, shareCard: false)) // CreateLiveStreamRequest | 

// Schedule a live show: title, start time, optional cover, category and the listings to feature (becomes the lineup, in order); `fromVault` names those that ship from your Crossly vault.
ListingsAPI.createLiveStream(createLiveStreamRequest: createLiveStreamRequest) { (response, error) in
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
 **createLiveStreamRequest** | **CreateLiveStreamRequest** |  | 

### Return type

**LiveStreamResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createLiveStreamClip**
```swift
    open class func createLiveStreamClip(id: String, createLiveStreamClipRequest: CreateLiveStreamClipRequest? = nil, completion: @escaping (_ data: CreateLiveStreamClipResponse?, _ error: Error?) -> Void)
```

Cut a shoppable clip from an ended show’s replay: startSec / endSec (at most 180 s apart), optional title and up to 12 of your listing ids it sells. Needs a Cloudflare Stream replay; the clip shows in the store profile’s Clips block.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let createLiveStreamClipRequest = CreateLiveStreamClipRequest(startSec: "TODO", endSec: "TODO", title: "title_example", listingIds: ["listingIds_example"]) // CreateLiveStreamClipRequest |  (optional)

// Cut a shoppable clip from an ended show’s replay: startSec / endSec (at most 180 s apart), optional title and up to 12 of your listing ids it sells. Needs a Cloudflare Stream replay; the clip shows in the store profile’s Clips block.
ListingsAPI.createLiveStreamClip(id: id, createLiveStreamClipRequest: createLiveStreamClipRequest) { (response, error) in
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
 **createLiveStreamClipRequest** | **CreateLiveStreamClipRequest** |  | [optional] 

### Return type

**CreateLiveStreamClipResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createLiveStreamConnection**
```swift
    open class func createLiveStreamConnection(id: String, completion: @escaping (_ data: CreateLiveStreamConnectionResponse?, _ error: Error?) -> Void)
```

The show’s video connection, minted on first call and identical after: RTMP(S) server + stream key, SRT URL, WHIP URL for browser publishing (null where the ingest has none) and the HLS playback URL. configured=false (with a reason) when the deployment has no streaming provider.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// The show’s video connection, minted on first call and identical after: RTMP(S) server + stream key, SRT URL, WHIP URL for browser publishing (null where the ingest has none) and the HLS playback URL. configured=false (with a reason) when the deployment has no streaming provider.
ListingsAPI.createLiveStreamConnection(id: id) { (response, error) in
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

**CreateLiveStreamConnectionResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createLiveStreamConnectionRotate**
```swift
    open class func createLiveStreamConnectionRotate(id: String, completion: @escaping (_ data: CreateLiveStreamConnectionResponse?, _ error: Error?) -> Void)
```

Replace the show’s stream key (e.g. after it was shown on screen). Refused while the show is live.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Replace the show’s stream key (e.g. after it was shown on screen). Refused while the show is live.
ListingsAPI.createLiveStreamConnectionRotate(id: id) { (response, error) in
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

**CreateLiveStreamConnectionResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createLiveStreamEnd**
```swift
    open class func createLiveStreamEnd(id: String, completion: @escaping (_ data: LiveStreamResponse?, _ error: Error?) -> Void)
```

End the show. Idempotent.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// End the show. Idempotent.
ListingsAPI.createLiveStreamEnd(id: id) { (response, error) in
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

**LiveStreamResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createLiveStreamNextLineup**
```swift
    open class func createLiveStreamNextLineup(createLiveStreamNextLineupRequest: CreateLiveStreamNextLineupRequest, completion: @escaping (_ data: CreateLiveStreamNextLineupResponse?, _ error: Error?) -> Void)
```

Put a vaulted unit on the block: its Crossly listing joins the end of your next scheduled show, shipping from the vault when it sells. The unit must be one you sent in, on the shelf, with its item live on Crossly.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createLiveStreamNextLineupRequest = CreateLiveStreamNextLineupRequest(vaultItemId: "vaultItemId_example") // CreateLiveStreamNextLineupRequest | 

// Put a vaulted unit on the block: its Crossly listing joins the end of your next scheduled show, shipping from the vault when it sells. The unit must be one you sent in, on the shelf, with its item live on Crossly.
ListingsAPI.createLiveStreamNextLineup(createLiveStreamNextLineupRequest: createLiveStreamNextLineupRequest) { (response, error) in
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
 **createLiveStreamNextLineupRequest** | **CreateLiveStreamNextLineupRequest** |  | 

### Return type

**CreateLiveStreamNextLineupResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createLiveStreamPinLaunch**
```swift
    open class func createLiveStreamPinLaunch(id: String, completion: @escaping (_ data: OkResponse?, _ error: Error?) -> Void)
```

Pin one of your live NFT launches on your live show; viewers mint it from the stream. Returns `{ ok }`.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Pin one of your live NFT launches on your live show; viewers mint it from the stream. Returns `{ ok }`.
ListingsAPI.createLiveStreamPinLaunch(id: id) { (response, error) in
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

**OkResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createLiveStreamStart**
```swift
    open class func createLiveStreamStart(id: String, completion: @escaping (_ data: LiveStreamResponse?, _ error: Error?) -> Void)
```

Go live: the show’s status becomes live and followers are notified once. Idempotent while live; refused once ended.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Go live: the show’s status becomes live and followers are notified once. Idempotent while live; refused once ended.
ListingsAPI.createLiveStreamStart(id: id) { (response, error) in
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

**LiveStreamResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createPassport**
```swift
    open class func createPassport(createPassportRequest: CreatePassportRequest, completion: @escaping (_ data: PassportResponse?, _ error: Error?) -> Void)
```

Register a product passport for a Crossly listing or an inventory item you sell, optionally bound to an NFC tag UID (hex). Active at once. Returns the URL to write to the NFC tag or print as a QR; ownership then follows the item’s sales. For several items with photos and labels, use the drafts flow (POST /passports/drafts).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createPassportRequest = CreatePassportRequest(platformListingId: "platformListingId_example", inventoryItemId: "inventoryItemId_example", tagUid: "tagUid_example") // CreatePassportRequest | 

// Register a product passport for a Crossly listing or an inventory item you sell, optionally bound to an NFC tag UID (hex). Active at once. Returns the URL to write to the NFC tag or print as a QR; ownership then follows the item’s sales. For several items with photos and labels, use the drafts flow (POST /passports/drafts).
ListingsAPI.createPassport(createPassportRequest: createPassportRequest) { (response, error) in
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
 **createPassportRequest** | **CreatePassportRequest** |  | 

### Return type

**PassportResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createPassportDraft**
```swift
    open class func createPassportDraft(createPassportDraftRequest: CreatePassportDraftRequest? = nil, completion: @escaping (_ data: PassportDraftResponse?, _ error: Error?) -> Void)
```

Start a passport draft for up to 100 inventory items (or Crossly listings): one draft passport per item with its code reserved. Items whose every unit already has a passport come back in skipped.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createPassportDraftRequest = CreatePassportDraftRequest(inventoryItemIds: ["inventoryItemIds_example"], platformListingIds: ["platformListingIds_example"]) // CreatePassportDraftRequest |  (optional)

// Start a passport draft for up to 100 inventory items (or Crossly listings): one draft passport per item with its code reserved. Items whose every unit already has a passport come back in skipped.
ListingsAPI.createPassportDraft(createPassportDraftRequest: createPassportDraftRequest) { (response, error) in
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
 **createPassportDraftRequest** | **CreatePassportDraftRequest** |  | [optional] 

### Return type

**PassportDraftResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createPassportDraftActivate**
```swift
    open class func createPassportDraftActivate(id: String, completion: @escaping (_ data: PassportDraftResponse?, _ error: Error?) -> Void)
```

Activate every passport of a draft: their pages open for anyone who scans the tag or QR. Closes the draft’s capture link.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Activate every passport of a draft: their pages open for anyone who scans the tag or QR. Closes the draft’s capture link.
ListingsAPI.createPassportDraftActivate(id: id) { (response, error) in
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

**PassportDraftResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createPassportDraftCaptureLink**
```swift
    open class func createPassportDraftCaptureLink(id: String, completion: @escaping (_ data: CreatePassportDraftCaptureLinkResponse?, _ error: Error?) -> Void)
```

A link (and its QR as SVG) any phone opens with no sign-in to add photos, serials and NFC tags to this draft. Open 30 minutes after its last use, 4 hours at most; minting a new one closes the old.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// A link (and its QR as SVG) any phone opens with no sign-in to add photos, serials and NFC tags to this draft. Open 30 minutes after its last use, 4 hours at most; minting a new one closes the old.
ListingsAPI.createPassportDraftCaptureLink(id: id) { (response, error) in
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

**CreatePassportDraftCaptureLinkResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createPassportPrint**
```swift
    open class func createPassportPrint(createPassportPrintRequest: CreatePassportPrintRequest? = nil, completion: @escaping (_ data: CreatePassportPrintResponse?, _ error: Error?) -> Void)
```

Print passport labels: sent to your printer agent (the Crossly desktop app includes one) when it is online and prints the template, else a signed PDF link with the reason. Templates: sticker-2in, sticker-1in, label-4x6, hang-tag, sheet-letter, sheet-a4, transfer-card.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createPassportPrintRequest = CreatePassportPrintRequest(passportIds: ["passportIds_example"], template: "template_example", agentId: "agentId_example", printerName: "printerName_example", copies: 123, pdfOnly: false) // CreatePassportPrintRequest |  (optional)

// Print passport labels: sent to your printer agent (the Crossly desktop app includes one) when it is online and prints the template, else a signed PDF link with the reason. Templates: sticker-2in, sticker-1in, label-4x6, hang-tag, sheet-letter, sheet-a4, transfer-card.
ListingsAPI.createPassportPrint(createPassportPrintRequest: createPassportPrintRequest) { (response, error) in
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
 **createPassportPrintRequest** | **CreatePassportPrintRequest** |  | [optional] 

### Return type

**CreatePassportPrintResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createPassportRevoke**
```swift
    open class func createPassportRevoke(id: String, completion: @escaping (_ data: PassportResponse?, _ error: Error?) -> Void)
```

Revoke a passport (a lost or misprinted tag). Refused once the item has sold — the passport is then part of its history.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Revoke a passport (a lost or misprinted tag). Refused once the item has sold — the passport is then part of its history.
ListingsAPI.createPassportRevoke(id: id) { (response, error) in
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

**PassportResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createPassportTag**
```swift
    open class func createPassportTag(id: String, createPassportTagRequest: CreatePassportTagRequest, completion: @escaping (_ data: PassportResponse?, _ error: Error?) -> Void)
```

Bind (or re-bind) a passport to the NFC tag you wrote its nfcUrl to: the tag UID (hex), and whether you locked the tag read-only. Refused once the item has sold, for a locked tag, or a tag already on another item.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let createPassportTagRequest = CreatePassportTagRequest(tagUid: "tagUid_example", locked: false, written: false) // CreatePassportTagRequest | 

// Bind (or re-bind) a passport to the NFC tag you wrote its nfcUrl to: the tag UID (hex), and whether you locked the tag read-only. Refused once the item has sold, for a locked tag, or a tag already on another item.
ListingsAPI.createPassportTag(id: id, createPassportTagRequest: createPassportTagRequest) { (response, error) in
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
 **createPassportTagRequest** | **CreatePassportTagRequest** |  | 

### Return type

**PassportResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createRentalBulkRentable**
```swift
    open class func createRentalBulkRentable(createRentalBulkRentableRequest: CreateRentalBulkRentableRequest, completion: @escaping (_ data: CreateRentalBulkRentableResponse?, _ error: Error?) -> Void)
```

Make up to 200 Crossly listings rentable with the same options (a day rate, or a share of each price).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createRentalBulkRentableRequest = CreateRentalBulkRentableRequest(listingIds: ["listingIds_example"], options: "TODO", percentOfPriceBps: 123) // CreateRentalBulkRentableRequest | 

// Make up to 200 Crossly listings rentable with the same options (a day rate, or a share of each price).
ListingsAPI.createRentalBulkRentable(createRentalBulkRentableRequest: createRentalBulkRentableRequest) { (response, error) in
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
 **createRentalBulkRentableRequest** | **CreateRentalBulkRentableRequest** |  | 

### Return type

**CreateRentalBulkRentableResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createShopLimitRequest**
```swift
    open class func createShopLimitRequest(createShopLimitRequestRequest: CreateShopLimitRequestRequest, completion: @escaping (_ data: CreateShopLimitRequestResponse?, _ error: Error?) -> Void)
```

Ask for a higher Crossly Shop selling limit.

One pending request at a time (409 otherwise). Approved on the spot when your last 90 days are clean (no auto-cancelled orders, disputes lost or chargebacks lost) and every number asked is at most twice your current limit; otherwise Crossly staff review it. `valueCents` is US cents.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createShopLimitRequestRequest = CreateShopLimitRequestRequest(listings: 123, valueCents: 123, reason: "reason_example") // CreateShopLimitRequestRequest | 

// Ask for a higher Crossly Shop selling limit.
ListingsAPI.createShopLimitRequest(createShopLimitRequestRequest: createShopLimitRequestRequest) { (response, error) in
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
 **createShopLimitRequestRequest** | **CreateShopLimitRequestRequest** |  | 

### Return type

**CreateShopLimitRequestResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createStory**
```swift
    open class func createStory(createStoryRequest: CreateStoryRequest, completion: @escaping (_ data: CreateStoryResponse?, _ error: Error?) -> Void)
```

Share a story: 1–10 slides played in order. Each slide is a photo or video plus optional overlays (positions are fractions of the 9:16 frame). Listing stickers must be your own Crossly listings and also tag the slide; @mentions must be real shops. audience: everyone | followers; expiresInHours: 6, 12, 24 or 48; publishAt (ISO, up to 30 days ahead) schedules it: buyers see it from then, and it expires its hours after.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createStoryRequest = CreateStoryRequest(slides: [CreateStoryRequestSlides(mediaUrl: "mediaUrl_example", mediaKind: "mediaKind_example", caption: "caption_example", taggedListingIds: ["taggedListingIds_example"], overlays: ["TODO"], fit: "fit_example", mediaTransform: ListStorefrontHighlightsItemItemsMediaTransform(scale: 123, x: 123, y: 123))], audience: "audience_example", expiresInHours: 123, publishAt: "publishAt_example") // CreateStoryRequest | 

// Share a story: 1–10 slides played in order. Each slide is a photo or video plus optional overlays (positions are fractions of the 9:16 frame). Listing stickers must be your own Crossly listings and also tag the slide; @mentions must be real shops. audience: everyone | followers; expiresInHours: 6, 12, 24 or 48; publishAt (ISO, up to 30 days ahead) schedules it: buyers see it from then, and it expires its hours after.
ListingsAPI.createStory(createStoryRequest: createStoryRequest) { (response, error) in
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
 **createStoryRequest** | **CreateStoryRequest** |  | 

### Return type

**CreateStoryResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createVariationGroup**
```swift
    open class func createVariationGroup(createVariationGroupRequest: CreateVariationGroupRequest, completion: @escaping (_ data: CreateVariationGroupResponse?, _ error: Error?) -> Void)
```

Group listings you already have: a variation (one product, an axis such as Size) or a purchase-rule group (\"buy any 3\").

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createVariationGroupRequest = CreateVariationGroupRequest(members: [CreateVariationGroupRequestMembers(listingId: "listingId_example", axisValue: "axisValue_example", options: "TODO")], kind: "kind_example", title: "title_example", axisName: "axisName_example", axes: [CreateVariationGroupGenerateMatrixRequestAxes(name: "name_example", values: ["values_example"])], rule: CreateVariationGroupRequestRule(minQty: 123, minSpendCents: 123, note: "note_example", allowPairWithAnyItem: false)) // CreateVariationGroupRequest | 

// Group listings you already have: a variation (one product, an axis such as Size) or a purchase-rule group (\"buy any 3\").
ListingsAPI.createVariationGroup(createVariationGroupRequest: createVariationGroupRequest) { (response, error) in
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
 **createVariationGroupRequest** | **CreateVariationGroupRequest** |  | 

### Return type

**CreateVariationGroupResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createVariationGroupGenerate**
```swift
    open class func createVariationGroupGenerate(createVariationGroupGenerateRequest: CreateVariationGroupGenerateRequest, completion: @escaping (_ data: CreateVariationGroupGenerateResponse?, _ error: Error?) -> Void)
```

Turn one listing into a variation group: each new value becomes its own listing (a copy, with its own price, quantity and SKU) and all of them one group.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createVariationGroupGenerateRequest = CreateVariationGroupGenerateRequest(sourceListingId: "sourceListingId_example", axisName: "axisName_example", sourceValue: "sourceValue_example", options: [CreateVariationGroupGenerateRequestOptions(value: "value_example", price: 123, quantity: 123, sku: "sku_example")]) // CreateVariationGroupGenerateRequest | 

// Turn one listing into a variation group: each new value becomes its own listing (a copy, with its own price, quantity and SKU) and all of them one group.
ListingsAPI.createVariationGroupGenerate(createVariationGroupGenerateRequest: createVariationGroupGenerateRequest) { (response, error) in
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
 **createVariationGroupGenerateRequest** | **CreateVariationGroupGenerateRequest** |  | 

### Return type

**CreateVariationGroupGenerateResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createVariationGroupGenerateMatrix**
```swift
    open class func createVariationGroupGenerateMatrix(createVariationGroupGenerateMatrixRequest: CreateVariationGroupGenerateMatrixRequest, completion: @escaping (_ data: CreateVariationGroupGenerateMatrixResponse?, _ error: Error?) -> Void)
```

Turn one listing into a variation group over up to three axes (Size × Color): each other cell is a listing you already have (listingId) or a new copy of this one with its own price, quantity and SKU.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createVariationGroupGenerateMatrixRequest = CreateVariationGroupGenerateMatrixRequest(sourceListingId: "sourceListingId_example", axes: [CreateVariationGroupGenerateMatrixRequestAxes(name: "name_example", values: ["values_example"])], sourceOptions: "TODO", cells: [CreateVariationGroupGenerateMatrixRequestCells(options: "TODO", listingId: "listingId_example", price: 123, quantity: 123, sku: "sku_example")]) // CreateVariationGroupGenerateMatrixRequest | 

// Turn one listing into a variation group over up to three axes (Size × Color): each other cell is a listing you already have (listingId) or a new copy of this one with its own price, quantity and SKU.
ListingsAPI.createVariationGroupGenerateMatrix(createVariationGroupGenerateMatrixRequest: createVariationGroupGenerateMatrixRequest) { (response, error) in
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
 **createVariationGroupGenerateMatrixRequest** | **CreateVariationGroupGenerateMatrixRequest** |  | 

### Return type

**CreateVariationGroupGenerateMatrixResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createVariationGroupPublish**
```swift
    open class func createVariationGroupPublish(id: String, createVariationGroupPublishRequest: CreateVariationGroupPublishRequest, completion: @escaping (_ data: CreateVariationGroupPublishResponse?, _ error: Error?) -> Void)
```

Publish a variation group per platform: one listing with a variation picker where the platform supports it (eBay, Shopify, Etsy), one per option elsewhere. Each platform reports its own outcome.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let createVariationGroupPublishRequest = CreateVariationGroupPublishRequest(platforms: ["platforms_example"], accountSlot: 123) // CreateVariationGroupPublishRequest | 

// Publish a variation group per platform: one listing with a variation picker where the platform supports it (eBay, Shopify, Etsy), one per option elsewhere. Each platform reports its own outcome.
ListingsAPI.createVariationGroupPublish(id: id, createVariationGroupPublishRequest: createVariationGroupPublishRequest) { (response, error) in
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
 **createVariationGroupPublishRequest** | **CreateVariationGroupPublishRequest** |  | 

### Return type

**CreateVariationGroupPublishResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createVideoStudioFinalize**
```swift
    open class func createVideoStudioFinalize(createVideoStudioFinalizeRequest: CreateVideoStudioFinalizeRequest? = nil, completion: @escaping (_ data: CreateVideoStudioFinalizeResponse?, _ error: Error?) -> Void)
```

Check an uploaded listing video (exists, MP4, size) and, with listingId, set it as that listing's video.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createVideoStudioFinalizeRequest = CreateVideoStudioFinalizeRequest(objectKey: "objectKey_example", listingId: "listingId_example", width: 123, height: 123, jobId: "jobId_example", credits: 123) // CreateVideoStudioFinalizeRequest |  (optional)

// Check an uploaded listing video (exists, MP4, size) and, with listingId, set it as that listing's video.
ListingsAPI.createVideoStudioFinalize(createVideoStudioFinalizeRequest: createVideoStudioFinalizeRequest) { (response, error) in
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
 **createVideoStudioFinalizeRequest** | **CreateVideoStudioFinalizeRequest** |  | [optional] 

### Return type

**CreateVideoStudioFinalizeResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createVideoStudioUploadUrl**
```swift
    open class func createVideoStudioUploadUrl(completion: @escaping (_ data: CreateVideoStudioUploadUrlResponse?, _ error: Error?) -> Void)
```

Presign an R2 PUT (video/mp4, 15 min) for a listing video; finalize it after the upload.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Presign an R2 PUT (video/mp4, 15 min) for a listing video; finalize it after the upload.
ListingsAPI.createVideoStudioUploadUrl() { (response, error) in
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

**CreateVideoStudioUploadUrlResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deleteEvent**
```swift
    open class func deleteEvent(id: String, completion: @escaping (_ data: DeleteEventResponse?, _ error: Error?) -> Void)
```

Delete a draft, or cancel a published event (its page then says it was called off).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Delete a draft, or cancel a published event (its page then says it was called off).
ListingsAPI.deleteEvent(id: id) { (response, error) in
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

**DeleteEventResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deleteListing**
```swift
    open class func deleteListing(id: UUID, platforms: String? = nil, platformListingIds: String? = nil, completion: @escaping (_ data: DeleteListingResponse?, _ error: Error?) -> Void)
```

Delist a listing (optionally narrowed to specific platforms via ?platforms=).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let platforms = "platforms_example" // String | Comma-separated platform slugs to limit the delist fan-out. (optional)
let platformListingIds = "platformListingIds_example" // String | Comma-separated platform listing ids — end only those copies (e.g. one eBay site's copy). (optional)

// Delist a listing (optionally narrowed to specific platforms via ?platforms=).
ListingsAPI.deleteListing(id: id, platforms: platforms, platformListingIds: platformListingIds) { (response, error) in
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
 **platforms** | **String** | Comma-separated platform slugs to limit the delist fan-out. | [optional] 
 **platformListingIds** | **String** | Comma-separated platform listing ids — end only those copies (e.g. one eBay site&#39;s copy). | [optional] 

### Return type

**DeleteListingResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deleteListingTag**
```swift
    open class func deleteListingTag(tag: String, completion: @escaping (_ data: UpdatedResponse?, _ error: Error?) -> Void)
```

Remove a tag (any case) from every listing.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let tag = "tag_example" // String | 

// Remove a tag (any case) from every listing.
ListingsAPI.deleteListingTag(tag: tag) { (response, error) in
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
 **tag** | **String** |  | 

### Return type

**UpdatedResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deleteListingWordRule**
```swift
    open class func deleteListingWordRule(id: String, completion: @escaping (_ data: DeleteListingWordRuleResponse?, _ error: Error?) -> Void)
```

Remove a word alert.

Removes the store's own rule (`deleted: true`). For a built-in it removes the store's changes, so Crossly's version applies again (`deleted: false`, `rule`).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Remove a word alert.
ListingsAPI.deleteListingWordRule(id: id) { (response, error) in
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

**DeleteListingWordRuleResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deleteLiveClip**
```swift
    open class func deleteLiveClip(clipId: String, completion: @escaping (_ data: DeleteLiveClipResponse?, _ error: Error?) -> Void)
```

Take a clip down.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let clipId = "clipId_example" // String | 

// Take a clip down.
ListingsAPI.deleteLiveClip(clipId: clipId) { (response, error) in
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
 **clipId** | **String** |  | 

### Return type

**DeleteLiveClipResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deleteLiveDestination**
```swift
    open class func deleteLiveDestination(id: String, completion: @escaping (_ data: DeleteStoryResponse?, _ error: Error?) -> Void)
```

Remove a simulcast destination. Refused while a live show is sending to it.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Remove a simulcast destination. Refused while a live show is sending to it.
ListingsAPI.deleteLiveDestination(id: id) { (response, error) in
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

# **deleteLiveStreamPinLaunch**
```swift
    open class func deleteLiveStreamPinLaunch(id: String, completion: @escaping (_ data: OkResponse?, _ error: Error?) -> Void)
```

Unpin the launch from your live show. Returns `{ ok }`.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Unpin the launch from your live show. Returns `{ ok }`.
ListingsAPI.deleteLiveStreamPinLaunch(id: id) { (response, error) in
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

**OkResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deleteRentalOffer**
```swift
    open class func deleteRentalOffer(platformListingId: String, completion: @escaping (_ data: DeleteLiveClipResponse?, _ error: Error?) -> Void)
```

Stop offering a listing for rent (existing bookings stand).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let platformListingId = "platformListingId_example" // String | 

// Stop offering a listing for rent (existing bookings stand).
ListingsAPI.deleteRentalOffer(platformListingId: platformListingId) { (response, error) in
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
 **platformListingId** | **String** |  | 

### Return type

**DeleteLiveClipResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deleteStory**
```swift
    open class func deleteStory(id: String, completion: @escaping (_ data: DeleteStoryResponse?, _ error: Error?) -> Void)
```

Take one story slide down before it expires.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Take one story slide down before it expires.
ListingsAPI.deleteStory(id: id) { (response, error) in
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

# **deleteVariationGroup**
```swift
    open class func deleteVariationGroup(id: String, completion: @escaping (_ data: DeleteLiveClipResponse?, _ error: Error?) -> Void)
```

Dissolve a group. Its options stay as ordinary listings.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Dissolve a group. Its options stay as ordinary listings.
ListingsAPI.deleteVariationGroup(id: id) { (response, error) in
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

# **getEvent**
```swift
    open class func getEvent(id: String, completion: @escaping (_ data: EventResponse?, _ error: Error?) -> Void)
```

One of your events.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// One of your events.
ListingsAPI.getEvent(id: id) { (response, error) in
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

**EventResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getEventAnalytic**
```swift
    open class func getEventAnalytic(id: String, completion: @escaping (_ data: GetEventAnalyticResponse?, _ error: Error?) -> Void)
```

Views, RSVPs, and what the linked listings sold on Crossly during the event (orders, units, revenue in cents).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Views, RSVPs, and what the linked listings sold on Crossly during the event (orders, units, revenue in cents).
ListingsAPI.getEventAnalytic(id: id) { (response, error) in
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

**GetEventAnalyticResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getListing**
```swift
    open class func getListing(id: UUID, completion: @escaping (_ data: GetListingResponse?, _ error: Error?) -> Void)
```

Get one listing with its platform rows.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// Get one listing with its platform rows.
ListingsAPI.getListing(id: id) { (response, error) in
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

**GetListingResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getListingChangeSet**
```swift
    open class func getListingChangeSet(id: String, completion: @escaping (_ data: GetListingChangeSetResponse?, _ error: Error?) -> Void)
```

Get a change set with its revisions.

The change set and up to 200 of its revisions, each with its field `diff` ({ field: { from, to } }).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Get a change set with its revisions.
ListingsAPI.getListingChangeSet(id: id) { (response, error) in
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

**GetListingChangeSetResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getListingCsvColumn**
```swift
    open class func getListingCsvColumn(completion: @escaping (_ data: GetListingCsvColumnResponse?, _ error: Error?) -> Void)
```

The columns a listings CSV export can carry (master fields + each connected marketplace) and the saved presets.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// The columns a listings CSV export can carry (master fields + each connected marketplace) and the saved presets.
ListingsAPI.getListingCsvColumn() { (response, error) in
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

**GetListingCsvColumnResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getListingDefault**
```swift
    open class func getListingDefault(completion: @escaping (_ data: GetListingDefaultResponse?, _ error: Error?) -> Void)
```

Get the store's listing defaults.

`ai` ({ tone: neutral | friendly | professional | humorous, length: standard | concise, `fillOptionalFields`, `instructions` { title, description, condition }, `templates` [{ id, name, prompt }] }), `descriptionFooter` (appended to every published description), `marketplaceFooters` (a marketplace's own footer, instead of the store's), `defaultMarketplaces` (where a new listing starts; [] = every listable one), `photoFit` (marketplace id → crop | pad_white | pad_black: how its photos are fitted to its frame on publish; absent = as uploaded), `staleAfterDays`, `requireSku` and `version`.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Get the store's listing defaults.
ListingsAPI.getListingDefault() { (response, error) in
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

**GetListingDefaultResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getListingFacet**
```swift
    open class func getListingFacet(completion: @escaping (_ data: GetListingFacetResponse?, _ error: Error?) -> Void)
```

Distinct brands + categories across listings + inventory.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Distinct brands + categories across listings + inventory.
ListingsAPI.getListingFacet() { (response, error) in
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

**GetListingFacetResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getListingPhotoCleanup**
```swift
    open class func getListingPhotoCleanup(jobId: UUID, completion: @escaping (_ data: GetListingPhotoCleanupResponse?, _ error: Error?) -> Void)
```

A photo cleanup's progress and every photo it replaced (sourceUrl → url, with the variant id to revert).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let jobId = 987 // UUID | 

// A photo cleanup's progress and every photo it replaced (sourceUrl → url, with the variant id to revert).
ListingsAPI.getListingPhotoCleanup(jobId: jobId) { (response, error) in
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
 **jobId** | **UUID** |  | 

### Return type

**GetListingPhotoCleanupResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getListingProposal**
```swift
    open class func getListingProposal(id: String, completion: @escaping (_ data: ListingProposalResponse?, _ error: Error?) -> Void)
```

Get a proposal with its items.

Every item: the listing, the `field`, `before` (its value when proposed) and `after` (the proposed value), `status` and, when blocked or failed, the `reason`. Poll it while `status` is `generating`.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Get a proposal with its items.
ListingsAPI.getListingProposal(id: id) { (response, error) in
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

**ListingProposalResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getListingReadiness**
```swift
    open class func getListingReadiness(id: UUID, platforms: String? = nil, completion: @escaping (_ data: GetListingReadinessResponse?, _ error: Error?) -> Void)
```

Check whether a listing has everything each marketplace requires before publishing.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let platforms = "platforms_example" // String | Comma-separated platform ids. (optional)

// Check whether a listing has everything each marketplace requires before publishing.
ListingsAPI.getListingReadiness(id: id, platforms: platforms) { (response, error) in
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
 **platforms** | **String** | Comma-separated platform ids. | [optional] 

### Return type

**GetListingReadinessResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getListingSkuExist**
```swift
    open class func getListingSkuExist(sku: String, completion: @escaping (_ data: GetListingSkuExistResponse?, _ error: Error?) -> Void)
```

Check whether a SKU is already used by one of this user's items.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let sku = "sku_example" // String | 

// Check whether a SKU is already used by one of this user's items.
ListingsAPI.getListingSkuExist(sku: sku) { (response, error) in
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
 **sku** | **String** |  | 

### Return type

**GetListingSkuExistResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getListingWordRule**
```swift
    open class func getListingWordRule(completion: @escaping (_ data: GetListingWordRuleResponse?, _ error: Error?) -> Void)
```

List the store's word alerts.

`rules`: [{ id, platform (a marketplace id or \"all\"), pattern, match (word | regex), fields ([] = title, description, tags and brand), severity (warn | block), note, enabled, builtIn }]. Crossly's built-ins come first with id `default:<key>`; a block-severity hit stops that marketplace's publish.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// List the store's word alerts.
ListingsAPI.getListingWordRule() { (response, error) in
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

**GetListingWordRuleResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getLiveDestination**
```swift
    open class func getLiveDestination(completion: @escaping (_ data: GetLiveDestinationResponse?, _ error: Error?) -> Void)
```

The store's simulcast destinations: your YouTube, Facebook, TikTok, Instagram or other RTMP channels a live show is re-broadcast to. Each has its server URL, the last four characters of its stream key, whether new shows use it, and its last test. supported=false when this deployment's video provider cannot re-broadcast.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// The store's simulcast destinations: your YouTube, Facebook, TikTok, Instagram or other RTMP channels a live show is re-broadcast to. Each has its server URL, the last four characters of its stream key, whether new shows use it, and its last test. supported=false when this deployment's video provider cannot re-broadcast.
ListingsAPI.getLiveDestination() { (response, error) in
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

**GetLiveDestinationResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getLiveSetting**
```swift
    open class func getLiveSetting(completion: @escaping (_ data: GetLiveSettingResponse?, _ error: Error?) -> Void)
```

The store's live-show defaults: the control room's preselected auction length (seconds), the blocked chat words every new show starts with, and the giveaway tool's starting entry rule (follow | comment + keyword | tip) and winner count.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// The store's live-show defaults: the control room's preselected auction length (seconds), the blocked chat words every new show starts with, and the giveaway tool's starting entry rule (follow | comment + keyword | tip) and winner count.
ListingsAPI.getLiveSetting() { (response, error) in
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

**GetLiveSettingResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getLiveShowUpcoming**
```swift
    open class func getLiveShowUpcoming(include: String? = nil, completion: @escaping (_ data: GetLiveShowUpcomingResponse?, _ error: Error?) -> Void)
```

Your shows that can still take listings (scheduled or live), soonest first. include=whatnot also says whether Whatnot shows can be listed (not yet: Whatnot has no show list wire).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let include = "include_example" // String |  (optional)

// Your shows that can still take listings (scheduled or live), soonest first. include=whatnot also says whether Whatnot shows can be listed (not yet: Whatnot has no show list wire).
ListingsAPI.getLiveShowUpcoming(include: include) { (response, error) in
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
 **include** | **String** |  | [optional] 

### Return type

**GetLiveShowUpcomingResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getLiveStreamAnalytic**
```swift
    open class func getLiveStreamAnalytic(id: String, completion: @escaping (_ data: GetLiveStreamAnalyticResponse?, _ error: Error?) -> Void)
```

A show’s analytics: viewers and sales per minute (points), peak and average viewers, watch minutes, gross and net sales (cents), items sold, tips, new followers, chat messages, giveaway entries, a row per pinned / auctioned / sold item (pinned time, auctions, sold, gross, viewers while shown, conversion 0-1) and a timeline of pins, auctions and sales.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// A show’s analytics: viewers and sales per minute (points), peak and average viewers, watch minutes, gross and net sales (cents), items sold, tips, new followers, chat messages, giveaway entries, a row per pinned / auctioned / sold item (pinned time, auctions, sold, gross, viewers while shown, conversion 0-1) and a timeline of pins, auctions and sales.
ListingsAPI.getLiveStreamAnalytic(id: id) { (response, error) in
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

**GetLiveStreamAnalyticResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getLiveStreamDestination**
```swift
    open class func getLiveStreamDestination(id: String, completion: @escaping (_ data: GetLiveStreamDestinationResponse?, _ error: Error?) -> Void)
```

Where the show is re-broadcast: every destination of its store with on (sent there), status (off | pending | live | waiting | error | ended | unsupported) and error, plus the show page URL and the overlay line pointing viewers elsewhere back to Crossly's chat and checkout.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Where the show is re-broadcast: every destination of its store with on (sent there), status (off | pending | live | waiting | error | ended | unsupported) and error, plus the show page URL and the overlay line pointing viewers elsewhere back to Crossly's chat and checkout.
ListingsAPI.getLiveStreamDestination(id: id) { (response, error) in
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

**GetLiveStreamDestinationResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getLiveStreamPromote**
```swift
    open class func getLiveStreamPromote(id: String, completion: @escaping (_ data: GetLiveStreamPromoteResponse?, _ error: Error?) -> Void)
```

A show’s promo state: its own toggles (overrides), the store defaults, the effective toggles, when the 15-minute reminder is due and what was already sent (stories, pushes, email).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// A show’s promo state: its own toggles (overrides), the store defaults, the effective toggles, when the 15-minute reminder is due and what was already sent (stories, pushes, email).
ListingsAPI.getLiveStreamPromote(id: id) { (response, error) in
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

**GetLiveStreamPromoteResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getLiveStreamPromoteSetting**
```swift
    open class func getLiveStreamPromoteSetting(completion: @escaping (_ data: GetLiveStreamPromoteSettingResponse?, _ error: Error?) -> Void)
```

Your store’s live show promo defaults: story, push, email and shareCard toggles, the lookbook the subscriber email features and its postal footer (emailReady says whether email can send).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Your store’s live show promo defaults: story, push, email and shareCard toggles, the lookbook the subscriber email features and its postal footer (emailReady says whether email can send).
ListingsAPI.getLiveStreamPromoteSetting() { (response, error) in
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

**GetLiveStreamPromoteSettingResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getLiveStreamRecap**
```swift
    open class func getLiveStreamRecap(id: String, completion: @escaping (_ data: GetLiveStreamRecapResponse?, _ error: Error?) -> Void)
```

The show’s numbers: duration, peak viewers, items sold and gross, tips, chat messages, auctions run, lineup size and the replay URL.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// The show’s numbers: duration, peak viewers, items sold and gross, tips, chat messages, auctions run, lineup size and the replay URL.
ListingsAPI.getLiveStreamRecap(id: id) { (response, error) in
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

**GetLiveStreamRecapResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getPassport**
```swift
    open class func getPassport(id: String, completion: @escaping (_ data: GetPassportResponse?, _ error: Error?) -> Void)
```

One passport: its item and every listing of it, the event history (created, printed, tag bound, transferred, claimed…), scans per day for 30 days, custody, grading.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// One passport: its item and every listing of it, the event history (created, printed, tag bound, transferred, claimed…), scans per day for 30 days, custody, grading.
ListingsAPI.getPassport(id: id) { (response, error) in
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

**GetPassportResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getPassportDraft**
```swift
    open class func getPassportDraft(id: String, completion: @escaping (_ data: PassportDraftResponse?, _ error: Error?) -> Void)
```

A passport draft and its passports (photos, serial, tag and label state of each).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// A passport draft and its passports (photos, serial, tag and label state of each).
ListingsAPI.getPassportDraft(id: id) { (response, error) in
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

**PassportDraftResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getPassportPrint**
```swift
    open class func getPassportPrint(jobId: String, completion: @escaping (_ data: GetPassportPrintResponse?, _ error: Error?) -> Void)
```

Where a passport print job sent to your agent is: queued, sent, done, failed, expired or duplicate.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let jobId = "jobId_example" // String | 

// Where a passport print job sent to your agent is: queued, sent, done, failed, expired or duplicate.
ListingsAPI.getPassportPrint(jobId: jobId) { (response, error) in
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
 **jobId** | **String** |  | 

### Return type

**GetPassportPrintResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getPricingSetting**
```swift
    open class func getPricingSetting(completion: @escaping (_ data: GetPricingSettingResponse?, _ error: Error?) -> Void)
```

Selling options: own-price match (Crossly sells your items at your own lower price for the same item on another marketplace; dollar-priced copies only) and layaway (buyers may put items on layaway). Both on by default.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Selling options: own-price match (Crossly sells your items at your own lower price for the same item on another marketplace; dollar-priced copies only) and layaway (buyers may put items on layaway). Both on by default.
ListingsAPI.getPricingSetting() { (response, error) in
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

**GetPricingSettingResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getPricingSoldComp**
```swift
    open class func getPricingSoldComp(marketSkuId: String? = nil, condition: String? = nil, listingId: String? = nil, completion: @escaping (_ data: GetPricingSoldCompResponse?, _ error: Error?) -> Void)
```

What one catalog product (market_sku_id, in one condition) actually sold for across Crossly in the last 180 days: median, p25/p75, p10/p90 (null under 10 sales), sale count, last sold, and days from listing to sale (median, p25, p75). Pass marketSkuId (+ optional condition) or one of your listingIds. comps is null until there are 3+ sales from 2+ sellers; holdCode says why there is nothing (no_market_sku, mixed_inventory, below_privacy_floor) — the same reasons a sold_median reprice rule holds.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let marketSkuId = "marketSkuId_example" // String |  (optional)
let condition = "condition_example" // String |  (optional)
let listingId = "listingId_example" // String |  (optional)

// What one catalog product (market_sku_id, in one condition) actually sold for across Crossly in the last 180 days: median, p25/p75, p10/p90 (null under 10 sales), sale count, last sold, and days from listing to sale (median, p25, p75). Pass marketSkuId (+ optional condition) or one of your listingIds. comps is null until there are 3+ sales from 2+ sellers; holdCode says why there is nothing (no_market_sku, mixed_inventory, below_privacy_floor) — the same reasons a sold_median reprice rule holds.
ListingsAPI.getPricingSoldComp(marketSkuId: marketSkuId, condition: condition, listingId: listingId) { (response, error) in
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
 **marketSkuId** | **String** |  | [optional] 
 **condition** | **String** |  | [optional] 
 **listingId** | **String** |  | [optional] 

### Return type

**GetPricingSoldCompResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getRentalPolicy**
```swift
    open class func getRentalPolicy(listingId: String? = nil, completion: @escaping (_ data: GetRentalPolicyResponse?, _ error: Error?) -> Void)
```

The return and payment policies a rental inherits from Settings › Policies, resolved for the store (or for one listing with ?listingId): preset ids and names, the level each came from, the return line, protections, arrival photos, the deposit claim window in days, a required deposit in basis points, accepted methods, and editPath.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let listingId = "listingId_example" // String |  (optional)

// The return and payment policies a rental inherits from Settings › Policies, resolved for the store (or for one listing with ?listingId): preset ids and names, the level each came from, the return line, protections, arrival photos, the deposit claim window in days, a required deposit in basis points, accepted methods, and editPath.
ListingsAPI.getRentalPolicy(listingId: listingId) { (response, error) in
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
 **listingId** | **String** |  | [optional] 

### Return type

**GetRentalPolicyResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getRentalSetting**
```swift
    open class func getRentalSetting(completion: @escaping (_ data: GetRentalSettingResponse?, _ error: Error?) -> Void)
```

The store’s rental defaults (every item inherits them) and its payout timing.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// The store’s rental defaults (every item inherits them) and its payout timing.
ListingsAPI.getRentalSetting() { (response, error) in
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

**GetRentalSettingResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getShopLimit**
```swift
    open class func getShopLimit(completion: @escaping (_ data: GetShopLimitResponse?, _ error: Error?) -> Void)
```

Your Crossly Shop selling limit: live listings and listed value, used of limit, per store, and the next step.

Per seller account, shared by all your stores. Counts live + scheduled Crossly Shop listings once each; value is the US-dollar shop price x quantity (an auction at max(start, reserve, buy-now)). Drafts, sold/ended listings and Trade Block posts are not counted, and selling frees space at once. `unlimited` is true for sandbox sellers.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Your Crossly Shop selling limit: live listings and listed value, used of limit, per store, and the next step.
ListingsAPI.getShopLimit() { (response, error) in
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

**GetShopLimitResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getStockxCatalog**
```swift
    open class func getStockxCatalog(q: String, page: Int? = nil, pageSize: Int? = nil, completion: @escaping (_ data: GetStockxCatalogResponse?, _ error: Error?) -> Void)
```

Search the StockX catalog (style code, SKU or words) to pick the product a StockX ask is on.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let q = "q_example" // String | 
let page = 987 // Int |  (optional)
let pageSize = 987 // Int |  (optional)

// Search the StockX catalog (style code, SKU or words) to pick the product a StockX ask is on.
ListingsAPI.getStockxCatalog(q: q, page: page, pageSize: pageSize) { (response, error) in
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
 **q** | **String** |  | 
 **page** | **Int** |  | [optional] 
 **pageSize** | **Int** |  | [optional] 

### Return type

**GetStockxCatalogResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getStockxCatalogVariantMarketData**
```swift
    open class func getStockxCatalogVariantMarketData(productId: String, variantId: String, currency: String? = nil, completion: @escaping (_ data: GetStockxCatalogVariantMarketDataResponse?, _ error: Error?) -> Void)
```

Lowest ask, highest bid and suggested prices for one StockX size.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let productId = "productId_example" // String | 
let variantId = "variantId_example" // String | 
let currency = "currency_example" // String |  (optional)

// Lowest ask, highest bid and suggested prices for one StockX size.
ListingsAPI.getStockxCatalogVariantMarketData(productId: productId, variantId: variantId, currency: currency) { (response, error) in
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
 **productId** | **String** |  | 
 **variantId** | **String** |  | 
 **currency** | **String** |  | [optional] 

### Return type

**GetStockxCatalogVariantMarketDataResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getStoryAnalytic**
```swift
    open class func getStoryAnalytic(id: String, completion: @escaping (_ data: GetStoryAnalyticResponse?, _ error: Error?) -> Void)
```

One story run’s numbers (the run the slide id belongs to, live or expired): views (distinct buyers on the first slide), completionPct (reached the last slide), stickerClicks / stickerClickers, addToCarts, attributedSales (Crossly purchases from you by a sticker tapper within 24 h of the tap: count, grossCents) and per slide viewers, reachedPct and dropOffPct. status: scheduled | live | expired.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// One story run’s numbers (the run the slide id belongs to, live or expired): views (distinct buyers on the first slide), completionPct (reached the last slide), stickerClicks / stickerClickers, addToCarts, attributedSales (Crossly purchases from you by a sticker tapper within 24 h of the tap: count, grossCents) and per slide viewers, reachedPct and dropOffPct. status: scheduled | live | expired.
ListingsAPI.getStoryAnalytic(id: id) { (response, error) in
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

**GetStoryAnalyticResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listCalendar**
```swift
    open class func listCalendar(from: String? = nil, to: String? = nil, kinds: String? = nil, completion: @escaping (_ data: ListCalendarResponse?, _ error: Error?) -> Void)
```

Your store calendar: scheduled listings, drops, live shows, sales, events, rentals, workflow runs, vacation, tax deadlines and goal period ends.

Soonest first. Each entry: `kind`, `source` (the exact feature, e.g. brand_drop or auction), `title`, `startsAt` / `endsAt` (ISO 8601; an all-day entry runs 00:00Z to 00:00Z the day after its last), `href` (the dashboard page that manages it) and `conflict` with `conflicts[]` ({ id, reason }) when it clashes with another entry: a drop during a live show, a timed sale while you are on vacation. Default window: a week back to 60 days ahead; at most 186 days. `meta.partial` is true when a source could not be read.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let from = "from_example" // String | Start: YYYY-MM-DD or an ISO 8601 date-time. (optional)
let to = "to_example" // String | End: YYYY-MM-DD (that whole day) or an ISO 8601 date-time. (optional)
let kinds = "kinds_example" // String | Comma list of kinds: scheduled_publish, drop, live_show, sale, event, rental, workflow_run, vacation, tax_deadline, goal_period_end. Default: every kind. (optional)

// Your store calendar: scheduled listings, drops, live shows, sales, events, rentals, workflow runs, vacation, tax deadlines and goal period ends.
ListingsAPI.listCalendar(from: from, to: to, kinds: kinds) { (response, error) in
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
 **from** | **String** | Start: YYYY-MM-DD or an ISO 8601 date-time. | [optional] 
 **to** | **String** | End: YYYY-MM-DD (that whole day) or an ISO 8601 date-time. | [optional] 
 **kinds** | **String** | Comma list of kinds: scheduled_publish, drop, live_show, sale, event, rental, workflow_run, vacation, tax_deadline, goal_period_end. Default: every kind. | [optional] 

### Return type

**ListCalendarResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listEventAttendees**
```swift
    open class func listEventAttendees(id: String, completion: @escaping (_ data: ListEventAttendeesResponse?, _ error: Error?) -> Void)
```

Who RSVPd: display name, avatar, going or interested, and when. No contact details.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Who RSVPd: display name, avatar, going or interested, and when. No contact details.
ListingsAPI.listEventAttendees(id: id) { (response, error) in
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

**ListEventAttendeesResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listEvents**
```swift
    open class func listEvents(completion: @escaping (_ data: ListEventsResponse?, _ error: Error?) -> Void)
```

Your events (launches, sales, live shows, drops, meetups, pop-ups, workshops, parties): schedule, status, phase, and going/interested counts.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Your events (launches, sales, live shows, drops, meetups, pop-ups, workshops, parties): schedule, status, phase, and going/interested counts.
ListingsAPI.listEvents() { (response, error) in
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

**ListEventsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listListingAiDetections**
```swift
    open class func listListingAiDetections(id: String, completion: @escaping (_ data: ListListingAiDetectionsResponse?, _ error: Error?) -> Void)
```

Crossly's AI-image detections for a listing's photos.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Crossly's AI-image detections for a listing's photos.
ListingsAPI.listListingAiDetections(id: id) { (response, error) in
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

**ListListingAiDetectionsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listListingChangeSets**
```swift
    open class func listListingChangeSets(limit: Double? = nil, before: String? = nil, source: Source_listListingChangeSets? = nil, completion: @escaping (_ data: ListListingChangeSetsResponse?, _ error: Error?) -> Void)
```

List change sets (edits that can be undone).

Every action that changed listings: `source` (editor, bulk_edit, grid, ai_improve, repricer, workflow, api, mcp, restore, revert), `rowCount` listings, the `fields` it touched, who made it (`actor.kind`: user, member, workflow, ai, api, mcp, system), `revertedAt` once undone and a `sample` of its listings. Filter with `source`. Kept 90 days. Newest first, keyset-paged: pass `meta.nextBefore` as `before` for the next page; absent on the last page.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let limit = 987 // Double |  (optional)
let before = "before_example" // String |  (optional)
let source = "source_example" // String |  (optional)

// List change sets (edits that can be undone).
ListingsAPI.listListingChangeSets(limit: limit, before: before, source: source) { (response, error) in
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
 **before** | **String** |  | [optional] 
 **source** | **String** |  | [optional] 

### Return type

**ListListingChangeSetsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listListingDelistOutcomes**
```swift
    open class func listListingDelistOutcomes(from: String? = nil, status: Status_listListingDelistOutcomes? = nil, listingId: UUID? = nil, page: Int? = nil, limit: Int? = nil, completion: @escaping (_ data: ListListingDelistOutcomesResponse?, _ error: Error?) -> Void)
```

List delist outcomes: per sale, what happened on every other marketplace.

Sales newest first, the last 60 days by default (`from` reaches further, up to 90). Each row: `saleId`, `listingId`, `listingTitle`, `soldOn`, `detectedAt`, `qtySold`, `qtyRemaining` and `outcomes[]` ({ platform, accountSlot, code, at, error, attempt }), code one of delisted, delisted_after_offer_cancel, qty_decremented, not_listed, already_delisted, disabled_by_policy, failed_connection, failed_unexpected, pending. `status` narrows to sales with a failed outcome, one still pending, or all settled (done). Retry a failed one with POST /api/v1/listings/delist-outcomes/:saleId/retry.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let from = "from_example" // String | Only sales from this time on (ISO date or date-time). (optional)
let status = "status_example" // String |  (optional)
let listingId = 987 // UUID | Only this listing's sales. (optional)
let page = 987 // Int |  (optional)
let limit = 987 // Int |  (optional)

// List delist outcomes: per sale, what happened on every other marketplace.
ListingsAPI.listListingDelistOutcomes(from: from, status: status, listingId: listingId, page: page, limit: limit) { (response, error) in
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
 **from** | **String** | Only sales from this time on (ISO date or date-time). | [optional] 
 **status** | **String** |  | [optional] 
 **listingId** | **UUID** | Only this listing&#39;s sales. | [optional] 
 **page** | **Int** |  | [optional] 
 **limit** | **Int** |  | [optional] 

### Return type

**ListListingDelistOutcomesResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listListingDiscrepancies**
```swift
    open class func listListingDiscrepancies(id: UUID, completion: @escaping (_ data: ListListingDiscrepanciesResponse?, _ error: Error?) -> Void)
```

List detected marketplace-drift discrepancies for a listing.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 

// List detected marketplace-drift discrepancies for a listing.
ListingsAPI.listListingDiscrepancies(id: id) { (response, error) in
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

**ListListingDiscrepanciesResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listListingIds**
```swift
    open class func listListingIds(completion: @escaping (_ data: ListListingIdsResponse?, _ error: Error?) -> Void)
```

Filter listings → return matching id list (no pagination).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Filter listings → return matching id list (no pagination).
ListingsAPI.listListingIds() { (response, error) in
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

**ListListingIdsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listListingIssues**
```swift
    open class func listListingIssues(type: ModelType_listListingIssues? = nil, listingId: UUID? = nil, page: Int? = nil, limit: Int? = nil, completion: @escaping (_ data: ListListingIssuesResponse?, _ error: Error?) -> Void)
```

List listing issues: what needs attention across the inventory, each with a one-click fix.

Open (not dismissed) issues, most severe first. Each: `key`, `type` (one of sold_but_live, partially_delisted, qty_mismatch, price_drift, missing_sku, publish_failed, stale_sync, unlinked_live), `severity`, `listingId`, `listingTitle`, `platform`, `accountSlot`, `reason`, `fix` ({ verb, label }), and for qty_mismatch `listedQuantity` / `expectedQuantity`, for price_drift `listedPrice` / `suggestedPrice` / `currency`. `meta.counts` holds the open issues per type whatever `type` filter is on. Fix one with POST /api/v1/listings/issues/:key/fix, set one aside with POST /api/v1/listings/issues/:key/dismiss.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let type = "type_example" // String |  (optional)
let listingId = 987 // UUID | Only this listing's issues. (optional)
let page = 987 // Int |  (optional)
let limit = 987 // Int |  (optional)

// List listing issues: what needs attention across the inventory, each with a one-click fix.
ListingsAPI.listListingIssues(type: type, listingId: listingId, page: page, limit: limit) { (response, error) in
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
 **type** | **String** |  | [optional] 
 **listingId** | **UUID** | Only this listing&#39;s issues. | [optional] 
 **page** | **Int** |  | [optional] 
 **limit** | **Int** |  | [optional] 

### Return type

**ListListingIssuesResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listListingProposals**
```swift
    open class func listListingProposals(status: Status_listListingProposals? = nil, source: Source_listListingProposals? = nil, limit: Double? = nil, before: String? = nil, completion: @escaping (_ data: ListListingProposalsResponse?, _ error: Error?) -> Void)
```

List proposed listing changes.

Proposals waiting for review or already reviewed: `source` (ai_bulk, mcp, workflow, manual, api), `status` (generating, open, closed, failed), item `counts` by status (pending, applied, rejected, blocked, failed) and `listingCount`. Filter with `status` (open, closed, all) and `source`. Newest first, keyset-paged: pass `meta.nextBefore` as `before` for the next page.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let status = "status_example" // String |  (optional)
let source = "source_example" // String |  (optional)
let limit = 987 // Double |  (optional)
let before = "before_example" // String |  (optional)

// List proposed listing changes.
ListingsAPI.listListingProposals(status: status, source: source, limit: limit, before: before) { (response, error) in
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
 **source** | **String** |  | [optional] 
 **limit** | **Double** |  | [optional] 
 **before** | **String** |  | [optional] 

### Return type

**ListListingProposalsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listListingPublishTasks**
```swift
    open class func listListingPublishTasks(state: State_listListingPublishTasks? = nil, limit: Double? = nil, cursor: String? = nil, platform: String? = nil, listingId: String? = nil, completion: @escaping (_ data: ListListingPublishTasksResponse?, _ error: Error?) -> Void)
```

List publish tasks (the Publishing queue).

One row per listing × marketplace of a crosspost, update, delist or relist job in the last 30 days, newest first. `state`: `active` (default), `failed` or `done`. Optional `platform`, `listingId`. Keyset paging: pass `meta.nextCursor` back as `cursor`. `meta.counts` holds the total per state. Retry failed tasks with POST /v1/listings/publish-tasks/retry.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let state = "state_example" // String |  (optional)
let limit = 987 // Double |  (optional)
let cursor = "cursor_example" // String |  (optional)
let platform = "platform_example" // String |  (optional)
let listingId = "listingId_example" // String |  (optional)

// List publish tasks (the Publishing queue).
ListingsAPI.listListingPublishTasks(state: state, limit: limit, cursor: cursor, platform: platform, listingId: listingId) { (response, error) in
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
 **state** | **String** |  | [optional] 
 **limit** | **Double** |  | [optional] 
 **cursor** | **String** |  | [optional] 
 **platform** | **String** |  | [optional] 
 **listingId** | **String** |  | [optional] 

### Return type

**ListListingPublishTasksResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listListingRevisions**
```swift
    open class func listListingRevisions(id: String, limit: Double? = nil, before: String? = nil, completion: @escaping (_ data: ListListingRevisionsResponse?, _ error: Error?) -> Void)
```

List a listing's revisions.

Each revision: `diff` ({ field: { from, to } } over title, description, price, quantity, condition, brand, size, color, tags, sku, images, category), the change set it belongs to (`changeSetId`, `source`, `label`), who made it (`actor`) and `revertedAt` when that change set was undone. Newest first, keyset-paged: pass `meta.nextBefore` as `before` for the next page; absent on the last page.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let limit = 987 // Double |  (optional)
let before = "before_example" // String |  (optional)

// List a listing's revisions.
ListingsAPI.listListingRevisions(id: id, limit: limit, before: before) { (response, error) in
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
 **limit** | **Double** |  | [optional] 
 **before** | **String** |  | [optional] 

### Return type

**ListListingRevisionsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listListingScheduled**
```swift
    open class func listListingScheduled(from: Date? = nil, to: Date? = nil, verb: Verb_listListingScheduled? = nil, completion: @escaping (_ data: ListListingScheduledResponse?, _ error: Error?) -> Void)
```

List the scheduled queue: every publish, delist and relist booked in a window, soonest first.

Each entry: `key`, `listingId`, `title`, `imageUrl`, `listingStatus`, `verb` (publish, delist or relist), `platforms` (null = every marketplace the listing is live on when it fires), `runAt` and `actionId` (the delist / relist booking; null for a publish). Default window: now to 31 days on, at most 62 days. `meta` holds the window. Book or move with POST /api/v1/listings/schedule, clear with POST /api/v1/listings/:id/unschedule.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let from = Date() // Date |  (optional)
let to = Date() // Date |  (optional)
let verb = "verb_example" // String |  (optional)

// List the scheduled queue: every publish, delist and relist booked in a window, soonest first.
ListingsAPI.listListingScheduled(from: from, to: to, verb: verb) { (response, error) in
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
 **from** | **Date** |  | [optional] 
 **to** | **Date** |  | [optional] 
 **verb** | **String** |  | [optional] 

### Return type

**ListListingScheduledResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listListingTagSuggest**
```swift
    open class func listListingTagSuggest(listingId: UUID, completion: @escaping (_ data: ListListingTagSuggestResponse?, _ error: Error?) -> Void)
```

Deterministic tag suggestions for one listing (brand, category, size, condition, colors, style tags, era words in the title); `known` = you already use the tag.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let listingId = 987 // UUID | 

// Deterministic tag suggestions for one listing (brand, category, size, condition, colors, style tags, era words in the title); `known` = you already use the tag.
ListingsAPI.listListingTagSuggest(listingId: listingId) { (response, error) in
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
 **listingId** | **UUID** |  | 

### Return type

**ListListingTagSuggestResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listListingTags**
```swift
    open class func listListingTags(q: String? = nil, limit: Int? = nil, completion: @escaping (_ data: ListListingTagsResponse?, _ error: Error?) -> Void)
```

Your listing tags with how many listings carry each, most used first (case-insensitive; `q` filters).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let q = "q_example" // String |  (optional)
let limit = 987 // Int |  (optional)

// Your listing tags with how many listings carry each, most used first (case-insensitive; `q` filters).
ListingsAPI.listListingTags(q: q, limit: limit) { (response, error) in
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
 **limit** | **Int** |  | [optional] 

### Return type

**ListListingTagsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listListings**
```swift
    open class func listListings(page: Int? = nil, limit: Int? = nil, platform: String? = nil, status: String? = nil, sku: String? = nil, updatedSince: Date? = nil, kind: Kind_listListings? = nil, tag: [String]? = nil, stillLive: Bool? = nil, assignee: String? = nil, sortBy: SortBy_listListings? = nil, sortOrder: SortOrder_listListings? = nil, listedDaysMin: Int? = nil, listedDaysMax: Int? = nil, noPriceChangeDays: Int? = nil, engagementMin: Int? = nil, completion: @escaping (_ data: ListListingsResponse?, _ error: Error?) -> Void)
```

List active platform listings.

Each row carries `pricing`: `avgAsking` (average price across its active marketplace rows, per-platform overrides and price rules applied) and `avgSale` (average price per unit sold, refunds netted), each `{ amount, currency, count }` or null. Never averaged across currencies.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let page = 987 // Int |  (optional) (default to 1)
let limit = 987 // Int |  (optional) (default to 25)
let platform = "platform_example" // String |  (optional)
let status = "status_example" // String |  (optional)
let sku = "sku_example" // String | Exact SKU match: look up the row a supplier product maps to. (optional)
let updatedSince = Date() // Date | Only rows created or changed at or after this time (ISO 8601), oldest change first. Poll with the updatedAt of the last row you saw. (optional)
let kind = "kind_example" // String | Physical goods or Web3 assets (NFT listings). Omit for both. (optional)
let tag = ["inner_example"] // [String] | Only listings carrying ANY of these tags (case-insensitive): repeat `tag` or comma-separate. (optional)
let stillLive = true // Bool | Only listings still active on at least one marketplace. With status=sold: sold items still buyable somewhere (a delist failed, is pending or never ran). (optional)
let assignee = "assignee_example" // String | Work assignment: 'me' (your own seat), 'none' (unassigned), 'any' (assigned to someone) or a team member id. (optional)
let sortBy = "sortBy_example" // String | Order (default created_at). health = quality score (asc = worst first); days_listed = days since first listed (desc = stalest first); last_price_change = when the price last changed (asc = longest unchanged); likes / watchers / views = current marketplace engagement summed across channels. Ignored with updatedSince (a cursor walks oldest change first). (optional)
let sortOrder = "sortOrder_example" // String | Default desc. (optional)
let listedDaysMin = 987 // Int | Listed at least this many days. (optional)
let listedDaysMax = 987 // Int | Listed at most this many days. (optional)
let noPriceChangeDays = 987 // Int | The price has not changed for at least this many days. (optional)
let engagementMin = 987 // Int | At least this many likes + watchers across the listing's marketplaces. (optional)

// List active platform listings.
ListingsAPI.listListings(page: page, limit: limit, platform: platform, status: status, sku: sku, updatedSince: updatedSince, kind: kind, tag: tag, stillLive: stillLive, assignee: assignee, sortBy: sortBy, sortOrder: sortOrder, listedDaysMin: listedDaysMin, listedDaysMax: listedDaysMax, noPriceChangeDays: noPriceChangeDays, engagementMin: engagementMin) { (response, error) in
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
 **page** | **Int** |  | [optional] [default to 1]
 **limit** | **Int** |  | [optional] [default to 25]
 **platform** | **String** |  | [optional] 
 **status** | **String** |  | [optional] 
 **sku** | **String** | Exact SKU match: look up the row a supplier product maps to. | [optional] 
 **updatedSince** | **Date** | Only rows created or changed at or after this time (ISO 8601), oldest change first. Poll with the updatedAt of the last row you saw. | [optional] 
 **kind** | **String** | Physical goods or Web3 assets (NFT listings). Omit for both. | [optional] 
 **tag** | [**[String]**](String.md) | Only listings carrying ANY of these tags (case-insensitive): repeat &#x60;tag&#x60; or comma-separate. | [optional] 
 **stillLive** | **Bool** | Only listings still active on at least one marketplace. With status&#x3D;sold: sold items still buyable somewhere (a delist failed, is pending or never ran). | [optional] 
 **assignee** | **String** | Work assignment: &#39;me&#39; (your own seat), &#39;none&#39; (unassigned), &#39;any&#39; (assigned to someone) or a team member id. | [optional] 
 **sortBy** | **String** | Order (default created_at). health &#x3D; quality score (asc &#x3D; worst first); days_listed &#x3D; days since first listed (desc &#x3D; stalest first); last_price_change &#x3D; when the price last changed (asc &#x3D; longest unchanged); likes / watchers / views &#x3D; current marketplace engagement summed across channels. Ignored with updatedSince (a cursor walks oldest change first). | [optional] 
 **sortOrder** | **String** | Default desc. | [optional] 
 **listedDaysMin** | **Int** | Listed at least this many days. | [optional] 
 **listedDaysMax** | **Int** | Listed at most this many days. | [optional] 
 **noPriceChangeDays** | **Int** | The price has not changed for at least this many days. | [optional] 
 **engagementMin** | **Int** | At least this many likes + watchers across the listing&#39;s marketplaces. | [optional] 

### Return type

**ListListingsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listLiveStreamClips**
```swift
    open class func listLiveStreamClips(id: String, completion: @escaping (_ data: ListLiveStreamClipsResponse?, _ error: Error?) -> Void)
```

The show’s shoppable clips, newest first: title, playback + thumbnail URLs, the range of the replay it was cut from and the listings it sells.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// The show’s shoppable clips, newest first: title, playback + thumbnail URLs, the range of the replay it was cut from and the listings it sells.
ListingsAPI.listLiveStreamClips(id: id) { (response, error) in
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

**ListLiveStreamClipsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listLiveStreams**
```swift
    open class func listLiveStreams(completion: @escaping (_ data: ListLiveStreamsResponse?, _ error: Error?) -> Void)
```

Your live shows, newest scheduled first: status, cover, category, connection method and peak viewers.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Your live shows, newest scheduled first: status, cover, category, connection method and peak viewers.
ListingsAPI.listLiveStreams() { (response, error) in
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

**ListLiveStreamsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listPassportEvents**
```swift
    open class func listPassportEvents(id: String, completion: @escaping (_ data: ListPassportEventsResponse?, _ error: Error?) -> Void)
```

A passport’s event history, newest first (never a buyer or a price).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// A passport’s event history, newest first (never a buyer or a price).
ListingsAPI.listPassportEvents(id: id) { (response, error) in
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

**ListPassportEventsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listPassportPrintTargets**
```swift
    open class func listPassportPrintTargets(completion: @escaping (_ data: ListPassportPrintTargetsResponse?, _ error: Error?) -> Void)
```

Your printer agents (online, printers, default) and the passport label templates each can print.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Your printer agents (online, printers, default) and the passport label templates each can print.
ListingsAPI.listPassportPrintTargets() { (response, error) in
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

**ListPassportPrintTargetsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listPassports**
```swift
    open class func listPassports(q: String? = nil, status: Status_listPassports? = nil, custody: Custody_listPassports? = nil, tag: Tag_listPassports? = nil, printed: Printed_listPassports? = nil, itemId: String? = nil, platformListingId: String? = nil, cursor: String? = nil, limit: Double? = nil, completion: @escaping (_ data: ListPassportsResponse?, _ error: Error?) -> Void)
```

Product passports you registered (optionally for one Crossly listing): the code and URL each tag carries.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let q = "q_example" // String |  (optional)
let status = "status_example" // String |  (optional)
let custody = "custody_example" // String |  (optional)
let tag = "tag_example" // String |  (optional)
let printed = "printed_example" // String |  (optional)
let itemId = "itemId_example" // String |  (optional)
let platformListingId = "platformListingId_example" // String |  (optional)
let cursor = "cursor_example" // String |  (optional)
let limit = 987 // Double |  (optional)

// Product passports you registered (optionally for one Crossly listing): the code and URL each tag carries.
ListingsAPI.listPassports(q: q, status: status, custody: custody, tag: tag, printed: printed, itemId: itemId, platformListingId: platformListingId, cursor: cursor, limit: limit) { (response, error) in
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
 **custody** | **String** |  | [optional] 
 **tag** | **String** |  | [optional] 
 **printed** | **String** |  | [optional] 
 **itemId** | **String** |  | [optional] 
 **platformListingId** | **String** |  | [optional] 
 **cursor** | **String** |  | [optional] 
 **limit** | **Double** |  | [optional] 

### Return type

**ListPassportsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listRentalOffers**
```swift
    open class func listRentalOffers(completion: @escaping (_ data: ListRentalOffersResponse?, _ error: Error?) -> Void)
```

What you offer for rent. Each offer carries `policy`: the return and payment policies it inherits from Settings › Policies, resolved (preset ids and names, the level they came from, protections, claim window, deposit, accepted methods, and editPath), with `returnPolicyOverride` when the offer writes its own return text.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// What you offer for rent. Each offer carries `policy`: the return and payment policies it inherits from Settings › Policies, resolved (preset ids and names, the level they came from, protections, claim window, deposit, accepted methods, and editPath), with `returnPolicyOverride` when the offer writes its own return text.
ListingsAPI.listRentalOffers() { (response, error) in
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

**ListRentalOffersResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listStockxCatalogVariants**
```swift
    open class func listStockxCatalogVariants(productId: String, completion: @escaping (_ data: ListStockxCatalogVariantsResponse?, _ error: Error?) -> Void)
```

List the sizes (variants) of a StockX catalog product.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let productId = "productId_example" // String | 

// List the sizes (variants) of a StockX catalog product.
ListingsAPI.listStockxCatalogVariants(productId: productId) { (response, error) in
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
 **productId** | **String** |  | 

### Return type

**ListStockxCatalogVariantsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listStories**
```swift
    open class func listStories(completion: @escaping (_ data: ListStoriesResponse?, _ error: Error?) -> Void)
```

Your active story slides (newest run first, each run in play order), with their overlays: text, listing stickers, @mentions, links, emoji and drawing.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Your active story slides (newest run first, each run in play order), with their overlays: text, listing stickers, @mentions, links, emoji and drawing.
ListingsAPI.listStories() { (response, error) in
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

**ListStoriesResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listStoryAuto**
```swift
    open class func listStoryAuto(completion: @escaping (_ data: ListStoryAutoResponse?, _ error: Error?) -> Void)
```

Auto-stories: stories Crossly posts for you (new_listings: the day’s new listings each evening; drop_starting: a drop in its last hour; price_drops: 3+ markdowns in a day; going_live: a live show starting). Each kind with enabled and the workflow behind it.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Auto-stories: stories Crossly posts for you (new_listings: the day’s new listings each evening; drop_starting: a drop in its last hour; price_drops: 3+ markdowns in a day; going_live: a live show starting). Each kind with enabled and the workflow behind it.
ListingsAPI.listStoryAuto() { (response, error) in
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

**ListStoryAutoResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateEvent**
```swift
    open class func updateEvent(id: String, updateEventRequest: UpdateEventRequest, completion: @escaping (_ data: EventResponse?, _ error: Error?) -> Void)
```

Edit an event. Omitted fields are unchanged; null clears.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let updateEventRequest = UpdateEventRequest(kind: "kind_example", title: "title_example", description: "description_example", coverImageUrl: "coverImageUrl_example", startsAt: "startsAt_example", endsAt: "endsAt_example", locationType: "locationType_example", locationText: "locationText_example", locationUrl: "locationUrl_example", rsvpEnabled: false, capacity: 123, listingIds: ["listingIds_example"], liveStreamId: "liveStreamId_example", dropRef: TypeId2(type: "type_example", id: "id_example"), discountCodeId: "discountCodeId_example", featureOnStorefront: false, notifyFollowers: false, worldConfig: "TODO") // UpdateEventRequest | 

// Edit an event. Omitted fields are unchanged; null clears.
ListingsAPI.updateEvent(id: id, updateEventRequest: updateEventRequest) { (response, error) in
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
 **updateEventRequest** | **UpdateEventRequest** |  | 

### Return type

**EventResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateHotspot**
```swift
    open class func updateHotspot(updateHotspotRequest: UpdateHotspotRequest, completion: @escaping (_ data: UpdateHotspotResponse?, _ error: Error?) -> Void)
```

Tag your listings at points on a story or lookbook photo (shop the look). Replaces that photo’s tags; at most 12.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let updateHotspotRequest = UpdateHotspotRequest(targetType: "targetType_example", targetId: "targetId_example", spots: [UpdateHotspotRequestSpots(platformListingId: "platformListingId_example", x: 123, y: 123, label: "label_example")]) // UpdateHotspotRequest | 

// Tag your listings at points on a story or lookbook photo (shop the look). Replaces that photo’s tags; at most 12.
ListingsAPI.updateHotspot(updateHotspotRequest: updateHotspotRequest) { (response, error) in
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
 **updateHotspotRequest** | **UpdateHotspotRequest** |  | 

### Return type

**UpdateHotspotResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateListing**
```swift
    open class func updateListing(id: UUID, updateListingRequest: UpdateListingRequest, completion: @escaping (_ data: UpdateListingResponse?, _ error: Error?) -> Void)
```

Edit a listing and fan out update jobs to existing platform listings.

The fields to change go in `changes` (a sparse object, e.g. `{ \"changes\": { \"price\": 24.99 } }`). `data` is accepted as an alias of `changes` (the name create and bulk create use); sending both is a 400. Omit `platforms` to push the edit everywhere the listing is live.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let updateListingRequest = UpdateListingRequest(changes: "TODO", aiMediaUrls: ["aiMediaUrls_example"], aiMediaDeclared: false, platforms: ["platforms_example"], storefrontId: 123, automationAssignedRuleIds: [123], automationBlockedRuleIds: [123], automationAssignedChainIds: [123], automationBlockedChainIds: [123], workflowAssignedIds: [123], workflowBlockedIds: [123], categoryId: "categoryId_example", itemSpecifics: "TODO", strictItemSpecifics: false, condition: "condition_example", brand: "brand_example", overrides: "TODO", policies: UpdateListingRequestPolicies(returnPresetId: 123, shippingPresetId: 123, paymentPresetId: 123), packageWeightAndSize: "TODO", listingPolicies: "TODO", shippingDetails: "TODO", dispatchTimeMax: "TODO", shippingPackageDetails: "TODO", data: "TODO") // UpdateListingRequest | 

// Edit a listing and fan out update jobs to existing platform listings.
ListingsAPI.updateListing(id: id, updateListingRequest: updateListingRequest) { (response, error) in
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
 **updateListingRequest** | **UpdateListingRequest** |  | 

### Return type

**UpdateListingResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateListingAssignee**
```swift
    open class func updateListingAssignee(completion: @escaping (_ data: UpdateOrderAssigneeResponse?, _ error: Error?) -> Void)
```

Assign many listings to a teammate, round robin across several, or unassign them (null).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Assign many listings to a teammate, round robin across several, or unassign them (null).
ListingsAPI.updateListingAssignee() { (response, error) in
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

**UpdateOrderAssigneeResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateListingAssigneeById**
```swift
    open class func updateListingAssigneeById(id: String, completion: @escaping (_ data: UpdateOrderAssigneeByIdResponse?, _ error: Error?) -> Void)
```

Assign one listing to a teammate, or unassign it (null).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Assign one listing to a teammate, or unassign it (null).
ListingsAPI.updateListingAssigneeById(id: id) { (response, error) in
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

**UpdateOrderAssigneeByIdResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateListingCsvPreset**
```swift
    open class func updateListingCsvPreset(completion: @escaping (_ data: UpdateListingCsvPresetResponse?, _ error: Error?) -> Void)
```

Replace the store's saved listings CSV column presets ({ presets: [{ id?, name, columns: [{ key, header }] }] }).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Replace the store's saved listings CSV column presets ({ presets: [{ id?, name, columns: [{ key, header }] }] }).
ListingsAPI.updateListingCsvPreset() { (response, error) in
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

**UpdateListingCsvPresetResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateListingCustom**
```swift
    open class func updateListingCustom(id: UUID, updateListingCustomRequest: UpdateListingCustomRequest, completion: @escaping (_ data: UpdateListingCustomResponse?, _ error: Error?) -> Void)
```

Set a listing’s customs: HS code (6–10 digits), country of origin, and countries this item must not ship to on Crossly. Omitted fields are left alone; null (or [] for restrictedCountries) clears.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let updateListingCustomRequest = UpdateListingCustomRequest(hsCode: "hsCode_example", countryOfOrigin: "countryOfOrigin_example", restrictedCountries: ["restrictedCountries_example"]) // UpdateListingCustomRequest | 

// Set a listing’s customs: HS code (6–10 digits), country of origin, and countries this item must not ship to on Crossly. Omitted fields are left alone; null (or [] for restrictedCountries) clears.
ListingsAPI.updateListingCustom(id: id, updateListingCustomRequest: updateListingCustomRequest) { (response, error) in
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
 **updateListingCustomRequest** | **UpdateListingCustomRequest** |  | 

### Return type

**UpdateListingCustomResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateListingDefault**
```swift
    open class func updateListingDefault(completion: @escaping (_ data: UpdateListingDefaultResponse?, _ error: Error?) -> Void)
```

Update the store's listing defaults.

Only the fields sent change. `ai` merges one level deep (`{ ai: { tone: \"friendly\" } }` keeps the rest); `ai.templates` (at most 10, each { id?, name, prompt }; a template without an id gets one), `marketplaceFooters`, `defaultMarketplaces` and `photoFit` (marketplace id → none | crop | pad_white | pad_black) replace the whole list or map. Unknown keys are a 400. Send `expectedVersion` to refuse a save over a newer one (409). Returns the listing defaults.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Update the store's listing defaults.
ListingsAPI.updateListingDefault() { (response, error) in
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

**UpdateListingDefaultResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateListingPlatformListing**
```swift
    open class func updateListingPlatformListing(id: UUID, plId: UUID, updateListingPlatformListingRequest: UpdateListingPlatformListingRequest, completion: @escaping (_ data: UpdateListingPlatformListingResponse?, _ error: Error?) -> Void)
```

Set one marketplace copy's price (e.g. the ebay.com copy of a listing also live on ebay.co.uk), in that copy's own currency.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = 987 // UUID | 
let plId = 987 // UUID | 
let updateListingPlatformListingRequest = UpdateListingPlatformListingRequest(price: 123) // UpdateListingPlatformListingRequest | 

// Set one marketplace copy's price (e.g. the ebay.com copy of a listing also live on ebay.co.uk), in that copy's own currency.
ListingsAPI.updateListingPlatformListing(id: id, plId: plId, updateListingPlatformListingRequest: updateListingPlatformListingRequest) { (response, error) in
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
 **plId** | **UUID** |  | 
 **updateListingPlatformListingRequest** | **UpdateListingPlatformListingRequest** |  | 

### Return type

**UpdateListingPlatformListingResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateListingWordRule**
```swift
    open class func updateListingWordRule(id: String, completion: @escaping (_ data: CreateListingWordRuleResponse?, _ error: Error?) -> Void)
```

Change a word alert.

Only the fields sent change ({ platform? (a marketplace id or \"all\", default all), pattern (≤ 200 characters), match? (word: the whole word or phrase, any case | regex: your own pattern, any case), fields? (title, description, tags, brand; [] = all), severity? (warn | block: a block hit stops that marketplace's publish), note?, enabled? }). A built-in (`default:<key>`) takes only `enabled` and `severity`. Returns the rule.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 

// Change a word alert.
ListingsAPI.updateListingWordRule(id: id) { (response, error) in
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

**CreateListingWordRuleResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateLiveDestination**
```swift
    open class func updateLiveDestination(id: String, updateLiveDestinationRequest: UpdateLiveDestinationRequest? = nil, completion: @escaping (_ data: LiveDestinationResponse?, _ error: Error?) -> Void)
```

Change a simulcast destination: label, rtmpUrl, streamKey (replaces the saved key) or enabled (on for new shows).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let updateLiveDestinationRequest = UpdateLiveDestinationRequest(label: "label_example", rtmpUrl: "rtmpUrl_example", streamKey: "streamKey_example", enabled: false) // UpdateLiveDestinationRequest |  (optional)

// Change a simulcast destination: label, rtmpUrl, streamKey (replaces the saved key) or enabled (on for new shows).
ListingsAPI.updateLiveDestination(id: id, updateLiveDestinationRequest: updateLiveDestinationRequest) { (response, error) in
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
 **updateLiveDestinationRequest** | **UpdateLiveDestinationRequest** |  | [optional] 

### Return type

**LiveDestinationResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateLiveSetting**
```swift
    open class func updateLiveSetting(updateLiveSettingRequest: UpdateLiveSettingRequest? = nil, completion: @escaping (_ data: GetLiveSettingResponse?, _ error: Error?) -> Void)
```

Change the store’s live-show defaults (any subset): auctionSeconds (15, 30, 60, 120 or 300), chatBannedKeywords (replaces the list; copied onto shows scheduled after this), giveaway { entryMethod, entryKeyword (comment only), winnersCount 1–50 }.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let updateLiveSettingRequest = UpdateLiveSettingRequest(auctionSeconds: 123, chatBannedKeywords: ["chatBannedKeywords_example"], giveaway: UpdateLiveSettingRequestGiveaway(entryMethod: "entryMethod_example", entryKeyword: "entryKeyword_example", winnersCount: 123)) // UpdateLiveSettingRequest |  (optional)

// Change the store’s live-show defaults (any subset): auctionSeconds (15, 30, 60, 120 or 300), chatBannedKeywords (replaces the list; copied onto shows scheduled after this), giveaway { entryMethod, entryKeyword (comment only), winnersCount 1–50 }.
ListingsAPI.updateLiveSetting(updateLiveSettingRequest: updateLiveSettingRequest) { (response, error) in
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
 **updateLiveSettingRequest** | **UpdateLiveSettingRequest** |  | [optional] 

### Return type

**GetLiveSettingResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateLiveStream**
```swift
    open class func updateLiveStream(id: String, updateLiveStreamRequest: UpdateLiveStreamRequest? = nil, completion: @escaping (_ data: LiveStreamResponse?, _ error: Error?) -> Void)
```

Edit a show that has not ended: title, description, cover, category, start time (not once live) or connection method (browser | phone | encoder).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let updateLiveStreamRequest = UpdateLiveStreamRequest(title: "title_example", description: "description_example", coverImageUrl: "coverImageUrl_example", category: "category_example", scheduledAt: "scheduledAt_example", connectionMethod: "connectionMethod_example") // UpdateLiveStreamRequest |  (optional)

// Edit a show that has not ended: title, description, cover, category, start time (not once live) or connection method (browser | phone | encoder).
ListingsAPI.updateLiveStream(id: id, updateLiveStreamRequest: updateLiveStreamRequest) { (response, error) in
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
 **updateLiveStreamRequest** | **UpdateLiveStreamRequest** |  | [optional] 

### Return type

**LiveStreamResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateLiveStreamDestination**
```swift
    open class func updateLiveStreamDestination(id: String, updateLiveStreamDestinationRequest: UpdateLiveStreamDestinationRequest? = nil, completion: @escaping (_ data: GetLiveStreamDestinationResponse?, _ error: Error?) -> Void)
```

Choose where the show is re-broadcast: destinationIds replaces the set. On a live show a newly chosen destination starts at once and a dropped one stops; refused once the show has ended.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let updateLiveStreamDestinationRequest = UpdateLiveStreamDestinationRequest(destinationIds: ["destinationIds_example"]) // UpdateLiveStreamDestinationRequest |  (optional)

// Choose where the show is re-broadcast: destinationIds replaces the set. On a live show a newly chosen destination starts at once and a dropped one stops; refused once the show has ended.
ListingsAPI.updateLiveStreamDestination(id: id, updateLiveStreamDestinationRequest: updateLiveStreamDestinationRequest) { (response, error) in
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
 **updateLiveStreamDestinationRequest** | **UpdateLiveStreamDestinationRequest** |  | [optional] 

### Return type

**GetLiveStreamDestinationResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateLiveStreamLineup**
```swift
    open class func updateLiveStreamLineup(id: String, updateLiveStreamLineupRequest: UpdateLiveStreamLineupRequest, completion: @escaping (_ data: UpdateLiveStreamLineupResponse?, _ error: Error?) -> Void)
```

Set a live show’s lineup: your Crossly listings, in the order you will sell them. Buyers see it before they join; a sale of a lineup item while the show is live is recorded at its replay moment. `fromVault` names the items that ship from your Crossly vault (each listing’s inventory item needs a unit you sent in; omitted = every item keeps its source): when one sells the vault ships it, you never pack it.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let updateLiveStreamLineupRequest = UpdateLiveStreamLineupRequest(platformListingIds: ["platformListingIds_example"], fromVault: [CreateLiveStreamRequestFromVault(platformListingId: "platformListingId_example", vaultItemId: "vaultItemId_example")]) // UpdateLiveStreamLineupRequest | 

// Set a live show’s lineup: your Crossly listings, in the order you will sell them. Buyers see it before they join; a sale of a lineup item while the show is live is recorded at its replay moment. `fromVault` names the items that ship from your Crossly vault (each listing’s inventory item needs a unit you sent in; omitted = every item keeps its source): when one sells the vault ships it, you never pack it.
ListingsAPI.updateLiveStreamLineup(id: id, updateLiveStreamLineupRequest: updateLiveStreamLineupRequest) { (response, error) in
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
 **updateLiveStreamLineupRequest** | **UpdateLiveStreamLineupRequest** |  | 

### Return type

**UpdateLiveStreamLineupResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateLiveStreamPromote**
```swift
    open class func updateLiveStreamPromote(id: String, updateLiveStreamPromoteRequest: UpdateLiveStreamPromoteRequest? = nil, completion: @escaping (_ data: GetLiveStreamPromoteResponse?, _ error: Error?) -> Void)
```

Set a show’s own promo toggles (story, push, email, shareCard); null for a key goes back to the store default. Refused once the show has ended.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let updateLiveStreamPromoteRequest = UpdateLiveStreamPromoteRequest(story: false, push: false, email: false, shareCard: false) // UpdateLiveStreamPromoteRequest |  (optional)

// Set a show’s own promo toggles (story, push, email, shareCard); null for a key goes back to the store default. Refused once the show has ended.
ListingsAPI.updateLiveStreamPromote(id: id, updateLiveStreamPromoteRequest: updateLiveStreamPromoteRequest) { (response, error) in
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
 **updateLiveStreamPromoteRequest** | **UpdateLiveStreamPromoteRequest** |  | [optional] 

### Return type

**GetLiveStreamPromoteResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateLiveStreamPromoteSetting**
```swift
    open class func updateLiveStreamPromoteSetting(updateLiveStreamPromoteSettingRequest: UpdateLiveStreamPromoteSettingRequest? = nil, completion: @escaping (_ data: GetLiveStreamPromoteSettingResponse?, _ error: Error?) -> Void)
```

Change your store’s live show promo defaults. Keys left out keep their value; email needs emailLookbookId (one of your lookbooks) and emailFooterAddress.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let updateLiveStreamPromoteSettingRequest = UpdateLiveStreamPromoteSettingRequest(story: false, push: false, email: false, shareCard: false, emailLookbookId: "emailLookbookId_example", emailFooterAddress: "emailFooterAddress_example") // UpdateLiveStreamPromoteSettingRequest |  (optional)

// Change your store’s live show promo defaults. Keys left out keep their value; email needs emailLookbookId (one of your lookbooks) and emailFooterAddress.
ListingsAPI.updateLiveStreamPromoteSetting(updateLiveStreamPromoteSettingRequest: updateLiveStreamPromoteSettingRequest) { (response, error) in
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
 **updateLiveStreamPromoteSettingRequest** | **UpdateLiveStreamPromoteSettingRequest** |  | [optional] 

### Return type

**GetLiveStreamPromoteSettingResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updatePassport**
```swift
    open class func updatePassport(id: String, updatePassportRequest: UpdatePassportRequest? = nil, completion: @escaping (_ data: UpdatePassportResponse?, _ error: Error?) -> Void)
```

Change what a passport says (title, condition, maker, year, materials, notes) or add photo URLs (photos append: a passport keeps the ones it was registered with).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let updatePassportRequest = UpdatePassportRequest(details: PassportResponseDataDetails(title: "title_example", serial: "serial_example", condition: "condition_example", maker: "maker_example", year: "year_example", materials: "materials_example", notes: "notes_example"), photos: ["photos_example"]) // UpdatePassportRequest |  (optional)

// Change what a passport says (title, condition, maker, year, materials, notes) or add photo URLs (photos append: a passport keeps the ones it was registered with).
ListingsAPI.updatePassport(id: id, updatePassportRequest: updatePassportRequest) { (response, error) in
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
 **updatePassportRequest** | **UpdatePassportRequest** |  | [optional] 

### Return type

**UpdatePassportResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updatePassportDraft**
```swift
    open class func updatePassportDraft(id: String, updatePassportDraftRequest: UpdatePassportDraftRequest? = nil, completion: @escaping (_ data: PassportDraftResponse?, _ error: Error?) -> Void)
```

Move a draft to a step, pick its label template, add items or remove draft passports.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let updatePassportDraftRequest = UpdatePassportDraftRequest(step: "step_example", template: "template_example", addItemIds: ["addItemIds_example"], removePassportIds: ["removePassportIds_example"]) // UpdatePassportDraftRequest |  (optional)

// Move a draft to a step, pick its label template, add items or remove draft passports.
ListingsAPI.updatePassportDraft(id: id, updatePassportDraftRequest: updatePassportDraftRequest) { (response, error) in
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
 **updatePassportDraftRequest** | **UpdatePassportDraftRequest** |  | [optional] 

### Return type

**PassportDraftResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updatePricingSetting**
```swift
    open class func updatePricingSetting(updatePricingSettingRequest: UpdatePricingSettingRequest, completion: @escaping (_ data: GetPricingSettingResponse?, _ error: Error?) -> Void)
```

Turn own-price match and/or layaway on or off for every one of your stores. One store: PUT /v1/storefronts/{id}/settings.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let updatePricingSettingRequest = UpdatePricingSettingRequest(matchOwnPrices: false, acceptsLayaway: false) // UpdatePricingSettingRequest | 

// Turn own-price match and/or layaway on or off for every one of your stores. One store: PUT /v1/storefronts/{id}/settings.
ListingsAPI.updatePricingSetting(updatePricingSettingRequest: updatePricingSettingRequest) { (response, error) in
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
 **updatePricingSettingRequest** | **UpdatePricingSettingRequest** |  | 

### Return type

**GetPricingSettingResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateRentalOffer**
```swift
    open class func updateRentalOffer(platformListingId: String, updateRentalOfferRequest: UpdateRentalOfferRequest, completion: @escaping (_ data: UpdateRentalOfferResponse?, _ error: Error?) -> Void)
```

Offer a Crossly listing for rent: day rate, optional week rate, deposit, min/max days, turnaround buffer, rent-only (off sale while offered), seller approval, unavailable date ranges (blackoutRanges, inclusive YYYY-MM-DD) and a return policy. Keeps the listing’s own rental terms in step. Needs a ship-from address.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let platformListingId = "platformListingId_example" // String | 
let updateRentalOfferRequest = UpdateRentalOfferRequest(dailyCents: 123, depositCents: 123, minDays: 123, maxDays: 123, bufferDays: 123, weeklyCents: 123, rentOnly: false, requireApproval: false, active: false, blackoutRanges: [StartEnd(start: "start_example", end: "end_example")], returnPolicy: "returnPolicy_example", options: "TODO", quantity: 123) // UpdateRentalOfferRequest | 

// Offer a Crossly listing for rent: day rate, optional week rate, deposit, min/max days, turnaround buffer, rent-only (off sale while offered), seller approval, unavailable date ranges (blackoutRanges, inclusive YYYY-MM-DD) and a return policy. Keeps the listing’s own rental terms in step. Needs a ship-from address.
ListingsAPI.updateRentalOffer(platformListingId: platformListingId, updateRentalOfferRequest: updateRentalOfferRequest) { (response, error) in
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
 **platformListingId** | **String** |  | 
 **updateRentalOfferRequest** | **UpdateRentalOfferRequest** |  | 

### Return type

**UpdateRentalOfferResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateRentalSetting**
```swift
    open class func updateRentalSetting(updateRentalSettingRequest: UpdateRentalSettingRequest? = nil, completion: @escaping (_ data: GetRentalSettingResponse?, _ error: Error?) -> Void)
```

Set the store’s rental defaults and payout timing (on_start needs 3 rentals that came back).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let updateRentalSettingRequest = UpdateRentalSettingRequest(defaults: "TODO", payoutTiming: "payoutTiming_example") // UpdateRentalSettingRequest |  (optional)

// Set the store’s rental defaults and payout timing (on_start needs 3 rentals that came back).
ListingsAPI.updateRentalSetting(updateRentalSettingRequest: updateRentalSettingRequest) { (response, error) in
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
 **updateRentalSettingRequest** | **UpdateRentalSettingRequest** |  | [optional] 

### Return type

**GetRentalSettingResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateStoryAuto**
```swift
    open class func updateStoryAuto(kind: String, enabledRequest: EnabledRequest, completion: @escaping (_ data: UpdateStoryAutoResponse?, _ error: Error?) -> Void)
```

Turn one auto-story kind on or off: { enabled }. The first switch-on creates its workflow from the template (active); later switches flip it, keeping your edits.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let kind = "kind_example" // String | 
let enabledRequest = EnabledRequest(enabled: false) // EnabledRequest | 

// Turn one auto-story kind on or off: { enabled }. The first switch-on creates its workflow from the template (active); later switches flip it, keeping your edits.
ListingsAPI.updateStoryAuto(kind: kind, enabledRequest: enabledRequest) { (response, error) in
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
 **kind** | **String** |  | 
 **enabledRequest** | **EnabledRequest** |  | 

### Return type

**UpdateStoryAutoResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateVariationGroup**
```swift
    open class func updateVariationGroup(id: String, updateVariationGroupRequest: UpdateVariationGroupRequest? = nil, completion: @escaping (_ data: CreateVariationGroupResponse?, _ error: Error?) -> Void)
```

Retitle a group, rename its axis, or change a group's purchase rule (written into every member's description).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let id = "id_example" // String | 
let updateVariationGroupRequest = UpdateVariationGroupRequest(title: "title_example", axisName: "axisName_example", rule: CreateVariationGroupRequestRule(minQty: 123, minSpendCents: 123, note: "note_example", allowPairWithAnyItem: false)) // UpdateVariationGroupRequest |  (optional)

// Retitle a group, rename its axis, or change a group's purchase rule (written into every member's description).
ListingsAPI.updateVariationGroup(id: id, updateVariationGroupRequest: updateVariationGroupRequest) { (response, error) in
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
 **updateVariationGroupRequest** | **UpdateVariationGroupRequest** |  | [optional] 

### Return type

**CreateVariationGroupResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

