# Microsoft.AzureSphere @ 2024-04-01

## Resource Microsoft.AzureSphere/catalogs@2024-04-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2024-04-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (Required): The geo-location where the resource lives
* **name**: string {pattern: "^[A-Za-z0-9_-]{1,50}$"} (Required, DeployTimeConstant): The resource name
* **properties**: [CatalogProperties](#catalogproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: 'Microsoft.AzureSphere/catalogs' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.AzureSphere/catalogs/certificates@2024-04-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2024-04-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [CertificateProperties](#certificateproperties) (ReadOnly): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.AzureSphere/catalogs/certificates' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.AzureSphere/catalogs/images@2024-04-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2024-04-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [ImageProperties](#imageproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.AzureSphere/catalogs/images' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.AzureSphere/catalogs/products@2024-04-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2024-04-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^[\w][\w\s]{1,48}[\w]$|^\.default$|^\.unassigned$"} (Required, DeployTimeConstant): The resource name
* **properties**: [ProductProperties](#productproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.AzureSphere/catalogs/products' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.AzureSphere/catalogs/products/deviceGroups@2024-04-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2024-04-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^[A-Za-z0-9]{1,2}$|^[A-Za-z0-9][A-Za-z0-9\s]{1,48}[A-Za-z0-9]$|^\.default$|^\.unassigned$"} (Required, DeployTimeConstant): The resource name
* **properties**: [DeviceGroupProperties](#devicegroupproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.AzureSphere/catalogs/products/deviceGroups' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.AzureSphere/catalogs/products/deviceGroups/deployments@2024-04-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2024-04-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [DeploymentProperties](#deploymentproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.AzureSphere/catalogs/products/deviceGroups/deployments' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.AzureSphere/catalogs/products/deviceGroups/devices@2024-04-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2024-04-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^[a-zA-Z0-9-]{128}$"} (Required, DeployTimeConstant): The resource name
* **properties**: [DeviceProperties](#deviceproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.AzureSphere/catalogs/products/deviceGroups/devices' (ReadOnly, DeployTimeConstant): The resource type

## Function claimDevices (Microsoft.AzureSphere/catalogs/products/deviceGroups@2024-04-01)
* **Resource**: Microsoft.AzureSphere/catalogs/products/deviceGroups
* **ApiVersion**: 2024-04-01
* **Input**: [ClaimDevicesRequest](#claimdevicesrequest)
* **Output**: any

## Function countDevices (Microsoft.AzureSphere/catalogs@2024-04-01)
* **Resource**: Microsoft.AzureSphere/catalogs
* **ApiVersion**: 2024-04-01
* **Output**: [CountDevicesResponse](#countdevicesresponse)

## Function countDevices (Microsoft.AzureSphere/catalogs/products/deviceGroups@2024-04-01)
* **Resource**: Microsoft.AzureSphere/catalogs/products/deviceGroups
* **ApiVersion**: 2024-04-01
* **Output**: [CountDevicesResponse](#countdevicesresponse)

## Function countDevices (Microsoft.AzureSphere/catalogs/products@2024-04-01)
* **Resource**: Microsoft.AzureSphere/catalogs/products
* **ApiVersion**: 2024-04-01
* **Output**: [CountDevicesResponse](#countdevicesresponse)

## Function generateCapabilityImage (Microsoft.AzureSphere/catalogs/products/deviceGroups/devices@2024-04-01)
* **Resource**: Microsoft.AzureSphere/catalogs/products/deviceGroups/devices
* **ApiVersion**: 2024-04-01
* **Input**: [GenerateCapabilityImageRequest](#generatecapabilityimagerequest)
* **Output**: [SignedCapabilityImageResponse](#signedcapabilityimageresponse)

## Function generateDefaultDeviceGroups (Microsoft.AzureSphere/catalogs/products@2024-04-01)
* **Resource**: Microsoft.AzureSphere/catalogs/products
* **ApiVersion**: 2024-04-01
* **Output**: [Azure.ResourceManager.ResourceListResult](#azureresourcemanagerresourcelistresult)

## Function listDeployments (Microsoft.AzureSphere/catalogs@2024-04-01)
* **Resource**: Microsoft.AzureSphere/catalogs
* **ApiVersion**: 2024-04-01
* **Output**: [ResourceListResult](#resourcelistresult)

## Function listDeviceGroups (Microsoft.AzureSphere/catalogs@2024-04-01)
* **Resource**: Microsoft.AzureSphere/catalogs
* **ApiVersion**: 2024-04-01
* **Input**: [ListDeviceGroupsRequest](#listdevicegroupsrequest)
* **Output**: [Azure.ResourceManager.ResourceListResult](#azureresourcemanagerresourcelistresult)

## Function listDeviceInsights (Microsoft.AzureSphere/catalogs@2024-04-01)
* **Resource**: Microsoft.AzureSphere/catalogs
* **ApiVersion**: 2024-04-01
* **Output**: [PagedDeviceInsight](#pageddeviceinsight)

## Function listDevices (Microsoft.AzureSphere/catalogs@2024-04-01)
* **Resource**: Microsoft.AzureSphere/catalogs
* **ApiVersion**: 2024-04-01
* **Output**: [Azure.ResourceManager.ResourceListResult2](#azureresourcemanagerresourcelistresult2)

## Function retrieveCertChain (Microsoft.AzureSphere/catalogs/certificates@2024-04-01)
* **Resource**: Microsoft.AzureSphere/catalogs/certificates
* **ApiVersion**: 2024-04-01
* **Output**: [CertificateChainResponse](#certificatechainresponse)

## Function retrieveProofOfPossessionNonce (Microsoft.AzureSphere/catalogs/certificates@2024-04-01)
* **Resource**: Microsoft.AzureSphere/catalogs/certificates
* **ApiVersion**: 2024-04-01
* **Input**: [ProofOfPossessionNonceRequest](#proofofpossessionnoncerequest)
* **Output**: [ProofOfPossessionNonceResponse](#proofofpossessionnonceresponse)

## Function uploadImage (Microsoft.AzureSphere/catalogs@2024-04-01)
* **Resource**: Microsoft.AzureSphere/catalogs
* **ApiVersion**: 2024-04-01
* **Input**: [Image](#image)
* **Output**: any

## Azure.ResourceManager.ResourceListResult
### Properties
* **nextLink**: string: The link to the next page of items
* **value**: [DeviceGroup](#devicegroup)[] (Required): The DeviceGroup items on this page

## Azure.ResourceManager.ResourceListResult2
### Properties
* **nextLink**: string: The link to the next page of items
* **value**: [Device](#device)[] (Required): The Device items on this page

## CatalogProperties
### Properties
* **provisioningState**: 'Accepted' | 'Canceled' | 'Deleting' | 'Failed' | 'Provisioning' | 'Succeeded' | 'Updating' | string (ReadOnly): The status of the last operation.
* **tenantId**: string (ReadOnly): The Azure Sphere tenant ID associated with the catalog.

## CertificateChainResponse
### Properties
* **certificateChain**: string (ReadOnly): The certificate chain.

## CertificateProperties
### Properties
* **certificate**: string (ReadOnly): The certificate as a UTF-8 encoded base 64 string.
* **expiryUtc**: string (ReadOnly): The certificate expiry date.
* **notBeforeUtc**: string (ReadOnly): The certificate not before date.
* **provisioningState**: 'Accepted' | 'Canceled' | 'Deleting' | 'Failed' | 'Provisioning' | 'Succeeded' | 'Updating' | string (ReadOnly): The status of the last operation.
* **status**: 'Active' | 'Expired' | 'Inactive' | 'Revoked' | string (ReadOnly): The certificate status.
* **subject**: string (ReadOnly): The certificate subject.
* **thumbprint**: string (ReadOnly): The certificate thumbprint.

## ClaimDevicesRequest
### Properties
* **deviceIdentifiers**: string[] (Required): Device identifiers of the devices to be claimed.

## CountDevicesResponse
### Properties
* **value**: int (Required): Number of children resources in parent resource.

## Deployment
### Properties
* **id**: string (ReadOnly): Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}
* **name**: string (Required, ReadOnly): Deployment name. Use .default for deployment creation and to get the current deployment for the associated device group.
* **properties**: [DeploymentProperties](#deploymentproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: string (ReadOnly): The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"

## DeploymentProperties
### Properties
* **deployedImages**: [Image](#image)[]: Images deployed
* **deploymentDateUtc**: string (ReadOnly): Deployment date UTC
* **deploymentId**: string: Deployment ID
* **provisioningState**: 'Accepted' | 'Canceled' | 'Deleting' | 'Failed' | 'Provisioning' | 'Succeeded' | 'Updating' | string (ReadOnly): The status of the last operation.

## Device
### Properties
* **id**: string (ReadOnly): Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}
* **name**: string {pattern: "^[a-zA-Z0-9-]{128}$"} (Required, ReadOnly): Device name
* **properties**: [DeviceProperties](#deviceproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: string (ReadOnly): The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"

## DeviceGroup
### Properties
* **id**: string (ReadOnly): Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}
* **name**: string {pattern: "^[A-Za-z0-9]{1,2}$|^[A-Za-z0-9][A-Za-z0-9\s]{1,48}[A-Za-z0-9]$|^\.default$|^\.unassigned$"} (Required, ReadOnly): Name of device group.
* **properties**: [DeviceGroupProperties](#devicegroupproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: string (ReadOnly): The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"

## DeviceGroupProperties
### Properties
* **allowCrashDumpsCollection**: 'Disabled' | 'Enabled' | string: Flag to define if the user allows for crash dump collection.
* **description**: string: Description of the device group.
* **hasDeployment**: bool (ReadOnly): Deployment status for the device group.
* **osFeedType**: 'Retail' | 'RetailEval' | string: Operating system feed type of the device group.
* **provisioningState**: 'Accepted' | 'Canceled' | 'Deleting' | 'Failed' | 'Provisioning' | 'Succeeded' | 'Updating' | string (ReadOnly): The status of the last operation.
* **regionalDataBoundary**: 'EU' | 'None' | string: Regional data boundary for the device group.
* **updatePolicy**: 'No3rdPartyAppUpdates' | 'UpdateAll' | string: Update policy of the device group.

## DeviceInsight
### Properties
* **description**: string (Required): Event description
* **deviceId**: string (Required): Device ID
* **endTimestampUtc**: string (Required): Event end timestamp
* **eventCategory**: string (Required): Event category
* **eventClass**: string (Required): Event class
* **eventCount**: int (Required): Event count
* **eventType**: string (Required): Event type
* **startTimestampUtc**: string (Required): Event start timestamp

## DeviceProperties
### Properties
* **chipSku**: string (ReadOnly): SKU of the chip
* **deviceId**: string: Device ID
* **lastAvailableOsVersion**: string (ReadOnly): OS version available for installation when update requested
* **lastInstalledOsVersion**: string (ReadOnly): OS version running on device when update requested
* **lastOsUpdateUtc**: string (ReadOnly): Time when update requested and new OS version available
* **lastUpdateRequestUtc**: string (ReadOnly): Time when update was last requested
* **provisioningState**: 'Accepted' | 'Canceled' | 'Deleting' | 'Failed' | 'Provisioning' | 'Succeeded' | 'Updating' | string (ReadOnly): The status of the last operation.

## GenerateCapabilityImageRequest
### Properties
* **capabilities**: ('ApplicationDevelopment' | 'FieldServicing' | string)[] (Required): List of capabilities to create

## Image
### Properties
* **id**: string (ReadOnly): Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}
* **name**: string (Required, ReadOnly): Image name. Use an image GUID for GA versions of the API.
* **properties**: [ImageProperties](#imageproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: string (ReadOnly): The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"

## ImageProperties
### Properties
* **componentId**: string (ReadOnly): The image component id.
* **description**: string (ReadOnly): The image description.
* **image**: string: Image as a UTF-8 encoded base 64 string on image create. This field contains the image URI on image reads.
* **imageId**: string: Image ID
* **imageName**: string (ReadOnly): Image name
* **imageType**: 'Applications' | 'BaseSystemUpdateManifest' | 'BootManifest' | 'CustomerBoardConfig' | 'CustomerUpdateManifest' | 'FirmwareUpdateManifest' | 'FwConfig' | 'InvalidImageType' | 'ManifestSet' | 'NormalWorldDtb' | 'NormalWorldKernel' | 'NormalWorldLoader' | 'Nwfs' | 'OneBl' | 'Other' | 'PlutonRuntime' | 'Policy' | 'RecoveryManifest' | 'RootFs' | 'SecurityMonitor' | 'Services' | 'TrustedKeystore' | 'UpdateCertStore' | 'WifiFirmware' | string (ReadOnly): The image type.
* **provisioningState**: 'Accepted' | 'Canceled' | 'Deleting' | 'Failed' | 'Provisioning' | 'Succeeded' | 'Updating' | string (ReadOnly): The status of the last operation.
* **regionalDataBoundary**: 'EU' | 'None' | string: Regional data boundary for an image
* **uri**: string (ReadOnly): Location the image

## ListDeviceGroupsRequest
### Properties
* **deviceGroupName**: string: Device Group name.

## PagedDeviceInsight
### Properties
* **nextLink**: string: The link to the next page of items
* **value**: [DeviceInsight](#deviceinsight)[] (Required): The DeviceInsight items on this page

## ProductProperties
### Properties
* **description**: string: Description of the product
* **provisioningState**: 'Accepted' | 'Canceled' | 'Deleting' | 'Failed' | 'Provisioning' | 'Succeeded' | 'Updating' | string (ReadOnly): The status of the last operation.

## ProofOfPossessionNonceRequest
### Properties
* **proofOfPossessionNonce**: string (Required): The proof of possession nonce

## ProofOfPossessionNonceResponse
### Properties
* **certificate**: string (ReadOnly): The certificate as a UTF-8 encoded base 64 string.
* **expiryUtc**: string (ReadOnly): The certificate expiry date.
* **notBeforeUtc**: string (ReadOnly): The certificate not before date.
* **provisioningState**: 'Accepted' | 'Canceled' | 'Deleting' | 'Failed' | 'Provisioning' | 'Succeeded' | 'Updating' | string (ReadOnly): The status of the last operation.
* **status**: 'Active' | 'Expired' | 'Inactive' | 'Revoked' | string (ReadOnly): The certificate status.
* **subject**: string (ReadOnly): The certificate subject.
* **thumbprint**: string (ReadOnly): The certificate thumbprint.

## Record
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceListResult
### Properties
* **nextLink**: string: The link to the next page of items
* **value**: [Deployment](#deployment)[] (Required): The Deployment items on this page

## SignedCapabilityImageResponse
### Properties
* **image**: string (ReadOnly): The signed device capability image as a UTF-8 encoded base 64 string.

## SystemData
### Properties
* **createdAt**: string: The timestamp of resource creation (UTC).
* **createdBy**: string: The identity that created the resource.
* **createdByType**: 'Application' | 'Key' | 'ManagedIdentity' | 'User' | string: The type of identity that created the resource.
* **lastModifiedAt**: string: The timestamp of resource last modification (UTC)
* **lastModifiedBy**: string: The identity that last modified the resource.
* **lastModifiedByType**: 'Application' | 'Key' | 'ManagedIdentity' | 'User' | string: The type of identity that last modified the resource.

