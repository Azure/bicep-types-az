# Microsoft.WeightsAndBiases @ 2024-09-18-preview

## Resource Microsoft.WeightsAndBiases/instances@2024-09-18-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2024-09-18-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **identity**: [ManagedServiceIdentity](#managedserviceidentity): The managed service identities assigned to this resource.
* **location**: string (Required): The geo-location where the resource lives
* **name**: string {minLength: 1, maxLength: 50, pattern: "^[a-zA-Z0-9][a-zA-Z0-9_\-.: ]*$"} (Required, DeployTimeConstant): The resource name
* **properties**: [InstanceProperties](#instanceproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: 'Microsoft.WeightsAndBiases/instances' (ReadOnly, DeployTimeConstant): The resource type

## InstanceProperties
### Properties
* **marketplace**: [MarketplaceDetails](#marketplacedetails) (Required): Marketplace details of the resource.
* **partnerProperties**: [PartnerProperties](#partnerproperties): partner properties
* **provisioningState**: 'Canceled' | 'Failed' | 'Succeeded' | string (ReadOnly): Provisioning state of the resource.
* **singleSignOnProperties**: [SingleSignOnPropertiesV2](#singlesignonpropertiesv2): Single sign-on properties
* **user**: [UserDetails](#userdetails) (Required): Details of the user.

## ManagedServiceIdentity
### Properties
* **principalId**: string {minLength: 36, maxLength: 36, pattern: "^[0-9a-fA-F]{8}-([0-9a-fA-F]{4}-){3}[0-9a-fA-F]{12}$"} (ReadOnly): The service principal ID of the system assigned identity. This property will only be provided for a system assigned identity.
* **tenantId**: string {minLength: 36, maxLength: 36, pattern: "^[0-9a-fA-F]{8}-([0-9a-fA-F]{4}-){3}[0-9a-fA-F]{12}$"} (ReadOnly): The tenant ID of the system assigned identity. This property will only be provided for a system assigned identity.
* **type**: 'None' | 'SystemAssigned' | 'SystemAssigned,UserAssigned' | 'UserAssigned' | string (Required): The type of managed identity assigned to this resource.
* **userAssignedIdentities**: [TypeSpec.Record](#typespecrecord): The identities assigned to this resource by the user.

## MarketplaceDetails
### Properties
* **offerDetails**: [OfferDetails](#offerdetails) (Required): Offer details for the marketplace that is selected by the user
* **subscriptionId**: string: Azure subscription id for the the marketplace offer is purchased from
* **subscriptionStatus**: 'PendingFulfillmentStart' | 'Subscribed' | 'Suspended' | 'Unsubscribed' | string (ReadOnly): Marketplace subscription status

## OfferDetails
### Properties
* **offerId**: string (Required): Offer Id for the marketplace offer
* **planId**: string (Required): Plan Id for the marketplace offer
* **planName**: string: Plan Name for the marketplace offer
* **publisherId**: string (Required): Publisher Id for the marketplace offer
* **termId**: string: Plan Display Name for the marketplace offer
* **termUnit**: string: Plan Display Name for the marketplace offer

## PartnerProperties
### Properties
* **region**: 'centralus' | 'eastus' | 'japaneast' | 'koreacentral' | 'westeurope' | 'westus' | string (Required): The region of the instance
* **subdomain**: string {minLength: 1, maxLength: 30, pattern: "^[a-zA-Z0-9][a-zA-Z0-9-]*$"} (Required): The subdomain of the instance

## Record
### Properties
### Additional Properties
* **Additional Properties Type**: string

## SingleSignOnPropertiesV2
### Properties
* **aadDomains**: string[]: List of AAD domains fetched from Microsoft Graph for user.
* **enterpriseAppId**: string: AAD enterprise application Id used to setup SSO
* **state**: 'Disable' | 'Enable' | 'Initial' | string: State of the Single Sign On for the resource
* **type**: 'OpenId' | 'Saml' | string (Required): Type of Single Sign-On mechanism being used
* **url**: string: URL for SSO to be used by the partner to redirect the user to their system

## SystemData
### Properties
* **createdAt**: string: The timestamp of resource creation (UTC).
* **createdBy**: string: The identity that created the resource.
* **createdByType**: 'Application' | 'Key' | 'ManagedIdentity' | 'User' | string: The type of identity that created the resource.
* **lastModifiedAt**: string: The timestamp of resource last modification (UTC)
* **lastModifiedBy**: string: The identity that last modified the resource.
* **lastModifiedByType**: 'Application' | 'Key' | 'ManagedIdentity' | 'User' | string: The type of identity that last modified the resource.

## TypeSpec.Record
### Properties
### Additional Properties
* **Additional Properties Type**: [UserAssignedIdentity](#userassignedidentity) | null

## UserDetails
### Properties
* **emailAddress**: string {pattern: "^[A-Za-z0-9._%+-]+@(?:[A-Za-z0-9-]+\.)+[A-Za-z]{2,}$"}: Email address of the user
* **firstName**: string: First name of the user
* **lastName**: string: Last name of the user
* **phoneNumber**: string: User's phone number
* **upn**: string: User's principal name

