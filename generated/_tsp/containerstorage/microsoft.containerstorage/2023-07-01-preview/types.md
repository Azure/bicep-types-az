# Microsoft.ContainerStorage @ 2023-07-01-preview

## Resource Microsoft.ContainerStorage/pools@2023-07-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2023-07-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (Required): The geo-location where the resource lives
* **name**: string {minLength: 3, maxLength: 253, pattern: "^[a-zA-Z0-9][a-zA-Z0-9-]+[a-zA-Z0-9]$"} (Required, DeployTimeConstant): The resource name
* **properties**: [PoolProperties](#poolproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: 'Microsoft.ContainerStorage/pools' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.ContainerStorage/pools/snapshots@2023-07-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2023-07-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {minLength: 3, maxLength: 253, pattern: "^[a-zA-Z0-9][a-zA-Z0-9-]+[a-zA-Z0-9]$"} (Required, DeployTimeConstant): The resource name
* **properties**: [SnapshotProperties](#snapshotproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.ContainerStorage/pools/snapshots' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.ContainerStorage/pools/volumes@2023-07-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2023-07-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {minLength: 3, maxLength: 253, pattern: "^[a-zA-Z0-9][a-zA-Z0-9-]+[a-zA-Z0-9]$"} (Required, DeployTimeConstant): The resource name
* **properties**: [VolumeProperties](#volumeproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.ContainerStorage/pools/volumes' (ReadOnly, DeployTimeConstant): The resource type

## Assignment
### Properties
* **id**: string (Required): Resource id for the assigned resource
* **status**: [AssignmentStatus](#assignmentstatus) (ReadOnly): Indicates if the assignment is in a usable state

## AssignmentStatus
### Properties
* **message**: string: Reason for the status
* **state**: 'Assigned' | 'Assigning' | 'Failed' | 'Unassigning' | string (Required): State of the assignment resource

## AzureDisk
### Properties
* **disks**: [Disk](#disk)[]: Only required if individual disk selection is desired. Path to disk, e.g. <nodename>:/dev/sda or WWN. Supports specifying multiple disks (same syntax as tags).
* **encryption**: [Encryption](#encryption): Encryption specifies the encryption configuration for the Azure Disk pool
* **resourceGroup**: string (ReadOnly): Managed resource group for the pool.
* **skuName**: 'PremiumV2_LRS' | 'Premium_LRS' | 'Premium_ZRS' | 'StandardSSD_LRS' | 'StandardSSD_ZRS' | 'Standard_LRS' | 'UltraSSD_LRS' | string: Sku name

## Disk
### Properties
* **id**: string (Required): ID is the disk identifier visible to the OS. It is typically the WWN or disk ID in formats such as eui.e8238fa6bf530001001b448b45263379 or 0x5002cf6cbc5dd460
* **reference**: string (Required): Reference is the location of the disk in an external system.

## ElasticSan
### Properties
* **encryption**: [Encryption](#encryption): Encryption specifies the encryption configuration for the Azure Disk pool
* **resourceGroup**: string (ReadOnly): Managed resource group for the pool.
* **skuName**: 'Premium_LRS' | 'Premium_ZRS' | string: Sku name

## ElasticSanVolumeProperties
### Properties
* **targetIqn**: string (Required): iSCSI Target IQN (iSCSI Qualified Name); example: "iqn.2005-03.org.iscsi:server"
* **targetPortalHostname**: string (Required): iSCSI Target Portal Host Name
* **targetPortalPort**: int (Required): iSCSI Target Portal Port

## Encryption
### Properties
* **identity**: [ManagedServiceIdentityV4](#managedserviceidentityv4): The managed service identities assigned to this resource.
* **keyName**: string (Required): The name of the key vault key.
* **keyVaultUri**: string (Required): The URI of the key vault.

## EphemeralDisk
### Properties
* **disks**: [Disk](#disk)[]: Only required if individual disk selection is desired. Path to disk, e.g. <nodename>:/dev/sda or WWN. Supports specifying multiple disks (same syntax as tags).
* **replicas**: int {minValue: 1, maxValue: 3}: The number of data copies. Default 3.

## ManagedServiceIdentityV4
### Properties
* **principalId**: string {minLength: 36, maxLength: 36, pattern: "^[0-9a-fA-F]{8}-([0-9a-fA-F]{4}-){3}[0-9a-fA-F]{12}$"} (ReadOnly): The service principal ID of the system assigned identity. This property will only be provided for a system assigned identity.
* **tenantId**: string {minLength: 36, maxLength: 36, pattern: "^[0-9a-fA-F]{8}-([0-9a-fA-F]{4}-){3}[0-9a-fA-F]{12}$"} (ReadOnly): The tenant ID of the system assigned identity. This property will only be provided for a system assigned identity.
* **type**: 'None' | 'SystemAssigned' | 'SystemAssigned, UserAssigned' | 'UserAssigned' | string (Required): The type of managed identity assigned to this resource.
* **userAssignedIdentities**: [TypeSpec.Record](#typespecrecord): The identities assigned to this resource by the user.

## PoolProperties
### Properties
* **assignments**: [Assignment](#assignment)[]: List of resources that should have access to the pool. Typically ARM references to AKS clusters or ACI Container Groups. For local and standard this must be a single reference. For ElasticSAN there can be many.
* **poolType**: [PoolType](#pooltype) (Required): Type of the Pool: ephemeralDisk, azureDisk, or elasticsan.
* **provisioningState**: 'Accepted' | 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'Provisioning' | 'Updating' | string (ReadOnly): The status of the last operation.
* **reclaimPolicy**: 'Delete' | 'Retain' | string: ReclaimPolicy defines what happens to the backend storage when StoragePool is deleted
* **resources**: [Resources](#resources): Resources represent the resources the pool should have.
* **status**: [ResourceOperationalStatus](#resourceoperationalstatus) (ReadOnly): The operational status of the resource
* **zones**: ('1' | '2' | '3' | string)[] {maxLength: 3}: List of availability zones that resources can be created in.

## PoolType
### Properties
* **azureDisk**: [AzureDisk](#azuredisk): Disk Pool Properties
* **elasticSan**: [ElasticSan](#elasticsan): Elastic San Pool Properties
* **ephemeralDisk**: [EphemeralDisk](#ephemeraldisk): Ephemeral Pool Properties

## Record
### Properties
### Additional Properties
* **Additional Properties Type**: string

## Requests
### Properties
* **storage**: int {minValue: 1024, maxValue: 65536}: Requested capacity of the pool in GiB.

## ResourceOperationalStatus
### Properties
* **message**: string: Reason for state.
* **state**: 'Available' | 'Pending' | 'Unavailable' | string (Required): state of the resource

## Resources
### Properties
* **requests**: [Requests](#requests): Requests for capacity for the pool.

## SnapshotProperties
### Properties
* **provisioningState**: 'Accepted' | 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'Provisioning' | 'Updating' | string (ReadOnly): The status of the last operation.
* **source**: string {minLength: 3, maxLength: 253, pattern: "^[a-zA-Z0-9][a-zA-Z0-9-]+[a-zA-Z0-9]$"} (Required): Reference to the source volume
* **status**: [ResourceOperationalStatus](#resourceoperationalstatus) (ReadOnly): The status of the resource.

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
* **Additional Properties Type**: [UserAssignedIdentity](#userassignedidentity)

## UserAssignedIdentity
### Properties
* **clientId**: string {minLength: 36, maxLength: 36, pattern: "^[0-9a-fA-F]{8}-([0-9a-fA-F]{4}-){3}[0-9a-fA-F]{12}$"} (ReadOnly): The client ID of the assigned identity.
* **principalId**: string {minLength: 36, maxLength: 36, pattern: "^[0-9a-fA-F]{8}-([0-9a-fA-F]{4}-){3}[0-9a-fA-F]{12}$"} (ReadOnly): The principal ID of the assigned identity.

## VolumeProperties
### Properties
* **capacityGiB**: int {minValue: 1, maxValue: 65536} (Required): Requested capacity in GiB
* **labels**: [Record](#record) (Required): String KV pairs indicating labels
* **provisioningState**: 'Accepted' | 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'Provisioning' | 'Updating' | string (ReadOnly): The status of the last operation.
* **status**: [ResourceOperationalStatus](#resourceoperationalstatus) (ReadOnly): The status of the resource.
* **volumeType**: [VolumeType](#volumetype) (ReadOnly): Properties of the volume

## VolumeType
### Properties
* **elasticSan**: [ElasticSanVolumeProperties](#elasticsanvolumeproperties) (ReadOnly): Properties of the ElasticSAN iSCSI target

