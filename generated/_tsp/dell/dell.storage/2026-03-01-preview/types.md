# Dell.Storage @ 2026-03-01-preview

## Resource Dell.Storage/filesystems@2026-03-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-03-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **identity**: [ManagedServiceIdentity](#managedserviceidentity): The managed service identities assigned to this resource.
* **location**: string (Required): The geo-location where the resource lives
* **name**: string {pattern: "^[a-zA-Z0-9_-]*$"} (Required, DeployTimeConstant): The resource name
* **properties**: [FileSystemResourceProperties](#filesystemresourceproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: 'Dell.Storage/filesystems' (ReadOnly, DeployTimeConstant): The resource type

## Function latestLinkedSaaS (Dell.Storage/filesystems@2026-03-01-preview)
* **Resource**: Dell.Storage/filesystems
* **ApiVersion**: 2026-03-01-preview
* **Output**: [LatestLinkedSaaSResponse](#latestlinkedsaasresponse)

## Capacity
### Properties
* **current**: string: Current Capacity of the resource
* **incremental**: string: Units to be increased
* **max**: string: Maximum Capacity
* **min**: string: Minimum Capacity

## EncryptionIdentityProperties
### Properties
* **identityResourceId**: string: User-assigned identity resource id - Only when user opts for UserAssigned identity and hence optional
* **identityType**: 'SystemAssigned' | 'UserAssigned' | string: Identity type - SystemAssigned/UserAssigned - Only UserAssigned is supported now

## EncryptionProperties
### Properties
* **encryptionIdentityProperties**: [EncryptionIdentityProperties](#encryptionidentityproperties): Identity configuration for Customer-managed key settings defining which identity should be used to auth to Key Vault - Only when user opts for CMK and hence optional
* **encryptionType**: 'Customer-managed keys (CMK)' | 'Microsoft-managed keys (MMK)' | string (Required): Encryption Type - MMK/CMK
* **keyUrl**: string: Versioned Encryption Key Url - Only when user opts for CMK and hence optional

## FileSystemResourceProperties
### Properties
* **capacity**: [Capacity](#capacity): Capacity for Dell Filesystem, Will be received as part of Job Status
* **delegatedSubnetCidr**: string {pattern: "^([0-9]{1,3}\.){3}[0-9]{1,3}/(16|24)$"} (Required): Domain range for the delegated subnet
* **delegatedSubnetId**: string (Required): Delegated subnet id for Vnet injection
* **dellReferenceNumber**: string (Required): DellReferenceNumber of the resource
* **encryption**: [EncryptionProperties](#encryptionproperties) (Required): EncryptionProperties of the resource
* **fileSystemId**: string: File system Id of the resource
* **marketplace**: [MarketplaceDetails](#marketplacedetails) (Required): Marketplace details
* **oneFsUrl**: string: OneFS url
* **provisioningState**: 'Accepted' | 'Canceled' | 'Creating' | 'Deleted' | 'Deleting' | 'Failed' | 'NotSpecified' | 'Succeeded' | 'Updating' | string (ReadOnly): Provisioning State of the resource
* **smartConnectFqdn**: string: Smart Connect FQDN of the resource
* **user**: [UserDetails](#userdetails) (Required): User Details

## LatestLinkedSaaSResponse
### Properties
* **isHiddenSaaS**: bool: Flag indicating if the SaaS resource is hidden
* **saaSResourceId**: string: SaaS resource id

## ManagedServiceIdentity
### Properties
* **principalId**: string {minLength: 36, maxLength: 36, pattern: "^[0-9a-fA-F]{8}-([0-9a-fA-F]{4}-){3}[0-9a-fA-F]{12}$"} (ReadOnly): The service principal ID of the system assigned identity. This property will only be provided for a system assigned identity.
* **tenantId**: string {minLength: 36, maxLength: 36, pattern: "^[0-9a-fA-F]{8}-([0-9a-fA-F]{4}-){3}[0-9a-fA-F]{12}$"} (ReadOnly): The tenant ID of the system assigned identity. This property will only be provided for a system assigned identity.
* **type**: 'None' | 'SystemAssigned' | 'SystemAssigned,UserAssigned' | 'UserAssigned' | string (Required): The type of managed identity assigned to this resource.
* **userAssignedIdentities**: [TypeSpec.Record](#typespecrecord): The identities assigned to this resource by the user.

## MarketplaceDetails
### Properties
* **endDate**: string: End Date of the subscription
* **marketplaceSubscriptionId**: string: Marketplace Subscription Id
* **marketplaceSubscriptionStatus**: 'PendingFulfillmentStart' | 'Subscribed' | 'Suspended' | 'Unsubscribed' | string (ReadOnly): Marketplace subscription status
* **offerId**: string: Offer Id
* **planId**: string: Plan Id
* **planName**: string: Plan Name
* **privateOfferId**: string: Private Offer Id
* **publisherId**: string: Publisher Id
* **saasResourceId**: string: SaaS Resource Id for the marketplace subscription
* **termUnit**: string: Term Unit

## Record
### Properties
### Additional Properties
* **Additional Properties Type**: string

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
* **email**: string {sensitive} (Required): User Email

