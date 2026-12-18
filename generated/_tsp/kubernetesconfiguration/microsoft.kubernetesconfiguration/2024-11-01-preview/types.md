# Microsoft.KubernetesConfiguration @ 2024-11-01-preview

## Resource Microsoft.KubernetesConfiguration/extensionTypes@2024-11-01-preview
* **Readable Scope(s)**: Extension
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2024-11-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^[a-zA-Z][a-zA-Z0-9-_]*$"} (Required, DeployTimeConstant): The resource name
* **properties**: [ExtensionTypeProperties](#extensiontypeproperties) (ReadOnly)
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.KubernetesConfiguration/extensionTypes' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.KubernetesConfiguration/extensionTypes/versions@2024-11-01-preview
* **Readable Scope(s)**: Extension
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2024-11-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [ExtensionTypeVersionForReleaseTrainProperties](#extensiontypeversionforreleasetrainproperties) (ReadOnly)
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.KubernetesConfiguration/extensionTypes/versions' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.KubernetesConfiguration/locations/extensionTypes@2024-11-01-preview
* **Readable Scope(s)**: Subscription
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2024-11-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^[a-zA-Z][a-zA-Z0-9-_]*$"} (Required, DeployTimeConstant): The resource name
* **properties**: [ExtensionTypeProperties](#extensiontypeproperties) (ReadOnly)
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.KubernetesConfiguration/locations/extensionTypes' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.KubernetesConfiguration/locations/extensionTypes/versions@2024-11-01-preview
* **Readable Scope(s)**: Subscription
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2024-11-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [ExtensionTypeVersionForReleaseTrainProperties](#extensiontypeversionforreleasetrainproperties) (ReadOnly)
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.KubernetesConfiguration/locations/extensionTypes/versions' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.KubernetesConfiguration/privateLinkScopes@2024-11-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2024-11-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (Required): The geo-location where the resource lives
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [KubernetesConfigurationPrivateLinkScopeProperties](#kubernetesconfigurationprivatelinkscopeproperties): Properties that define a Azure Arc PrivateLinkScope resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: 'Microsoft.KubernetesConfiguration/privateLinkScopes' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.KubernetesConfiguration/privateLinkScopes/privateEndpointConnections@2024-11-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2024-11-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [PrivateEndpointConnectionProperties](#privateendpointconnectionproperties): Resource properties.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.KubernetesConfiguration/privateLinkScopes/privateEndpointConnections' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.KubernetesConfiguration/privateLinkScopes/privateLinkResources@2024-11-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2024-11-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [PrivateLinkResourceProperties](#privatelinkresourceproperties) (ReadOnly): Resource properties.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.KubernetesConfiguration/privateLinkScopes/privateLinkResources' (ReadOnly, DeployTimeConstant): The resource type

## ClusterScopeSettings
### Properties
* **id**: string (ReadOnly): Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}
* **name**: string (ReadOnly): The name of the resource
* **properties**: [ClusterScopeSettingsProperties](#clusterscopesettingsproperties): Extension scope settings
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: string (ReadOnly): The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"

## ClusterScopeSettingsProperties
### Properties
* **allowMultipleInstances**: bool: Describes if multiple instances of the extension are allowed
* **defaultReleaseNamespace**: string: Default extension release namespace

## ExtensionTypeProperties
### Properties
* **description**: string: Description of the extension type
* **isManagedIdentityRequired**: bool: Should an identity for this cluster resource be created
* **isSystemExtension**: bool: Is this Extension Type a system extension.
* **planInfo**: [ExtensionTypePropertiesPlanInfo](#extensiontypepropertiesplaninfo): Plan information only for the Marketplace Extension Type.
* **publisher**: string: Name of the publisher for the Extension Type
* **supportedClusterTypes**: string[]: Cluster Types supported for this Extension Type.
* **supportedScopes**: [ExtensionTypePropertiesSupportedScopes](#extensiontypepropertiessupportedscopes): Supported Kubernetes Scopes for this Extension Type.

## ExtensionTypePropertiesPlanInfo
### Properties
* **offerId**: string: Offer or Product ID of the Marketplace Extension Type.
* **planId**: string: Plan ID of the Marketplace Extension Type.
* **publisherId**: string: Publisher ID of the Marketplace Extension Type.

## ExtensionTypePropertiesSupportedScopes
### Properties
* **clusterScopeSettings**: [ClusterScopeSettings](#clusterscopesettings): Extension scope settings
* **defaultScope**: string: The default scope of the extension type. This scope will be used if the user does not provide a scope while creating an extension.

## ExtensionTypeVersionForReleaseTrainProperties
### Properties
* **supportedClusterTypes**: string[]: A list of supported cluster types for this version of the Extension Type
* **unsupportedKubernetesVersions**: [ExtensionTypeVersionForReleaseTrainPropertiesUnsupportedKubernetesVersions](#extensiontypeversionforreleasetrainpropertiesunsupportedkubernetesversions): The list of supported Kubernetes cluster versions for this extension type
* **version**: string: The version number for the extension type

## ExtensionTypeVersionForReleaseTrainPropertiesUnsupportedKubernetesVersions
### Properties
* **appliances**: [ExtensionTypeVersionUnsupportedKubernetesMatrixItem](#extensiontypeversionunsupportedkubernetesmatrixitem)[]
* **connectedCluster**: [ExtensionTypeVersionUnsupportedKubernetesMatrixItem](#extensiontypeversionunsupportedkubernetesmatrixitem)[]
* **managedCluster**: [ExtensionTypeVersionUnsupportedKubernetesMatrixItem](#extensiontypeversionunsupportedkubernetesmatrixitem)[]
* **provisionedCluster**: [ExtensionTypeVersionUnsupportedKubernetesMatrixItem](#extensiontypeversionunsupportedkubernetesmatrixitem)[]

## ExtensionTypeVersionUnsupportedKubernetesMatrixItem
### Properties
* **distributions**: string[]: The list of Kubernetes Cluster Distribution Names not supported
* **unsupportedVersions**: string[]: The list of Kubernetes Versions not supported by the list of Kubernetes Cluster Distribution names in this object

## KubernetesConfigurationPrivateLinkScopeProperties
### Properties
* **clusterResourceId**: string (Required): Managed Cluster ARM ID for the private link scope  (Required)
* **privateEndpointConnections**: [PrivateEndpointConnection](#privateendpointconnection)[] (ReadOnly): The collection of associated Private Endpoint Connections.
* **privateLinkScopeId**: string (ReadOnly): The Guid id of the private link scope.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): Current state of this PrivateLinkScope: whether or not is has been provisioned within the resource group it is defined. Users cannot change this value but are able to read from it. Values will include Provisioning ,Succeeded, Canceled and Failed.
* **publicNetworkAccess**: 'Disabled' | 'Enabled' | string: Indicates whether machines associated with the private link scope can also use public Azure Arc service endpoints.

## PrivateEndpoint
### Properties
* **id**: string (ReadOnly): The resource identifier of the private endpoint

## PrivateEndpointConnection
### Properties
* **id**: string (ReadOnly): Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}
* **name**: string (ReadOnly): The name of the resource
* **properties**: [PrivateEndpointConnectionProperties](#privateendpointconnectionproperties): Resource properties.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: string (ReadOnly): The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"

## PrivateEndpointConnectionProperties
### Properties
* **privateEndpoint**: [PrivateEndpoint](#privateendpoint): The private endpoint resource.
* **privateLinkServiceConnectionState**: [PrivateLinkServiceConnectionState](#privatelinkserviceconnectionstate) (Required): A collection of information about the state of the connection between service consumer and provider.
* **provisioningState**: 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | string (ReadOnly): The provisioning state of the private endpoint connection resource.

## PrivateLinkResourceProperties
### Properties
* **groupId**: string (ReadOnly): The private link resource group id.
* **requiredMembers**: string[] (ReadOnly): The private link resource required member names.
* **requiredZoneNames**: string[]: The private link resource private link DNS zone name.

## PrivateLinkServiceConnectionState
### Properties
* **actionsRequired**: string: A message indicating if changes on the service provider require any updates on the consumer.
* **description**: string: The reason for approval/rejection of the connection.
* **status**: 'Approved' | 'Pending' | 'Rejected' | string: Indicates whether the connection has been Approved/Rejected/Removed by the owner of the service.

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

## SystemData
### Properties
* **createdAt**: string: The timestamp of resource creation (UTC).
* **createdBy**: string: The identity that created the resource.
* **createdByType**: 'Application' | 'Key' | 'ManagedIdentity' | 'User' | string: The type of identity that created the resource.
* **lastModifiedAt**: string: The timestamp of resource last modification (UTC)
* **lastModifiedBy**: string: The identity that last modified the resource.
* **lastModifiedByType**: 'Application' | 'Key' | 'ManagedIdentity' | 'User' | string: The type of identity that last modified the resource.

