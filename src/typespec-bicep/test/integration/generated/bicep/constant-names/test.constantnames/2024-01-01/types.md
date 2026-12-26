# Test.ConstantNames @ 2024-01-01

## Resource Test.ConstantNames/apps@2024-01-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2024-01-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (Required): The geo-location where the resource lives
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [AppProperties](#appproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: 'Test.ConstantNames/apps' (ReadOnly, DeployTimeConstant): The resource type

## Resource Test.ConstantNames/apps/config@2024-01-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
* **Discriminator**: name

### Base Properties

### Test.ConstantNames/apps/config
#### Properties
* **apiVersion**: '2024-01-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **kind**: string
* **name**: 'appsettings' (Required, DeployTimeConstant): The resource name
* **properties**: [Record](#record)
* **type**: 'Test.ConstantNames/apps/config' (ReadOnly, DeployTimeConstant): The resource type

### Test.ConstantNames/apps/config
#### Properties
* **apiVersion**: '2024-01-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **kind**: string
* **name**: 'pushsettings' (Required, DeployTimeConstant): The resource name
* **properties**: [PushSettingsProperties](#pushsettingsproperties)
* **type**: 'Test.ConstantNames/apps/config' (ReadOnly, DeployTimeConstant): The resource type

### Test.ConstantNames/apps/config
#### Properties
* **apiVersion**: '2024-01-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: 'slotConfigNames' (Required, DeployTimeConstant): The resource name
* **properties**: [SlotNamesProperties](#slotnamesproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Test.ConstantNames/apps/config' (ReadOnly, DeployTimeConstant): The resource type

### Test.ConstantNames/apps/config
#### Properties
* **apiVersion**: '2024-01-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: 'web' (Required, DeployTimeConstant): The resource name
* **properties**: [WebConfigProperties](#webconfigproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Test.ConstantNames/apps/config' (ReadOnly, DeployTimeConstant): The resource type


## Resource Test.ConstantNames/apps/config/snapshots@2024-01-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2024-01-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [WebConfigProperties](#webconfigproperties) (ReadOnly): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Test.ConstantNames/apps/config/snapshots' (ReadOnly, DeployTimeConstant): The resource type

## Resource Test.ConstantNames/apps/extensions@2024-01-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
* **Discriminator**: name

### Base Properties

### Test.ConstantNames/apps/extensions
#### Properties
* **apiVersion**: '2024-01-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: 'onedeploy' (Required, DeployTimeConstant): The resource name
* **type**: 'Test.ConstantNames/apps/extensions' (ReadOnly, DeployTimeConstant): The resource type

### Test.ConstantNames/apps/extensions
#### Properties
* **apiVersion**: '2024-01-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **kind**: string (WriteOnly)
* **name**: 'PackageDeploy' (Required, DeployTimeConstant): The resource name
* **properties**: [PackageDeployRequestOrPackageDeployProperties](#packagedeployrequestorpackagedeployproperties)
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Test.ConstantNames/apps/extensions' (ReadOnly, DeployTimeConstant): The resource type


## Resource Test.ConstantNames/apps/migrations@2024-01-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2024-01-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: 'status' (Required, DeployTimeConstant): The resource name
* **properties**: [MigrationProperties](#migrationproperties) (ReadOnly): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Test.ConstantNames/apps/migrations' (ReadOnly, DeployTimeConstant): The resource type

## Resource Test.ConstantNames/apps/pools@2024-01-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2024-01-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [PoolProperties](#poolproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Test.ConstantNames/apps/pools' (ReadOnly, DeployTimeConstant): The resource type

## Resource Test.ConstantNames/apps/runtimes/jobs@2024-01-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2024-01-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [JobProperties](#jobproperties) (ReadOnly): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Test.ConstantNames/apps/runtimes/jobs' (ReadOnly, DeployTimeConstant): The resource type

## Resource Test.ConstantNames/apps/slots@2024-01-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2024-01-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (Required): The geo-location where the resource lives
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [AppProperties](#appproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: 'Test.ConstantNames/apps/slots' (ReadOnly, DeployTimeConstant): The resource type

## Resource Test.ConstantNames/apps/slots/config@2024-01-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
* **Discriminator**: name

### Base Properties

### Test.ConstantNames/apps/slots/config
#### Properties
* **apiVersion**: '2024-01-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **kind**: string
* **name**: 'appsettings' (Required, DeployTimeConstant): The resource name
* **properties**: [Record](#record)
* **type**: 'Test.ConstantNames/apps/slots/config' (ReadOnly, DeployTimeConstant): The resource type

### Test.ConstantNames/apps/slots/config
#### Properties
* **apiVersion**: '2024-01-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **kind**: string
* **name**: 'pushsettings' (Required, DeployTimeConstant): The resource name
* **properties**: [PushSettingsProperties](#pushsettingsproperties)
* **type**: 'Test.ConstantNames/apps/slots/config' (ReadOnly, DeployTimeConstant): The resource type

### Test.ConstantNames/apps/slots/config
#### Properties
* **apiVersion**: '2024-01-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: 'web' (Required, DeployTimeConstant): The resource name
* **properties**: [WebConfigProperties](#webconfigproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Test.ConstantNames/apps/slots/config' (ReadOnly, DeployTimeConstant): The resource type


## Function list (Test.ConstantNames/apps@2024-01-01)
* **Resource**: Test.ConstantNames/apps
* **ApiVersion**: 2024-01-01
* **Output**: [StringDictionary](#stringdictionary)

## Function list (Test.ConstantNames/apps/config@2024-01-01)
* **Resource**: Test.ConstantNames/apps/config
* **ApiVersion**: 2024-01-01
* **Output**: [StringDictionary](#stringdictionary)

## AppProperties
### Properties
* **value**: string

## JobProperties
### Properties
* **status**: string

## MigrationProperties
### Properties
* **state**: string

## PackageDeployRequestOrPackageDeployProperties
### Properties
* **deployer**: string (ReadOnly)
* **packageUri**: string (WriteOnly)

## PoolProperties
### Properties
* **size**: int

## PushSettingsProperties
### Properties
* **isPushEnabled**: bool (Required)

## Record
### Properties
### Additional Properties
* **Additional Properties Type**: string

## SlotNamesProperties
### Properties
* **appSettingNames**: string[]

## StringDictionary
### Properties
* **id**: string (ReadOnly)
* **kind**: string
* **name**: string (ReadOnly)
* **properties**: [Record](#record)
* **type**: string (ReadOnly)

## SystemData
### Properties
* **createdAt**: string: The timestamp of resource creation (UTC).
* **createdBy**: string: The identity that created the resource.
* **createdByType**: 'Application' | 'Key' | 'ManagedIdentity' | 'User' | string: The type of identity that created the resource.
* **lastModifiedAt**: string: The timestamp of resource last modification (UTC)
* **lastModifiedBy**: string: The identity that last modified the resource.
* **lastModifiedByType**: 'Application' | 'Key' | 'ManagedIdentity' | 'User' | string: The type of identity that last modified the resource.

## WebConfigProperties
### Properties
* **alwaysOn**: bool

