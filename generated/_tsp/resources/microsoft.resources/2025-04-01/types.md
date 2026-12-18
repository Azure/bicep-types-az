# Microsoft.Resources @ 2025-04-01

## Resource Microsoft.Resources/deployments@2025-04-01
* **Readable Scope(s)**: Tenant, ManagementGroup, Subscription, ResourceGroup, Extension
* **Writable Scope(s)**: Tenant, ManagementGroup, Subscription, ResourceGroup, Extension
### Properties
* **apiVersion**: '2025-04-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **identity**: [DeploymentIdentity](#deploymentidentity) (WriteOnly): The Managed Identity configuration for a deployment.
* **location**: string: The location to store the deployment data.
* **name**: string {minLength: 1, maxLength: 64, pattern: "^[-\w\._\(\)]+$"} (Required, DeployTimeConstant): The resource name
* **properties**: [DeploymentPropertiesOrDeploymentPropertiesExtended](#deploymentpropertiesordeploymentpropertiesextended) (Required): The deployment properties.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [TypeSpec.Record5](#typespecrecord5): Deployment tags
* **type**: 'Microsoft.Resources/deployments' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Resources/resourceGroups@2025-04-01
* **Readable Scope(s)**: Subscription
* **Writable Scope(s)**: Subscription
### Properties
* **apiVersion**: '2025-04-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (Required): The geo-location where the resource lives
* **managedBy**: string: The ID of the resource that manages this resource group.
* **name**: string {minLength: 1, maxLength: 90, pattern: "^[-\w\._\(\)]+$"} (Required, DeployTimeConstant): The resource name
* **properties**: [ResourceGroupProperties](#resourcegroupproperties): The resource group properties.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: 'Microsoft.Resources/resourceGroups' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Resources/tags@2025-04-01
* **Readable Scope(s)**: Tenant, ManagementGroup, Subscription, ResourceGroup, Extension
* **Writable Scope(s)**: Tenant, ManagementGroup, Subscription, ResourceGroup, Extension
### Properties
* **apiVersion**: '2025-04-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: 'default' (Required, DeployTimeConstant): The resource name
* **properties**: [Tags](#tags) (Required): The set of tags.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.Resources/tags' (ReadOnly, DeployTimeConstant): The resource type

## Function calculateTemplateHash (Microsoft.Resources@2025-04-01)
* **Resource**: Microsoft.Resources
* **ApiVersion**: 2025-04-01
* **Input**: any
* **Output**: [TemplateHashResult](#templatehashresult)

## Function cancel (Microsoft.Resources/deployments@2025-04-01)
* **Resource**: Microsoft.Resources/deployments
* **ApiVersion**: 2025-04-01
* **Output**: any

## Function exportTemplate (Microsoft.Resources/deployments@2025-04-01)
* **Resource**: Microsoft.Resources/deployments
* **ApiVersion**: 2025-04-01
* **Output**: [DeploymentExportResult](#deploymentexportresult)

## Function exportTemplate (Microsoft.Resources/resourceGroups@2025-04-01)
* **Resource**: Microsoft.Resources/resourceGroups
* **ApiVersion**: 2025-04-01
* **Input**: [ExportTemplateRequest](#exporttemplaterequest)
* **Output**: [ResourceGroupExportResult](#resourcegroupexportresult)

## Function moveResources (Microsoft.Resources/resourceGroups@2025-04-01)
* **Resource**: Microsoft.Resources/resourceGroups
* **ApiVersion**: 2025-04-01
* **Input**: [ResourcesMoveInfo](#resourcesmoveinfo)
* **Output**: any

## Function validate (Microsoft.Resources/deployments@2025-04-01)
* **Resource**: Microsoft.Resources/deployments
* **ApiVersion**: 2025-04-01
* **Input**: [Deployment](#deployment)
* **Output**: [DeploymentValidateResult](#deploymentvalidateresult)

## Function validateMoveResources (Microsoft.Resources/resourceGroups@2025-04-01)
* **Resource**: Microsoft.Resources/resourceGroups
* **ApiVersion**: 2025-04-01
* **Input**: [ResourcesMoveInfo](#resourcesmoveinfo)
* **Output**: any

## Function whatIf (Microsoft.Resources/deployments@2025-04-01)
* **Resource**: Microsoft.Resources/deployments
* **ApiVersion**: 2025-04-01
* **Input**: [ScopedDeploymentWhatIf](#scopeddeploymentwhatif)
* **Output**: [WhatIfOperationResult](#whatifoperationresult)

## Alias
### Properties
* **defaultMetadata**: [AliasPathMetadata](#aliaspathmetadata) (ReadOnly): The default alias path metadata. Applies to the default path and to any alias path that doesn't have metadata
* **defaultPath**: string: The default path for an alias.
* **defaultPattern**: [AliasPattern](#aliaspattern): The default pattern for an alias.
* **name**: string: The alias name.
* **paths**: [AliasPath](#aliaspath)[]: The paths for an alias.
* **type**: 'Mask' | 'NotSpecified' | 'PlainText': The type of the alias.

## AliasPath
### Properties
* **apiVersions**: string[]: The API versions.
* **metadata**: [AliasPathMetadata](#aliaspathmetadata) (ReadOnly): The metadata of the alias path. If missing, fall back to the default metadata of the alias.
* **path**: string: The path of an alias.
* **pattern**: [AliasPattern](#aliaspattern): The pattern for an alias path.

## AliasPathMetadata
### Properties
* **attributes**: 'Modifiable' | 'None' | string (ReadOnly): The attributes of the token that the alias path is referring to.
* **type**: 'Any' | 'Array' | 'Boolean' | 'Integer' | 'NotSpecified' | 'Number' | 'Object' | 'String' | string (ReadOnly): The type of the token that the alias path is referring to.

## AliasPattern
### Properties
* **phrase**: string: The alias pattern phrase.
* **type**: 'Extract' | 'NotSpecified': The type of alias pattern
* **variable**: string: The alias pattern variable.

## ApiProfile
### Properties
* **apiVersion**: string (ReadOnly): The API version.
* **profileVersion**: string (ReadOnly): The profile version.

## BasicDependency
### Properties
* **id**: string: The ID of the dependency.
* **resourceName**: string: The dependency resource name.
* **resourceType**: string: The dependency resource type.

## DebugSetting
### Properties
* **detailLevel**: string: Specifies the type of information to log for debugging. The permitted values are none, requestContent, responseContent, or both requestContent and responseContent separated by a comma. The default is none. When setting this value, carefully consider the type of information you are passing in during deployment. By logging information about the request or response, you could potentially expose sensitive data that is retrieved through the deployment operations.

## Dependency
### Properties
* **dependsOn**: [BasicDependency](#basicdependency)[]: The list of dependencies.
* **id**: string: The ID of the dependency.
* **resourceName**: string: The dependency resource name.
* **resourceType**: string: The dependency resource type.

## Deployment
### Properties
* **identity**: [DeploymentIdentity](#deploymentidentity): The Managed Identity configuration for a deployment.
* **location**: string: The location to store the deployment data.
* **properties**: [DeploymentProperties](#deploymentproperties) (Required): The deployment properties.
* **tags**: [TypeSpec.Record5](#typespecrecord5): Deployment tags

## DeploymentDiagnosticsDefinition
### Properties
* **additionalInfo**: [ErrorAdditionalInfo](#erroradditionalinfo)[] (ReadOnly): The error additional info.
* **code**: string (Required, ReadOnly): The error code.
* **level**: 'Error' | 'Info' | 'Warning' | string (Required, ReadOnly): Denotes the additional response level.
* **message**: string (Required, ReadOnly): The error message.
* **target**: string (ReadOnly): The error target.

## DeploymentExportResult
### Properties
* **template**: any: The template content.

## DeploymentExtensionConfigItem
### Properties
* **keyVaultReference**: [KeyVaultParameterReference](#keyvaultparameterreference): The Azure Key Vault reference used to retrieve the secret value of the extension config property.
* **type**: 'Array' | 'Bool' | 'Int' | 'Object' | 'SecureObject' | 'SecureString' | 'String' | string (ReadOnly): The value type of the extension config property.
* **value**: any: The value of the extension config property.

## DeploymentExtensionDefinition
### Properties
* **alias**: string (ReadOnly): The alias of the extension as defined in the deployment template.
* **config**: [TypeSpec.Record4](#typespecrecord4) (ReadOnly): The extension configuration.
* **configId**: string (ReadOnly): The extension configuration ID. It uniquely identifies a deployment target within an extension.
* **name**: string (ReadOnly): The extension name.
* **version**: string (ReadOnly): The extension version.

## DeploymentExternalInput
### Properties
* **value**: any (Required): External input value.

## DeploymentExternalInputDefinition
### Properties
* **config**: any: Configuration for the external input.
* **kind**: string (Required): The kind of external input.

## DeploymentIdentity
### Properties
* **type**: 'None' | 'UserAssigned' | string (Required): The identity type.
* **userAssignedIdentities**: [TypeSpec.Record6](#typespecrecord6): The set of user assigned identities associated with the resource.

## DeploymentParameter
### Properties
* **expression**: string (WriteOnly): Input expression to the parameter.
* **reference**: [KeyVaultParameterReference](#keyvaultparameterreference): Azure Key Vault parameter reference.
* **value**: any: Input value to the parameter .

## DeploymentProperties
### Properties
* **debugSetting**: [DebugSetting](#debugsetting): The debug setting of the deployment.
* **expressionEvaluationOptions**: [ExpressionEvaluationOptions](#expressionevaluationoptions): Specifies whether template expressions are evaluated within the scope of the parent template or nested template. Only applicable to nested templates. If not specified, default value is outer.
* **extensionConfigs**: [TypeSpec.Record3](#typespecrecord3): The configurations to use for deployment extensions. The keys of this object are deployment extension aliases as defined in the deployment template.
* **externalInputDefinitions**: [TypeSpec.Record2](#typespecrecord2) (WriteOnly): External input definitions, used by external tooling to define expected external input values.
* **externalInputs**: [TypeSpec.Record](#typespecrecord) (WriteOnly): External input values, used by external tooling for parameter evaluation.
* **mode**: 'Complete' | 'Incremental' (Required): The mode that is used to deploy resources. This value can be either Incremental or Complete. In Incremental mode, resources are deployed without deleting existing resources that are not included in the template. In Complete mode, resources are deployed and existing resources in the resource group that are not included in the template are deleted. Be careful when using Complete mode as you may unintentionally delete resources.
* **onErrorDeployment**: [OnErrorDeployment](#onerrordeployment): The deployment on error behavior.
* **parameters**: [Record](#record): Name and value pairs that define the deployment parameters for the template. You use this element when you want to provide the parameter values directly in the request rather than link to an existing parameter file. Use either the parametersLink property or the parameters property, but not both. It can be a JObject or a well formed JSON string.
* **parametersLink**: [ParametersLink](#parameterslink): The URI of parameters file. You use this element to link to an existing parameters file. Use either the parametersLink property or the parameters property, but not both.
* **template**: any: The template content. You use this element when you want to pass the template syntax directly in the request rather than link to an existing template. It can be a JObject or well-formed JSON string. Use either the templateLink property or the template property, but not both.
* **templateLink**: [TemplateLink](#templatelink): The URI of the template. Use either the templateLink property or the template property, but not both.
* **validationLevel**: 'Provider' | 'ProviderNoRbac' | 'Template' | string: The validation level of the deployment

## DeploymentPropertiesExtended
### Properties
* **correlationId**: string (ReadOnly): The correlation ID of the deployment.
* **debugSetting**: [DebugSetting](#debugsetting) (ReadOnly): The debug setting of the deployment.
* **dependencies**: [Dependency](#dependency)[] (ReadOnly): The list of deployment dependencies.
* **diagnostics**: [DeploymentDiagnosticsDefinition](#deploymentdiagnosticsdefinition)[] (ReadOnly): Contains diagnostic information collected during validation process.
* **duration**: string (ReadOnly): The duration of the template deployment.
* **error**: [ErrorResponse](#errorresponse) (ReadOnly): The deployment error.
* **extensions**: [DeploymentExtensionDefinition](#deploymentextensiondefinition)[] (ReadOnly): The extensions used in this deployment.
* **mode**: 'Complete' | 'Incremental' (ReadOnly): The deployment mode. Possible values are Incremental and Complete.
* **onErrorDeployment**: [OnErrorDeploymentExtended](#onerrordeploymentextended) (ReadOnly): The deployment on error behavior.
* **outputResources**: [ResourceReference](#resourcereference)[] (ReadOnly): Array of provisioned resources.
* **outputs**: any (ReadOnly): Key/value pairs that represent deployment output.
* **parameters**: any (ReadOnly): Deployment parameters.
* **parametersLink**: [ParametersLink](#parameterslink) (ReadOnly): The URI referencing the parameters.
* **providers**: [Provider](#provider)[] (ReadOnly): The list of resource providers needed for the deployment.
* **provisioningState**: 'Accepted' | 'Canceled' | 'Created' | 'Creating' | 'Deleted' | 'Deleting' | 'Failed' | 'NotSpecified' | 'Ready' | 'Running' | 'Succeeded' | 'Updating' | string (ReadOnly): Denotes the state of provisioning.
* **templateHash**: string (ReadOnly): The hash produced for the template.
* **templateLink**: [TemplateLink](#templatelink) (ReadOnly): The URI referencing the template.
* **timestamp**: string (ReadOnly): The timestamp of the template deployment.
* **validatedResources**: [ResourceReference](#resourcereference)[] (ReadOnly): Array of validated resources.
* **validationLevel**: 'Provider' | 'ProviderNoRbac' | 'Template' | string: The validation level of the deployment

## DeploymentPropertiesOrDeploymentPropertiesExtended
### Properties
* **correlationId**: string (ReadOnly): The correlation ID of the deployment.
* **debugSetting**: [DebugSetting](#debugsetting): The debug setting of the deployment.
* **dependencies**: [Dependency](#dependency)[] (ReadOnly): The list of deployment dependencies.
* **diagnostics**: [DeploymentDiagnosticsDefinition](#deploymentdiagnosticsdefinition)[] (ReadOnly): Contains diagnostic information collected during validation process.
* **duration**: string (ReadOnly): The duration of the template deployment.
* **error**: [ErrorResponse](#errorresponse) (ReadOnly): The deployment error.
* **expressionEvaluationOptions**: [ExpressionEvaluationOptions](#expressionevaluationoptions) (WriteOnly): Specifies whether template expressions are evaluated within the scope of the parent template or nested template. Only applicable to nested templates. If not specified, default value is outer.
* **extensionConfigs**: [TypeSpec.Record3](#typespecrecord3) (WriteOnly): The configurations to use for deployment extensions. The keys of this object are deployment extension aliases as defined in the deployment template.
* **extensions**: [DeploymentExtensionDefinition](#deploymentextensiondefinition)[] (ReadOnly): The extensions used in this deployment.
* **externalInputDefinitions**: [TypeSpec.Record2](#typespecrecord2) (WriteOnly): External input definitions, used by external tooling to define expected external input values.
* **externalInputs**: [TypeSpec.Record](#typespecrecord) (WriteOnly): External input values, used by external tooling for parameter evaluation.
* **mode**: 'Complete' | 'Incremental' (Required): The mode that is used to deploy resources. This value can be either Incremental or Complete. In Incremental mode, resources are deployed without deleting existing resources that are not included in the template. In Complete mode, resources are deployed and existing resources in the resource group that are not included in the template are deleted. Be careful when using Complete mode as you may unintentionally delete resources.
* **onErrorDeployment**: [OnErrorDeploymentOrOnErrorDeploymentExtended](#onerrordeploymentoronerrordeploymentextended): The deployment on error behavior.
* **outputResources**: [ResourceReference](#resourcereference)[] (ReadOnly): Array of provisioned resources.
* **outputs**: any (ReadOnly): Key/value pairs that represent deployment output.
* **parameters**: [Record](#record): Name and value pairs that define the deployment parameters for the template. You use this element when you want to provide the parameter values directly in the request rather than link to an existing parameter file. Use either the parametersLink property or the parameters property, but not both. It can be a JObject or a well formed JSON string.
* **parametersLink**: [ParametersLink](#parameterslink): The URI of parameters file. You use this element to link to an existing parameters file. Use either the parametersLink property or the parameters property, but not both.
* **providers**: [Provider](#provider)[] (ReadOnly): The list of resource providers needed for the deployment.
* **provisioningState**: 'Accepted' | 'Canceled' | 'Created' | 'Creating' | 'Deleted' | 'Deleting' | 'Failed' | 'NotSpecified' | 'Ready' | 'Running' | 'Succeeded' | 'Updating' | string (ReadOnly): Denotes the state of provisioning.
* **template**: any (WriteOnly): The template content. You use this element when you want to pass the template syntax directly in the request rather than link to an existing template. It can be a JObject or well-formed JSON string. Use either the templateLink property or the template property, but not both.
* **templateHash**: string (ReadOnly): The hash produced for the template.
* **templateLink**: [TemplateLink](#templatelink): The URI of the template. Use either the templateLink property or the template property, but not both.
* **timestamp**: string (ReadOnly): The timestamp of the template deployment.
* **validatedResources**: [ResourceReference](#resourcereference)[] (ReadOnly): Array of validated resources.
* **validationLevel**: 'Provider' | 'ProviderNoRbac' | 'Template' | string: The validation level of the deployment

## DeploymentValidateResult
### Properties
* **error**: [ErrorResponse](#errorresponse) (ReadOnly): The deployment validation error.
* **id**: string (ReadOnly): The ID of the deployment.
* **name**: string (ReadOnly): The name of the deployment.
* **properties**: [DeploymentPropertiesExtended](#deploymentpropertiesextended): The template deployment properties.
* **type**: string (ReadOnly): The type of the deployment.

## DeploymentWhatIfProperties
### Properties
* **debugSetting**: [DebugSetting](#debugsetting): The debug setting of the deployment.
* **expressionEvaluationOptions**: [ExpressionEvaluationOptions](#expressionevaluationoptions): Specifies whether template expressions are evaluated within the scope of the parent template or nested template. Only applicable to nested templates. If not specified, default value is outer.
* **extensionConfigs**: [TypeSpec.Record3](#typespecrecord3): The configurations to use for deployment extensions. The keys of this object are deployment extension aliases as defined in the deployment template.
* **externalInputDefinitions**: [TypeSpec.Record2](#typespecrecord2) (WriteOnly): External input definitions, used by external tooling to define expected external input values.
* **externalInputs**: [TypeSpec.Record](#typespecrecord) (WriteOnly): External input values, used by external tooling for parameter evaluation.
* **mode**: 'Complete' | 'Incremental' (Required): The mode that is used to deploy resources. This value can be either Incremental or Complete. In Incremental mode, resources are deployed without deleting existing resources that are not included in the template. In Complete mode, resources are deployed and existing resources in the resource group that are not included in the template are deleted. Be careful when using Complete mode as you may unintentionally delete resources.
* **onErrorDeployment**: [OnErrorDeployment](#onerrordeployment): The deployment on error behavior.
* **parameters**: [Record](#record): Name and value pairs that define the deployment parameters for the template. You use this element when you want to provide the parameter values directly in the request rather than link to an existing parameter file. Use either the parametersLink property or the parameters property, but not both. It can be a JObject or a well formed JSON string.
* **parametersLink**: [ParametersLink](#parameterslink): The URI of parameters file. You use this element to link to an existing parameters file. Use either the parametersLink property or the parameters property, but not both.
* **template**: any: The template content. You use this element when you want to pass the template syntax directly in the request rather than link to an existing template. It can be a JObject or well-formed JSON string. Use either the templateLink property or the template property, but not both.
* **templateLink**: [TemplateLink](#templatelink): The URI of the template. Use either the templateLink property or the template property, but not both.
* **validationLevel**: 'Provider' | 'ProviderNoRbac' | 'Template' | string: The validation level of the deployment
* **whatIfSettings**: [DeploymentWhatIfSettings](#deploymentwhatifsettings): Optional What-If operation settings.

## DeploymentWhatIfSettings
### Properties
* **resultFormat**: 'FullResourcePayloads' | 'ResourceIdOnly': The format of the What-If results

## ErrorAdditionalInfo
### Properties
* **info**: any (ReadOnly): The additional info.
* **type**: string (ReadOnly): The additional info type.

## ErrorAdditionalInfo
### Properties
* **info**: any (ReadOnly): The additional info.
* **type**: string (ReadOnly): The additional info type.

## ErrorDetail
### Properties
* **additionalInfo**: [ErrorAdditionalInfo](#erroradditionalinfo)[] (ReadOnly): The error additional info.
* **code**: string (ReadOnly): The error code.
* **details**: [ErrorDetail](#errordetail)[] (ReadOnly): The error details.
* **message**: string (ReadOnly): The error message.
* **target**: string (ReadOnly): The error target.

## ErrorResponse
### Properties
* **additionalInfo**: [ErrorAdditionalInfo](#erroradditionalinfo)[] (ReadOnly): The error additional info.
* **code**: string (ReadOnly): The error code.
* **details**: [ErrorResponse](#errorresponse)[] (ReadOnly): The error details.
* **message**: string (ReadOnly): The error message.
* **target**: string (ReadOnly): The error target.

## ExportTemplateRequest
### Properties
* **options**: string: The export template options. A CSV-formatted list containing zero or more of the following: 'IncludeParameterDefaultValue', 'IncludeComments', 'SkipResourceNameParameterization', 'SkipAllParameterization'
* **outputFormat**: 'Bicep' | 'Json' | string: The output format for the exported resources.
* **resources**: string[]: The IDs of the resources to filter the export by. To export all resources, supply an array with single entry '*'.

## ExpressionEvaluationOptions
### Properties
* **scope**: 'Inner' | 'NotSpecified' | 'Outer' | string: The scope to be used for evaluation of parameters, variables and functions in a nested template.

## KeyVaultParameterReference
### Properties
* **keyVault**: [KeyVaultReference](#keyvaultreference) (Required): Azure Key Vault reference.
* **secretName**: string (Required): Azure Key Vault secret name.
* **secretVersion**: string: Azure Key Vault secret version.

## KeyVaultReference
### Properties
* **id**: string (Required): Azure Key Vault resource id.

## OnErrorDeployment
### Properties
* **deploymentName**: string: The deployment to be used on error case.
* **type**: 'LastSuccessful' | 'SpecificDeployment': The deployment on error behavior type. Possible values are LastSuccessful and SpecificDeployment.

## OnErrorDeploymentExtended
### Properties
* **deploymentName**: string: The deployment to be used on error case.
* **provisioningState**: string (ReadOnly): The state of the provisioning for the on error deployment.
* **type**: 'LastSuccessful' | 'SpecificDeployment': The deployment on error behavior type. Possible values are LastSuccessful and SpecificDeployment.

## OnErrorDeploymentOrOnErrorDeploymentExtended
### Properties
* **deploymentName**: string: The deployment to be used on error case.
* **provisioningState**: string (ReadOnly): The state of the provisioning for the on error deployment.
* **type**: 'LastSuccessful' | 'SpecificDeployment': The deployment on error behavior type. Possible values are LastSuccessful and SpecificDeployment.

## ParametersLink
### Properties
* **contentVersion**: string: If included, must match the ContentVersion in the template.
* **uri**: string (Required): The URI of the parameters file.

## Provider
### Properties
* **id**: string (ReadOnly): The provider ID.
* **namespace**: string: The namespace of the resource provider.
* **providerAuthorizationConsentState**: 'Consented' | 'NotRequired' | 'NotSpecified' | 'Required' | string: The provider authorization consent state.
* **registrationPolicy**: string (ReadOnly): The registration policy of the resource provider.
* **registrationState**: string (ReadOnly): The registration state of the resource provider.
* **resourceTypes**: [ProviderResourceType](#providerresourcetype)[] (ReadOnly): The collection of provider resource types.

## ProviderExtendedLocation
### Properties
* **extendedLocations**: string[]: The extended locations for the azure location.
* **location**: string: The azure location.
* **type**: string: The extended location type.

## ProviderResourceType
### Properties
* **aliases**: [Alias](#alias)[]: The aliases that are supported by this resource type.
* **apiProfiles**: [ApiProfile](#apiprofile)[] (ReadOnly): The API profiles for the resource provider.
* **apiVersions**: string[]: The API version.
* **capabilities**: string: The additional capabilities offered by this resource type.
* **defaultApiVersion**: string (ReadOnly): The default API version.
* **locationMappings**: [ProviderExtendedLocation](#providerextendedlocation)[]: The location mappings that are supported by this resource type.
* **locations**: string[]: The collection of locations where this resource type can be created.
* **properties**: [TypeSpec.Record5](#typespecrecord5): The properties.
* **resourceType**: string: The resource type.
* **zoneMappings**: [ZoneMapping](#zonemapping)[]

## Record
### Properties
### Additional Properties
* **Additional Properties Type**: [DeploymentParameter](#deploymentparameter)

## Record
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceGroupExportResult
### Properties
* **error**: [ErrorDetail](#errordetail): The template export error.
* **output**: string: The formatted export content. Used if outputFormat is set to 'Bicep'.
* **template**: any: The template content. Used if outputFormat is empty or set to 'Json'.

## ResourceGroupProperties
### Properties
* **provisioningState**: string (ReadOnly): The provisioning state.

## ResourceReference
### Properties
* **apiVersion**: string (ReadOnly): The API version the resource was deployed with.
* **extension**: [DeploymentExtensionDefinition](#deploymentextensiondefinition) (ReadOnly): The extension the resource was deployed with.
* **id**: string (ReadOnly): The fully qualified Azure resource ID.
* **identifiers**: any (ReadOnly): The extensible resource identifiers.
* **resourceType**: string (ReadOnly): The resource type.

## ResourcesMoveInfo
### Properties
* **resources**: string[]: The IDs of the resources.
* **targetResourceGroup**: string: The target resource group.

## ScopedDeploymentWhatIf
### Properties
* **location**: string (Required): The location to store the deployment data.
* **properties**: [DeploymentWhatIfProperties](#deploymentwhatifproperties) (Required): The deployment properties.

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

## Tags
### Properties
* **tags**: [Record](#record): Dictionary of <string>

## TemplateHashResult
### Properties
* **minifiedTemplate**: string: The minified template string.
* **templateHash**: string: The template hash.

## TemplateLink
### Properties
* **contentVersion**: string: If included, must match the ContentVersion in the template.
* **id**: string: The resource id of a Template Spec. Use either the id or uri property, but not both.
* **queryString**: string: The query string (for example, a SAS token) to be used with the templateLink URI.
* **relativePath**: string: The relativePath property can be used to deploy a linked template at a location relative to the parent. If the parent template was linked with a TemplateSpec, this will reference an artifact in the TemplateSpec.  If the parent was linked with a URI, the child deployment will be a combination of the parent and relativePath URIs
* **uri**: string: The URI of the template to deploy. Use either the uri or id property, but not both.

## TypeSpec.Record
### Properties
### Additional Properties
* **Additional Properties Type**: [DeploymentExternalInput](#deploymentexternalinput)

## TypeSpec.Record2
### Properties
### Additional Properties
* **Additional Properties Type**: [DeploymentExternalInputDefinition](#deploymentexternalinputdefinition)

## TypeSpec.Record3
### Properties
### Additional Properties
* **Additional Properties Type**: [TypeSpec.Record4](#typespecrecord4)

## TypeSpec.Record4
### Properties
### Additional Properties
* **Additional Properties Type**: [DeploymentExtensionConfigItem](#deploymentextensionconfigitem)

## TypeSpec.Record5
### Properties
### Additional Properties
* **Additional Properties Type**: string

## TypeSpec.Record6
### Properties
### Additional Properties
* **Additional Properties Type**: [UserAssignedIdentity](#userassignedidentity)

## UserAssignedIdentity
### Properties
* **clientId**: string {minLength: 36, maxLength: 36, pattern: "^[0-9a-fA-F]{8}-([0-9a-fA-F]{4}-){3}[0-9a-fA-F]{12}$"} (ReadOnly): The client ID of the assigned identity.
* **principalId**: string {minLength: 36, maxLength: 36, pattern: "^[0-9a-fA-F]{8}-([0-9a-fA-F]{4}-){3}[0-9a-fA-F]{12}$"} (ReadOnly): The principal ID of the assigned identity.

## WhatIfChange
### Properties
* **after**: any: The predicted snapshot of the resource after the deployment is executed.
* **before**: any: The snapshot of the resource before the deployment is executed.
* **changeType**: 'Create' | 'Delete' | 'Deploy' | 'Ignore' | 'Modify' | 'NoChange' | 'Unsupported' (Required): Type of change that will be made to the resource when the deployment is executed.
* **delta**: [WhatIfPropertyChange](#whatifpropertychange)[]: The predicted changes to resource properties.
* **deploymentId**: string: The resource id of the Deployment responsible for this change.
* **extension**: [DeploymentExtensionDefinition](#deploymentextensiondefinition): The extension the resource was deployed with.
* **identifiers**: any: A subset of properties that uniquely identify a Bicep extensible resource because it lacks a resource id like an Azure resource has.
* **resourceId**: string: The fully-qualified ARM resource ID for this change.
* **symbolicName**: string: The symbolic name of the resource responsible for this change.
* **unsupportedReason**: string: The explanation about why the resource is unsupported by What-If.

## WhatIfOperationProperties
### Properties
* **changes**: [WhatIfChange](#whatifchange)[]: List of resource changes predicted by What-If operation.
* **diagnostics**: [DeploymentDiagnosticsDefinition](#deploymentdiagnosticsdefinition)[] (ReadOnly): List of resource diagnostics detected by What-If operation.
* **potentialChanges**: [WhatIfChange](#whatifchange)[]: List of resource changes predicted by What-If operation.

## WhatIfOperationResult
### Properties
* **error**: [ErrorResponse](#errorresponse): Error when What-If operation fails.
* **properties**: [WhatIfOperationProperties](#whatifoperationproperties): What-If operation properties.
* **status**: string: Status of the What-If operation.

## WhatIfPropertyChange
### Properties
* **after**: any: The value of the property after the deployment is executed.
* **before**: any: The value of the property before the deployment is executed.
* **children**: [WhatIfPropertyChange](#whatifpropertychange)[]: Nested property changes.
* **path**: string (Required): The path of the property.
* **propertyChangeType**: 'Array' | 'Create' | 'Delete' | 'Modify' | 'NoEffect' (Required): The type of property change.

## ZoneMapping
### Properties
* **location**: string: The location of the zone mapping.
* **zones**: string[]

