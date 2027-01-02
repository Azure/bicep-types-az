# Test.ResourceRoutes @ 2024-01-01

## Resource Test.ResourceRoutes/hubs@2024-01-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2024-01-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (Required): The geo-location where the resource lives
* **name**: string {pattern: "^[a-zA-Z0-9-]{3,24}$"} (Required, DeployTimeConstant): The resource name
* **properties**: [HubProperties](#hubproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: 'Test.ResourceRoutes/hubs' (ReadOnly, DeployTimeConstant): The resource type

## Resource Test.ResourceRoutes/hubs/A@2024-01-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2024-01-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [RecordSetProperties](#recordsetproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Test.ResourceRoutes/hubs/A' (ReadOnly, DeployTimeConstant): The resource type

## Resource Test.ResourceRoutes/hubs/certificates@2024-01-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2024-01-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^[a-zA-Z0-9-]{3,24}$"} (Required, DeployTimeConstant): The resource name
* **properties**: [CertificateProperties](#certificateproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Test.ResourceRoutes/hubs/certificates' (ReadOnly, DeployTimeConstant): The resource type

## Resource Test.ResourceRoutes/hubs/certificates/versions@2024-01-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2024-01-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^[a-f0-9]{32}$"} (Required, DeployTimeConstant): The resource name
* **properties**: [CertificateProperties](#certificateproperties) (ReadOnly): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Test.ResourceRoutes/hubs/certificates/versions' (ReadOnly, DeployTimeConstant): The resource type

## Resource Test.ResourceRoutes/hubs/connections@2024-01-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2024-01-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [ConnectionProperties](#connectionproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Test.ResourceRoutes/hubs/connections' (ReadOnly, DeployTimeConstant): The resource type

## Resource Test.ResourceRoutes/hubs/gadgets@2024-01-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2024-01-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [GadgetProperties](#gadgetproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Test.ResourceRoutes/hubs/gadgets' (ReadOnly, DeployTimeConstant): The resource type

## Resource Test.ResourceRoutes/hubs/mirrors/gadgets@2024-01-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2024-01-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [GadgetProjectionProperties](#gadgetprojectionproperties) (ReadOnly): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Test.ResourceRoutes/hubs/mirrors/gadgets' (ReadOnly, DeployTimeConstant): The resource type

## Resource Test.ResourceRoutes/hubs/perimeterConfigurations@2024-01-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2024-01-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [ConnectionProperties](#connectionproperties) (ReadOnly): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Test.ResourceRoutes/hubs/perimeterConfigurations' (ReadOnly, DeployTimeConstant): The resource type

## Resource Test.ResourceRoutes/hubs/policies@2024-01-01
* **Readable Scope(s)**: None
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2024-01-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: 'add' | 'remove' | string (Required, DeployTimeConstant): The resource name
* **properties**: [PolicyProperties](#policyproperties) (Required)
* **type**: 'Test.ResourceRoutes/hubs/policies' (ReadOnly, DeployTimeConstant): The resource type

## Resource Test.ResourceRoutes/hubs/TXT@2024-01-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2024-01-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [RecordSetProperties](#recordsetproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Test.ResourceRoutes/hubs/TXT' (ReadOnly, DeployTimeConstant): The resource type

## Resource Test.ResourceRoutes/locations/versions@2024-01-01
* **Readable Scope(s)**: Tenant, Subscription
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2024-01-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [ExtensionVersionPropertiesV2](#extensionversionpropertiesv2) (ReadOnly): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Test.ResourceRoutes/locations/versions' (ReadOnly, DeployTimeConstant): The resource type

## Resource Test.ResourceRoutes/policyOwners@2024-01-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2024-01-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (Required): The geo-location where the resource lives
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [ActionPayload](#actionpayload): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: 'Test.ResourceRoutes/policyOwners' (ReadOnly, DeployTimeConstant): The resource type

## Resource Test.ResourceRoutes/policyOwners/policies@2024-01-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2024-01-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [ActionPayload](#actionpayload): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Test.ResourceRoutes/policyOwners/policies' (ReadOnly, DeployTimeConstant): The resource type

## Resource Test.ResourceRoutes/spokes/connections@2024-01-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2024-01-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [ConnectionProperties](#connectionproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Test.ResourceRoutes/spokes/connections' (ReadOnly, DeployTimeConstant): The resource type

## Resource Test.ResourceRoutes/spokes/perimeterConfigurations@2024-01-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2024-01-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [ConnectionProperties](#connectionproperties) (ReadOnly): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Test.ResourceRoutes/spokes/perimeterConfigurations' (ReadOnly, DeployTimeConstant): The resource type

## Function exportData (Test.ResourceRoutes/hubs@2024-01-01)
* **Resource**: Test.ResourceRoutes/hubs
* **ApiVersion**: 2024-01-01
* **Input**: [ActionPayload](#actionpayload)
* **Output**: [ActionPayload](#actionpayload)

## Function listKeys (Test.ResourceRoutes/hubs/hubKeys@2024-01-01)
* **Resource**: Test.ResourceRoutes/hubs/hubKeys
* **ApiVersion**: 2024-01-01
* **Output**: [ActionPayload](#actionpayload)

## Function reconcile (Test.ResourceRoutes/hubs/perimeterConfigurations@2024-01-01)
* **Resource**: Test.ResourceRoutes/hubs/perimeterConfigurations
* **ApiVersion**: 2024-01-01
* **Output**: [PerimeterConfiguration](#perimeterconfiguration)

## Function reconcile (Test.ResourceRoutes/spokes/perimeterConfigurations@2024-01-01)
* **Resource**: Test.ResourceRoutes/spokes/perimeterConfigurations
* **ApiVersion**: 2024-01-01
* **Output**: [PerimeterConfiguration](#perimeterconfiguration)

## Function restore (Test.ResourceRoutes/hubs/mirrors/gadgets@2024-01-01)
* **Resource**: Test.ResourceRoutes/hubs/mirrors/gadgets
* **ApiVersion**: 2024-01-01
* **Input**: [ActionPayload](#actionpayload)
* **Output**: [ActionPayload](#actionpayload)

## Function testAll (Test.ResourceRoutes/hubs@2024-01-01)
* **Resource**: Test.ResourceRoutes/hubs
* **ApiVersion**: 2024-01-01
* **Input**: [ActionPayload](#actionpayload)
* **Output**: [ActionPayload](#actionpayload)

## Function testAll (Test.ResourceRoutes/hubs/routing@2024-01-01)
* **Resource**: Test.ResourceRoutes/hubs/routing
* **ApiVersion**: 2024-01-01
* **Input**: [ActionPayload](#actionpayload)
* **Output**: [ActionPayload](#actionpayload)

## Function validate (Test.ResourceRoutes/hubs@2024-01-01)
* **Resource**: Test.ResourceRoutes/hubs
* **ApiVersion**: 2024-01-01
* **Input**: [ActionPayload](#actionpayload)
* **Output**: [ActionPayload](#actionpayload)

## Function validateHub (Test.ResourceRoutes@2024-01-01)
* **Resource**: Test.ResourceRoutes
* **ApiVersion**: 2024-01-01
* **Input**: [Hub](#hub)
* **Output**: [Hub](#hub)

## ActionPayload
### Properties
* **value**: string

## CertificateProperties
### Properties
* **thumbprint**: string

## ConnectionProperties
### Properties
* **status**: string

## ExtensionVersionPropertiesV2
### Properties
* **architecture**: string (ReadOnly)
* **version**: string (ReadOnly)

## GadgetProjectionProperties
### Properties
* **displayName**: string

## GadgetProperties
### Properties
* **displayName**: string
* **secretValue**: string {sensitive} (WriteOnly)

## Hub
### Properties
* **id**: string (ReadOnly): Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}
* **location**: string (Required): The geo-location where the resource lives
* **name**: string (ReadOnly): The name of the resource
* **properties**: [HubProperties](#hubproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: string (ReadOnly): The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"

## HubProperties
### Properties
* **description**: string

## PerimeterConfiguration
### Properties
* **id**: string (ReadOnly): Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}
* **name**: string (ReadOnly): The name of the resource
* **properties**: [ConnectionProperties](#connectionproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: string (ReadOnly): The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"

## PolicyProperties
### Properties
* **objectId**: string (Required)

## Record
### Properties
### Additional Properties
* **Additional Properties Type**: string

## RecordSetProperties
### Properties
* **fqdn**: string (ReadOnly)
* **ttl**: int

## SystemData
### Properties
* **createdAt**: string: The timestamp of resource creation (UTC).
* **createdBy**: string: The identity that created the resource.
* **createdByType**: 'Application' | 'Key' | 'ManagedIdentity' | 'User' | string: The type of identity that created the resource.
* **lastModifiedAt**: string: The timestamp of resource last modification (UTC)
* **lastModifiedBy**: string: The identity that last modified the resource.
* **lastModifiedByType**: 'Application' | 'Key' | 'ManagedIdentity' | 'User' | string: The type of identity that last modified the resource.

