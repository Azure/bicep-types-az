# Test.Discovery @ 2024-01-01

## Resource Test.Discovery/locations/transfers@2024-01-01
* **Readable Scope(s)**: Subscription
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2024-01-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^[a-zA-Z0-9-]{3,24}$"} (Required, DeployTimeConstant): The resource name
* **properties**: [TransferProperties](#transferproperties) (ReadOnly): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Test.Discovery/locations/transfers' (ReadOnly, DeployTimeConstant): The resource type

## Resource Test.Discovery/scripts@2024-01-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
* **Discriminator**: kind

### Base Properties
* **apiVersion**: '2024-01-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (Required): The geo-location where the resource lives
* **name**: string (Required, DeployTimeConstant): The resource name
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: 'Test.Discovery/scripts' (ReadOnly, DeployTimeConstant): The resource type

### BashScript
#### Properties
* **kind**: 'Bash' (Required)
* **properties**: [BashScriptProperties](#bashscriptproperties) (Required)


## Resource Test.Discovery/stacks@2024-01-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2024-01-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^[a-zA-Z0-9-]{3,24}$"} (Required, DeployTimeConstant): The resource name
* **properties**: [StackProperties](#stackproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Test.Discovery/stacks' (ReadOnly, DeployTimeConstant): The resource type

## Resource Test.Discovery/vaults@2024-01-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2024-01-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (Required): The geo-location where the resource lives
* **name**: string {pattern: "^[a-zA-Z0-9-]{3,24}$"} (Required, DeployTimeConstant): The resource name
* **properties**: [VaultProperties](#vaultproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: 'Test.Discovery/vaults' (ReadOnly, DeployTimeConstant): The resource type

## Resource Test.Discovery/vaults/credentials@2024-01-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
* **Discriminator**: name

### Base Properties

### Test.Discovery/vaults/credentials
#### Properties
* **apiVersion**: '2024-01-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: 'key' (Required, DeployTimeConstant): The resource name
* **properties**: [KeyCredentialProperties](#keycredentialproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Test.Discovery/vaults/credentials' (ReadOnly, DeployTimeConstant): The resource type

### Test.Discovery/vaults/credentials
#### Properties
* **apiVersion**: '2024-01-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: 'password' (Required, DeployTimeConstant): The resource name
* **properties**: [PasswordCredentialProperties](#passwordcredentialproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Test.Discovery/vaults/credentials' (ReadOnly, DeployTimeConstant): The resource type


## Resource Test.Discovery/vaults/privateEndpointConnections@2024-01-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2024-01-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [PrivateEndpointConnectionProperties](#privateendpointconnectionproperties): The private endpoint connection properties
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Test.Discovery/vaults/privateEndpointConnections' (ReadOnly, DeployTimeConstant): The resource type

## Resource Test.Discovery/vaults/settings@2024-01-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2024-01-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: 'vaultSettings' (Required, DeployTimeConstant): The resource name
* **properties**: [VaultSettingsProperties](#vaultsettingsproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Test.Discovery/vaults/settings' (ReadOnly, DeployTimeConstant): The resource type

## Resource Test.Discovery/widgets@2024-01-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2024-01-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (Required): The geo-location where the resource lives
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [WidgetProperties](#widgetproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: 'Test.Discovery/widgets' (ReadOnly, DeployTimeConstant): The resource type

## Function approve (Test.Discovery/locations/transfers@2024-01-01)
* **Resource**: Test.Discovery/locations/transfers
* **ApiVersion**: 2024-01-01
* **Input**: [ApproveRequest](#approverequest)
* **Output**: [Transfer](#transfer)

## Function calculateHash (Test.Discovery@2024-01-01)
* **Resource**: Test.Discovery
* **ApiVersion**: 2024-01-01
* **Input**: any
* **Output**: [HashResult](#hashresult)

## Function checkName (Test.Discovery@2024-01-01)
* **Resource**: Test.Discovery
* **ApiVersion**: 2024-01-01
* **Input**: [ApproveRequest](#approverequest)
* **Output**: [ApproveRequest](#approverequest)

## Function refresh (Test.Discovery/widgets@2024-01-01)
* **Resource**: Test.Discovery/widgets
* **ApiVersion**: 2024-01-01
* **Output**: any

## ApproveRequest
### Properties
* **comment**: string

## BashScriptProperties
### Properties
* **command**: string
* **password**: string {sensitive}

## HashResult
### Properties
* **hash**: string

## KeyCredentialProperties
### Properties
* **keyValue**: string

## PasswordCredentialProperties
### Properties
* **password**: string

## PrivateEndpoint
### Properties
* **id**: string (ReadOnly): The resource identifier of the private endpoint

## PrivateEndpointConnectionProperties
### Properties
* **privateEndpoint**: [PrivateEndpoint](#privateendpoint): The private endpoint resource.
* **privateLinkServiceConnectionState**: [PrivateLinkServiceConnectionState](#privatelinkserviceconnectionstate) (Required): A collection of information about the state of the connection between service consumer and provider.
* **provisioningState**: 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | string (ReadOnly): The provisioning state of the private endpoint connection resource.

## PrivateLinkServiceConnectionState
### Properties
* **actionsRequired**: string: A message indicating if changes on the service provider require any updates on the consumer.
* **description**: string: The reason for approval/rejection of the connection.
* **status**: 'Approved' | 'Pending' | 'Rejected' | string: Indicates whether the connection has been Approved/Rejected/Removed by the owner of the service.

## Record
### Properties
### Additional Properties
* **Additional Properties Type**: string

## StackProperties
### Properties
* **value**: string

## SystemData
### Properties
* **createdAt**: string: The timestamp of resource creation (UTC).
* **createdBy**: string: The identity that created the resource.
* **createdByType**: 'Application' | 'Key' | 'ManagedIdentity' | 'User' | string: The type of identity that created the resource.
* **lastModifiedAt**: string: The timestamp of resource last modification (UTC)
* **lastModifiedBy**: string: The identity that last modified the resource.
* **lastModifiedByType**: 'Application' | 'Key' | 'ManagedIdentity' | 'User' | string: The type of identity that last modified the resource.

## Transfer
### Properties
* **id**: string (ReadOnly): Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}
* **name**: string {pattern: "^[a-zA-Z0-9-]{3,24}$"} (Required, ReadOnly): The name of the Transfer
* **properties**: [TransferProperties](#transferproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: string (ReadOnly): The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"

## TransferProperties
### Properties
* **amount**: int

## VaultProperties
### Properties
* **value**: string

## VaultSettingsProperties
### Properties
* **setting**: string

## WidgetProperties
### Properties
* **size**: int

