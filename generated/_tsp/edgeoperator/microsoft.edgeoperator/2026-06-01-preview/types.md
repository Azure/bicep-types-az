# Microsoft.EdgeOperator @ 2026-06-01-preview

## Resource Microsoft.EdgeOperator/logCollections@2026-06-01-preview
* **Readable Scope(s)**: Subscription
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-06-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$"} (Required, DeployTimeConstant): The resource name
* **properties**: [LogCollectionProperties](#logcollectionproperties) (ReadOnly): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.EdgeOperator/logCollections' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.EdgeOperator/observabilityConfiguration@2026-06-01-preview
* **Readable Scope(s)**: Subscription
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-06-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: 'default' (Required, DeployTimeConstant): The resource name
* **properties**: [ObservabilityConfigurationProperties](#observabilityconfigurationproperties) (ReadOnly): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.EdgeOperator/observabilityConfiguration' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.EdgeOperator/systemConfiguration@2026-06-01-preview
* **Readable Scope(s)**: Subscription
* **Writable Scope(s)**: Subscription
### Properties
* **apiVersion**: '2026-06-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: 'default' (Required, DeployTimeConstant): The resource name
* **properties**: [SystemConfigurationProperties](#systemconfigurationproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.EdgeOperator/systemConfiguration' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.EdgeOperator/systemReadiness@2026-06-01-preview
* **Readable Scope(s)**: Subscription
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-06-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: 'default' (Required, DeployTimeConstant): The resource name
* **properties**: [SystemReadinessProperties](#systemreadinessproperties) (ReadOnly): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.EdgeOperator/systemReadiness' (ReadOnly, DeployTimeConstant): The resource type

## Function collectLogs (Microsoft.EdgeOperator@2026-06-01-preview)
* **Resource**: Microsoft.EdgeOperator
* **ApiVersion**: 2026-06-01-preview
* **Input**: [CollectLogsRequest](#collectlogsrequest)
* **Output**: any

## Function collectLogsIndirect (Microsoft.EdgeOperator@2026-06-01-preview)
* **Resource**: Microsoft.EdgeOperator
* **ApiVersion**: 2026-06-01-preview
* **Input**: [CollectLogsIndirectRequest](#collectlogsindirectrequest)
* **Output**: any

## CollectLogsIndirectRequest
### Properties
* **filterRoles**: string[]: The roles to collect logs from. Omit to use the service's default role selection.
* **logRangeEndTime**: string (Required): The end of the log collection time range, in UTC. Must be later than logRangeStartTime.
* **logRangeStartTime**: string (Required): The start of the log collection time range, in UTC.
* **saveToPath**: string {minLength: 1} (Required): The absolute UNC path to the destination file share where the collected logs
are saved, for example `\\fileserver\share\logs`.
The destination must be accessible to the log-collection backend.
* **userName**: string: The user name used to access the destination path, when authentication is required.
* **userPassword**: string {sensitive}: The password used to access the destination path, when authentication is required.

## CollectLogsRequest
### Properties
* **filterRoles**: string[]: The roles to collect logs from. Omit to use the service's default role selection.
* **logRangeEndTime**: string (Required): The end of the log collection time range, in UTC. Must be later than logRangeStartTime.
* **logRangeStartTime**: string (Required): The start of the log collection time range, in UTC.

## LogCollectionErrorDetails
### Properties
* **code**: string (ReadOnly): The service-defined error code. Omitted when no code is available.
* **message**: string (ReadOnly): The error message. Omitted when no message is available.

## LogCollectionProperties
### Properties
* **collectionEndTime**: string (ReadOnly): The collection completion time in UTC, when available in job history.
* **collectionStartTime**: string (ReadOnly): The collection start time in UTC, when available in job history.
* **error**: [LogCollectionErrorDetails](#logcollectionerrordetails) (ReadOnly): The error details associated with the job. Omitted when the service reports no error.
* **jobEndTime**: string (ReadOnly): The job completion time in UTC, when available.
* **jobStartTime**: string (ReadOnly): The job start time in UTC, when available.
* **jobType**: 'OnDemand' | 'Scheduled' | string (ReadOnly): The job type, when available in job history.
* **logRangeEndTime**: string (ReadOnly): The requested end of the log time range in UTC, when available in job history.
* **logRangeStartTime**: string (ReadOnly): The requested start of the log time range in UTC, when available in job history.
* **provisioningState**: 'Canceled' | 'Failed' | 'Succeeded' | string | 'Running' (ReadOnly): The provisioning state derived from the log collection service's job state.
* **reason**: string (ReadOnly): A free-text description of why the job ran, when available in job history.
* **saveToPath**: string (ReadOnly): The absolute UNC path to the destination file share where the collected logs
are saved, for example `\\fileserver\share\logs`.
Present only when storageKind is FileShare.
* **storageKind**: 'Azure' | 'FileShare' | string (ReadOnly): Where the collected logs are delivered, when available in job history.
* **uploadDetails**: [LogCollectionUploadDetails](#logcollectionuploaddetails) (ReadOnly): The upload details associated with the job. Omitted when the service reports no upload details.

## LogCollectionUploadDetails
### Properties
* **uploadDirectory**: string (ReadOnly): The directory containing the uploaded logs. Omitted when unavailable.
* **uploadNumberOfFiles**: int (ReadOnly): The number of collected log files, as reported by the log collection service.
* **uploadSizeInMb**: int (ReadOnly): The size in megabytes of the collected logs, as reported by the log collection service.
* **uploadStartTime**: string (ReadOnly): The upload start time in UTC. Omitted when unavailable.

## ObservabilityConfigurationProperties
### Properties
* **cloud**: string (ReadOnly): The cloud environment name. Defaults to `AzureCloud` when omitted by the service.
* **location**: string (ReadOnly): The Azure region where the observability configuration applies.
* **originalLocation**: string (ReadOnly): The original Azure region when the service remapped the requested location.
* **provisioningState**: 'Canceled' | 'Failed' | 'Succeeded' | string (ReadOnly): The provisioning state of the resource.
* **resourceGroup**: string (ReadOnly): The resource group that owns the observability configuration.
* **servicePrincipalId**: string (ReadOnly): The Microsoft Entra application ID used for observability authentication.
* **subscriptionId**: string (ReadOnly): The customer Azure subscription ID associated with observability onboarding. This is distinct from the operator subscription ID in the request URI path.
* **tenantId**: string (ReadOnly): The Microsoft Entra tenant ID associated with the observability configuration.

## SystemConfigurationProperties
### Properties
* **automaticUpdatePreparationStatus**: 'Disabled' | 'Enabled' | string (ReadOnly): Indicates whether the system is prepared for an automatic update.
* **connectionIntent**: 'Connected' | 'Disconnected' | string: The connection intent for the system. Not yet set until configured.
* **deviceResourceId**: string: The resource ID of the device associated with this system configuration. Not yet set until configured.
* **dnsForwarderIpAddress**: string: The IP address of the DNS forwarder used by the system. Not yet set until configured.
* **externalDomainSuffix**: string (ReadOnly): The external domain suffix configured for the system.
* **externalTimeServers**: string[] (ReadOnly): The external time servers configured for the system.
* **imageVersion**: string (ReadOnly): The image version currently deployed on the system.
* **ingressNicDefaultGateway**: string (ReadOnly): The default gateway of the ingress network interface controller (NIC).
* **ingressNicIpAddress**: string (ReadOnly): The IP address of the ingress network interface controller (NIC).
* **ingressNicPrefixLength**: int (ReadOnly): The prefix length of the ingress network interface controller (NIC).
* **provisioningState**: 'Canceled' | 'Failed' | 'Succeeded' | string (ReadOnly): The provisioning state of the system configuration resource.
* **stampId**: string {pattern: "^[{]?[0-9a-fA-F]{8}-([0-9a-fA-F]{4}-){3}[0-9a-fA-F]{12}[}]?$"}: The identifier of the stamp hosting the system. Must be a valid GUID. Not yet set until configured.
* **telemetryOptOutStatus**: 'Disabled' | 'Enabled' | string (ReadOnly): Indicates whether the system has opted out of telemetry.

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

## SystemReadinessCategory
### Properties
* **categoryName**: string (Required): The provider-defined name of the readiness category (for example, `services`, `diagnostics`, `identity`, `networking`). Categories may be added, renamed, or removed without an API-version change and must be treated as an open string.
* **errorMessageDetails**: string[] (Required): The error messages reported for the category. The list is empty when no specific errors are available.
* **readinessPercentage**: int {minValue: 0, maxValue: 100} (Required): The readiness percentage reported by the category, from 0 (not ready) to 100 (fully ready).

## SystemReadinessProperties
### Properties
* **categories**: [SystemReadinessCategory](#systemreadinesscategory)[] (Required, ReadOnly): The readiness state reported for each provider-defined category.
* **systemReady**: bool (Required, ReadOnly): Indicates whether the system is ready. `true` when every readiness category has reported 100 percent.

