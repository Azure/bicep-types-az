# Microsoft.FoundryLocal @ 2026-12-01-preview

## Resource Microsoft.FoundryLocal/modelsServices@2026-12-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-12-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **extendedLocation**: [AzureResourceManagerCommonTypesExtendedLocation](#azureresourcemanagercommontypesextendedlocation) (Required): Custom Location of the Arc-enabled Kubernetes cluster. Cannot be changed after creation.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (Required): The geo-location where the resource lives
* **name**: string {minLength: 1, maxLength: 63, pattern: "^[a-z]([a-z0-9]*(-[a-z0-9]+)*)?$"} (Required, DeployTimeConstant): The resource name
* **properties**: [ModelsServiceProperties](#modelsserviceproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [TrackedResourceTags](#trackedresourcetags): Resource tags.
* **type**: 'Microsoft.FoundryLocal/modelsServices' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.FoundryLocal/modelsServices/modelDeployments@2026-12-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-12-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **extendedLocation**: [AzureResourceManagerCommonTypesExtendedLocation](#azureresourcemanagercommontypesextendedlocation) (Required): Custom Location of the Arc-enabled Kubernetes cluster. Cannot be changed after creation.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (Required): The geo-location where the resource lives
* **name**: string {minLength: 1, maxLength: 63, pattern: "^[a-z]([a-z0-9]*(-[a-z0-9]+)*)?$"} (Required, DeployTimeConstant): The resource name
* **properties**: [ModelDeploymentProperties](#modeldeploymentproperties) (Required): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [TrackedResourceTags](#trackedresourcetags): Resource tags.
* **type**: 'Microsoft.FoundryLocal/modelsServices/modelDeployments' (ReadOnly, DeployTimeConstant): The resource type

## AzureResourceManagerCommonTypesExtendedLocation
### Properties
* **name**: string (Required): The name of the extended location.
* **type**: 'CustomLocation' | 'EdgeZone' | string (Required): The type of the extended location.

## CustomModelSource
* **Discriminator**: kind

### Base Properties

### AzureMlCustomModelSource
#### Properties
* **assetId**: string {minLength: 1, maxLength: 256, pattern: "^azureml://registries/[A-Za-z0-9][A-Za-z0-9_-]*/models/[A-Za-z0-9][A-Za-z0-9_.-]*/versions/[A-Za-z0-9][A-Za-z0-9_.-]*$"}: Asset ID of a private model registered on the cluster, including an exact version. `compute` and `runtime` are inferred if omitted and must match the model if set. Omit `task`.
* **kind**: 'AzureML' (Required): The custom source type.
* **model**: string {minLength: 1, maxLength: 253}: Model name in the registry. Case-sensitive.
* **registry**: string {minLength: 1, maxLength: 253, pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$"}: Registry name, not a URL or resource ID. Case-insensitive.
* **tag**: string {minLength: 1, maxLength: 1024}: Model version, or 'latest' for the newest version when deployed.


## DeploymentModel
* **Discriminator**: kind

### Base Properties

### CatalogModel
#### Properties
* **assetId**: string {minLength: 1, maxLength: 256, pattern: "^azureml://registries/[A-Za-z0-9][A-Za-z0-9_-]*/models/[A-Za-z0-9][A-Za-z0-9_.-]*/versions/[A-Za-z0-9][A-Za-z0-9_.-]*$"} (Required): Asset ID of a Foundry Local catalog model, including an exact version. 'latest' is not supported.
* **kind**: 'Catalog' (Required): The model type.

### CustomModel
#### Properties
* **kind**: 'Custom' (Required): The model type.
* **source**: [CustomModelSource](#custommodelsource) (Required): Where the model comes from.
* **task**: string {minLength: 1, maxLength: 64}: Inference task, such as chat-completion or automatic-speech-recognition.

### MaasModel
#### Properties
* **backendRef**: string {minLength: 1, maxLength: 47, pattern: "^[a-z][a-z0-9-]{0,46}$"} (Required): Name of a MaaS backend configured on the cluster. Cannot be changed after creation.
* **format**: 'OpenAI' | string (Required): API format.
* **kind**: 'Maas' (Required): The model type.
* **maasDeploymentName**: string {minLength: 1, maxLength: 25, pattern: "^[a-z0-9]([a-z0-9-]{0,23}[a-z0-9])?$"} (Required): Name of the MaaS deployment. Cannot be changed after creation.
* **modelName**: string {minLength: 1, maxLength: 253} (Required): MaaS model name, for example 'gpt-4o'.
* **modelVersion**: string {minLength: 1, maxLength: 64} (Required): MaaS model version, for example '2024-08-06'.
* **sku**: [MaasSku](#maassku) (Required): SKU for the MaaS deployment.


## EndpointConfig
### Properties
* **exposure**: 'External' | 'Internal' | 'None' | string: Where the endpoint is reachable from.
* **host**: string {maxLength: 253}: Hostname the endpoint is served on.
* **path**: string: URL path override for the endpoint. If omitted, the endpoint is served under the deployment name and this property stays unset.
* **rewritePath**: string: Path that incoming requests are rewritten to.

## EppConfig
### Properties
* **enabled**: bool: Whether inference-aware load balancing is enabled. If omitted, the cluster default applies.

## MaasSku
### Properties
* **capacity**: int {minValue: 1, maxValue: 100000} (Required): Capacity units.
* **name**: string {minLength: 1, maxLength: 64} (Required): SKU name, for example 'ProvisionedManaged'. Cannot be changed after creation.

## ModelDeploymentCondition
### Properties
* **lastTransitionTime**: string: Time of the last transition.
* **message**: string: Human-readable message describing the condition.
* **reason**: string: Machine-readable reason for the last transition.
* **status**: 'False' | 'True' | 'Unknown' | string (Required): Condition status.
* **type**: 'Available' | 'Degraded' | 'Progressing' | string (Required): Condition type.

## ModelDeploymentProperties
### Properties
* **compute**: 'Cpu' | 'Gpu' | string: Compute type. Required when it cannot be derived from the model; if set, it must match the model. Returned only when set; the compute type in use is in `status.effectiveCompute`.
* **displayName**: string {maxLength: 256}: Human-readable deployment name.
* **endpoint**: [EndpointConfig](#endpointconfig): Inference endpoint configuration.
* **model**: [DeploymentModel](#deploymentmodel) (Required): The model to serve. Can be changed with PUT after creation, but not to or from a `Maas` model.
* **nodeSelector**: [ModelDeploymentPropertiesNodeSelector](#modeldeploymentpropertiesnodeselector): Node labels that replicas must be scheduled on.
* **provisioningState**: 'Accepted' | 'Canceled' | 'Deleting' | 'Failed' | 'Provisioning' | 'Succeeded' | string (ReadOnly): Provisioning state. `Failed` means the latest create or update was not applied; after a failed update the previous configuration can keep serving.
* **replicas**: int {minValue: 1, maxValue: 100}: Number of replicas. Defaults to 1.
* **resources**: [ResourceRequirements](#resourcerequirements): Resource requests and limits for each replica.
* **runtime**: 'Maas' | 'OnnxGenai' | 'Vllm' | string: Inference runtime. Required when it cannot be derived from the model; if set, it must match the model. Returned only when set; the runtime in use is in `status.effectiveRuntime`.
* **status**: [ModelDeploymentStatus](#modeldeploymentstatus) (ReadOnly): Observed status of the deployment.
* **tolerations**: [Toleration](#toleration)[]: Tolerations that allow replicas to run on tainted nodes.
* **vllmConfig**: [VllmConfig](#vllmconfig): vLLM settings. Used only when `runtime` is `Vllm`.
* **workloadType**: 'Generative' | 'Predictive' | string: Inference workload type. Defaults to `Generative`. Cannot be changed after creation.

## ModelDeploymentPropertiesNodeSelector
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ModelDeploymentStatus
### Properties
* **conditions**: [ModelDeploymentCondition](#modeldeploymentcondition)[]: Latest conditions.
* **effectiveCompute**: 'Cpu' | 'Gpu' | string: Compute type in use.
* **effectiveRuntime**: 'Maas' | 'OnnxGenai' | 'Vllm' | string: Inference runtime in use.
* **endpointUrl**: string: Inference endpoint URL, once ready.
* **lastObservedAt**: string: Time the status was last updated.
* **message**: string: Latest status message. Explains why the latest create or update failed, and whether the previous configuration is still serving.
* **phase**: 'Creating' | 'Error' | 'Pending' | 'Running' | 'Starting' | 'Terminating' | 'Updating' | string: Current lifecycle phase.
* **readyReplicas**: int {minValue: 0}: Number of replicas ready to serve.
* **resolvedModel**: [ResolvedModel](#resolvedmodel): The model currently serving. Can differ from `properties.model` after a failed update.

## ModelsServiceProperties
### Properties
* **displayName**: string {maxLength: 256}: Human-readable service name.
* **provisioningState**: 'Accepted' | 'Canceled' | 'Deleting' | 'Failed' | 'Provisioning' | 'Succeeded' | string (ReadOnly): Provisioning state of the service.
* **status**: [ModelsServiceStatus](#modelsservicestatus) (ReadOnly): Observed status of the service.

## ModelsServiceStatus
### Properties
* **message**: string: Latest status message. Explains why the latest create or update failed.

## ResolvedModel
### Properties
* **assetId**: string {maxLength: 256}: Model asset ID.
* **name**: string: Model name.
* **variant**: string: Model variant.

## ResourceLimits
### Properties
* **cpu**: string: CPU limit. If omitted, the cluster default applies.
* **gpu**: int {minValue: 0, maxValue: 8}: Number of GPUs. Required when `compute` is `Gpu`.
* **memory**: string: Memory limit. If omitted, the cluster default applies.

## ResourceRequests
### Properties
* **cpu**: string: CPU request, for example '500m' or '2'. If omitted, the cluster default applies.
* **memory**: string: Memory request, for example '512Mi' or '4Gi'. If omitted, the cluster default applies.

## ResourceRequirements
### Properties
* **limits**: [ResourceLimits](#resourcelimits): Resource limits.
* **requests**: [ResourceRequests](#resourcerequests): Resource requests.

## SystemData
### Properties
* **createdAt**: string: The timestamp of resource creation (UTC).
* **createdBy**: string: The identity that created the resource.
* **createdByType**: 'Application' | 'Key' | 'ManagedIdentity' | 'User' | string: The type of identity that created the resource.
* **lastModifiedAt**: string: The timestamp of resource last modification (UTC)
* **lastModifiedBy**: string: The identity that last modified the resource.
* **lastModifiedByType**: 'Application' | 'Key' | 'ManagedIdentity' | 'User' | string: The type of identity that last modified the resource.

## Toleration
### Properties
* **effect**: 'NoExecute' | 'NoSchedule' | 'PreferNoSchedule' | string (Required): Taint effect to tolerate.
* **key**: string {minLength: 1} (Required): Taint key to tolerate.
* **operator**: 'Equal' | 'Exists' | string (Required): `Equal` matches key and value; `Exists` matches the key only.
* **tolerationSeconds**: int {minValue: 0}: Seconds to tolerate the taint. Valid only for `NoExecute`.
* **value**: string: Taint value. Required when `operator` is `Equal`.

## TrackedResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## TrackedResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## VllmConfig
### Properties
* **epp**: [EppConfig](#eppconfig): Inference-aware load balancing settings.
* **modelCacheStorageGi**: int {minValue: 1}: Model cache size per replica, in GiB. The cache is not persisted. If omitted, the cluster default applies.

