# Microsoft.Edge @ 2026-05-01-preview

## Resource Microsoft.Edge/configTemplates@2026-05-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-05-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **eTag**: string (ReadOnly): If eTag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (Required): The geo-location where the resource lives
* **name**: string {pattern: "^[a-zA-Z0-9-]{3,24}$"} (Required, DeployTimeConstant): The resource name
* **properties**: [ConfigTemplateProperties](#configtemplateproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: 'Microsoft.Edge/configTemplates' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Edge/configTemplates/configTemplateMetadatas@2026-05-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-05-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **eTag**: string (ReadOnly): If eTag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^(?!.*\.\.)[a-zA-Z0-9-][a-zA-Z0-9._-]{1,68}[a-zA-Z0-9-]$"} (Required, DeployTimeConstant): The resource name
* **properties**: [ConfigTemplateMetadataProperties](#configtemplatemetadataproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.Edge/configTemplates/configTemplateMetadatas' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Edge/configTemplates/versions@2026-05-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-05-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **eTag**: string (ReadOnly): If eTag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^[0-9]+\.[0-9]+\.[0-9]+$"} (Required, DeployTimeConstant): The resource name
* **properties**: [ConfigTemplateVersionProperties](#configtemplateversionproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.Edge/configTemplates/versions' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Edge/configTemplates/versions/configTemplateSchemas@2026-05-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-05-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **eTag**: string (ReadOnly): If eTag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^(?!.*\.\.)[a-zA-Z0-9-][a-zA-Z0-9._-]{1,68}[a-zA-Z0-9-]$"} (Required, DeployTimeConstant): The resource name
* **properties**: [ConfigTemplateSchemaProperties](#configtemplateschemaproperties) (ReadOnly): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.Edge/configTemplates/versions/configTemplateSchemas' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Edge/configurationReferences@2026-05-01-preview
* **Readable Scope(s)**: Tenant, ManagementGroup, Subscription, ResourceGroup, Extension
* **Writable Scope(s)**: Tenant, ManagementGroup, Subscription, ResourceGroup, Extension
### Properties
* **apiVersion**: '2026-05-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^default$"} (Required, DeployTimeConstant): The resource name
* **properties**: [ConfigurationReferenceProperties](#configurationreferenceproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.Edge/configurationReferences' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Edge/configurations@2026-05-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-05-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (Required): The geo-location where the resource lives
* **name**: string {pattern: "^(?!.*\.\.)[a-zA-Z0-9-][a-zA-Z0-9._-]{1,68}[a-zA-Z0-9-]$"} (Required, DeployTimeConstant): The resource name
* **properties**: [ConfigurationProperties](#configurationproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: 'Microsoft.Edge/configurations' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Edge/configurations/dynamicConfigurations@2026-05-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-05-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^(?!.*\.\.)[a-zA-Z0-9-][a-zA-Z0-9._-]{1,68}[a-zA-Z0-9-]$"} (Required, DeployTimeConstant): The resource name
* **properties**: [DynamicConfigurationProperties](#dynamicconfigurationproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.Edge/configurations/dynamicConfigurations' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Edge/configurations/dynamicConfigurations/versions@2026-05-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-05-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^[a-zA-Z0-9.-]{3,24}$"} (Required, DeployTimeConstant): The resource name
* **properties**: [DynamicConfigurationVersionProperties](#dynamicconfigurationversionproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.Edge/configurations/dynamicConfigurations/versions' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Edge/contexts@2026-05-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-05-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (Required): The geo-location where the resource lives
* **name**: string {minLength: 3, maxLength: 61, pattern: "^[a-zA-Z0-9]([-a-zA-Z0-9]*[a-zA-Z0-9])?(\.[a-zA-Z0-9]([-a-zA-Z0-9]*[a-zA-Z0-9])?)*$"} (Required, DeployTimeConstant): The resource name
* **properties**: [ContextProperties](#contextproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: 'Microsoft.Edge/contexts' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Edge/contexts/siteReferences@2026-05-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-05-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^[a-zA-Z0-9-]{3,24}$"} (Required, DeployTimeConstant): The resource name
* **properties**: [SiteReferenceProperties](#sitereferenceproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.Edge/contexts/siteReferences' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Edge/contexts/workflows@2026-05-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-05-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **eTag**: string (ReadOnly): If eTag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.
* **extendedLocation**: [ExtendedLocation](#extendedlocation): The extended location of the resource.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {minLength: 3, maxLength: 61, pattern: "^(?!v-)(?!.*-v-)[a-zA-Z0-9]([-a-zA-Z0-9]*[a-zA-Z0-9])?(\.[a-zA-Z0-9]([-a-zA-Z0-9]*[a-zA-Z0-9])?)*$"} (Required, DeployTimeConstant): The resource name
* **properties**: [WorkflowProperties](#workflowproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.Edge/contexts/workflows' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Edge/contexts/workflows/versions@2026-05-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-05-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **eTag**: string (ReadOnly): If eTag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.
* **extendedLocation**: [ExtendedLocation](#extendedlocation): The extended location of the resource.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {minLength: 3, maxLength: 61, pattern: "^(?!v-)(?!.*-v-)[a-zA-Z0-9]([-a-zA-Z0-9]*[a-zA-Z0-9])?(\.[a-zA-Z0-9]([-a-zA-Z0-9]*[a-zA-Z0-9])?)*$"} (Required, DeployTimeConstant): The resource name
* **properties**: [WorkflowVersionProperties](#workflowversionproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.Edge/contexts/workflows/versions' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Edge/contexts/workflows/versions/executions@2026-05-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-05-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **eTag**: string (ReadOnly): If eTag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.
* **extendedLocation**: [ExtendedLocation](#extendedlocation): The extended location of the resource.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {minLength: 3, maxLength: 61, pattern: "^(?!v-)(?!.*-v-)[a-zA-Z0-9]([-a-zA-Z0-9]*[a-zA-Z0-9])?(\.[a-zA-Z0-9]([-a-zA-Z0-9]*[a-zA-Z0-9])?)*$"} (Required, DeployTimeConstant): The resource name
* **properties**: [ExecutionProperties](#executionproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.Edge/contexts/workflows/versions/executions' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Edge/diagnostics@2026-05-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-05-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **eTag**: string (ReadOnly): If eTag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.
* **extendedLocation**: [ExtendedLocation](#extendedlocation): The extended location of the resource.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (Required): The geo-location where the resource lives
* **name**: string {minLength: 1, maxLength: 90, pattern: "^[a-zA-Z0-9]([-a-zA-Z0-9]*[a-zA-Z0-9])?(\.[a-zA-Z0-9]([-a-zA-Z0-9]*[a-zA-Z0-9])?)*$"} (Required, DeployTimeConstant): The resource name
* **properties**: [DiagnosticProperties](#diagnosticproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: 'Microsoft.Edge/diagnostics' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Edge/hierarchyConfigurationMetadatas@2026-05-01-preview
* **Readable Scope(s)**: Tenant, ManagementGroup, Subscription, ResourceGroup, Extension
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-05-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {minLength: 3, maxLength: 61, pattern: "^(?!v-)(?!.*-v-)[a-zA-Z0-9]([-a-zA-Z0-9]*[a-zA-Z0-9])?(\.[a-zA-Z0-9]([-a-zA-Z0-9]*[a-zA-Z0-9])?)*$"} (Required, DeployTimeConstant): The resource name
* **properties**: [HierarchyConfigurationMetadataProperties](#hierarchyconfigurationmetadataproperties) (ReadOnly): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.Edge/hierarchyConfigurationMetadatas' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Edge/hierarchyConfigurationMetadatas/versions@2026-05-01-preview
* **Readable Scope(s)**: Tenant, ManagementGroup, Subscription, ResourceGroup, Extension
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-05-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {minLength: 3, maxLength: 61, pattern: "^(?!v-)(?!.*-v-)[a-zA-Z0-9]([-a-zA-Z0-9]*[a-zA-Z0-9])?(\.[a-zA-Z0-9]([-a-zA-Z0-9]*[a-zA-Z0-9])?)*$"} (Required, DeployTimeConstant): The resource name
* **properties**: [HierarchyConfigurationMetadataVersionProperties](#hierarchyconfigurationmetadataversionproperties) (ReadOnly): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.Edge/hierarchyConfigurationMetadatas/versions' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Edge/jobs@2026-05-01-preview
* **Readable Scope(s)**: Tenant, ManagementGroup, Subscription, ResourceGroup, Extension
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-05-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **eTag**: string (ReadOnly): If eTag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^(?=.{3,60}$)[a-zA-Z0-9]([-a-zA-Z0-9]*[a-zA-Z0-9])?(\.[a-zA-Z0-9]([-a-zA-Z0-9]*[a-zA-Z0-9])?)*$"} (Required, DeployTimeConstant): The resource name
* **properties**: [JobProperties](#jobproperties) (ReadOnly): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.Edge/jobs' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Edge/schemaReferences@2026-05-01-preview
* **Readable Scope(s)**: Tenant, ManagementGroup, Subscription, ResourceGroup, Extension
* **Writable Scope(s)**: Tenant, ManagementGroup, Subscription, ResourceGroup, Extension
### Properties
* **apiVersion**: '2026-05-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **eTag**: string (ReadOnly): If eTag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^default$"} (Required, DeployTimeConstant): The resource name
* **properties**: [SchemaReferenceProperties](#schemareferenceproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.Edge/schemaReferences' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Edge/schemas@2026-05-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-05-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **eTag**: string (ReadOnly): If eTag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (Required): The geo-location where the resource lives
* **name**: string {pattern: "^(?!.*\.\.)[a-zA-Z0-9-][a-zA-Z0-9._-]{1,68}[a-zA-Z0-9-]$"} (Required, DeployTimeConstant): The resource name
* **properties**: [SchemaProperties](#schemaproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: 'Microsoft.Edge/schemas' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Edge/schemas/dynamicSchemas@2026-05-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-05-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **eTag**: string (ReadOnly): If eTag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^(?!.*\.\.)[a-zA-Z0-9-][a-zA-Z0-9._-]{1,68}[a-zA-Z0-9-]$"} (Required, DeployTimeConstant): The resource name
* **properties**: [DynamicSchemaProperties](#dynamicschemaproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.Edge/schemas/dynamicSchemas' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Edge/schemas/dynamicSchemas/versions@2026-05-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-05-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **eTag**: string (ReadOnly): If eTag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^(v2-)?[0-9]+\.[0-9]+\.[0-9]+$"} (Required, DeployTimeConstant): The resource name
* **properties**: [SchemaVersionProperties](#schemaversionproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.Edge/schemas/dynamicSchemas/versions' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Edge/schemas/versions@2026-05-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-05-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **eTag**: string (ReadOnly): If eTag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^[0-9]+\.[0-9]+\.[0-9]+$"} (Required, DeployTimeConstant): The resource name
* **properties**: [SchemaVersionProperties](#schemaversionproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.Edge/schemas/versions' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Edge/solutionDeployments@2026-05-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-05-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **eTag**: string (ReadOnly): If eTag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (Required): The geo-location where the resource lives
* **name**: string {pattern: "^[a-zA-Z0-9-]{3,24}$"} (Required, DeployTimeConstant): The resource name
* **properties**: [SolutionDeploymentProperties](#solutiondeploymentproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: 'Microsoft.Edge/solutionDeployments' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Edge/solutionMetadatas@2026-05-01-preview
* **Readable Scope(s)**: Tenant, ManagementGroup, Subscription, ResourceGroup, Extension
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-05-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {minLength: 3, maxLength: 61, pattern: "^(?!v-)(?!.*-v-)[a-zA-Z0-9]([-a-zA-Z0-9]*[a-zA-Z0-9])?(\.[a-zA-Z0-9]([-a-zA-Z0-9]*[a-zA-Z0-9])?)*$"} (Required, DeployTimeConstant): The resource name
* **properties**: [SolutionMetadataProperties](#solutionmetadataproperties) (ReadOnly): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.Edge/solutionMetadatas' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Edge/solutionMetadatas/versions@2026-05-01-preview
* **Readable Scope(s)**: Tenant, ManagementGroup, Subscription, ResourceGroup, Extension
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-05-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {minLength: 3, maxLength: 61, pattern: "^(?!v-)(?!.*-v-)[a-zA-Z0-9]([-a-zA-Z0-9]*[a-zA-Z0-9])?(\.[a-zA-Z0-9]([-a-zA-Z0-9]*[a-zA-Z0-9])?)*$"} (Required, DeployTimeConstant): The resource name
* **properties**: [SolutionMetadataVersionProperties](#solutionmetadataversionproperties) (ReadOnly): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.Edge/solutionMetadatas/versions' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Edge/solutionTemplates@2026-05-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-05-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **eTag**: string (ReadOnly): If eTag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (Required): The geo-location where the resource lives
* **name**: string {minLength: 3, maxLength: 61, pattern: "^(?!v-)(?!.*-v-)[a-zA-Z0-9]([-a-zA-Z0-9]*[a-zA-Z0-9])?(\.[a-zA-Z0-9]([-a-zA-Z0-9]*[a-zA-Z0-9])?)*$"} (Required, DeployTimeConstant): The resource name
* **properties**: [SolutionTemplateProperties](#solutiontemplateproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: 'Microsoft.Edge/solutionTemplates' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Edge/solutionTemplates/versions@2026-05-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-05-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **eTag**: string (ReadOnly): If eTag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^[0-9]+\.[0-9]+\.[0-9]+$"} (Required, DeployTimeConstant): The resource name
* **properties**: [SolutionTemplateVersionProperties](#solutiontemplateversionproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.Edge/solutionTemplates/versions' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Edge/solutionTemplates/versions/solutionSchemas@2026-05-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-05-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **eTag**: string (ReadOnly): If eTag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^(?!.*\.\.)[a-zA-Z0-9-][a-zA-Z0-9._-]{1,68}[a-zA-Z0-9-]$"} (Required, DeployTimeConstant): The resource name
* **properties**: [SolutionSchemaProperties](#solutionschemaproperties) (ReadOnly): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.Edge/solutionTemplates/versions/solutionSchemas' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Edge/targets@2026-05-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-05-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **eTag**: string (ReadOnly): If eTag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.
* **extendedLocation**: [ExtendedLocation](#extendedlocation): The extended location of the resource.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (Required): The geo-location where the resource lives
* **name**: string {minLength: 3, maxLength: 61, pattern: "^[a-zA-Z0-9]([-a-zA-Z0-9]*[a-zA-Z0-9])?(\.[a-zA-Z0-9]([-a-zA-Z0-9]*[a-zA-Z0-9])?)*$"} (Required, DeployTimeConstant): The resource name
* **properties**: [TargetProperties](#targetproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: 'Microsoft.Edge/targets' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Edge/targets/solutions@2026-05-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-05-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **eTag**: string (ReadOnly): If eTag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.
* **extendedLocation**: [ExtendedLocation](#extendedlocation): The extended location of the resource.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {minLength: 3, maxLength: 61, pattern: "^(?!v-)(?!.*-v-)[a-zA-Z0-9]([-a-zA-Z0-9]*[a-zA-Z0-9])?(\.[a-zA-Z0-9]([-a-zA-Z0-9]*[a-zA-Z0-9])?)*$"} (Required, DeployTimeConstant): The resource name
* **properties**: [SolutionProperties](#solutionproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.Edge/targets/solutions' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Edge/targets/solutions/instances@2026-05-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-05-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **eTag**: string (ReadOnly): If eTag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.
* **extendedLocation**: [ExtendedLocation](#extendedlocation): The extended location of the resource.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {minLength: 3, maxLength: 61, pattern: "^(?!v-)(?!.*-v-)[a-zA-Z0-9]([-a-zA-Z0-9]*[a-zA-Z0-9])?(\.[a-zA-Z0-9]([-a-zA-Z0-9]*[a-zA-Z0-9])?)*$"} (Required, DeployTimeConstant): The resource name
* **properties**: [InstanceProperties](#instanceproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.Edge/targets/solutions/instances' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Edge/targets/solutions/instances/histories@2026-05-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-05-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **eTag**: string (ReadOnly): If eTag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.
* **extendedLocation**: [ExtendedLocation](#extendedlocation) (ReadOnly): The extended location of the resource.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {minLength: 3, maxLength: 61, pattern: "^(?!v-)(?!.*-v-)[a-zA-Z0-9]([-a-zA-Z0-9]*[a-zA-Z0-9])?(\.[a-zA-Z0-9]([-a-zA-Z0-9]*[a-zA-Z0-9])?)*$"} (Required, DeployTimeConstant): The resource name
* **properties**: [InstanceHistoryProperties](#instancehistoryproperties) (ReadOnly): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.Edge/targets/solutions/instances/histories' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Edge/targets/solutions/versions@2026-05-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-05-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **eTag**: string (ReadOnly): If eTag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.
* **extendedLocation**: [ExtendedLocation](#extendedlocation): The extended location of the resource.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {minLength: 7, maxLength: 61, pattern: "^(?!v-)(?!.*-v-)[a-zA-Z0-9]([-a-zA-Z0-9]*[a-zA-Z0-9])?(\.[a-zA-Z0-9]([-a-zA-Z0-9]*[a-zA-Z0-9])?)*$"} (Required, DeployTimeConstant): The resource name
* **properties**: [SolutionVersionProperties](#solutionversionproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.Edge/targets/solutions/versions' (ReadOnly, DeployTimeConstant): The resource type

## Function bulkDeploySolution (Microsoft.Edge/solutionTemplates/versions@2026-05-01-preview)
* **Resource**: Microsoft.Edge/solutionTemplates/versions
* **ApiVersion**: 2026-05-01-preview
* **Input**: [BulkDeploySolutionParameter](#bulkdeploysolutionparameter)
* **Output**: any

## Function bulkPublishSolution (Microsoft.Edge/solutionTemplates/versions@2026-05-01-preview)
* **Resource**: Microsoft.Edge/solutionTemplates/versions
* **ApiVersion**: 2026-05-01-preview
* **Input**: [BulkPublishSolutionParameter](#bulkpublishsolutionparameter)
* **Output**: any

## Function bulkReviewSolution (Microsoft.Edge/solutionTemplates/versions@2026-05-01-preview)
* **Resource**: Microsoft.Edge/solutionTemplates/versions
* **ApiVersion**: 2026-05-01-preview
* **Input**: [BulkReviewSolutionParameter](#bulkreviewsolutionparameter)
* **Output**: any

## Function createVersion (Microsoft.Edge/schemas@2026-05-01-preview)
* **Resource**: Microsoft.Edge/schemas
* **ApiVersion**: 2026-05-01-preview
* **Input**: [SchemaVersionWithUpdateType](#schemaversionwithupdatetype)
* **Output**: [SchemaVersion](#schemaversion)

## Function createVersion (Microsoft.Edge/solutionTemplates@2026-05-01-preview)
* **Resource**: Microsoft.Edge/solutionTemplates
* **ApiVersion**: 2026-05-01-preview
* **Input**: [SolutionTemplateVersionWithUpdateType](#solutiontemplateversionwithupdatetype)
* **Output**: [SolutionTemplateVersion](#solutiontemplateversion)

## Function createVersion (Microsoft.Edge/configTemplates@2026-05-01-preview)
* **Resource**: Microsoft.Edge/configTemplates
* **ApiVersion**: 2026-05-01-preview
* **Input**: [ConfigTemplateVersionWithUpdateType](#configtemplateversionwithupdatetype)
* **Output**: [ConfigTemplateVersion](#configtemplateversion)

## Function installSolution (Microsoft.Edge/targets@2026-05-01-preview)
* **Resource**: Microsoft.Edge/targets
* **ApiVersion**: 2026-05-01-preview
* **Input**: [InstallSolutionParameter](#installsolutionparameter)
* **Output**: any

## Function linkToHierarchies (Microsoft.Edge/configTemplates@2026-05-01-preview)
* **Resource**: Microsoft.Edge/configTemplates
* **ApiVersion**: 2026-05-01-preview
* **Input**: [HierarchySelector](#hierarchyselector)
* **Output**: any

## Function publishSolutionVersion (Microsoft.Edge/targets@2026-05-01-preview)
* **Resource**: Microsoft.Edge/targets
* **ApiVersion**: 2026-05-01-preview
* **Input**: [SolutionVersionParameter](#solutionversionparameter)
* **Output**: [SolutionVersion](#solutionversion)

## Function removeRevision (Microsoft.Edge/targets@2026-05-01-preview)
* **Resource**: Microsoft.Edge/targets
* **ApiVersion**: 2026-05-01-preview
* **Input**: [RemoveRevisionParameter](#removerevisionparameter)
* **Output**: any

## Function removeVersion (Microsoft.Edge/schemas@2026-05-01-preview)
* **Resource**: Microsoft.Edge/schemas
* **ApiVersion**: 2026-05-01-preview
* **Input**: [VersionParameter](#versionparameter)
* **Output**: [RemoveVersionResponse](#removeversionresponse)

## Function removeVersion (Microsoft.Edge/solutionTemplates@2026-05-01-preview)
* **Resource**: Microsoft.Edge/solutionTemplates
* **ApiVersion**: 2026-05-01-preview
* **Input**: [VersionParameter](#versionparameter)
* **Output**: any

## Function removeVersion (Microsoft.Edge/configTemplates@2026-05-01-preview)
* **Resource**: Microsoft.Edge/configTemplates
* **ApiVersion**: 2026-05-01-preview
* **Input**: [VersionParameter](#versionparameter)
* **Output**: [RemoveVersionResponse](#removeversionresponse)

## Function resolveConfiguration (Microsoft.Edge/targets@2026-05-01-preview)
* **Resource**: Microsoft.Edge/targets
* **ApiVersion**: 2026-05-01-preview
* **Input**: [SolutionTemplateParameter](#solutiontemplateparameter)
* **Output**: [ResolvedConfiguration](#resolvedconfiguration)

## Function reviewSolutionVersion (Microsoft.Edge/targets@2026-05-01-preview)
* **Resource**: Microsoft.Edge/targets
* **ApiVersion**: 2026-05-01-preview
* **Input**: [SolutionTemplateParameter](#solutiontemplateparameter)
* **Output**: [SolutionVersion](#solutionversion)

## Function uninstallSolution (Microsoft.Edge/targets@2026-05-01-preview)
* **Resource**: Microsoft.Edge/targets
* **ApiVersion**: 2026-05-01-preview
* **Input**: [UninstallSolutionParameter](#uninstallsolutionparameter)
* **Output**: any

## Function unLinkFromHierarchies (Microsoft.Edge/configTemplates@2026-05-01-preview)
* **Resource**: Microsoft.Edge/configTemplates
* **ApiVersion**: 2026-05-01-preview
* **Input**: [HierarchySelector](#hierarchyselector)
* **Output**: any

## Function unstageSolutionVersion (Microsoft.Edge/targets@2026-05-01-preview)
* **Resource**: Microsoft.Edge/targets
* **ApiVersion**: 2026-05-01-preview
* **Input**: [SolutionVersionParameter](#solutionversionparameter)
* **Output**: [SolutionVersion](#solutionversion)

## Function updateExternalValidationStatus (Microsoft.Edge/targets@2026-05-01-preview)
* **Resource**: Microsoft.Edge/targets
* **ApiVersion**: 2026-05-01-preview
* **Input**: [UpdateExternalValidationStatusParameter](#updateexternalvalidationstatusparameter)
* **Output**: [SolutionVersion](#solutionversion)

## AdditionalData
### Properties
* **workflowId**: string: Id of the workflow.

## AvailableSolutionTemplateVersion
### Properties
* **isConfigured**: bool (Required): Has this solution template version been configured
* **latestConfigRevision**: string (Required): Latest Configuration Revision
* **solutionTemplateVersion**: string (Required): Solution template Version

## BulkDeploySolutionParameter
### Properties
* **targets**: [BulkDeployTargetDetails](#bulkdeploytargetdetails)[] (Required): Targets to which solution needs to be deployed

## BulkDeployTargetDetails
### Properties
* **solutionVersionId**: string (Required): ArmId of Target Solution Version

## BulkPublishSolutionParameter
### Properties
* **solutionConfiguration**: string: Configuration of solution
* **solutionDependencies**: [SolutionDependencyParameter](#solutiondependencyparameter)[]: Solution dependencies
* **solutionInstanceName**: string {pattern: "^(?!v-)(?!.*-v-)[a-zA-Z0-9]([-a-zA-Z0-9]*[a-zA-Z0-9])?(\.[a-zA-Z0-9]([-a-zA-Z0-9]*[a-zA-Z0-9])?)*$"}: Name of the solution instance
* **targets**: [BulkPublishTargetDetails](#bulkpublishtargetdetails)[] (Required): Targets to which solution needs to be published

## BulkPublishTargetDetails
### Properties
* **solutionConfiguration**: string: Configuration of solution
* **solutionDependencies**: [SolutionDependencyParameter](#solutiondependencyparameter)[]: Solution dependencies
* **solutionInstanceName**: string {pattern: "^(?!v-)(?!.*-v-)[a-zA-Z0-9]([-a-zA-Z0-9]*[a-zA-Z0-9])?(\.[a-zA-Z0-9]([-a-zA-Z0-9]*[a-zA-Z0-9])?)*$"}: Name of the solution instance
* **solutionVersionId**: string: ArmId of Target Solution Version
* **targetId**: string (Required): ArmId of Target

## BulkReviewSolutionParameter
### Properties
* **solutionConfiguration**: string: Configuration of solution
* **solutionDependencies**: [SolutionDependencyParameter](#solutiondependencyparameter)[]: Solution dependencies
* **solutionInstanceName**: string {pattern: "^(?!v-)(?!.*-v-)[a-zA-Z0-9]([-a-zA-Z0-9]*[a-zA-Z0-9])?(\.[a-zA-Z0-9]([-a-zA-Z0-9]*[a-zA-Z0-9])?)*$"}: Name of the solution instance
* **targets**: [BulkReviewTargetDetails](#bulkreviewtargetdetails)[] (Required): Targets to which solution needs to be published

## BulkReviewTargetDetails
### Properties
* **solutionConfiguration**: string: Configuration of solution
* **solutionDependencies**: [SolutionDependencyParameter](#solutiondependencyparameter)[]: Solution dependencies
* **solutionInstanceName**: string {pattern: "^(?!v-)(?!.*-v-)[a-zA-Z0-9]([-a-zA-Z0-9]*[a-zA-Z0-9])?(\.[a-zA-Z0-9]([-a-zA-Z0-9]*[a-zA-Z0-9])?)*$"}: Name of the solution instance
* **targetId**: string (Required): ArmId of Target

## Capability
### Properties
* **description**: string (Required): Description of Capability
* **name**: string (Required): Name of Capability
* **state**: 'active' | 'inactive' | string: State of resource

## ComponentStatus
### Properties
* **name**: string: Component name
* **status**: string: Component status

## ConfigTemplateMetadataProperties
### Properties
* **contextId**: string: ArmId of Context
* **linkedHierarchies**: [HierarchyMetadata](#hierarchymetadata)[]: Hierarchy ARM Ids
* **provisioningState**: 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'InProgress' | 'Initialized' | string (ReadOnly): Provisioning state of resource
* **templateUniqueIdentifier**: string (ReadOnly): Unique identifier for the config template, generated by the system
* **unLinkedHierarchies**: [HierarchyMetadata](#hierarchymetadata)[]: Hierarchy ARM Ids

## ConfigTemplateProperties
### Properties
* **description**: string (Required): Description of config template
* **latestVersion**: string (ReadOnly): Latest config template version
* **provisioningState**: 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'InProgress' | 'Initialized' | string (ReadOnly): Provisioning state of resource
* **uniqueIdentifier**: string (ReadOnly): A unique identifier for the config template, generated by the system

## ConfigTemplateSchemaProperties
### Properties
* **provisioningState**: 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'InProgress' | 'Initialized' | string (ReadOnly): Provisioning state of resource
* **templateUniqueIdentifier**: string (ReadOnly): Unique identifier for the config template, generated by the system
* **value**: [TypeSpec.Record](#typespecrecord) | string (ReadOnly): Value of schema

## ConfigTemplateVersion
### Properties
* **eTag**: string (ReadOnly): If eTag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.
* **id**: string (ReadOnly): Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}
* **name**: string {pattern: "^[0-9]+\.[0-9]+\.[0-9]+$"} (Required, ReadOnly): The name of the ConfigTemplateVersion
* **properties**: [ConfigTemplateVersionProperties](#configtemplateversionproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: string (ReadOnly): The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"

## ConfigTemplateVersionProperties
### Properties
* **configurations**: [TypeSpec.Record](#typespecrecord) | string (Required): Configuration values
* **provisioningState**: 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'InProgress' | 'Initialized' | string (ReadOnly): Provisioning state of resource

## ConfigTemplateVersionWithUpdateType
### Properties
* **configTemplateVersion**: [ConfigTemplateVersion](#configtemplateversion) (Required): Config Template Version
* **updateType**: 'Major' | 'Minor' | 'Patch' | string: Update type
* **version**: string {pattern: "^(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)$"}: Version to create

## ConfigurationProperties
### Properties
* **provisioningState**: 'Canceled' | 'Failed' | 'Succeeded' | string (ReadOnly): Provisioning state of resource

## ConfigurationReferenceProperties
### Properties
* **configurationResourceId**: string: ArmId of Configuration resource
* **provisioningState**: 'Canceled' | 'Failed' | 'Succeeded' | string (ReadOnly): The status of the last operation.

## ContextProperties
### Properties
* **capabilities**: [Capability](#capability)[] (Required): List of Capabilities
* **hierarchies**: [Hierarchy](#hierarchy)[] (Required): List of Hierarchies
* **provisioningState**: 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'InProgress' | 'Initialized' | string (ReadOnly): Provisioning state of resource
* **uniqueIdentifier**: string (ReadOnly): A unique identifier for the context, generated by the system

## DeploymentStatus
### Properties
* **deployed**: int: Indicates if Instance is deployed
* **expectedRunningJobId**: int: The expected running job id
* **generation**: int: Deployment Generation
* **lastModified**: string: The lastModified of the Status
* **runningJobId**: int: The running job id
* **status**: string: Deployment status
* **statusDetails**: string: Status details
* **targetStatuses**: [TargetStatus](#targetstatus)[]: Target resource statuses

## DiagnosticProperties
### Properties
* **provisioningState**: 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'InProgress' | 'Initialized' | string (ReadOnly): The status of the last operation.

## DynamicConfigurationProperties
### Properties
* **currentVersion**: string (Required): Current Version of dynamic configuration
* **displayName**: string (ReadOnly): Display name of the dynamic configuration
* **dynamicConfigurationModel**: 'Application' | 'Common' | string (ReadOnly): Type of dynamic configuration model
* **dynamicConfigurationType**: 'Hierarchy' | 'Shared' | string (ReadOnly): Type of dynamic configuration
* **provisioningState**: 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'InProgress' | 'Initialized' | string (ReadOnly): Provisioning state of resource

## DynamicConfigurationVersionProperties
### Properties
* **displayState**: string (ReadOnly): Display state
* **dynamicSchemaVersionId**: string (ReadOnly): Dynamic schema version Id for configuration
* **provisioningState**: 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'InProgress' | 'Initialized' | string (ReadOnly): Provisioning state of resource
* **schemaId**: string (ReadOnly): Schema Id for configuration
* **state**: 'ConfigurationCompleted' | 'ConfigurationPending' | string (ReadOnly): Configuration state
* **values**: [TypeSpec.Record](#typespecrecord) | string (Required): Values of configuration version

## DynamicSchemaProperties
### Properties
* **configurationModel**: 'Application' | 'Common' | string (ReadOnly): Type of configuration model
* **configurationType**: 'Hierarchy' | 'Shared' | string (ReadOnly): Type of configuration
* **displayName**: string (ReadOnly): Display name of the dynamic schema
* **provisioningState**: 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'InProgress' | 'Initialized' | string (ReadOnly): Provisioning state of resource

## ErrorAction
### Properties
* **maxToleratedFailures**: int {minValue: 0}: Max tolerated failures
* **mode**: 'silentlyContinue' | 'stopOnAnyFailure' | 'stopOnNFailures' | string: Error action mode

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

## ExecutionProperties
### Properties
* **provisioningState**: 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'InProgress' | 'Initialized' | string (ReadOnly): Provisioning state of resource
* **specification**: [TypeSpec.Record](#typespecrecord): Execution specification
* **status**: [ExecutionStatus](#executionstatus) (ReadOnly): Status of Execution
* **workflowVersionId**: string (Required): Workflow version of execution

## ExecutionStatus
### Properties
* **stageHistory**: [StageStatus](#stagestatus)[]: target resource statuses
* **status**: int: Deployment status
* **statusMessage**: string: status details
* **updateTime**: string: The lastModified timestamp of the Status

## ExtendedLocation
### Properties
* **name**: string (Required): The name of the extended location.
* **type**: 'CustomLocation' | 'EdgeZone' | string (Required): The type of the extended location.

## Hierarchy
### Properties
* **description**: string (Required): Description of Hierarchy
* **name**: string (Required): Name of Hierarchy

## HierarchyConfigurationMetadataProperties
### Properties
* **configTemplateId**: string (ReadOnly): Configuration template Id
* **displayName**: string {minLength: 3, maxLength: 61, pattern: "^(?!v-)(?!.*-v-)[a-zA-Z0-9]([-a-zA-Z0-9]*[a-zA-Z0-9])?(\.[a-zA-Z0-9]([-a-zA-Z0-9]*[a-zA-Z0-9])?)*$"} (ReadOnly): Display name of the hierarchy configuration metadata resource

## HierarchyConfigurationMetadataVersionProperties
### Properties
* **configTemplateVersionId**: string (ReadOnly): Configuration template version Id
* **configurationStatus**: 'ConfigurationCompleted' | 'ConfigurationPending' | string (ReadOnly): Configuration status of the config template version
* **dynamicConfigurationVersionId**: string (ReadOnly): Dynamic Configuration Id for the config template version
* **parentDisplayName**: string {minLength: 3, maxLength: 61, pattern: "^(?!v-)(?!.*-v-)[a-zA-Z0-9]([-a-zA-Z0-9]*[a-zA-Z0-9])?(\.[a-zA-Z0-9]([-a-zA-Z0-9]*[a-zA-Z0-9])?)*$"} (ReadOnly): Display name of the hierarchy configuration metadata resource
* **schemaId**: string (ReadOnly): Schema Id for the config template version at the hierarchy

## HierarchyMetadata
### Properties
* **hierarchyIds**: string[]: Hierarchy Ids
* **level**: string: Hierarchy Level

## HierarchySelector
### Properties
* **contextId**: string (Required): Context Id
* **hierarchyIds**: string[]: Hierarchy Ids
* **level**: string: Hierarchy Level

## InstallSolutionParameter
### Properties
* **solutionVersionId**: string (Required): Solution Version ARM Id

## InstanceHistoryProperties
### Properties
* **activeState**: 'active' | 'inactive' | string: State of instance
* **provisioningState**: 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'InProgress' | 'Initialized' | string (ReadOnly): Provisioning state of resource
* **reconciliationPolicy**: [ReconciliationPolicyProperties](#reconciliationpolicyproperties) (ReadOnly): Reconciliation policy of instance
* **solutionScope**: string (ReadOnly): Scope of instance
* **solutionVersion**: [SolutionVersionSnapshot](#solutionversionsnapshot) (Required, ReadOnly): Solution version of instance
* **status**: [DeploymentStatus](#deploymentstatus) (ReadOnly): Deployment Status of instance
* **target**: [TargetSnapshot](#targetsnapshot) (Required, ReadOnly): Target of instance

## InstanceProperties
### Properties
* **activeState**: 'active' | 'inactive' | string: State of instance
* **deploymentTimestampEpoch**: int (ReadOnly): Deployment timestamp of instance
* **provisioningState**: 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'InProgress' | 'Initialized' | string (ReadOnly): Provisioning state of resource
* **reconciliationPolicy**: [ReconciliationPolicyProperties](#reconciliationpolicyproperties): Reconciliation policy of instance
* **solutionScope**: string {pattern: "^[a-z0-9]([-a-z0-9]*[a-z0-9])?$"}: Scope of instance
* **solutionVersionId**: string (Required): Solution version of instance
* **status**: [DeploymentStatus](#deploymentstatus) (ReadOnly): Status of instance
* **targetId**: string (Required): Target of instance

## JobParameterBase
* **Discriminator**: jobType

### Base Properties

### DeployJobParameter
#### Properties
* **jobType**: 'deploy' (Required): Job type discriminator value
* **parameter**: [InstallSolutionParameter](#installsolutionparameter)

### PublishJobParameter
#### Properties
* **jobType**: 'publish' (Required): Job type discriminator value
* **parameter**: [SolutionVersionParameter](#solutionversionparameter)

### UninstallJobParameter
#### Properties
* **jobType**: 'uninstall' (Required): Job type discriminator value
* **parameter**: [UninstallSolutionParameter](#uninstallsolutionparameter)


## JobProperties
### Properties
* **additionalData**: [AdditionalData](#additionaldata): Additional metadata or properties.
* **correlationId**: string: Correlation ID for tracking.
* **endTime**: string: End time of the job (ISO8601).
* **errorDetails**: [ErrorDetail](#errordetail) (ReadOnly): Error Details if any failure is there
* **jobParameter**: [JobParameterBase](#jobparameterbase): Parameters for the job.
* **jobType**: 'deploy' | 'externalValidation' | 'publish' | 'staging' | 'uninstall' | string (Required): The type of job.
* **provisioningState**: 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'InProgress' | 'Initialized' | string (ReadOnly): Provisioning state of the resource.
* **startTime**: string: Start time of the job (ISO8601).
* **status**: 'Failed' | 'InProgress' | 'NotStarted' | 'Succeeded' | string (Required): Status of the job.
* **steps**: [JobStep](#jobstep)[]: Steps and substatuses for the job.
* **triggeredBy**: string: The OID or identity that triggered the job.

## JobStep
### Properties
* **endTime**: string: End time of the step (ISO8601)
* **errorDetails**: [ErrorDetail](#errordetail) (ReadOnly): Error Details if any failure is there
* **message**: string: Message for the step
* **name**: string (Required): Name of the step
* **startTime**: string: Start time of the step (ISO8601)
* **statistics**: [JobStepStatisticsBase](#jobstepstatisticsbase): Statistics for the step
* **status**: 'Failed' | 'InProgress' | 'NotStarted' | 'Succeeded' | string (Required): Status of the step
* **steps**: [JobStep](#jobstep)[]: Nested substeps for this step

## JobStepStatisticsBase
* **Discriminator**: statisticsType

### Base Properties

### DeployJobStepStatistics
#### Properties
* **failedCount**: int: Count of failed items in this step
* **statisticsType**: 'deploy' (Required): Statistics type discriminator value
* **successCount**: int: Count of successful items in this step
* **totalCount**: int: Total count of items processed in this step

### PublishJobStepStatistics
#### Properties
* **failedCount**: int: Count of failed items in this step
* **statisticsType**: 'publish' (Required): Statistics type discriminator value
* **successCount**: int: Count of successful items in this step
* **totalCount**: int: Total count of items processed in this step

### UninstallJobStepStatistics
#### Properties
* **failedCount**: int: Count of failed items in this step
* **statisticsType**: 'uninstall' (Required): Statistics type discriminator value
* **successCount**: int: Count of successful items in this step
* **totalCount**: int: Total count of items processed in this step


## ReconciliationPolicyProperties
### Properties
* **interval**: string (Required): Policy interval
* **state**: 'active' | 'inactive' | string (Required): The state of the ReconciliationPolicy

## Record
### Properties
### Additional Properties
* **Additional Properties Type**: string

## Record
### Properties
### Additional Properties
* **Additional Properties Type**: string

## RemoveRevisionParameter
### Properties
* **solutionTemplateId**: string (Required): Solution Template ARM Id
* **solutionVersion**: string (Required): Solution Version Name

## RemoveVersionResponse
### Properties
* **status**: string (Required): Status for remove version response

## ResolvedConfiguration
### Properties
* **configuration**: string (Required): Resolved Configuration as string

## SchemaProperties
### Properties
* **currentVersion**: string (ReadOnly): Current Version of schema
* **provisioningState**: 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'InProgress' | 'Initialized' | string (ReadOnly): Provisioning state of resource

## SchemaReferenceProperties
### Properties
* **provisioningState**: 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'InProgress' | 'Initialized' | string (ReadOnly): Provisioning state of resource
* **schemaId**: string (Required): Schema Id of schema reference

## SchemaVersion
### Properties
* **eTag**: string (ReadOnly): If eTag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.
* **id**: string (ReadOnly): Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}
* **name**: string {pattern: "^[0-9]+\.[0-9]+\.[0-9]+$"} (Required, ReadOnly): The name of the SchemaVersion
* **properties**: [SchemaVersionProperties](#schemaversionproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: string (ReadOnly): The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"

## SchemaVersionProperties
### Properties
* **provisioningState**: 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'InProgress' | 'Initialized' | string (ReadOnly): Provisioning state of resource
* **value**: [TypeSpec.Record](#typespecrecord) | string (Required): Value of schema version

## SchemaVersionWithUpdateType
### Properties
* **schemaVersion**: [SchemaVersion](#schemaversion) (Required): Schema Version
* **updateType**: 'Major' | 'Minor' | 'Patch' | string: Update type
* **version**: string {pattern: "^(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)$"}: Version to create

## SiteReferenceProperties
### Properties
* **provisioningState**: 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'InProgress' | 'Initialized' | string (ReadOnly): Provisioning State
* **siteId**: string (Required): Azure Resource ID for Site

## SolutionDependency
### Properties
* **dependencies**: [SolutionDependency](#solutiondependency)[]: Solution dependencies
* **solutionInstanceName**: string {maxLength: 24, pattern: "^(?!v-)(?!.*-v-)[a-zA-Z0-9]([-a-zA-Z0-9]*[a-zA-Z0-9])?(\.[a-zA-Z0-9]([-a-zA-Z0-9]*[a-zA-Z0-9])?)*$"}: Solution Instance Name
* **solutionTemplateVersionId**: string (Required): Solution Template Version Id
* **solutionVersionId**: string (Required): Solution Version Id
* **targetId**: string (Required): Target Id

## SolutionDependencyParameter
### Properties
* **dependencies**: [SolutionDependencyParameter](#solutiondependencyparameter)[]: Solution dependencies
* **solutionInstanceName**: string {maxLength: 24, pattern: "^(?!v-)(?!.*-v-)[a-zA-Z0-9]([-a-zA-Z0-9]*[a-zA-Z0-9])?(\.[a-zA-Z0-9]([-a-zA-Z0-9]*[a-zA-Z0-9])?)*$"}: Solution Instance Name
* **solutionTemplateId**: string: Solution Template Id
* **solutionTemplateVersion**: string: Solution Template Version
* **solutionVersionId**: string: Solution Version Id
* **targetId**: string: Target Id

## SolutionDeploymentProperties
### Properties
* **input**: [TypeSpec.Record](#typespecrecord): Input field
* **output**: [TypeSpec.Record](#typespecrecord) (ReadOnly): Output field
* **provisioningState**: 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'InProgress' | 'Initialized' | string (ReadOnly): Provisioning state of resource
* **solutionTemplateProperties**: [SolutionTemplateMetadata](#solutiontemplatemetadata) (Required): Target properties
* **targetProperties**: [TargetMetadata](#targetmetadata) (Required): Target properties

## SolutionMetadataProperties
### Properties
* **currentVersion**: string (ReadOnly): Current solution template version
* **displayName**: string {minLength: 3, maxLength: 61, pattern: "^(?!v-)(?!.*-v-)[a-zA-Z0-9]([-a-zA-Z0-9]*[a-zA-Z0-9])?(\.[a-zA-Z0-9]([-a-zA-Z0-9]*[a-zA-Z0-9])?)*$"} (ReadOnly): Display name of the solution metadata resource
* **latestVersion**: string (ReadOnly): Latest solution template version
* **solutionTemplateId**: string (ReadOnly): Solution template Id

## SolutionMetadataVersionProperties
### Properties
* **configurationStatus**: 'ConfigurationCompleted' | 'ConfigurationPending' | string (ReadOnly): Configuration status of the solution template version
* **dynamicConfigurationVersionId**: string (ReadOnly): Dynamic Configuration Id for the solution template version
* **parentDisplayName**: string {minLength: 3, maxLength: 61, pattern: "^(?!v-)(?!.*-v-)[a-zA-Z0-9]([-a-zA-Z0-9]*[a-zA-Z0-9])?(\.[a-zA-Z0-9]([-a-zA-Z0-9]*[a-zA-Z0-9])?)*$"} (ReadOnly): Display name of the solution metadata resource
* **schemaId**: string (ReadOnly): Schema Id for the solution template version at the hierarchy
* **solutionTemplateVersionId**: string (ReadOnly): Solution template version Id

## SolutionProperties
### Properties
* **availableSolutionTemplateVersions**: [AvailableSolutionTemplateVersion](#availablesolutiontemplateversion)[] (ReadOnly): List of latest revisions for available solution template versions
* **displayName**: string (ReadOnly): Display name of the solution
* **provisioningState**: 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'InProgress' | 'Initialized' | string (ReadOnly): Provisioning state of resource
* **solutionTemplateId**: string (ReadOnly): Solution template Id

## SolutionSchemaProperties
### Properties
* **level**: string (ReadOnly): Hierarchy Level
* **provisioningState**: 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'InProgress' | 'Initialized' | string (ReadOnly): Provisioning state of resource
* **templateUniqueIdentifier**: string (ReadOnly): Unique identifier for the solution template, generated by the system
* **value**: [TypeSpec.Record](#typespecrecord) | string (ReadOnly): Value of schema

## SolutionTemplateMetadata
### Properties
* **name**: string (Required): Solution template name
* **resourceGroupName**: string: Solution template resource group
* **subscriptionId**: string: Solution template subscription
* **version**: string (Required): Solution template version

## SolutionTemplateParameter
### Properties
* **solutionDependencies**: [SolutionDependencyParameter](#solutiondependencyparameter)[]: Solution Dependencies
* **solutionInstanceName**: string {pattern: "^(?!v-)(?!.*-v-)[a-zA-Z0-9]([-a-zA-Z0-9]*[a-zA-Z0-9])?(\.[a-zA-Z0-9]([-a-zA-Z0-9]*[a-zA-Z0-9])?)*$"}: Solution Instance Name
* **solutionTemplateVersionId**: string (Required): Solution Template Version ARM Id

## SolutionTemplateProperties
### Properties
* **capabilities**: string[] (Required): List of capabilities
* **description**: string (Required): Description of Solution template
* **enableExternalValidation**: bool: Flag to enable external validation
* **latestVersion**: string (ReadOnly): Latest solution template version
* **provisioningState**: 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'InProgress' | 'Initialized' | string (ReadOnly): Provisioning state of resource
* **state**: 'active' | 'inactive' | string: State of resource
* **uniqueIdentifier**: string (ReadOnly): A unique identifier for the solution template, generated by the system

## SolutionTemplateVersion
### Properties
* **eTag**: string (ReadOnly): If eTag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.
* **id**: string (ReadOnly): Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}
* **name**: string {pattern: "^[0-9]+\.[0-9]+\.[0-9]+$"} (Required, ReadOnly): The name of the SolutionTemplateVersion
* **properties**: [SolutionTemplateVersionProperties](#solutiontemplateversionproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: string (ReadOnly): The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"

## SolutionTemplateVersionProperties
### Properties
* **configurations**: [TypeSpec.Record](#typespecrecord) | string: Config expressions for this solution version
* **internalState**: 'PendingValidation' | 'Validated' | 'ValidatedWithSchema' | 'ValidatedWithoutSchema' | string (ReadOnly): Internal State of resource
* **orchestratorType**: 'TO' | string: Orchestrator type
* **provisioningState**: 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'InProgress' | 'Initialized' | string (ReadOnly): Provisioning state of resource
* **specification**: [TypeSpec.Record](#typespecrecord) (Required): App components spec

## SolutionTemplateVersionWithUpdateType
### Properties
* **solutionTemplateVersion**: [SolutionTemplateVersion](#solutiontemplateversion) (Required): Solution Template Version
* **updateType**: 'Major' | 'Minor' | 'Patch' | string: Update type
* **version**: string {pattern: "^(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)$"}: Version to create

## SolutionVersion
### Properties
* **eTag**: string (ReadOnly): If eTag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.
* **extendedLocation**: [ExtendedLocation](#extendedlocation): The extended location of the resource.
* **id**: string (ReadOnly): Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}
* **name**: string {minLength: 7, maxLength: 61, pattern: "^(?!v-)(?!.*-v-)[a-zA-Z0-9]([-a-zA-Z0-9]*[a-zA-Z0-9])?(\.[a-zA-Z0-9]([-a-zA-Z0-9]*[a-zA-Z0-9])?)*$"} (Required, ReadOnly): Name of the solution version
* **properties**: [SolutionVersionProperties](#solutionversionproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: string (ReadOnly): The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"

## SolutionVersionParameter
### Properties
* **solutionVersionId**: string (Required): Solution Version ARM Id

## SolutionVersionProperties
### Properties
* **actionType**: 'deploy' | 'externalValidation' | 'publish' | 'staging' | 'uninstall' | string (ReadOnly): The type of the latest action performed on this solution version.
* **configuration**: [TypeSpec.Record](#typespecrecord) | string (ReadOnly): Resolved configuration values
* **currentStage**: [StageMap](#stagemap) (ReadOnly): Current Stage of revision
* **errorDetails**: [ErrorDetail](#errordetail) (ReadOnly): Error Details if any failure is there
* **externalValidationId**: string (ReadOnly): External validation id
* **latestActionTrackingUri**: string (ReadOnly): The URI for tracking the latest action performed on this solution version.
* **latestActionTriggeredBy**: string (ReadOnly): Object Id of user who triggered the latest action on this solution version.
* **provisioningState**: 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'InProgress' | 'Initialized' | string (ReadOnly): Provisioning state of resource
* **reviewId**: string (ReadOnly): Review id of resolved config for this solution version
* **revision**: int (ReadOnly): Revision number of resolved config for this solution version
* **solutionDependencies**: [SolutionDependency](#solutiondependency)[] (ReadOnly): Solution Dependency Context
* **solutionInstanceName**: string {pattern: "^(?!v-)(?!.*-v-)[a-zA-Z0-9]([-a-zA-Z0-9]*[a-zA-Z0-9])?(\.[a-zA-Z0-9]([-a-zA-Z0-9]*[a-zA-Z0-9])?)*$"} (ReadOnly): Solution instance name
* **solutionTemplateVersionId**: string (ReadOnly): Solution Template Version Id
* **specification**: [TypeSpec.Record](#typespecrecord) (Required): App components spec
* **stages**: [StageMap](#stagemap)[] (ReadOnly): Stages of revision
* **state**: 'Deployed' | 'Deploying' | 'ExternalValidationFailed' | 'Failed' | 'InReview' | 'NotApplicable' | 'PendingExternalValidation' | 'ReadyToDeploy' | 'ReadyToUpgrade' | 'Staging' | 'Undeployed' | 'UpgradeInReview' | string (ReadOnly): State of solution instance
* **targetDisplayName**: string (ReadOnly): Name of applicable target's display name
* **targetLevelConfiguration**: [TypeSpec.Record](#typespecrecord) | string (ReadOnly): Configuration on the line level across all solution template versions

## SolutionVersionSnapshot
### Properties
* **solutionVersionId**: string: Solution version of instance
* **specification**: [TypeSpec.Record](#typespecrecord): App components spec

## StageMap
### Properties
* **childStages**: [StageMap](#stagemap)[] (ReadOnly): Child stages which represents more granular level stage status if any
* **displayState**: string (Required, ReadOnly): Display State
* **endTime**: string (ReadOnly): Stage end time
* **stage**: 'Configuration' | 'Deployment' | 'ExternalValidation' | 'Publish' | 'Staging' | 'Uninstallation' | 'Unstaging' | string (Required, ReadOnly): Stage name
* **startTime**: string (ReadOnly): Stage start time
* **status**: 'Completed' | 'Failed' | 'InProgress' | 'None' | 'Pending' | string (Required, ReadOnly): Stage status

## StageSpec
### Properties
* **name**: string (Required): Name of Stage
* **specification**: [TypeSpec.Record](#typespecrecord): Stage specification
* **taskOption**: [TaskOption](#taskoption): Task option for the stage
* **tasks**: [TaskSpec](#taskspec)[]: List of tasks in the stage

## StageStatus
### Properties
* **errorMessage**: string: Error message
* **inputs**: [TypeSpec.Record](#typespecrecord): The inputs of the StageHistory, Inputs holds a key-value map of user-defined parameters for the initial stage
* **isActive**: 'active' | 'inactive' | string: whether this stage is active or inactive
* **nextstage**: string: Next stage
* **outputs**: [TypeSpec.Record](#typespecrecord): The outputs of the StageHistory, it is different as the different input stages.
* **stage**: string: Current stage
* **status**: int: Deployment status
* **statusMessage**: string: Status message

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

## TargetMetadata
### Properties
* **capabilities**: string[]: List of capabilities
* **targetIds**: string[]: ARM resource IDs of the Targets resources

## TargetProperties
### Properties
* **capabilities**: string[] (Required): List of capabilities
* **contextId**: string (Required): ArmId of Context
* **description**: string (Required): Description of target
* **displayName**: string (Required): Display name of target
* **hierarchyLevel**: string (Required): Hierarchy Level
* **provisioningState**: 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'InProgress' | 'Initialized' | string (ReadOnly): Provisioning state of resource
* **solutionScope**: string {pattern: "^[a-z0-9]([-a-z0-9]*[a-z0-9])?$"}: Scope of the target resource
* **state**: 'active' | 'inactive' | string: State of resource
* **status**: [DeploymentStatus](#deploymentstatus) (ReadOnly): Status of target
* **targetSpecification**: [TypeSpec.Record](#typespecrecord): target spec

## TargetSnapshot
### Properties
* **solutionScope**: string: Scope of the target resource
* **targetId**: string: Target of instance
* **targetSpecification**: [TypeSpec.Record](#typespecrecord): target spec

## TargetStatus
### Properties
* **componentStatuses**: [ComponentStatus](#componentstatus)[]: Component statuses
* **name**: string: Target name
* **status**: string: Target status

## TaskOption
### Properties
* **concurrency**: int {minValue: 1, maxValue: 8}: Parallel worker numbers of the tasks
* **errorAction**: [ErrorAction](#erroraction): Error action for the tasks

## TaskSpec
### Properties
* **name**: string (Required): Name of Task
* **specification**: [TypeSpec.Record](#typespecrecord) (Required): Task specification
* **targetId**: string: Target ARM id

## TypeSpec.Record
### Properties
### Additional Properties
* **Additional Properties Type**: any

## UninstallSolutionParameter
### Properties
* **solutionInstanceName**: string: Solution Instance Name
* **solutionTemplateId**: string (Required): Solution Template ARM Id

## UpdateExternalValidationStatusParameter
### Properties
* **errorDetails**: [ErrorDetail](#errordetail): Error Details if any failure is there
* **externalValidationId**: string (Required): External validation id
* **solutionVersionId**: string (Required): Solution Version Id
* **validationStatus**: 'Invalid' | 'Valid' | string (Required): Validation Status of external validation

## VersionParameter
### Properties
* **version**: string (Required): Version of the Resource

## WorkflowProperties
### Properties
* **provisioningState**: 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'InProgress' | 'Initialized' | string (ReadOnly): Provisioning state of resource
* **workflowTemplateId**: string (ReadOnly): Workflow template Id

## WorkflowVersionProperties
### Properties
* **configuration**: string (ReadOnly): Resolved configuration values
* **provisioningState**: 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'InProgress' | 'Initialized' | string (ReadOnly): Provisioning state of resource
* **reviewId**: string (ReadOnly): Review id of resolved config for this workflow version
* **revision**: int (ReadOnly): Revision number of resolved config for this workflow version
* **specification**: [TypeSpec.Record](#typespecrecord): Execution specification
* **stageSpec**: [StageSpec](#stagespec)[] (Required): A list of stage specs
* **state**: 'Deployed' | 'Deploying' | 'ExternalValidationFailed' | 'Failed' | 'InReview' | 'NotApplicable' | 'PendingExternalValidation' | 'ReadyToDeploy' | 'ReadyToUpgrade' | 'Staging' | 'Undeployed' | 'UpgradeInReview' | string (ReadOnly): State of workflow version

