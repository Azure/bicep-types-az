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
* **provisioningState**: 'Canceled' | 'Failed' | 'Running' | 'Succeeded' | string (ReadOnly): The provisioning state derived from the log collection service's job state.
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

## SystemData
### Properties
* **createdAt**: string: The timestamp of resource creation (UTC).
* **createdBy**: string: The identity that created the resource.
* **createdByType**: 'Application' | 'Key' | 'ManagedIdentity' | 'User' | string: The type of identity that created the resource.
* **lastModifiedAt**: string: The timestamp of resource last modification (UTC)
* **lastModifiedBy**: string: The identity that last modified the resource.
* **lastModifiedByType**: 'Application' | 'Key' | 'ManagedIdentity' | 'User' | string: The type of identity that last modified the resource.

