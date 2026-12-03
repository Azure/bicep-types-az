# Microsoft.ProfessionalService @ 2026-05-01

## Resource Microsoft.ProfessionalService/resources@2026-05-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-05-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (Required): The geo-location where the resource lives
* **name**: string {pattern: "^[a-zA-Z0-9-]{3,24}$"} (Required, DeployTimeConstant): The resource name
* **properties**: [ProfessionalServiceResourceProperties](#professionalserviceresourceproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [TrackedResourceTags](#trackedresourcetags): Resource tags.
* **type**: 'Microsoft.ProfessionalService/resources' (ReadOnly, DeployTimeConstant): The resource type

## Function checkNameAvailability (Microsoft.ProfessionalService@2026-05-01)
* **Resource**: Microsoft.ProfessionalService
* **ApiVersion**: 2026-05-01
* **Input**: [CheckNameAvailabilityRequest](#checknameavailabilityrequest)
* **Output**: [CheckNameAvailabilityResponse](#checknameavailabilityresponse)

## Function unsubscribe (Microsoft.ProfessionalService/resources@2026-05-01)
* **Resource**: Microsoft.ProfessionalService/resources
* **ApiVersion**: 2026-05-01
* **Input**: [UnsubscribeOptions](#unsubscribeoptions)
* **Output**: [ProfessionalServiceResource](#professionalserviceresource)

## Function validate (Microsoft.ProfessionalService@2026-05-01)
* **Resource**: Microsoft.ProfessionalService
* **ApiVersion**: 2026-05-01
* **Input**: [ProfessionalServicePurchaseValidationRequest](#professionalservicepurchasevalidationrequest)
* **Output**: [ResourceValidationResult](#resourcevalidationresult)

## Function validate (Microsoft.ProfessionalService/resources@2026-05-01)
* **Resource**: Microsoft.ProfessionalService/resources
* **ApiVersion**: 2026-05-01
* **Input**: [ProfessionalServiceResourceUpdate](#professionalserviceresourceupdate)
* **Output**: [ResourceValidationResult](#resourcevalidationresult)

## CheckNameAvailabilityRequest
### Properties
* **name**: string: The name of the resource for which availability needs to be checked.
* **type**: string: The resource type.

## CheckNameAvailabilityResponse
### Properties
* **message**: string: Detailed reason why the given name is available.
* **nameAvailable**: bool: Indicates if the resource name is available.
* **reason**: 'AlreadyExists' | 'Invalid' | string: The reason why the given name is not available.

## ProfessionalServicePurchaseValidationProperties
### Properties
* **assetId**: string (ReadOnly): The Professional Service asset identifier. Server-assigned unique identifier for the marketplace subscription.
* **autoRenew**: bool: Whether the Professional Service subscription will auto-renew upon term end.
* **billingPeriod**: string (ReadOnly): The billing period (ISO 8601 duration). Server-resolved from ProductCode.
* **description**: string: Optional description. Used as subscription display name by Teams, Admin Center, and other consumers.
* **futureStartDate**: string (ReadOnly): The future start date of the subscription commitment, when available. Server-calculated.
* **isFreeTrial**: bool (ReadOnly): Whether the current term is a free trial term. Server-determined.
* **name**: string {minLength: 3, maxLength: 24, pattern: "^[a-zA-Z0-9-]{3,24}$"} (Required): The proposed Professional Service resource name to validate.
* **offerName**: string (ReadOnly): The offer name. Server-resolved from ProductCode.
* **planName**: string (ReadOnly): The plan name. Server-resolved from ProductCode.
* **privateOfferId**: string: The private offer identifier.
* **productCode**: string (Required): The product code. Primary purchase identifier for GA — used to resolve term details server-side.
* **provisioningState**: 'Accepted' | 'Canceled' | 'Failed' | 'InProgress' | 'NotStarted' | 'Succeeded' | string (ReadOnly): The status of the last provisioning operation performed on the resource.
* **publisherName**: string (ReadOnly): The publisher name. Server-resolved from ProductCode.
* **purchaserEmail**: string {sensitive} (ReadOnly): The purchaser email. Server-derived from authenticated identity. Read-only.

Customer data (PII): NEVER returned in `List` (`listByResourceGroup`,
`listByAzureSubscription`), `PUT`, `PATCH`, or default point `GET` responses, so
Azure Resource Graph and control-plane caches never receive or store PII. Returned
exclusively on single-resource point `GET` when the caller explicitly passes
`$expandCustomerData=true` (per `ARG002`). Present as an optional property on the
shared resource model because `RPC-Get-V1-10` requires collection `GET` `value[]`
to use the same resource schema as point `GET`. Callers requesting customer data
must have appropriate authorization and handle the value per GDPR requirements.

`@secret` is applied so SDK generators emit `format: password`, ensuring the value
is redacted in logs, CLI output, and diagnostic traces.
* **quantity**: int: The seat count.
* **quoteId**: string: The quote identifier associated with the purchase.
* **riskPropertyBagHeader**: string {sensitive} (WriteOnly): The risk property bag header (JSON format). Write-only — not returned in GET responses.
* **status**: 'NotStarted' | 'PendingFulfillmentStart' | 'Subscribed' | 'Suspended' | 'Unsubscribed' | string (ReadOnly): The Professional Service subscription status. Server-assigned.
* **statusReason**: 'AzureSubscriptionDeletion' | 'None' | 'SuspendedInternal' | string (ReadOnly): The reason for the current status. Server-assigned.
* **storefront**: string: The storefront.
* **termEndDate**: string (ReadOnly): The end date of the current term. Server-calculated.
* **termStartDate**: string (ReadOnly): The start date of the current term. Server-calculated.
* **termUnit**: string (ReadOnly): The term unit (ISO 8601 duration, for example P1M or P1Y). Server-resolved from ProductCode.

## ProfessionalServicePurchaseValidationRequest
### Properties
* **location**: string (Required): The geo-location where the resource lives. Must be `global` for Professional Service resources.
* **properties**: [ProfessionalServicePurchaseValidationProperties](#professionalservicepurchasevalidationproperties) (Required): The proposed Professional Service purchase properties, including the proposed resource name.
* **tags**: [ProfessionalServicePurchaseValidationRequestTags](#professionalservicepurchasevalidationrequesttags): Resource tags.

## ProfessionalServicePurchaseValidationRequestTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ProfessionalServiceResource
### Properties
* **id**: string (ReadOnly): Fully qualified resource ID for the resource. E.g. "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}"
* **location**: string (Required): The geo-location where the resource lives
* **name**: string (ReadOnly): The name of the resource
* **properties**: [ProfessionalServiceResourceProperties](#professionalserviceresourceproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [TrackedResourceTags](#trackedresourcetags): Resource tags.
* **type**: string (ReadOnly): The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"

## ProfessionalServiceResourceProperties
### Properties
* **assetId**: string (ReadOnly): The Professional Service asset identifier. Server-assigned unique identifier for the marketplace subscription.
* **autoRenew**: bool: Whether the Professional Service subscription will auto-renew upon term end.
* **billingPeriod**: string (ReadOnly): The billing period (ISO 8601 duration). Server-resolved from ProductCode.
* **description**: string: Optional description. Used as subscription display name by Teams, Admin Center, and other consumers.
* **futureStartDate**: string (ReadOnly): The future start date of the subscription commitment, when available. Server-calculated.
* **isFreeTrial**: bool (ReadOnly): Whether the current term is a free trial term. Server-determined.
* **offerName**: string (ReadOnly): The offer name. Server-resolved from ProductCode.
* **planName**: string (ReadOnly): The plan name. Server-resolved from ProductCode.
* **privateOfferId**: string: The private offer identifier.
* **productCode**: string (Required): The product code. Primary purchase identifier for GA — used to resolve term details server-side.
* **provisioningState**: 'Accepted' | 'Canceled' | 'Failed' | 'InProgress' | 'NotStarted' | 'Succeeded' | string (ReadOnly): The status of the last provisioning operation performed on the resource.
* **publisherName**: string (ReadOnly): The publisher name. Server-resolved from ProductCode.
* **purchaserEmail**: string {sensitive} (ReadOnly): The purchaser email. Server-derived from authenticated identity. Read-only.

Customer data (PII): NEVER returned in `List` (`listByResourceGroup`,
`listByAzureSubscription`), `PUT`, `PATCH`, or default point `GET` responses, so
Azure Resource Graph and control-plane caches never receive or store PII. Returned
exclusively on single-resource point `GET` when the caller explicitly passes
`$expandCustomerData=true` (per `ARG002`). Present as an optional property on the
shared resource model because `RPC-Get-V1-10` requires collection `GET` `value[]`
to use the same resource schema as point `GET`. Callers requesting customer data
must have appropriate authorization and handle the value per GDPR requirements.

`@secret` is applied so SDK generators emit `format: password`, ensuring the value
is redacted in logs, CLI output, and diagnostic traces.
* **quantity**: int: The seat count.
* **quoteId**: string: The quote identifier associated with the purchase.
* **riskPropertyBagHeader**: string {sensitive} (WriteOnly): The risk property bag header (JSON format). Write-only — not returned in GET responses.
* **status**: 'NotStarted' | 'PendingFulfillmentStart' | 'Subscribed' | 'Suspended' | 'Unsubscribed' | string (ReadOnly): The Professional Service subscription status. Server-assigned.
* **statusReason**: 'AzureSubscriptionDeletion' | 'None' | 'SuspendedInternal' | string (ReadOnly): The reason for the current status. Server-assigned.
* **storefront**: string: The storefront.
* **termEndDate**: string (ReadOnly): The end date of the current term. Server-calculated.
* **termStartDate**: string (ReadOnly): The start date of the current term. Server-calculated.
* **termUnit**: string (ReadOnly): The term unit (ISO 8601 duration, for example P1M or P1Y). Server-resolved from ProductCode.

## ProfessionalServiceResourceUpdate
### Properties
* **properties**: [ProfessionalServiceResourceUpdateProperties](#professionalserviceresourceupdateproperties): The resource-specific properties for this resource.
* **tags**: [ProfessionalServiceResourceUpdateTags](#professionalserviceresourceupdatetags): Resource tags.

## ProfessionalServiceResourceUpdateProperties
### Properties
* **autoRenew**: bool: Whether the Professional Service subscription will auto-renew upon term end.
* **description**: string: Optional description. Used as subscription display name by Teams, Admin Center, and other consumers.
* **privateOfferId**: string: The private offer identifier.
* **productCode**: string: The product code. Primary purchase identifier for GA — used to resolve term details server-side.
* **quantity**: int: The seat count.
* **quoteId**: string: The quote identifier associated with the purchase.
* **riskPropertyBagHeader**: string {sensitive} (WriteOnly): The risk property bag header (JSON format). Write-only — not returned in GET responses.
* **storefront**: string: The storefront.

## ProfessionalServiceResourceUpdateTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceValidationError
### Properties
* **code**: string (Required): Machine-readable validation error code.
* **message**: string (Required): Human-readable description of the validation failure.

## ResourceValidationResult
### Properties
* **details**: [ResourceValidationError](#resourcevalidationerror)[] (Required): The list of validation failures. Empty when `isValid` is `true`.
* **isValid**: bool (Required): Indicates whether the proposed purchase or update passed validation.

## SystemData
### Properties
* **createdAt**: string: The timestamp of resource creation (UTC).
* **createdBy**: string: The identity that created the resource.
* **createdByType**: 'Application' | 'Key' | 'ManagedIdentity' | 'User' | string: The type of identity that created the resource.
* **lastModifiedAt**: string: The timestamp of resource last modification (UTC)
* **lastModifiedBy**: string: The identity that last modified the resource.
* **lastModifiedByType**: 'Application' | 'Key' | 'ManagedIdentity' | 'User' | string: The type of identity that last modified the resource.

## TrackedResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## TrackedResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## UnsubscribeOptions
### Properties
* **deletionSource**: 'AzureSubscriptionDeletion' | 'CustomerCancellation' | string: The deletion source. Defaults to CustomerCancellation if not specified.
* **feedback**: string: The feedback.
* **reasonCode**: int: The reason code.
* **unsubscribeOnly**: bool: Whether it is unsubscribe only.

