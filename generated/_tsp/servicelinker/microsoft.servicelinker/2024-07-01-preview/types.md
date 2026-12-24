# Microsoft.ServiceLinker @ 2024-07-01-preview

## Resource Microsoft.ServiceLinker/dryruns@2024-07-01-preview
* **Readable Scope(s)**: Tenant, ManagementGroup, Subscription, ResourceGroup, Extension
* **Writable Scope(s)**: Tenant, ManagementGroup, Subscription, ResourceGroup, Extension
### Properties
* **apiVersion**: '2024-07-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [DryrunProperties](#dryrunproperties): The properties of the dryrun job.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.ServiceLinker/dryruns' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.ServiceLinker/linkers@2024-07-01-preview
* **Readable Scope(s)**: Tenant, ManagementGroup, Subscription, ResourceGroup, Extension
* **Writable Scope(s)**: Tenant, ManagementGroup, Subscription, ResourceGroup, Extension
### Properties
* **apiVersion**: '2024-07-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [LinkerProperties](#linkerproperties) (Required): The properties of the Linker.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.ServiceLinker/linkers' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.ServiceLinker/locations/connectors@2024-07-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2024-07-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [LinkerProperties](#linkerproperties) (Required): The properties of the Linker.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.ServiceLinker/locations/connectors' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.ServiceLinker/locations/dryruns@2024-07-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2024-07-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [DryrunProperties](#dryrunproperties): The properties of the dryrun job.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.ServiceLinker/locations/dryruns' (ReadOnly, DeployTimeConstant): The resource type

## Function generateConfigurations (Microsoft.ServiceLinker/linkers@2024-07-01-preview)
* **Resource**: Microsoft.ServiceLinker/linkers
* **ApiVersion**: 2024-07-01-preview
* **Input**: [ConfigurationInfo](#configurationinfo)
* **Output**: [ConfigurationResult](#configurationresult)

## Function generateConfigurations (Microsoft.ServiceLinker/locations/connectors@2024-07-01-preview)
* **Resource**: Microsoft.ServiceLinker/locations/connectors
* **ApiVersion**: 2024-07-01-preview
* **Input**: [ConfigurationInfo](#configurationinfo)
* **Output**: [ConfigurationResult](#configurationresult)

## Function listConfigurations (Microsoft.ServiceLinker/linkers@2024-07-01-preview)
* **Resource**: Microsoft.ServiceLinker/linkers
* **ApiVersion**: 2024-07-01-preview
* **Output**: [ConfigurationResult](#configurationresult)

## Function validate (Microsoft.ServiceLinker/locations/connectors@2024-07-01-preview)
* **Resource**: Microsoft.ServiceLinker/locations/connectors
* **ApiVersion**: 2024-07-01-preview
* **Output**: [ValidateOperationResult](#validateoperationresult)

## Function validateLinker (Microsoft.ServiceLinker/linkers@2024-07-01-preview)
* **Resource**: Microsoft.ServiceLinker/linkers
* **ApiVersion**: 2024-07-01-preview
* **Output**: [ValidateOperationResult](#validateoperationresult)

## AuthInfoBase
* **Discriminator**: authType

### Base Properties
* **authMode**: 'optInAllAuth' | 'optOutAllAuth' | string: Optional. Indicates how to configure authentication. If optInAllAuth, service linker configures authentication such as enabling identity on source resource and granting RBAC roles. If optOutAllAuth, opt out authentication setup. Default is optInAllAuth.

### AccessKeyInfoBase
#### Properties
* **authType**: 'accessKey' (Required): The authentication type.
* **permissions**: ('Listen' | 'Manage' | 'Read' | 'Send' | 'Write' | string)[]: Permissions of the accessKey. `Read` and `Write` are for Azure Cosmos DB and Azure App Configuration, `Listen`, `Send` and `Manage` are for Azure Event Hub and Azure Service Bus.

### EasyAuthMicrosoftEntraIDAuthInfo
#### Properties
* **authType**: 'easyAuthMicrosoftEntraID' (Required): The authentication type.
* **clientId**: string: Application clientId for EasyAuth Microsoft Entra ID.
* **deleteOrUpdateBehavior**: 'Default' | 'ForcedCleanup' | string: Indicates whether to clean up previous operation when Linker is updating or deleting
* **secret**: string {sensitive}: Application Secret for EasyAuth Microsoft Entra ID.

### SecretAuthInfo
#### Properties
* **authType**: 'secret' (Required): The authentication type.
* **name**: null | string: Username or account name for secret auth.
* **secretInfo**: [SecretInfoBase](#secretinfobase) | null: Password or key vault secret for secret auth.

### ServicePrincipalCertificateAuthInfo
#### Properties
* **authType**: 'servicePrincipalCertificate' (Required): The authentication type.
* **certificate**: string {sensitive} (Required): ServicePrincipal certificate for servicePrincipal auth.
* **clientId**: string (Required): Application clientId for servicePrincipal auth.
* **deleteOrUpdateBehavior**: 'Default' | 'ForcedCleanup' | string: Indicates whether to clean up previous operation when Linker is updating or deleting
* **principalId**: string (Required): Principal Id for servicePrincipal auth.
* **roles**: string[]: Optional, this value specifies the Azure roles to be assigned. Automatically

### ServicePrincipalSecretAuthInfo
#### Properties
* **authType**: 'servicePrincipalSecret' (Required): The authentication type.
* **clientId**: string (Required): ServicePrincipal application clientId for servicePrincipal auth.
* **deleteOrUpdateBehavior**: 'Default' | 'ForcedCleanup' | string: Indicates whether to clean up previous operation when Linker is updating or deleting
* **principalId**: string (Required): Principal Id for servicePrincipal auth.
* **roles**: string[]: Optional, this value specifies the Azure roles to be assigned. Automatically
* **secret**: string {sensitive} (Required): Secret for servicePrincipal auth.
* **userName**: null | string: Username created in the database which is mapped to a user in AAD.

### SystemAssignedIdentityAuthInfo
#### Properties
* **authType**: 'systemAssignedIdentity' (Required): The authentication type.
* **deleteOrUpdateBehavior**: 'Default' | 'ForcedCleanup' | string: Indicates whether to clean up previous operation when Linker is updating or deleting
* **roles**: string[]: Optional, this value specifies the Azure role to be assigned
* **userName**: null | string: Username created in the database which is mapped to a user in AAD.

### UserAccountAuthInfo
#### Properties
* **authType**: 'userAccount' (Required): The authentication type.
* **deleteOrUpdateBehavior**: 'Default' | 'ForcedCleanup' | string: Indicates whether to clean up previous operation when Linker is updating or deleting
* **principalId**: string: Principal Id for user account.
* **roles**: string[]: Optional, this value specifies the Azure roles to be assigned. Automatically
* **userName**: null | string: Username created in the database which is mapped to a user in AAD.

### UserAssignedIdentityAuthInfo
#### Properties
* **authType**: 'userAssignedIdentity' (Required): The authentication type.
* **clientId**: string: Client Id for userAssignedIdentity.
* **deleteOrUpdateBehavior**: 'Default' | 'ForcedCleanup' | string: Indicates whether to clean up previous operation when Linker is updating or deleting
* **roles**: string[]: Optional, this value specifies the Azure role to be assigned
* **subscriptionId**: string: Subscription id for userAssignedIdentity.
* **userName**: null | string: Username created in the database which is mapped to a user in AAD.


## ConfigurationInfo
### Properties
* **action**: 'enable' | 'optOut' | string: Indicates how to apply the connector operations, such as opt out network configuration, opt in configuration.
* **additionalConfigurations**: [Record](#record): A dictionary of additional configurations to be added. Service will auto generate a set of basic configurations and this property is to full fill more customized configurations
* **additionalConnectionStringProperties**: [Record](#record): A dictionary of additional properties to be added in the end of connection string.
* **configurationStore**: [ConfigurationStore](#configurationstore) | null: An option to store configuration into different place
* **customizedKeys**: [Record](#record): Optional. A dictionary of default key name and customized key name mapping. If not specified, default key name will be used for generate configurations
* **daprProperties**: [DaprProperties](#daprproperties): Indicates some additional properties for dapr client type
* **deleteOrUpdateBehavior**: 'Default' | 'ForcedCleanup' | string: Indicates whether to clean up previous operation when Linker is updating or deleting

## ConfigurationResult
### Properties
* **configurations**: [SourceConfiguration](#sourceconfiguration)[]: The configuration properties for source resource.

## DaprMetadata
### Properties
* **description**: string: The description of the metadata, returned from configuration api
* **name**: string: Metadata property name.
* **required**: 'false' | 'true' | string: The value indicating whether the metadata is required or not
* **secretRef**: string: The secret name where dapr could get value
* **value**: string: Metadata property value.

## DaprProperties
### Properties
* **bindingComponentDirection**: 'input' | 'output' | string | null (ReadOnly): The direction supported by the dapr binding component
* **componentType**: null | string: The dapr component type
* **metadata**: [DaprMetadata](#daprmetadata)[]: Additional dapr metadata
* **runtimeVersion**: null | string (ReadOnly): The runtime version supported by the properties
* **scopes**: string[]: The dapr component scopes
* **secretStoreComponent**: null | string: The name of a secret store dapr to retrieve secret
* **version**: null | string: The dapr component version

## DryrunOperationPreview
### Properties
* **action**: string: The action defined by RBAC, refer https://docs.microsoft.com/azure/role-based-access-control/role-definitions#actions-format
* **description**: string: The description of the operation
* **name**: string: The operation name
* **operationType**: 'configAuth' | 'configConnection' | 'configNetwork' | string: The operation type
* **scope**: string: The scope of the operation, refer https://docs.microsoft.com/azure/role-based-access-control/scope-overview

## DryrunParameters
* **Discriminator**: actionName

### Base Properties

### CreateOrUpdateDryrunParameters
#### Properties
* **actionName**: 'createOrUpdate' (Required): The name of action for you dryrun job.
* **authInfo**: [AuthInfoBase](#authinfobase): The authentication type.
* **clientType**: 'dapr' | 'django' | 'dotnet' | 'go' | 'java' | 'jms-springBoot' | 'kafka-springBoot' | 'nodejs' | 'none' | 'php' | 'python' | 'ruby' | 'springBoot' | string: The application client type
* **configurationInfo**: [ConfigurationInfo](#configurationinfo) | null: The connection information consumed by applications, including secrets, connection strings.
* **provisioningState**: string (ReadOnly): The provisioning state.
* **publicNetworkSolution**: [PublicNetworkSolution](#publicnetworksolution) | null: The network solution.
* **scope**: null | string: connection scope in source service.
* **secretStore**: [SecretStore](#secretstore) | null: An option to store secret value in secure place
* **targetService**: [TargetServiceBase](#targetservicebase): The target service properties
* **vNetSolution**: [VNetSolution](#vnetsolution) | null: The VNet solution.


## DryrunPrerequisiteResult
* **Discriminator**: type

### Base Properties

### BasicErrorDryrunPrerequisiteResult
#### Properties
* **code**: string: The error code.
* **message**: string: The error message.
* **type**: 'basicError' (Required): The type of dryrun result.

### PermissionsMissingDryrunPrerequisiteResult
#### Properties
* **permissions**: string[]: The permission list
* **recommendedRole**: string: The recommended role to resolve permissions missing
* **scope**: string: The permission scope
* **type**: 'permissionsMissing' (Required): The type of dryrun result.


## DryrunProperties
### Properties
* **operationPreviews**: [DryrunOperationPreview](#dryrunoperationpreview)[] (ReadOnly): the preview of the operations for creation
* **parameters**: [DryrunParameters](#dryrunparameters): The parameters of the dryrun
* **prerequisiteResults**: [DryrunPrerequisiteResult](#dryrunprerequisiteresult)[] (ReadOnly): the result of the dryrun
* **provisioningState**: string (ReadOnly): The provisioning state.

## LinkerProperties
### Properties
* **authInfo**: [AuthInfoBase](#authinfobase): The authentication type.
* **clientType**: 'dapr' | 'django' | 'dotnet' | 'go' | 'java' | 'jms-springBoot' | 'kafka-springBoot' | 'nodejs' | 'none' | 'php' | 'python' | 'ruby' | 'springBoot' | string: The application client type
* **configurationInfo**: [ConfigurationInfo](#configurationinfo) | null: The connection information consumed by applications, including secrets, connection strings.
* **provisioningState**: string (ReadOnly): The provisioning state.
* **publicNetworkSolution**: [PublicNetworkSolution](#publicnetworksolution) | null: The network solution.
* **scope**: null | string: connection scope in source service.
* **secretStore**: [SecretStore](#secretstore) | null: An option to store secret value in secure place
* **targetService**: [TargetServiceBase](#targetservicebase): The target service properties
* **vNetSolution**: [VNetSolution](#vnetsolution) | null: The VNet solution.

## Record
### Properties
### Additional Properties
* **Additional Properties Type**: string

## SourceConfiguration
### Properties
* **configType**: 'Default' | 'KeyVaultSecret' | string (ReadOnly): The type of setting
* **description**: null | string: Descriptive information for the configuration
* **keyVaultReferenceIdentity**: null | string: The identity for key vault reference, system or user-assigned managed identity ID
* **name**: string: The name of setting.
* **value**: null | string: The value of setting

## SystemData
### Properties
* **createdAt**: string: The timestamp of resource creation (UTC).
* **createdBy**: string: The identity that created the resource.
* **createdByType**: 'Application' | 'Key' | 'ManagedIdentity' | 'User' | string: The type of identity that created the resource.
* **lastModifiedAt**: string: The timestamp of resource last modification (UTC)
* **lastModifiedBy**: string: The identity that last modified the resource.
* **lastModifiedByType**: 'Application' | 'Key' | 'ManagedIdentity' | 'User' | string: The type of identity that last modified the resource.

## TargetServiceBase
* **Discriminator**: type

### Base Properties

### AzureResource
#### Properties
* **id**: string: The Id of azure resource.
* **resourceProperties**: [AzureResourcePropertiesBase](#azureresourcepropertiesbase) | null: The azure resource connection related properties.
* **type**: 'AzureResource' (Required): The target service type.

### ConfluentBootstrapServer
#### Properties
* **endpoint**: string: The endpoint of service.
* **type**: 'ConfluentBootstrapServer' (Required): The target service type.

### ConfluentSchemaRegistry
#### Properties
* **endpoint**: string: The endpoint of service.
* **type**: 'ConfluentSchemaRegistry' (Required): The target service type.

### FabricPlatform
#### Properties
* **endpoint**: string: The endpoint of service.
* **type**: 'FabricPlatform' (Required): The target service type.

### SelfHostedServer
#### Properties
* **endpoint**: string: The endpoint of service.
* **type**: 'SelfHostedServer' (Required): The target service type.


## ValidateOperationResult
### Properties
* **properties**: [ValidateResult](#validateresult) | null: The validation result detail.
* **resourceId**: null | string: Validated Linker id.
* **status**: null | string: Validation operation status.

