# CBXAPI

All URIs are relative to *https://crossly.net/api*

Method | HTTP request | Description
------------- | ------------- | -------------
[**createCbxAccrual**](CBXAPI.md#createcbxaccrual) | **POST** /v1/cbx/accruals | Record cashback a user earned, in cents.
[**createCbxAccrualPurchase**](CBXAPI.md#createcbxaccrualpurchase) | **POST** /v1/cbx/accruals/purchase | Accrue cashback for an order at the resolved rate.
[**createCbxAccrualReverse**](CBXAPI.md#createcbxaccrualreverse) | **POST** /v1/cbx/accruals/{accrualId}/reverse | Claw back a pending accrual — a refund, a cancellation, fraud.
[**createCbxAdCreditPurchase**](CBXAPI.md#createcbxadcreditpurchase) | **POST** /v1/cbx/ad-credit/purchase | Claim ad credit against a CBX transfer you sent.
[**createCbxAdCreditQuote**](CBXAPI.md#createcbxadcreditquote) | **POST** /v1/cbx/ad-credit/quote | What a given number of tokens buys in ad credit.
[**createCbxAdCreditSpend**](CBXAPI.md#createcbxadcreditspend) | **POST** /v1/cbx/ad-credit/spend | Consume credit for a billing period.
[**createCbxBoost**](CBXAPI.md#createcbxboost) | **POST** /v1/cbx/boosts | Fund elevated cashback on matching items.
[**createCbxBoostPause**](CBXAPI.md#createcbxboostpause) | **POST** /v1/cbx/boosts/{boostId}/pause | Stop a boost from matching further orders.
[**createCbxCampaign**](CBXAPI.md#createcbxcampaign) | **POST** /v1/cbx/campaigns | Create a campaign in draft.
[**createCbxCampaignApprove**](CBXAPI.md#createcbxcampaignapprove) | **POST** /v1/cbx/campaigns/{campaignId}/approve | Approve the previewed recipient list.
[**createCbxCampaignExecuteByCampaignId**](CBXAPI.md#createcbxcampaignexecutebycampaignid) | **POST** /v1/cbx/campaigns/{campaignId}/execute | Pay an approved campaign.
[**createCbxCampaignPreview**](CBXAPI.md#createcbxcampaignpreview) | **POST** /v1/cbx/campaigns/{campaignId}/preview | Compute the recipient list without paying it.
[**createCbxClaim**](CBXAPI.md#createcbxclaim) | **POST** /v1/cbx/claims | Reserve a claim. Debits the balance and queues the transfer.
[**createCbxClaimQuote**](CBXAPI.md#createcbxclaimquote) | **POST** /v1/cbx/claims/quote | What a claim would cost, without committing to it.
[**createCbxClaimSend**](CBXAPI.md#createcbxclaimsend) | **POST** /v1/cbx/claims/{claimId}/send | Send a reserved claim on chain.
[**createCbxCreditDraw**](CBXAPI.md#createcbxcreditdraw) | **POST** /v1/cbx/credit/draw | Draw against a line, receiving grant credit.
[**createCbxCreditFreeze**](CBXAPI.md#createcbxcreditfreeze) | **POST** /v1/cbx/credit/freeze | Stop new draws. Leaves the drawn balance on its terms.
[**createCbxCreditRefresh**](CBXAPI.md#createcbxcreditrefresh) | **POST** /v1/cbx/credit/refresh | Recompute a limit from trading history and stake.
[**createCbxCreditRepay**](CBXAPI.md#createcbxcreditrepay) | **POST** /v1/cbx/credit/repay | Apply a repayment to a line.
[**createCbxDisbursementRule**](CBXAPI.md#createcbxdisbursementrule) | **POST** /v1/cbx/disbursement-rules | Fire a distribution when the events pool crosses a threshold.
[**createCbxDisbursementRuleActive**](CBXAPI.md#createcbxdisbursementruleactive) | **POST** /v1/cbx/disbursement-rules/{ruleId}/active | Enable or disable a rule.
[**createCbxDisbursementRuleCheck**](CBXAPI.md#createcbxdisbursementrulecheck) | **POST** /v1/cbx/disbursement-rules/{ruleId}/check | Evaluate a rule now. Fires it if every gate passes.
[**createCbxEarnTier**](CBXAPI.md#createcbxearntier) | **POST** /v1/cbx/earn-tiers | Define an earn term.
[**createCbxRateQuote**](CBXAPI.md#createcbxratequote) | **POST** /v1/cbx/rates/quote | What would this order earn, and why.
[**createCbxRedemption**](CBXAPI.md#createcbxredemption) | **POST** /v1/cbx/redemptions | Pay for a service in CBX.
[**createCbxRedemptionQuote**](CBXAPI.md#createcbxredemptionquote) | **POST** /v1/cbx/redemptions/quote | What a service costs in tokens right now.
[**createCbxReserve**](CBXAPI.md#createcbxreserve) | **POST** /v1/cbx/reserve | Register your reserve after granting the payout allowance. Verified on chain: mint, delegate and allowance are read from the token account.
[**createCbxRevenueSweep**](CBXAPI.md#createcbxrevenuesweep) | **POST** /v1/cbx/revenue/sweep | Move accrued revenue from the reserve to your revenue wallet.
[**createCbxSpend**](CBXAPI.md#createcbxspend) | **POST** /v1/cbx/spends | Redeem a user&#39;s CBX against an order.
[**createCbxSpendReverse**](CBXAPI.md#createcbxspendreverse) | **POST** /v1/cbx/spends/{externalId}/reverse | Refund a spend — give the tokens back and claw the skim back.
[**createCbxStakeTier**](CBXAPI.md#createcbxstaketier) | **POST** /v1/cbx/stake-tiers | Define a staking tier.
[**createCbxSubject**](CBXAPI.md#createcbxsubject) | **POST** /v1/cbx/subjects | Map one of your user ids to a CBX subject.
[**createCbxSubjectGrant**](CBXAPI.md#createcbxsubjectgrant) | **POST** /v1/cbx/subjects/{subjectId}/grants | Issue grant credit — in-platform, non-withdrawable.
[**createCbxSubjectSpendPlan**](CBXAPI.md#createcbxsubjectspendplan) | **POST** /v1/cbx/subjects/{subjectId}/spend-plan | Which balances would pay for a spend, and in what order.
[**createCbxSubjectStake**](CBXAPI.md#createcbxsubjectstake) | **POST** /v1/cbx/subjects/{subjectId}/stake | Lock a subject&#39;s tokens for a tier.
[**createCbxSubjectStakeUnstake**](CBXAPI.md#createcbxsubjectstakeunstake) | **POST** /v1/cbx/subjects/{subjectId}/stake/unstake | Start the cooldown. Tokens unlock when it elapses.
[**createCbxWalletChallenge**](CBXAPI.md#createcbxwalletchallenge) | **POST** /v1/cbx/wallets/challenge | Start wallet verification. Returns a message for the user to sign.
[**createCbxWalletPaymentConfirm**](CBXAPI.md#createcbxwalletpaymentconfirm) | **POST** /v1/cbx/wallet-payments/confirm | Present the signature. Returns a ship / do-not-ship decision.
[**createCbxWalletPaymentQuote**](CBXAPI.md#createcbxwalletpaymentquote) | **POST** /v1/cbx/wallet-payments/quote | Build a transfer for the buyer to sign themselves.
[**createCbxWalletPaymentResolve**](CBXAPI.md#createcbxwalletpaymentresolve) | **POST** /v1/cbx/wallet-payments/{paymentId}/resolve | A human decides on a held payment.
[**createCbxWalletVerify**](CBXAPI.md#createcbxwalletverify) | **POST** /v1/cbx/wallets/verify | Complete wallet verification with the user&#39;s signature.
[**getCbxAdCredit**](CBXAPI.md#getcbxadcredit) | **GET** /v1/cbx/ad-credit | Unspent advertising credit, in cents.
[**getCbxClaim**](CBXAPI.md#getcbxclaim) | **GET** /v1/cbx/claims/{claimId} | A claim&#39;s current state.
[**getCbxCredit**](CBXAPI.md#getcbxcredit) | **GET** /v1/cbx/credit | A seller&#39;s wholesale credit line.
[**getCbxMe**](CBXAPI.md#getcbxme) | **GET** /v1/cbx/me | Identity check — which merchant this key belongs to, and its terms.
[**getCbxPool**](CBXAPI.md#getcbxpool) | **GET** /v1/cbx/pool | Your events-pool balance.
[**getCbxRevenue**](CBXAPI.md#getcbxrevenue) | **GET** /v1/cbx/revenue | Operator revenue accrued and not yet withdrawn.
[**getCbxSubjectBalance**](CBXAPI.md#getcbxsubjectbalance) | **GET** /v1/cbx/subjects/{subjectId}/balance | What a subject holds: pending cents and available CBX.
[**getCbxSubjectBalanceBySubjectId**](CBXAPI.md#getcbxsubjectbalancebysubjectid) | **GET** /v1/cbx/subjects/{subjectId}/balances | All three balances a subject holds.
[**getCbxSubjectSpent**](CBXAPI.md#getcbxsubjectspent) | **GET** /v1/cbx/subjects/{subjectId}/spent | Total CBX a subject has spent in your marketplace.
[**getCbxSubjectStake**](CBXAPI.md#getcbxsubjectstake) | **GET** /v1/cbx/subjects/{subjectId}/stake | A subject&#39;s staking state and spendable balance.
[**getCbxSubjectWallet**](CBXAPI.md#getcbxsubjectwallet) | **GET** /v1/cbx/subjects/{subjectId}/wallet | The verified payout address for a subject, if any.
[**getCbxTreasury**](CBXAPI.md#getcbxtreasury) | **GET** /v1/cbx/treasury | Your most recent reserve reconciliation.
[**listCbxAdCreditLedger**](CBXAPI.md#listcbxadcreditledger) | **GET** /v1/cbx/ad-credit/ledger | Ad-credit movements, newest first.
[**listCbxBoosts**](CBXAPI.md#listcbxboosts) | **GET** /v1/cbx/boosts | Your funded cashback boosts, newest first.
[**listCbxCampaignPayouts**](CBXAPI.md#listcbxcampaignpayouts) | **GET** /v1/cbx/campaigns/{campaignId}/payouts | What a campaign actually paid, with the weight behind each amount.
[**listCbxCampaigns**](CBXAPI.md#listcbxcampaigns) | **GET** /v1/cbx/campaigns | Your campaigns, newest first.
[**listCbxDisbursementProgress**](CBXAPI.md#listcbxdisbursementprogress) | **GET** /v1/cbx/disbursement-progress | How close each rule is to firing — the public counter.
[**listCbxDisbursementRules**](CBXAPI.md#listcbxdisbursementrules) | **GET** /v1/cbx/disbursement-rules | Threshold rules that fire community distributions.
[**listCbxEarnTiers**](CBXAPI.md#listcbxearntiers) | **GET** /v1/cbx/earn-tiers | Earn terms on offer — longer maturation, higher rate.
[**listCbxRedemptionServices**](CBXAPI.md#listcbxredemptionservices) | **GET** /v1/cbx/redemptions/services | Services payable in CBX, and the discount each carries.
[**listCbxStakeTiers**](CBXAPI.md#listcbxstaketiers) | **GET** /v1/cbx/stake-tiers | Staking tiers — what locking tokens buys.
[**listCbxSubjectGrants**](CBXAPI.md#listcbxsubjectgrants) | **GET** /v1/cbx/subjects/{subjectId}/grants | Live grants, soonest-expiring first.
[**listCbxSubjectLedger**](CBXAPI.md#listcbxsubjectledger) | **GET** /v1/cbx/subjects/{subjectId}/ledger | A subject&#39;s CBX ledger, newest first.
[**listCbxWalletPaymentReview**](CBXAPI.md#listcbxwalletpaymentreview) | **GET** /v1/cbx/wallet-payments/review | Payments held for a human — the ops queue.


# **createCbxAccrual**
```swift
    open class func createCbxAccrual(createCbxAccrualRequest: CreateCbxAccrualRequest, completion: @escaping (_ data: CreateCbxAccrualResponse?, _ error: Error?) -> Void)
```

Record cashback a user earned, in cents.

The accrual is PENDING until its maturation window closes, then converts to CBX at that moment's market price. It is denominated in cents the whole time it is pending, deliberately: quoting a token quantity up front and buying later would leave the reserve short for the length of the window. Send sourceExternalId and a retry is a no-op rather than a double credit.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createCbxAccrualRequest = CreateCbxAccrualRequest(subjectId: "subjectId_example", cents: 123, sourceExternalId: "sourceExternalId_example", sourceKind: "sourceKind_example", maturationDays: 123) // CreateCbxAccrualRequest | 

// Record cashback a user earned, in cents.
CBXAPI.createCbxAccrual(createCbxAccrualRequest: createCbxAccrualRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **createCbxAccrualRequest** | **CreateCbxAccrualRequest** |  | 

### Return type

**CreateCbxAccrualResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createCbxAccrualPurchase**
```swift
    open class func createCbxAccrualPurchase(createCbxAccrualPurchaseRequest: CreateCbxAccrualPurchaseRequest, completion: @escaping (_ data: CreateCbxAccrualPurchaseResponse?, _ error: Error?) -> Void)
```

Accrue cashback for an order at the resolved rate.

Prefer this over POST /accruals when you want us to do the rate maths — it resolves the tier, the boost and the stake boost, charges your boost budget in the same transaction, and records what rate was actually granted. If a matching boost cannot fund the order, the accrual falls back to your un-boosted rate and `boostBudgetExhausted` is true. Idempotent on externalId: a retried webhook neither accrues twice nor charges your budget twice.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createCbxAccrualPurchaseRequest = CreateCbxAccrualPurchaseRequest(subjectId: "subjectId_example", paidCents: 123, externalId: "externalId_example", tierSlug: "tierSlug_example", target: CreateCbxAccrualPurchaseRequestTarget(category: "category_example", sku: "sku_example", collection: "collection_example")) // CreateCbxAccrualPurchaseRequest | 

// Accrue cashback for an order at the resolved rate.
CBXAPI.createCbxAccrualPurchase(createCbxAccrualPurchaseRequest: createCbxAccrualPurchaseRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **createCbxAccrualPurchaseRequest** | **CreateCbxAccrualPurchaseRequest** |  | 

### Return type

**CreateCbxAccrualPurchaseResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createCbxAccrualReverse**
```swift
    open class func createCbxAccrualReverse(accrualId: String, reasonRequest: ReasonRequest, completion: @escaping (_ data: CreateCbxSpendReverseResponse?, _ error: Error?) -> Void)
```

Claw back a pending accrual — a refund, a cancellation, fraud.

Only works while the accrual is still pending. Once it has converted, the value is tokens in somebody's balance and this is the wrong operation: reversing then is a debit against that balance, which is a different act with different consequences and is not something an integration key can do. This is why the maturation window has to be at least as long as your refund window.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let accrualId = "accrualId_example" // String | 
let reasonRequest = ReasonRequest(reason: "reason_example") // ReasonRequest | 

// Claw back a pending accrual — a refund, a cancellation, fraud.
CBXAPI.createCbxAccrualReverse(accrualId: accrualId, reasonRequest: reasonRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **accrualId** | **String** |  | 
 **reasonRequest** | **ReasonRequest** |  | 

### Return type

**CreateCbxSpendReverseResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createCbxAdCreditPurchase**
```swift
    open class func createCbxAdCreditPurchase(createCbxAdCreditPurchaseRequest: CreateCbxAdCreditPurchaseRequest, completion: @escaping (_ data: CreateCbxAdCreditPurchaseResponse?, _ error: Error?) -> Void)
```

Claim ad credit against a CBX transfer you sent.

Send CBX to our revenue wallet yourself, then present the signature. We read the actual balance delta at FINALIZED commitment — a confirmed transaction can still be dropped by a fork, and this grants real credit. One signature can be claimed exactly once. Priced at the spot when the claim is processed, not when you signed: pricing at send time would let somebody hold signed transfers and claim only the ones that moved in their favour. A 409 means the transaction has not finalized yet and you should retry; a 400 means it will never be claimable (failed, wrong mint, wrong destination).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createCbxAdCreditPurchaseRequest = CreateCbxAdCreditPurchaseRequest(txSig: "txSig_example") // CreateCbxAdCreditPurchaseRequest | 

// Claim ad credit against a CBX transfer you sent.
CBXAPI.createCbxAdCreditPurchase(createCbxAdCreditPurchaseRequest: createCbxAdCreditPurchaseRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **createCbxAdCreditPurchaseRequest** | **CreateCbxAdCreditPurchaseRequest** |  | 

### Return type

**CreateCbxAdCreditPurchaseResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createCbxAdCreditQuote**
```swift
    open class func createCbxAdCreditQuote(createCbxSubjectStakeRequest: CreateCbxSubjectStakeRequest, completion: @escaping (_ data: CreateCbxAdCreditQuoteResponse?, _ error: Error?) -> Void)
```

What a given number of tokens buys in ad credit.

Credit is 1:1 with the market value of the tokens at confirmation. Refuses with 409 when there is no fresh price — pricing an entire prepaid budget off a guess is not something to do quietly.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createCbxSubjectStakeRequest = CreateCbxSubjectStakeRequest(baseUnits: "TODO") // CreateCbxSubjectStakeRequest | 

// What a given number of tokens buys in ad credit.
CBXAPI.createCbxAdCreditQuote(createCbxSubjectStakeRequest: createCbxSubjectStakeRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **createCbxSubjectStakeRequest** | **CreateCbxSubjectStakeRequest** |  | 

### Return type

**CreateCbxAdCreditQuoteResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createCbxAdCreditSpend**
```swift
    open class func createCbxAdCreditSpend(createCbxAdCreditSpendRequest: CreateCbxAdCreditSpendRequest, completion: @escaping (_ data: CreateCbxAdCreditSpendResponse?, _ error: Error?) -> Void)
```

Consume credit for a billing period.

Spends what the balance covers and reports the rest as `shortfallCents` — the campaign should stop there rather than running on credit that does not exist. 20% of what is spent moves to the community events pool and 80% is operator revenue; the split happens on SPEND rather than at purchase, because the pool's share is earned when the advertising is actually delivered. Idempotent on externalId: pass your billing-period id so a retried run does not consume the same credit twice.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createCbxAdCreditSpendRequest = CreateCbxAdCreditSpendRequest(cents: 123, externalId: "externalId_example", memo: "memo_example") // CreateCbxAdCreditSpendRequest | 

// Consume credit for a billing period.
CBXAPI.createCbxAdCreditSpend(createCbxAdCreditSpendRequest: createCbxAdCreditSpendRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **createCbxAdCreditSpendRequest** | **CreateCbxAdCreditSpendRequest** |  | 

### Return type

**CreateCbxAdCreditSpendResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createCbxBoost**
```swift
    open class func createCbxBoost(createCbxBoostRequest: CreateCbxBoostRequest, completion: @escaping (_ data: CreateCbxBoostResponse?, _ error: Error?) -> Void)
```

Fund elevated cashback on matching items.

Performance marketing priced in CBX: the spend lands as a durable balance the buyer returns to use, rather than a one-time price cut they pocket. A boost REPLACES the base or tier rate rather than adding to it — you are stating the total you will pay, and it is priced against your margin. Targeting is matched by equality on one facet; most specific wins (sku > collection > category > all). Kinds: all, category, sku, collection.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createCbxBoostRequest = CreateCbxBoostRequest(name: "name_example", boostedRateBps: 123, budgetCents: 123, startsAt: "startsAt_example", endsAt: "endsAt_example", targetKind: "targetKind_example", targetValue: "targetValue_example") // CreateCbxBoostRequest | 

// Fund elevated cashback on matching items.
CBXAPI.createCbxBoost(createCbxBoostRequest: createCbxBoostRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **createCbxBoostRequest** | **CreateCbxBoostRequest** |  | 

### Return type

**CreateCbxBoostResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createCbxBoostPause**
```swift
    open class func createCbxBoostPause(boostId: String, completion: @escaping (_ data: CreateCbxBoostPauseResponse?, _ error: Error?) -> Void)
```

Stop a boost from matching further orders.

Pausing does not refund anything — already-accrued cashback is a promise already made to a buyer, and unwinding it would take back cashback somebody was shown at checkout. The remaining budget simply stops being spendable.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let boostId = "boostId_example" // String | 

// Stop a boost from matching further orders.
CBXAPI.createCbxBoostPause(boostId: boostId) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **boostId** | **String** |  | 

### Return type

**CreateCbxBoostPauseResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createCbxCampaign**
```swift
    open class func createCbxCampaign(createCbxCampaignRequest: CreateCbxCampaignRequest, completion: @escaping (_ data: CreateCbxCampaignResponse?, _ error: Error?) -> Void)
```

Create a campaign in draft.

Nothing is paid until it is previewed, approved and executed. Available metrics: accruals_count, accrued_cents, spend_count, spend_base_units — all of them measure activity inside the window. `capPerSubject` is worth setting on a proportional campaign: without it one large participant can take almost the whole pool, which makes the event pointless for everybody else.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createCbxCampaignRequest = CreateCbxCampaignRequest(name: "name_example", budgetBaseUnits: "TODO", windowStart: "windowStart_example", windowEnd: "windowEnd_example", weighting: CreateCbxCampaignRequestWeighting(metric: "metric_example", mode: "mode_example", capPerSubject: 123), sponsorAccountId: "sponsorAccountId_example", eligibility: CreateCbxCampaignRequestEligibility(minMetric: CreateCbxCampaignRequestEligibilityMinMetric(metric: "metric_example", value: 123))) // CreateCbxCampaignRequest | 

// Create a campaign in draft.
CBXAPI.createCbxCampaign(createCbxCampaignRequest: createCbxCampaignRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **createCbxCampaignRequest** | **CreateCbxCampaignRequest** |  | 

### Return type

**CreateCbxCampaignResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createCbxCampaignApprove**
```swift
    open class func createCbxCampaignApprove(campaignId: String, completion: @escaping (_ data: CreateWorldSpaceJoinResponse?, _ error: Error?) -> Void)
```

Approve the previewed recipient list.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let campaignId = "campaignId_example" // String | 

// Approve the previewed recipient list.
CBXAPI.createCbxCampaignApprove(campaignId: campaignId) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **campaignId** | **String** |  | 

### Return type

**CreateWorldSpaceJoinResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createCbxCampaignExecuteByCampaignId**
```swift
    open class func createCbxCampaignExecuteByCampaignId(campaignId: String, createCbxCampaignExecuteByCampaignIdRequest: CreateCbxCampaignExecuteByCampaignIdRequest, completion: @escaping (_ data: CreateCbxCampaignExecuteByCampaignIdResponse?, _ error: Error?) -> Void)
```

Pay an approved campaign.

Recomputes the list and refuses if the hash no longer matches the approved one. Payouts credit balances directly rather than transferring on chain, so a distribution to ten thousand recipients costs one internal move and is reversible if it was computed wrong.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let campaignId = "campaignId_example" // String | 
let createCbxCampaignExecuteByCampaignIdRequest = CreateCbxCampaignExecuteByCampaignIdRequest(executionKey: "executionKey_example") // CreateCbxCampaignExecuteByCampaignIdRequest | 

// Pay an approved campaign.
CBXAPI.createCbxCampaignExecuteByCampaignId(campaignId: campaignId, createCbxCampaignExecuteByCampaignIdRequest: createCbxCampaignExecuteByCampaignIdRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **campaignId** | **String** |  | 
 **createCbxCampaignExecuteByCampaignIdRequest** | **CreateCbxCampaignExecuteByCampaignIdRequest** |  | 

### Return type

**CreateCbxCampaignExecuteByCampaignIdResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createCbxCampaignPreview**
```swift
    open class func createCbxCampaignPreview(campaignId: String, completion: @escaping (_ data: CreateCbxCampaignPreviewResponse?, _ error: Error?) -> Void)
```

Compute the recipient list without paying it.

Returns every recipient and amount, plus a hash of the list. Re-previewing invalidates any prior approval by design — the approver signed off on a specific list, and if it has changed they have not approved what would now happen.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let campaignId = "campaignId_example" // String | 

// Compute the recipient list without paying it.
CBXAPI.createCbxCampaignPreview(campaignId: campaignId) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **campaignId** | **String** |  | 

### Return type

**CreateCbxCampaignPreviewResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createCbxClaim**
```swift
    open class func createCbxClaim(createCbxClaimRequest: CreateCbxClaimRequest, completion: @escaping (_ data: CreateCbxClaimResponse?, _ error: Error?) -> Void)
```

Reserve a claim. Debits the balance and queues the transfer.

The balance is debited here, before anything is sent, which is the only safe order: sending first and debiting after means a crash between the two pays somebody and never charges them, and that is unrecoverable. A crash after this leaves a reserved balance and a pending claim, which is recoverable by looking at the chain. Send the same idempotencyKey to retry safely.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createCbxClaimRequest = CreateCbxClaimRequest(subjectId: "subjectId_example", baseUnits: "TODO", centsPerToken: 123, idempotencyKey: "idempotencyKey_example", networkCostCents: 123) // CreateCbxClaimRequest | 

// Reserve a claim. Debits the balance and queues the transfer.
CBXAPI.createCbxClaim(createCbxClaimRequest: createCbxClaimRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **createCbxClaimRequest** | **CreateCbxClaimRequest** |  | 

### Return type

**CreateCbxClaimResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createCbxClaimQuote**
```swift
    open class func createCbxClaimQuote(createCbxClaimQuoteRequest: CreateCbxClaimQuoteRequest, completion: @escaping (_ data: CreateCbxClaimQuoteResponse?, _ error: Error?) -> Void)
```

What a claim would cost, without committing to it.

Every fee at cost, so a confirm screen can show the breakdown before the user agrees. The network fee is passed through at actual cost and includes the one-time account rent when the recipient has no token account yet — that rent is a recoverable deposit on an account the USER owns, not a fee we keep.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createCbxClaimQuoteRequest = CreateCbxClaimQuoteRequest(subjectId: "subjectId_example", baseUnits: "TODO", centsPerToken: 123, networkCostCents: 123) // CreateCbxClaimQuoteRequest | 

// What a claim would cost, without committing to it.
CBXAPI.createCbxClaimQuote(createCbxClaimQuoteRequest: createCbxClaimQuoteRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **createCbxClaimQuoteRequest** | **CreateCbxClaimQuoteRequest** |  | 

### Return type

**CreateCbxClaimQuoteResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createCbxClaimSend**
```swift
    open class func createCbxClaimSend(claimId: String, completion: @escaping (_ data: CreateCbxClaimSendResponse?, _ error: Error?) -> Void)
```

Send a reserved claim on chain.

Re-checks every precondition rather than trusting the reservation: the delegation may have been revoked, the fee payer may have run dry, the address may have been flagged since. A response of `unconfirmed` means the transfer may have landed but confirmation was not observed — do NOT retry it, it needs reconciliation against the chain first.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let claimId = "claimId_example" // String | 

// Send a reserved claim on chain.
CBXAPI.createCbxClaimSend(claimId: claimId) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **claimId** | **String** |  | 

### Return type

**CreateCbxClaimSendResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createCbxCreditDraw**
```swift
    open class func createCbxCreditDraw(createCbxCreditDrawRequest: CreateCbxCreditDrawRequest, completion: @escaping (_ data: CreateCbxCreditDrawResponse?, _ error: Error?) -> Void)
```

Draw against a line, receiving grant credit.

The advance lands as GRANT balance: in-platform only, so it cannot be withdrawn, cannot be turned into cash and absconded with, and adds nothing to the float that could hit an order book. Restricted to wholesale channels — the limit was sized on the theory that the advance buys goods that get sold and generate the payout stream repaying it, and credit spent on a subscription does not create that stream. Refuses if the reserve has no unallocated tokens: credit is real value and cannot be advanced against tokens that do not exist. Idempotent on externalId.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createCbxCreditDrawRequest = CreateCbxCreditDrawRequest(sellerUserId: "sellerUserId_example", cents: 123, channel: "channel_example", externalId: "externalId_example") // CreateCbxCreditDrawRequest | 

// Draw against a line, receiving grant credit.
CBXAPI.createCbxCreditDraw(createCbxCreditDrawRequest: createCbxCreditDrawRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **createCbxCreditDrawRequest** | **CreateCbxCreditDrawRequest** |  | 

### Return type

**CreateCbxCreditDrawResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createCbxCreditFreeze**
```swift
    open class func createCbxCreditFreeze(createCbxCreditFreezeRequest: CreateCbxCreditFreezeRequest, completion: @escaping (_ data: CreateCbxCreditFreezeResponse?, _ error: Error?) -> Void)
```

Stop new draws. Leaves the drawn balance on its terms.

The only lever over a line, and deliberately the only one. A seller who took inventory on Tuesday keeps Tuesday's terms whatever the token does on Wednesday — the only way a credit product sits next to a volatile asset without transmitting its volatility.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createCbxCreditFreezeRequest = CreateCbxCreditFreezeRequest(sellerUserId: "sellerUserId_example", reason: "reason_example") // CreateCbxCreditFreezeRequest | 

// Stop new draws. Leaves the drawn balance on its terms.
CBXAPI.createCbxCreditFreeze(createCbxCreditFreezeRequest: createCbxCreditFreezeRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **createCbxCreditFreezeRequest** | **CreateCbxCreditFreezeRequest** |  | 

### Return type

**CreateCbxCreditFreezeResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createCbxCreditRefresh**
```swift
    open class func createCbxCreditRefresh(completion: @escaping (_ data: CreateCbxCreditRefreshResponse?, _ error: Error?) -> Void)
```

Recompute a limit from trading history and stake.

The earned limit is a share of trailing SETTLED payout volume — money that actually reached the seller, not listed inventory or projected sales. The stake bonus is capped at a share of that, so a seller with no history gets nothing however much they stake. A frozen line stays frozen: freezing is a credit decision somebody made, and a recompute must not quietly undo it.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Recompute a limit from trading history and stake.
CBXAPI.createCbxCreditRefresh() { (response, error) in
    guard error == nil else {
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

**CreateCbxCreditRefreshResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createCbxCreditRepay**
```swift
    open class func createCbxCreditRepay(createCbxCreditRepayRequest: CreateCbxCreditRepayRequest, completion: @escaping (_ data: CreateCbxCreditRepayResponse?, _ error: Error?) -> Void)
```

Apply a repayment to a line.

`treasury` scope, which looks backwards next to a draw needing only `spend` and is deliberate: a forged repayment writes off real money owed to us, while a forged draw hands out credit spendable only in our own marketplace. The scope follows the loss. Clamped to what is outstanding — a payout larger than the debt would otherwise push the balance negative and read as credit nobody underwrote.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createCbxCreditRepayRequest = CreateCbxCreditRepayRequest(sellerUserId: "sellerUserId_example", cents: 123, kind: "kind_example", externalId: "externalId_example", purchaseId: "purchaseId_example") // CreateCbxCreditRepayRequest | 

// Apply a repayment to a line.
CBXAPI.createCbxCreditRepay(createCbxCreditRepayRequest: createCbxCreditRepayRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **createCbxCreditRepayRequest** | **CreateCbxCreditRepayRequest** |  | 

### Return type

**CreateCbxCreditRepayResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createCbxDisbursementRule**
```swift
    open class func createCbxDisbursementRule(createCbxDisbursementRuleRequest: CreateCbxDisbursementRuleRequest, completion: @escaping (_ data: CreateCbxDisbursementRuleResponse?, _ error: Error?) -> Void)
```

Fire a distribution when the events pool crosses a threshold.

Applies to the EVENTS POOL only — never free reserve surplus. Reserve surplus is the recirculation buffer that funds the next accrual without touching the market, so distributing it would force us to buy the same tokens back at spread plus MEV. `checkCadenceHours` bounds how often the rule may fire even when the pool is over the line: a pure threshold fires at an unpredictable moment, and the pool jumps most after a lapse sweep — precisely when engagement was worst. `distributeBps` is capped under 100% because draining the pool removes the standing balance that makes the next event credible. The rule decides WHEN only: firing opens a campaign that still needs preview, approval and execution. Metrics: accruals_count, accrued_cents, spend_count, spend_base_units.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createCbxDisbursementRuleRequest = CreateCbxDisbursementRuleRequest(name: "name_example", thresholdBaseUnits: "TODO", distributeBps: 123, checkCadenceHours: 123, requireCoverageBps: 123, metric: "metric_example", lookbackDays: 123, maxRecipients: 123) // CreateCbxDisbursementRuleRequest | 

// Fire a distribution when the events pool crosses a threshold.
CBXAPI.createCbxDisbursementRule(createCbxDisbursementRuleRequest: createCbxDisbursementRuleRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **createCbxDisbursementRuleRequest** | **CreateCbxDisbursementRuleRequest** |  | 

### Return type

**CreateCbxDisbursementRuleResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createCbxDisbursementRuleActive**
```swift
    open class func createCbxDisbursementRuleActive(ruleId: String, completion: @escaping (_ data: CreateCbxDisbursementRuleResponse?, _ error: Error?) -> Void)
```

Enable or disable a rule.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let ruleId = "ruleId_example" // String | 

// Enable or disable a rule.
CBXAPI.createCbxDisbursementRuleActive(ruleId: ruleId) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **ruleId** | **String** |  | 

### Return type

**CreateCbxDisbursementRuleResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createCbxDisbursementRuleCheck**
```swift
    open class func createCbxDisbursementRuleCheck(ruleId: String, completion: @escaping (_ data: CreateCbxDisbursementRuleCheckResponse?, _ error: Error?) -> Void)
```

Evaluate a rule now. Fires it if every gate passes.

Gates in order: cadence, threshold, coverage. `outcome` names the one that stopped it — every evaluation is recorded including the declines, because \"why didn't the event happen\" is the question people ask and the answer is always a check that ran and said no. A missing or stale treasury snapshot declines on `coverage`: unknown coverage is not healthy coverage. Send dryRun to evaluate without opening a campaign or writing anything.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let ruleId = "ruleId_example" // String | 

// Evaluate a rule now. Fires it if every gate passes.
CBXAPI.createCbxDisbursementRuleCheck(ruleId: ruleId) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **ruleId** | **String** |  | 

### Return type

**CreateCbxDisbursementRuleCheckResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createCbxEarnTier**
```swift
    open class func createCbxEarnTier(createCbxEarnTierRequest: CreateCbxEarnTierRequest, completion: @escaping (_ data: CreateCbxEarnTierResponse?, _ error: Error?) -> Void)
```

Define an earn term.

Setting `isDefault` moves the default off whatever held it — exactly one active default per merchant is enforced by a unique index, because two would make \"what rate did this user get\" depend on row order.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createCbxEarnTierRequest = CreateCbxEarnTierRequest(slug: "slug_example", label: "label_example", maturationDays: 123, earnRateBps: 123, isDefault: false) // CreateCbxEarnTierRequest | 

// Define an earn term.
CBXAPI.createCbxEarnTier(createCbxEarnTierRequest: createCbxEarnTierRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **createCbxEarnTierRequest** | **CreateCbxEarnTierRequest** |  | 

### Return type

**CreateCbxEarnTierResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createCbxRateQuote**
```swift
    open class func createCbxRateQuote(createCbxRateQuoteRequest: CreateCbxRateQuoteRequest, completion: @escaping (_ data: CreateCbxRateQuoteResponse?, _ error: Error?) -> Void)
```

What would this order earn, and why.

Resolve the rate without accruing anything, so a checkout can show the real number and its reason. `source` tells you whether it came from your base rate, a tier, or a boost; `stakeBoostBps` is the part the user's own stake contributed. Quoting does NOT reserve boost budget — a quote and the subsequent accrual can differ if the budget runs out in between, which is why the accrual response repeats the rate it actually granted.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createCbxRateQuoteRequest = CreateCbxRateQuoteRequest(subjectId: "subjectId_example", paidCents: 123, tierSlug: "tierSlug_example", target: CreateCbxAccrualPurchaseRequestTarget(category: "category_example", sku: "sku_example", collection: "collection_example")) // CreateCbxRateQuoteRequest | 

// What would this order earn, and why.
CBXAPI.createCbxRateQuote(createCbxRateQuoteRequest: createCbxRateQuoteRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **createCbxRateQuoteRequest** | **CreateCbxRateQuoteRequest** |  | 

### Return type

**CreateCbxRateQuoteResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createCbxRedemption**
```swift
    open class func createCbxRedemption(createCbxRedemptionRequest: CreateCbxRedemptionRequest, completion: @escaping (_ data: CreateCbxRedemptionResponse?, _ error: Error?) -> Void)
```

Pay for a service in CBX.

Idempotent on (serviceKind, externalId) rather than externalId alone: a grading submission and a listing boost can legitimately share an id because they refer to the same item, and without the service in the key, boosting a listing you had already graded would return the grading receipt and never charge for the boost. Staked tokens cannot pay — the debit checks spendable balance, not total.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createCbxRedemptionRequest = CreateCbxRedemptionRequest(serviceKind: "serviceKind_example", listPriceCents: 123, subjectId: "subjectId_example", externalId: "externalId_example") // CreateCbxRedemptionRequest | 

// Pay for a service in CBX.
CBXAPI.createCbxRedemption(createCbxRedemptionRequest: createCbxRedemptionRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **createCbxRedemptionRequest** | **CreateCbxRedemptionRequest** |  | 

### Return type

**CreateCbxRedemptionResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createCbxRedemptionQuote**
```swift
    open class func createCbxRedemptionQuote(createCbxRedemptionQuoteRequest: CreateCbxRedemptionQuoteRequest, completion: @escaping (_ data: CreateCbxRedemptionQuoteResponse?, _ error: Error?) -> Void)
```

What a service costs in tokens right now.

Refuses with 409 when there is no fresh price. A dollar-priced service has no honest token quantity without a spot, and there is no safe direction to guess in — a guess either overcharges the user or undercharges us.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createCbxRedemptionQuoteRequest = CreateCbxRedemptionQuoteRequest(serviceKind: "serviceKind_example", listPriceCents: 123) // CreateCbxRedemptionQuoteRequest | 

// What a service costs in tokens right now.
CBXAPI.createCbxRedemptionQuote(createCbxRedemptionQuoteRequest: createCbxRedemptionQuoteRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **createCbxRedemptionQuoteRequest** | **CreateCbxRedemptionQuoteRequest** |  | 

### Return type

**CreateCbxRedemptionQuoteResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createCbxReserve**
```swift
    open class func createCbxReserve(createCbxReserveRequest: CreateCbxReserveRequest, completion: @escaping (_ data: CreateCbxReserveResponse?, _ error: Error?) -> Void)
```

Register your reserve after granting the payout allowance. Verified on chain: mint, delegate and allowance are read from the token account.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createCbxReserveRequest = CreateCbxReserveRequest(reserveTokenAccount: "reserveTokenAccount_example", approveTxSig: "approveTxSig_example") // CreateCbxReserveRequest | 

// Register your reserve after granting the payout allowance. Verified on chain: mint, delegate and allowance are read from the token account.
CBXAPI.createCbxReserve(createCbxReserveRequest: createCbxReserveRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **createCbxReserveRequest** | **CreateCbxReserveRequest** |  | 

### Return type

**CreateCbxReserveResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createCbxRevenueSweep**
```swift
    open class func createCbxRevenueSweep(createCbxRevenueSweepRequest: CreateCbxRevenueSweepRequest? = nil, completion: @escaping (_ data: CreateCbxRevenueSweepResponse?, _ error: Error?) -> Void)
```

Move accrued revenue from the reserve to your revenue wallet.

Computes what is genuinely free — reserve minus outstanding balances, minus claims in flight, minus the pool, minus unswept revenue — and moves at most that. If the reserve is short it moves NOTHING, whatever the ledger says: an under-covered reserve is not a reason to stop paying users, it is a reason to stop paying yourself. Send dryRun to see the arithmetic without moving tokens.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createCbxRevenueSweepRequest = CreateCbxRevenueSweepRequest(maxBaseUnits: "TODO", dryRun: false) // CreateCbxRevenueSweepRequest |  (optional)

// Move accrued revenue from the reserve to your revenue wallet.
CBXAPI.createCbxRevenueSweep(createCbxRevenueSweepRequest: createCbxRevenueSweepRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **createCbxRevenueSweepRequest** | **CreateCbxRevenueSweepRequest** |  | [optional] 

### Return type

**CreateCbxRevenueSweepResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createCbxSpend**
```swift
    open class func createCbxSpend(createCbxSpendRequest: CreateCbxSpendRequest, completion: @escaping (_ data: CreateCbxSpendResponse?, _ error: Error?) -> Void)
```

Redeem a user's CBX against an order.

Debits the user exactly what they spent — the skim is never added on top, because making CBX worth less when used than when sold would invert the whole reason to spend rather than liquidate. The skim comes out of YOUR fee on the order and is capped against it, so an order paid entirely in saved-up CBX does not have its whole margin eaten. Idempotent on externalId: a retried checkout returns the original spend rather than debiting twice. Spending is always free and has no minimum — that asymmetry against the withdrawal fee is what steers toward spending without ever telling anyone they cannot have their money.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createCbxSpendRequest = CreateCbxSpendRequest(subjectId: "subjectId_example", baseUnits: "TODO", crosslyFeeCentsOnOrder: 123, externalId: "externalId_example", centsPerToken: 123) // CreateCbxSpendRequest | 

// Redeem a user's CBX against an order.
CBXAPI.createCbxSpend(createCbxSpendRequest: createCbxSpendRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **createCbxSpendRequest** | **CreateCbxSpendRequest** |  | 

### Return type

**CreateCbxSpendResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createCbxSpendReverse**
```swift
    open class func createCbxSpendReverse(externalId: String, reasonRequest: ReasonRequest, completion: @escaping (_ data: CreateCbxSpendReverseResponse?, _ error: Error?) -> Void)
```

Refund a spend — give the tokens back and claw the skim back.

Returns the user's tokens AND reverses the skim out of both the community pool and operator revenue. All three move together: returning the tokens while the pool and operator kept their shares would count the same tokens twice against one reserve. The spend also stops counting as activity for campaign weighting, so buy-then-refund cannot farm distributions.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let externalId = "externalId_example" // String | 
let reasonRequest = ReasonRequest(reason: "reason_example") // ReasonRequest | 

// Refund a spend — give the tokens back and claw the skim back.
CBXAPI.createCbxSpendReverse(externalId: externalId, reasonRequest: reasonRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **externalId** | **String** |  | 
 **reasonRequest** | **ReasonRequest** |  | 

### Return type

**CreateCbxSpendReverseResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createCbxStakeTier**
```swift
    open class func createCbxStakeTier(createCbxStakeTierRequest: CreateCbxStakeTierRequest, completion: @escaping (_ data: CreateCbxStakeTierResponse?, _ error: Error?) -> Void)
```

Define a staking tier.

A user gets the highest tier their amount clears. `cooldownDays` is what makes the discount real: without a wait, a user stakes for the discount and unstakes the moment they want to withdraw, so the commitment it was priced against never existed.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createCbxStakeTierRequest = CreateCbxStakeTierRequest(slug: "slug_example", label: "label_example", minBaseUnits: "TODO", feeDiscountBps: 123, earnBoostBps: 123, cooldownDays: 123) // CreateCbxStakeTierRequest | 

// Define a staking tier.
CBXAPI.createCbxStakeTier(createCbxStakeTierRequest: createCbxStakeTierRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **createCbxStakeTierRequest** | **CreateCbxStakeTierRequest** |  | 

### Return type

**CreateCbxStakeTierResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createCbxSubject**
```swift
    open class func createCbxSubject(createCbxSubjectRequest: CreateCbxSubjectRequest, completion: @escaping (_ data: CreateCbxSubjectResponse?, _ error: Error?) -> Void)
```

Map one of your user ids to a CBX subject.

Idempotent. Call it whenever you need a subject id; repeated calls with the same externalUserId return the same subject. Your user ids are opaque to us and unique only within your merchant, so two marketplaces can both have a user \"1\" without collision.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createCbxSubjectRequest = CreateCbxSubjectRequest(externalUserId: "externalUserId_example") // CreateCbxSubjectRequest | 

// Map one of your user ids to a CBX subject.
CBXAPI.createCbxSubject(createCbxSubjectRequest: createCbxSubjectRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **createCbxSubjectRequest** | **CreateCbxSubjectRequest** |  | 

### Return type

**CreateCbxSubjectResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createCbxSubjectGrant**
```swift
    open class func createCbxSubjectGrant(subjectId: String, createCbxSubjectGrantRequest: CreateCbxSubjectGrantRequest, completion: @escaping (_ data: CreateCbxSubjectGrantResponse?, _ error: Error?) -> Void)
```

Issue grant credit — in-platform, non-withdrawable.

Requires a funding `batchId` for every kind except `grant_makegood`. Grant credit is spendable at merchants who receive real value, so the tokens have to exist — the same rule earned balance obeys. A makegood is exempt because compensating somebody for our failure must not be blocked on treasury state. There is no path that converts a grant to earned balance or pays it to an address, and the database enforces that rather than a comment.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let subjectId = "subjectId_example" // String | 
let createCbxSubjectGrantRequest = CreateCbxSubjectGrantRequest(baseUnits: "TODO", kind: "kind_example", expiresAt: "expiresAt_example", batchId: "batchId_example", externalId: "externalId_example", memo: "memo_example") // CreateCbxSubjectGrantRequest | 

// Issue grant credit — in-platform, non-withdrawable.
CBXAPI.createCbxSubjectGrant(subjectId: subjectId, createCbxSubjectGrantRequest: createCbxSubjectGrantRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **subjectId** | **String** |  | 
 **createCbxSubjectGrantRequest** | **CreateCbxSubjectGrantRequest** |  | 

### Return type

**CreateCbxSubjectGrantResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createCbxSubjectSpendPlan**
```swift
    open class func createCbxSubjectSpendPlan(subjectId: String, createCbxSubjectSpendPlanRequest: CreateCbxSubjectSpendPlanRequest, completion: @escaping (_ data: CreateCbxSubjectSpendPlanResponse?, _ error: Error?) -> Void)
```

Which balances would pay for a spend, and in what order.

The order is granted → earned → connected and you do not get to choose it. Granted first is a security property, not a preference: if earned spent first, a subject holding both would spend their withdrawable balance down while their non-withdrawable grant sat untouched — converting a grant into a withdrawable balance one purchase at a time. Returns a `shortfallBaseUnits` rather than failing, so a checkout can charge the remainder to a card. Send excludeConnected on a flow that cannot wait for an on-chain transfer.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let subjectId = "subjectId_example" // String | 
let createCbxSubjectSpendPlanRequest = CreateCbxSubjectSpendPlanRequest(baseUnits: "TODO", excludeConnected: false) // CreateCbxSubjectSpendPlanRequest | 

// Which balances would pay for a spend, and in what order.
CBXAPI.createCbxSubjectSpendPlan(subjectId: subjectId, createCbxSubjectSpendPlanRequest: createCbxSubjectSpendPlanRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **subjectId** | **String** |  | 
 **createCbxSubjectSpendPlanRequest** | **CreateCbxSubjectSpendPlanRequest** |  | 

### Return type

**CreateCbxSubjectSpendPlanResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createCbxSubjectStake**
```swift
    open class func createCbxSubjectStake(subjectId: String, createCbxSubjectStakeRequest: CreateCbxSubjectStakeRequest, completion: @escaping (_ data: CreateCbxSubjectStakeResponse?, _ error: Error?) -> Void)
```

Lock a subject's tokens for a tier.

Refuses an amount that clears no tier — locking tokens for no benefit is never what somebody meant to do. One stake per subject: to change the amount, unstake and wait out the cooldown first.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let subjectId = "subjectId_example" // String | 
let createCbxSubjectStakeRequest = CreateCbxSubjectStakeRequest(baseUnits: "TODO") // CreateCbxSubjectStakeRequest | 

// Lock a subject's tokens for a tier.
CBXAPI.createCbxSubjectStake(subjectId: subjectId, createCbxSubjectStakeRequest: createCbxSubjectStakeRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **subjectId** | **String** |  | 
 **createCbxSubjectStakeRequest** | **CreateCbxSubjectStakeRequest** |  | 

### Return type

**CreateCbxSubjectStakeResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createCbxSubjectStakeUnstake**
```swift
    open class func createCbxSubjectStakeUnstake(subjectId: String, completion: @escaping (_ data: CreateCbxSubjectStakeUnstakeResponse?, _ error: Error?) -> Void)
```

Start the cooldown. Tokens unlock when it elapses.

The earn boost stops immediately; the tokens stay locked until `unlocksAt`. The cooldown is read from the tier as configured NOW, which is the one place a later config change is allowed to matter — holding somebody to a longer wait the merchant has since abandoned would be the worse behaviour.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let subjectId = "subjectId_example" // String | 

// Start the cooldown. Tokens unlock when it elapses.
CBXAPI.createCbxSubjectStakeUnstake(subjectId: subjectId) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **subjectId** | **String** |  | 

### Return type

**CreateCbxSubjectStakeUnstakeResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createCbxWalletChallenge**
```swift
    open class func createCbxWalletChallenge(createCbxWalletChallengeRequest: CreateCbxWalletChallengeRequest, completion: @escaping (_ data: CreateCbxWalletChallengeResponse?, _ error: Error?) -> Void)
```

Start wallet verification. Returns a message for the user to sign.

Present the returned `message` verbatim to the user's wallet for signing. It binds your merchant, their subject, the address and a single-use nonce, so the resulting signature is not transferable to another address or account. A signature is required because there is no custody here: a send cannot be undone, so a typo or a swapped address is permanent.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createCbxWalletChallengeRequest = CreateCbxWalletChallengeRequest(subjectId: "subjectId_example", address: "address_example") // CreateCbxWalletChallengeRequest | 

// Start wallet verification. Returns a message for the user to sign.
CBXAPI.createCbxWalletChallenge(createCbxWalletChallengeRequest: createCbxWalletChallengeRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **createCbxWalletChallengeRequest** | **CreateCbxWalletChallengeRequest** |  | 

### Return type

**CreateCbxWalletChallengeResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createCbxWalletPaymentConfirm**
```swift
    open class func createCbxWalletPaymentConfirm(createCbxWalletPaymentConfirmRequest: CreateCbxWalletPaymentConfirmRequest, completion: @escaping (_ data: CreateCbxWalletPaymentConfirmResponse?, _ error: Error?) -> Void)
```

Present the signature. Returns a ship / do-not-ship decision.

Everything is read from the CHAIN at finalized commitment — the amount, the payer, the destination. Nothing you assert about the payment is trusted, because a client that can state its own payment amount can state a larger one. The response `releaseDecision` is about the ORDER, not the payment: by the time we see a signature the tokens have moved and cannot be un-moved, so the only decision left is whether to hand over goods. `release` means ship. `review` means hold — a person needs to look, and that includes the case where no screening provider is configured. `refuse` means do not ship; the payment is still recorded, because we received the tokens and that fact does not go away. Idempotent twice over: on txSig globally, so one payment cannot pay two orders, and on (merchant, externalId), so one order is not paid twice. A 409 means the transaction has not finalized yet and you should retry; a 400 means it never will be claimable.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createCbxWalletPaymentConfirmRequest = CreateCbxWalletPaymentConfirmRequest(externalId: "externalId_example", txSig: "txSig_example", subjectId: "subjectId_example", valueCents: 123) // CreateCbxWalletPaymentConfirmRequest | 

// Present the signature. Returns a ship / do-not-ship decision.
CBXAPI.createCbxWalletPaymentConfirm(createCbxWalletPaymentConfirmRequest: createCbxWalletPaymentConfirmRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **createCbxWalletPaymentConfirmRequest** | **CreateCbxWalletPaymentConfirmRequest** |  | 

### Return type

**CreateCbxWalletPaymentConfirmResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createCbxWalletPaymentQuote**
```swift
    open class func createCbxWalletPaymentQuote(createCbxWalletPaymentQuoteRequest: CreateCbxWalletPaymentQuoteRequest, completion: @escaping (_ data: CreateCbxWalletPaymentQuoteResponse?, _ error: Error?) -> Void)
```

Build a transfer for the buyer to sign themselves.

Returns an unsigned, base64 transaction. The buyer's wallet signs and submits it; we never hold a key or a delegation and never submit anything, so the platform has no authority over their tokens at any point. RESERVES NOTHING — no row, no hold, no balance change. The buyer may never sign it. The SIGNATURE is the event, so treat this as a convenience and not a commitment. `lastValidBlockHeight` is when it expires: a wallet prompt left open for a couple of minutes produces a transaction the chain will reject, and you should re-quote rather than retry. `payerCanCover` is a courtesy read of their balance so you can warn before a prompt rather than after a failure; null means we could not read it, which is not the same as \"no\". The buyer needs no prior wallet registration: a payment proves control of the tokens, which is what a connect-and-verify step would have been proving.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createCbxWalletPaymentQuoteRequest = CreateCbxWalletPaymentQuoteRequest(payerAddress: "payerAddress_example", valueCents: 123) // CreateCbxWalletPaymentQuoteRequest | 

// Build a transfer for the buyer to sign themselves.
CBXAPI.createCbxWalletPaymentQuote(createCbxWalletPaymentQuoteRequest: createCbxWalletPaymentQuoteRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **createCbxWalletPaymentQuoteRequest** | **CreateCbxWalletPaymentQuoteRequest** |  | 

### Return type

**CreateCbxWalletPaymentQuoteResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createCbxWalletPaymentResolve**
```swift
    open class func createCbxWalletPaymentResolve(paymentId: String, createCbxWalletPaymentResolveRequest: CreateCbxWalletPaymentResolveRequest, completion: @escaping (_ data: CreateCbxWalletPaymentResolveResponse?, _ error: Error?) -> Void)
```

A human decides on a held payment.

Only moves a payment OUT of `review`, never between the other two. A refusal that could later be flipped to a release is an approval control with no teeth, and a release re-decided as a refusal after the goods shipped is a record that no longer describes what happened. The reviewer and their note are stored on the row, because this is the decision somebody will be asked to justify.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let paymentId = "paymentId_example" // String | 
let createCbxWalletPaymentResolveRequest = CreateCbxWalletPaymentResolveRequest(decision: "decision_example", note: "note_example", reviewedBy: "reviewedBy_example") // CreateCbxWalletPaymentResolveRequest | 

// A human decides on a held payment.
CBXAPI.createCbxWalletPaymentResolve(paymentId: paymentId, createCbxWalletPaymentResolveRequest: createCbxWalletPaymentResolveRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **paymentId** | **String** |  | 
 **createCbxWalletPaymentResolveRequest** | **CreateCbxWalletPaymentResolveRequest** |  | 

### Return type

**CreateCbxWalletPaymentResolveResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createCbxWalletVerify**
```swift
    open class func createCbxWalletVerify(createCbxWalletVerifyRequest: CreateCbxWalletVerifyRequest, completion: @escaping (_ data: CreateCbxWalletVerifyResponse?, _ error: Error?) -> Void)
```

Complete wallet verification with the user's signature.

The signature is checked against the message WE issued and stored, never one supplied here. The nonce is single-use, so the same signature cannot re-verify an address later.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let createCbxWalletVerifyRequest = CreateCbxWalletVerifyRequest(subjectId: "subjectId_example", walletId: "walletId_example", signature: "signature_example") // CreateCbxWalletVerifyRequest | 

// Complete wallet verification with the user's signature.
CBXAPI.createCbxWalletVerify(createCbxWalletVerifyRequest: createCbxWalletVerifyRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **createCbxWalletVerifyRequest** | **CreateCbxWalletVerifyRequest** |  | 

### Return type

**CreateCbxWalletVerifyResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getCbxAdCredit**
```swift
    open class func getCbxAdCredit(completion: @escaping (_ data: GetCbxAdCreditResponse?, _ error: Error?) -> Void)
```

Unspent advertising credit, in cents.

Advertising is payable in CBX and nothing else. Your budget is denominated in dollars, priced at the spot when your payment finalized — deliberately NOT held as a token quantity, since a price move would otherwise silently change the budget you prepaid, making you a market participant because you bought ads. Credit is 1:1 with market value: with CBX the only way to pay there is nothing to discount against. Spendable on advertising only, and not refundable.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Unspent advertising credit, in cents.
CBXAPI.getCbxAdCredit() { (response, error) in
    guard error == nil else {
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

**GetCbxAdCreditResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getCbxClaim**
```swift
    open class func getCbxClaim(claimId: String, completion: @escaping (_ data: GetCbxClaimResponse?, _ error: Error?) -> Void)
```

A claim's current state.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let claimId = "claimId_example" // String | 

// A claim's current state.
CBXAPI.getCbxClaim(claimId: claimId) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **claimId** | **String** |  | 

### Return type

**GetCbxClaimResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getCbxCredit**
```swift
    open class func getCbxCredit(completion: @escaping (_ data: GetCbxCreditResponse?, _ error: Error?) -> Void)
```

A seller's wholesale credit line.

Trade credit, not token-collateralized lending. The line is secured by receivables we already hold — the payout stream sits under a hold with an exposure ceiling — and secondarily by goods bought from our own wholesale channel. CBX is the alignment mechanism, not the collateral: a stake raises the limit and lowers the rate, bounded to a share of the earned limit so a price collapse can never remove the majority of a facility. The limit may FALL. A drawn balance is never accelerated or margin-called — there is no liquidation engine, no keeper and no oracle trigger anywhere in it.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// A seller's wholesale credit line.
CBXAPI.getCbxCredit() { (response, error) in
    guard error == nil else {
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

**GetCbxCreditResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getCbxMe**
```swift
    open class func getCbxMe(completion: @escaping (_ data: GetCbxMeResponse?, _ error: Error?) -> Void)
```

Identity check — which merchant this key belongs to, and its terms.

Returns the economics your merchant is configured with, so an integration can display accurate terms rather than hard-coding ours. Note `claimsEnabled`: off means balances are store credit that cannot leave, which is the default and the smaller regulatory posture.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Identity check — which merchant this key belongs to, and its terms.
CBXAPI.getCbxMe() { (response, error) in
    guard error == nil else {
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

**GetCbxMeResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getCbxPool**
```swift
    open class func getCbxPool(completion: @escaping (_ data: GetCbxPoolResponse?, _ error: Error?) -> Void)
```

Your events-pool balance.

Funded by the skim on in-marketplace CBX spending, the community share of withdrawal fees, and lapsed balances. Sponsor budgets are tracked separately and are not included here.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Your events-pool balance.
CBXAPI.getCbxPool() { (response, error) in
    guard error == nil else {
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

**GetCbxPoolResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getCbxRevenue**
```swift
    open class func getCbxRevenue(completion: @escaping (_ data: GetCbxRevenueResponse?, _ error: Error?) -> Void)
```

Operator revenue accrued and not yet withdrawn.

Your share of the spend skim plus your half of withdrawal fees, denominated in CBX. It sits inside the reserve until swept, which is why it is tracked here rather than inferred: without a number saying how much of the reserve is yours, there is no safe amount to take out.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Operator revenue accrued and not yet withdrawn.
CBXAPI.getCbxRevenue() { (response, error) in
    guard error == nil else {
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

**GetCbxRevenueResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getCbxSubjectBalance**
```swift
    open class func getCbxSubjectBalance(subjectId: String, completion: @escaping (_ data: GetCbxSubjectBalanceResponse?, _ error: Error?) -> Void)
```

What a subject holds: pending cents and available CBX.

Two numbers because they are two different things. `pendingCents` is cashback earned but still inside its window — reversible, denominated in dollars, not yet tokens. `availableBaseUnits` is CBX they hold now. Amounts are strings because a token balance can exceed what a JSON number represents exactly.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let subjectId = "subjectId_example" // String | 

// What a subject holds: pending cents and available CBX.
CBXAPI.getCbxSubjectBalance(subjectId: subjectId) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **subjectId** | **String** |  | 

### Return type

**GetCbxSubjectBalanceResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getCbxSubjectBalanceBySubjectId**
```swift
    open class func getCbxSubjectBalanceBySubjectId(subjectId: String, completion: @escaping (_ data: GetCbxSubjectBalanceBySubjectIdResponse?, _ error: Error?) -> Void)
```

All three balances a subject holds.

EARNED is cashback and affiliate accruals — withdrawable once matured and above the claim floor. GRANTED is ad credit, wholesale draws and promos — spendable in your marketplace only, never withdrawable, so it creates no sell pressure. CONNECTED is the subject's own self-custodied CBX, reachable through a bounded delegation; it was never our liability and does not enter the reserve invariant. `connectedAvailableBaseUnits` is delegation HEADROOM, not a wallet balance — the subject may hold less than they approved, or have revoked on chain without telling us, so treat it as a ceiling and let the spend re-read the chain.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let subjectId = "subjectId_example" // String | 

// All three balances a subject holds.
CBXAPI.getCbxSubjectBalanceBySubjectId(subjectId: subjectId) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **subjectId** | **String** |  | 

### Return type

**GetCbxSubjectBalanceBySubjectIdResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getCbxSubjectSpent**
```swift
    open class func getCbxSubjectSpent(subjectId: String, completion: @escaping (_ data: GetCbxSubjectSpentResponse?, _ error: Error?) -> Void)
```

Total CBX a subject has spent in your marketplace.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let subjectId = "subjectId_example" // String | 

// Total CBX a subject has spent in your marketplace.
CBXAPI.getCbxSubjectSpent(subjectId: subjectId) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **subjectId** | **String** |  | 

### Return type

**GetCbxSubjectSpentResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getCbxSubjectStake**
```swift
    open class func getCbxSubjectStake(subjectId: String, completion: @escaping (_ data: GetCbxSubjectStakeResponse?, _ error: Error?) -> Void)
```

A subject's staking state and spendable balance.

`availableBaseUnits` is the number a checkout must use — balance minus anything locked. `earnBoostBps` reads zero once an unstake has been requested, because the boost ends with the commitment; `feeDiscountBps` survives the cooldown, since withdrawing is exactly what somebody in cooldown is trying to do.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let subjectId = "subjectId_example" // String | 

// A subject's staking state and spendable balance.
CBXAPI.getCbxSubjectStake(subjectId: subjectId) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **subjectId** | **String** |  | 

### Return type

**GetCbxSubjectStakeResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getCbxSubjectWallet**
```swift
    open class func getCbxSubjectWallet(subjectId: String, completion: @escaping (_ data: GetCbxSubjectWalletResponse?, _ error: Error?) -> Void)
```

The verified payout address for a subject, if any.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let subjectId = "subjectId_example" // String | 

// The verified payout address for a subject, if any.
CBXAPI.getCbxSubjectWallet(subjectId: subjectId) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **subjectId** | **String** |  | 

### Return type

**GetCbxSubjectWalletResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getCbxTreasury**
```swift
    open class func getCbxTreasury(completion: @escaping (_ data: GetCbxTreasuryResponse?, _ error: Error?) -> Void)
```

Your most recent reserve reconciliation.

Coverage is your reserve measured against what you owe your users, including claims already in flight. Below 100% your conversions stop — we will not credit balances that nothing backs. Claims and spends keep working, because those move value out and improve coverage.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Your most recent reserve reconciliation.
CBXAPI.getCbxTreasury() { (response, error) in
    guard error == nil else {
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

**GetCbxTreasuryResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listCbxAdCreditLedger**
```swift
    open class func listCbxAdCreditLedger(completion: @escaping (_ data: ListCbxAdCreditLedgerResponse?, _ error: Error?) -> Void)
```

Ad-credit movements, newest first.

Append-only. `purchase_cbx` and `grant` add; `ad_spend` and `expire` subtract. There is no refund kind and there will not be one: advertising credit exists to buy advertising, and any exit at face value turns it into a currency exchange.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Ad-credit movements, newest first.
CBXAPI.listCbxAdCreditLedger() { (response, error) in
    guard error == nil else {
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

**ListCbxAdCreditLedgerResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listCbxBoosts**
```swift
    open class func listCbxBoosts(completion: @escaping (_ data: ListCbxBoostsResponse?, _ error: Error?) -> Void)
```

Your funded cashback boosts, newest first.

`spentCents` against `budgetCents` is the live burn. The budget is a hard ceiling enforced inside the accrual transaction, so a boost cannot overspend — when it runs out, matching orders quietly fall back to your base rate rather than failing or accruing zero.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Your funded cashback boosts, newest first.
CBXAPI.listCbxBoosts() { (response, error) in
    guard error == nil else {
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

**ListCbxBoostsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listCbxCampaignPayouts**
```swift
    open class func listCbxCampaignPayouts(campaignId: String, completion: @escaping (_ data: ListCbxCampaignPayoutsResponse?, _ error: Error?) -> Void)
```

What a campaign actually paid, with the weight behind each amount.

The weight is kept so a payout can be explained to the person who received it. \"Why did I get this much\" should have an answer that is not \"the algorithm\".

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let campaignId = "campaignId_example" // String | 

// What a campaign actually paid, with the weight behind each amount.
CBXAPI.listCbxCampaignPayouts(campaignId: campaignId) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **campaignId** | **String** |  | 

### Return type

**ListCbxCampaignPayoutsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listCbxCampaigns**
```swift
    open class func listCbxCampaigns(completion: @escaping (_ data: ListCbxCampaignsResponse?, _ error: Error?) -> Void)
```

Your campaigns, newest first.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Your campaigns, newest first.
CBXAPI.listCbxCampaigns() { (response, error) in
    guard error == nil else {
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

**ListCbxCampaignsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listCbxDisbursementProgress**
```swift
    open class func listCbxDisbursementProgress(completion: @escaping (_ data: ListCbxDisbursementProgressResponse?, _ error: Error?) -> Void)
```

How close each rule is to firing — the public counter.

Safe to show users. A climbing counter toward a known number is the reason to prefer cadence-plus-threshold over a pure threshold: people can see the pool rising and know roughly when the next event is possible. A trigger nobody can anticipate generates suspicion rather than anticipation.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// How close each rule is to firing — the public counter.
CBXAPI.listCbxDisbursementProgress() { (response, error) in
    guard error == nil else {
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

**ListCbxDisbursementProgressResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listCbxDisbursementRules**
```swift
    open class func listCbxDisbursementRules(completion: @escaping (_ data: ListCbxDisbursementRulesResponse?, _ error: Error?) -> Void)
```

Threshold rules that fire community distributions.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Threshold rules that fire community distributions.
CBXAPI.listCbxDisbursementRules() { (response, error) in
    guard error == nil else {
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

**ListCbxDisbursementRulesResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listCbxEarnTiers**
```swift
    open class func listCbxEarnTiers(completion: @escaping (_ data: ListCbxEarnTiersResponse?, _ error: Error?) -> Void)
```

Earn terms on offer — longer maturation, higher rate.

A term structure on a rebate, not a yield: the user chooses WHEN to be paid for a purchase they already made, and a longer wait earns more. Nothing accrues to a balance for being held. Show these at checkout so the choice is the user's — the rate is snapshot onto the accrual, so a tier edited later never reprices a promise already made.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Earn terms on offer — longer maturation, higher rate.
CBXAPI.listCbxEarnTiers() { (response, error) in
    guard error == nil else {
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

**ListCbxEarnTiersResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listCbxRedemptionServices**
```swift
    open class func listCbxRedemptionServices(completion: @escaping (_ data: ListCbxRedemptionServicesResponse?, _ error: Error?) -> Void)
```

Services payable in CBX, and the discount each carries.

Paying in CBX costs less than paying in dollars, which is what makes anybody choose it. These are real services with real cost behind them rather than a sink invented to soak up supply — and sinks matter: supply is fixed, so tokens that only ever accumulate starve the market the protocol has to buy from.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Services payable in CBX, and the discount each carries.
CBXAPI.listCbxRedemptionServices() { (response, error) in
    guard error == nil else {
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

**ListCbxRedemptionServicesResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listCbxStakeTiers**
```swift
    open class func listCbxStakeTiers(completion: @escaping (_ data: ListCbxStakeTiersResponse?, _ error: Error?) -> Void)
```

Staking tiers — what locking tokens buys.

Staking pays NOTHING. It confers a lower withdrawal fee and a higher earn rate on future purchases: a discount for commitment, not a return on a holding. Staked tokens never leave the user — they stay in their balance and stay backed by the reserve — they simply become unspendable until unstaked.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Staking tiers — what locking tokens buys.
CBXAPI.listCbxStakeTiers() { (response, error) in
    guard error == nil else {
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

**ListCbxStakeTiersResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listCbxSubjectGrants**
```swift
    open class func listCbxSubjectGrants(subjectId: String, completion: @escaping (_ data: ListCbxSubjectGrantsResponse?, _ error: Error?) -> Void)
```

Live grants, soonest-expiring first.

That ordering is the allocation order: a spend consumes the grant closest to lapsing, so value about to expire is used before value that will not. Grants with no expiry sort last.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let subjectId = "subjectId_example" // String | 

// Live grants, soonest-expiring first.
CBXAPI.listCbxSubjectGrants(subjectId: subjectId) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **subjectId** | **String** |  | 

### Return type

**ListCbxSubjectGrantsResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listCbxSubjectLedger**
```swift
    open class func listCbxSubjectLedger(subjectId: String, limit: Int? = nil, completion: @escaping (_ data: ListCbxSubjectLedgerResponse?, _ error: Error?) -> Void)
```

A subject's CBX ledger, newest first.

Append-only. The balance is the sum of these rows and there is no cached balance anywhere that could disagree with them.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly

let subjectId = "subjectId_example" // String | 
let limit = 987 // Int |  (optional) (default to 50)

// A subject's CBX ledger, newest first.
CBXAPI.listCbxSubjectLedger(subjectId: subjectId, limit: limit) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **subjectId** | **String** |  | 
 **limit** | **Int** |  | [optional] [default to 50]

### Return type

**ListCbxSubjectLedgerResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listCbxWalletPaymentReview**
```swift
    open class func listCbxWalletPaymentReview(completion: @escaping (_ data: ListCbxWalletPaymentReviewResponse?, _ error: Error?) -> Void)
```

Payments held for a human — the ops queue.

Every row here is money taken and goods not shipped, which is not a state to leave a buyer in without it appearing on a list. `riskLevel` and `riskExposures` are the verdict as recorded at the time, not re-derived — asking a provider again next month answers a different question than the one already decided.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import Crossly


// Payments held for a human — the ops queue.
CBXAPI.listCbxWalletPaymentReview() { (response, error) in
    guard error == nil else {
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

**ListCbxWalletPaymentReviewResponse**

### Authorization

[PersonalAccessToken](../README.md#PersonalAccessToken)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

