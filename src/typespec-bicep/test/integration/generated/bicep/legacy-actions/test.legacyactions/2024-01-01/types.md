# Test.LegacyActions @ 2024-01-01

## Resource Test.LegacyActions/clusters@2024-01-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2024-01-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (Required): The geo-location where the resource lives
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [ClusterProperties](#clusterproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: 'Test.LegacyActions/clusters' (ReadOnly, DeployTimeConstant): The resource type

## Resource Test.LegacyActions/clusters/perimeterConfigurations@2024-01-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2024-01-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [PerimeterConfigurationProperties](#perimeterconfigurationproperties) (ReadOnly): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Test.LegacyActions/clusters/perimeterConfigurations' (ReadOnly, DeployTimeConstant): The resource type

## Resource Test.LegacyActions/labs@2024-01-01
* **Readable Scope(s)**: Extension
* **Writable Scope(s)**: Extension
### Properties
* **apiVersion**: '2024-01-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [LabProperties](#labproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Test.LegacyActions/labs' (ReadOnly, DeployTimeConstant): The resource type

## Function generateCode (Test.LegacyActions/labs@2024-01-01)
* **Resource**: Test.LegacyActions/labs
* **ApiVersion**: 2024-01-01
* **Input**: [ActionRequest](#actionrequest)
* **Output**: [ActionResponse](#actionresponse)

## Function getOrganizationKey (Test.LegacyActions@2024-01-01)
* **Resource**: Test.LegacyActions
* **ApiVersion**: 2024-01-01
* **Input**: [ActionRequest](#actionrequest)
* **Output**: [ActionResponse](#actionresponse)

## Function reconcile (Test.LegacyActions/clusters/perimeterConfigurations@2024-01-01)
* **Resource**: Test.LegacyActions/clusters/perimeterConfigurations
* **ApiVersion**: 2024-01-01
* **Output**: any

## Function redeemCode (Test.LegacyActions@2024-01-01)
* **Resource**: Test.LegacyActions
* **ApiVersion**: 2024-01-01
* **Input**: [ActionRequest](#actionrequest)
* **Output**: [ActionResponse](#actionresponse)

## Function resize (Test.LegacyActions/clusters/roles@2024-01-01)
* **Resource**: Test.LegacyActions/clusters/roles
* **ApiVersion**: 2024-01-01
* **Input**: [ActionRequest](#actionrequest)
* **Output**: any

## Function restore (Test.LegacyActions/clusters@2024-01-01)
* **Resource**: Test.LegacyActions/clusters
* **ApiVersion**: 2024-01-01
* **Input**: [ActionRequest](#actionrequest)
* **Output**: [ActionResponse](#actionresponse)

## ActionRequest
### Properties
* **value**: string

## ActionResponse
### Properties
* **result**: string

## ClusterProperties
### Properties
* **value**: string

## LabProperties
### Properties
* **displayName**: string

## PerimeterConfigurationProperties
### Properties
* **state**: string (ReadOnly)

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

