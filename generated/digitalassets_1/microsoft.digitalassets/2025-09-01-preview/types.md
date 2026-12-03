# Microsoft.DigitalAssets @ 2025-09-01-preview

## Resource Microsoft.DigitalAssets/zkpRollups@2025-09-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2025-09-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **identity**: [ManagedServiceIdentity](#managedserviceidentity): The managed service identities assigned to this resource.
* **location**: string (Required): The geo-location where the resource lives
* **name**: string {pattern: "^[a-zA-Z0-9-]{3,24}$"} (Required, DeployTimeConstant): The resource name
* **properties**: [ZkpRollupProperties](#zkprollupproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [TrackedResourceTags](#trackedresourcetags): Resource tags.
* **type**: 'Microsoft.DigitalAssets/zkpRollups' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.DigitalAssets/zkpRollups/partitions@2025-09-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2025-09-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (Required): The geo-location where the resource lives
* **name**: string {pattern: "^[a-zA-Z0-9-]{3,24}$"} (Required, DeployTimeConstant): The resource name
* **properties**: [PartitionProperties](#partitionproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [TrackedResourceTags](#trackedresourcetags): Resource tags.
* **type**: 'Microsoft.DigitalAssets/zkpRollups/partitions' (ReadOnly, DeployTimeConstant): The resource type

## ManagedServiceIdentity
### Properties
* **principalId**: string {minLength: 36, maxLength: 36, pattern: "^[0-9a-fA-F]{8}-([0-9a-fA-F]{4}-){3}[0-9a-fA-F]{12}$"} (ReadOnly): The service principal ID of the system assigned identity. This property will only be provided for a system assigned identity.
* **tenantId**: string {minLength: 36, maxLength: 36, pattern: "^[0-9a-fA-F]{8}-([0-9a-fA-F]{4}-){3}[0-9a-fA-F]{12}$"} (ReadOnly): The tenant ID of the system assigned identity. This property will only be provided for a system assigned identity.
* **type**: 'None' | 'SystemAssigned' | 'SystemAssigned,UserAssigned' | 'UserAssigned' | string (Required): Type of managed service identity (where both SystemAssigned and UserAssigned types are allowed).
* **userAssignedIdentities**: [ManagedServiceIdentityUserAssignedIdentities](#managedserviceidentityuserassignedidentities): The set of user assigned identities associated with the resource. The userAssignedIdentities dictionary keys will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}. The dictionary values can be empty objects ({}) in requests.

## ManagedServiceIdentityUserAssignedIdentities
### Properties
### Additional Properties
* **Additional Properties Type**: [UserAssignedIdentity](#userassignedidentity)

## OperationalStatus
### Properties
* **evaluatedAt**: string (Required): The timestamp of the last status evaluation.
* **status**: string (Required): The current state of the operational status.
* **validUntil**: string (Required): The timestamp until which the current status is considered valid.

## PartitionProperties
### Properties
* **operationalStatus**: [OperationalStatus](#operationalstatus) (ReadOnly): Operational status of the partition.
* **provisioningState**: 'Accepted' | 'Canceled' | 'Deleting' | 'Failed' | 'Provisioning' | 'Succeeded' | 'Updating' | string (ReadOnly): The status of the last operation.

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

## UserAssignedIdentity
### Properties
* **clientId**: string {minLength: 36, maxLength: 36, pattern: "^[0-9a-fA-F]{8}-([0-9a-fA-F]{4}-){3}[0-9a-fA-F]{12}$"} (ReadOnly): The client ID of the assigned identity.
* **principalId**: string {minLength: 36, maxLength: 36, pattern: "^[0-9a-fA-F]{8}-([0-9a-fA-F]{4}-){3}[0-9a-fA-F]{12}$"} (ReadOnly): The principal ID of the assigned identity.

## ZkpRollupProperties
### Properties
* **blocksPerProof**: int {minValue: 1, maxValue: 16384}: Number of L2 blocks batched into a single proof. Must be a power of 2 (runtime-enforced). Immutable after create; changing it requires deleting and recreating the rollup. Default is 2 when omitted on create.
* **bootNodeId**: string (Required): Enode id (public key) of the customer's L2 Besu boot node. Required on PUT. Updates reconcile the existing partition and must remain on the same ledger.
* **bootNodeIp**: string (Required): Private IPv4 address of the customer's L2 Besu boot node. Required on PUT. Updates reconcile the existing partition.
* **bootNodeP2pPort**: int {minValue: 1, maxValue: 65535} (Required): P2P (devp2p) port of the customer's L2 Besu boot node. Required on PUT. Updates reconcile the existing partition.
* **bootNodeRpcPort**: int {minValue: 1, maxValue: 65535} (Required): JSON-RPC (HTTP) port of the customer's L2 Besu boot node. Required on PUT. Updates reconcile the existing partition.
* **customerOnPremAddressPrefixes**: string[] {maxLength: 25}: Customer on-premises address prefixes reachable across the VPN tunnel (the Local Network Gateway address space). Must not overlap the RP-reserved 10.128.0.0/10 block. Set on create and immutable afterward.
* **customerVpnPublicIp**: string: Public IPv4 address of the customer's VPN device. Set on create and immutable afterward.
* **keyVaultId**: string (Required): The fully qualified resource ID of the customer Key Vault used to resolve Besu node private keys. Required on PUT and immutable after creation.
* **keyVaultUserAssignedIdentityResourceId**: string (Required): User-assigned managed identity resource ID used for customer Key Vault reads. Immutable after creation; this identity must remain attached to the rollup.
* **operationalStatus**: [OperationalStatus](#operationalstatus) (ReadOnly): Operational status of the rollup.
* **provisioningState**: 'Accepted' | 'Canceled' | 'Deleting' | 'Failed' | 'Provisioning' | 'Succeeded' | 'Updating' | string (ReadOnly): The status of the last operation.
* **serviceBusEndpoint**: string (Required): URL of the customer-provided Service Bus namespace to which proofs are published. Required on PUT. Set only on initial creation; cannot be changed by PUT or PATCH.
* **serviceBusQueueName**: string (Required): Name of the customer-provided Service Bus queue to which proofs are published. Required on PUT. Set only on initial creation; cannot be changed by PUT or PATCH.
* **serviceVpnAddressSpace**: string (ReadOnly): Read-only address space (a /21 CIDR, e.g. 10.160.0.0/21) assigned to this service's end of the VPN tunnel. Populated once the service's VPN tunnel is provisioned.
* **serviceVpnPublicIp**: string (ReadOnly): Read-only public IP address of this service's VPN Gateway. This is the far-end address the customer configures on their Local Network Gateway and Site-to-Site VPN connection. Populated once the service's VPN tunnel is provisioned.
* **tokenOwnerAccounts**: (string {pattern: "^0x[a-fA-F0-9]{40}$"})[] {minLength: 1, maxLength: 100} (Required): Rollup-level owner accounts used for contract discovery. Updates affect future discovery after configuration is applied; existing checkpoints and discovered contracts are preserved.

