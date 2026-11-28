# BuyerCheckoutAPI

All URIs are relative to *https://crossly.net/api*

Method | HTTP request | Description
------------- | ------------- | -------------
[**createBuyerCheckout**](BuyerCheckoutAPI.md#createbuyercheckout) | **POST** /v1/buyer/checkout | Buy a listing without being present.
[**getBuyerCheckoutControl**](BuyerCheckoutAPI.md#getbuyercheckoutcontrol) | **GET** /v1/buyer/checkout/controls | What this key is allowed to spend.
[**updateBuyerCheckoutControl**](BuyerCheckoutAPI.md#updatebuyercheckoutcontrol) | **PUT** /v1/buyer/checkout/controls | Switch this key on for spending, and set its limits.


# **createBuyerCheckout**
```swift
    open class func createBuyerCheckout(createBuyerCheckoutRequest: CreateBuyerCheckoutRequest, completion: @escaping (_ data: CreateBuyerCheckoutResponse?, _ error: Error?) -> Void)
```

Buy a listing without being present.

An Idempotency-Key header is REQUIRED — this endpoint refuses without one, because a retried request would otherwise buy the item twice and a retry is the most likely thing an automated buyer does. Derive the key from what you are buying and reuse it across retries; a fresh random value per attempt satisfies the check and keeps the bug. The item is QUOTED first and the delivered total is checked against both your maxTotalCents and this key's limits before anything is charged. Pass shippingServiceId to choose the shipping speed (default: the cheapest). On a listing with options (catalog detail `variants`), pass listingVariantId: without one the quote is refused and `details.options` names them. A card that demands 3-D Secure cannot be charged unattended; that answers 402 with `authentication_required` and the purchase must be finished on Crossly. Optional payInCurrency (e.g. \"eur\") charges the card in that currency at the rate quoted in this request, including a 3% conversion charge; the response then carries chargeCurrency + chargeAmountMinor. Limits and maxTotalCents stay in USD cents. Pre-orders cannot be paid in another currency (422 currency_unavailable).

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import CrosslyBuyer

let createBuyerCheckoutRequest = CreateBuyerCheckoutRequest(listingSlug: "listingSlug_example", paymentMethodId: "paymentMethodId_example", listingVariantId: "listingVariantId_example", quantity: "TODO", authentication: "authentication_example", protectionPlanId: "protectionPlanId_example", gift: CreateBuyerCheckoutRequestGift(recipientName: "recipientName_example", recipientEmail: "recipientEmail_example", message: "message_example", teaserAt: "teaserAt_example", senderName: "senderName_example"), shipTo: CreateBuyerCheckoutRequestShipTo(name: "name_example", street1: "street1_example", city: "city_example", street2: "street2_example", state: "state_example", zip: "zip_example", country: "country_example", phone: "phone_example"), localPickup: false, shippingServiceId: "shippingServiceId_example", pickupPoint: CreateBuyerCheckoutRequestPickupPoint(carrier: "carrier_example", id: "id_example", name: "name_example", address: CreateBuyerCheckoutRequestPickupPointAddress(line1: "line1_example", city: "city_example", state: "state_example", zip: "zip_example", country: "country_example", line2: "line2_example"), distanceMi: 123, hours: "hours_example"), maxTotalCents: "TODO", payInCurrency: "payInCurrency_example") // CreateBuyerCheckoutRequest | 

// Buy a listing without being present.
BuyerCheckoutAPI.createBuyerCheckout(createBuyerCheckoutRequest: createBuyerCheckoutRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **createBuyerCheckoutRequest** | **CreateBuyerCheckoutRequest** |  | 

### Return type

**CreateBuyerCheckoutResponse**

### Authorization

[BuyerOAuth](../README.md#BuyerOAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getBuyerCheckoutControl**
```swift
    open class func getBuyerCheckoutControl(completion: @escaping (_ data: GetBuyerCheckoutControlResponse?, _ error: Error?) -> Void)
```

What this key is allowed to spend.

Reports the controls for the key making the call — not for your account. Every key has its own switch and its own limits.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import CrosslyBuyer


// What this key is allowed to spend.
BuyerCheckoutAPI.getBuyerCheckoutControl() { (response, error) in
    guard error == nil else {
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

**GetBuyerCheckoutControlResponse**

### Authorization

[BuyerOAuth](../README.md#BuyerOAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateBuyerCheckoutControl**
```swift
    open class func updateBuyerCheckoutControl(updateBuyerCheckoutControlRequest: UpdateBuyerCheckoutControlRequest, completion: @escaping (_ data: GetBuyerCheckoutControlResponse?, _ error: Error?) -> Void)
```

Switch this key on for spending, and set its limits.

A key can only ever raise or lower ITS OWN limits, and only if the token already carries buyer:checkout:write. Turning it off takes effect immediately.

### Example
```swift
// The following code samples are still beta. For any issue, please report via http://github.com/OpenAPITools/openapi-generator/issues/new
import CrosslyBuyer

let updateBuyerCheckoutControlRequest = UpdateBuyerCheckoutControlRequest(enabled: false, dailyLimitCents: 123, perOrderLimitCents: 123, maxUnitsPerListingPerDay: 123) // UpdateBuyerCheckoutControlRequest | 

// Switch this key on for spending, and set its limits.
BuyerCheckoutAPI.updateBuyerCheckoutControl(updateBuyerCheckoutControlRequest: updateBuyerCheckoutControlRequest) { (response, error) in
    guard error == nil else {
        print(error)
        return
    }

    if (response) {
        dump(response)
    }
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **updateBuyerCheckoutControlRequest** | **UpdateBuyerCheckoutControlRequest** |  | 

### Return type

**GetBuyerCheckoutControlResponse**

### Authorization

[BuyerOAuth](../README.md#BuyerOAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

