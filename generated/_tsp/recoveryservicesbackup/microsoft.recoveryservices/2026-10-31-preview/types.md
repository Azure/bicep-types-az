# Microsoft.RecoveryServices @ 2026-10-31-preview

## Resource Microsoft.RecoveryServices/vaults/backupconfig@2026-10-31-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-10-31-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **eTag**: string: Optional ETag.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string: The geo-location where the resource lives
* **name**: 'vaultconfig' (Required, DeployTimeConstant): The resource name
* **properties**: [BackupResourceVaultConfig](#backupresourcevaultconfig): BackupResourceVaultConfigResource properties
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: 'Microsoft.RecoveryServices/vaults/backupconfig' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings@2026-10-31-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-10-31-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^[A-Za-z][A-Za-z0-9]{1,99}$"} (Required, DeployTimeConstant): The resource name
* **properties**: [CrossTenantVaultMappingProperties](#crosstenantvaultmappingproperties): CrossTenantVaultMapping properties
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/backupFabrics/protectionContainers/protectedItems@2026-10-31-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-10-31-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **eTag**: string (ReadOnly): Optional ETag.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (ReadOnly): The geo-location where the resource lives
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [ProtectedItem](#protecteditem) (ReadOnly): ProtectedItemResource properties
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record) (ReadOnly): Resource tags.
* **type**: 'Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/backupFabrics/protectionContainers/protectedItems' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/backupFabrics/protectionContainers/protectedItems/operationResults@2026-10-31-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-10-31-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **eTag**: string (ReadOnly): Optional ETag.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (ReadOnly): The geo-location where the resource lives
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [ProtectedItem](#protecteditem) (ReadOnly): ProtectedItemResource properties
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record) (ReadOnly): Resource tags.
* **type**: 'Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/backupFabrics/protectionContainers/protectedItems/operationResults' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/backupFabrics/protectionContainers/protectedItems/recoveryPoints@2026-10-31-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-10-31-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **eTag**: string (ReadOnly): Optional ETag.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (ReadOnly): The geo-location where the resource lives
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [RecoveryPoint](#recoverypoint) (ReadOnly): RecoveryPointResource properties
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record) (ReadOnly): Resource tags.
* **type**: 'Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/backupFabrics/protectionContainers/protectedItems/recoveryPoints' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/backupJobs@2026-10-31-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-10-31-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **eTag**: string (ReadOnly): Optional ETag.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (ReadOnly): The geo-location where the resource lives
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [Job](#job) (ReadOnly): JobResource properties
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record) (ReadOnly): Resource tags.
* **type**: 'Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/backupJobs' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/backupJobs/backupChildJobs@2026-10-31-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-10-31-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **eTag**: string (ReadOnly): Optional ETag.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (ReadOnly): The geo-location where the resource lives
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [Job](#job) (ReadOnly): JobResource properties
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record) (ReadOnly): Resource tags.
* **type**: 'Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/backupJobs/backupChildJobs' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/vaultCredentials/operationResults@2026-10-31-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-10-31-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: ".*"} (Required, DeployTimeConstant): The resource name
* **properties**: [VaultCredentialCertificateProperties](#vaultcredentialcertificateproperties) (ReadOnly): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/vaultCredentials/operationResults' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.RecoveryServices/vaults/backupEncryptionConfigs@2026-10-31-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-10-31-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **eTag**: string: Optional ETag.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string: The geo-location where the resource lives
* **name**: 'backupResourceEncryptionConfig' (Required, DeployTimeConstant): The resource name
* **properties**: [BackupResourceEncryptionConfigOrBackupResourceEncryptionConfigExtended](#backupresourceencryptionconfigorbackupresourceencryptionconfigextended): The properties of the backup resource encryption config
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: 'Microsoft.RecoveryServices/vaults/backupEncryptionConfigs' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.RecoveryServices/vaults/backupEngines@2026-10-31-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-10-31-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **eTag**: string (ReadOnly): Optional ETag.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (ReadOnly): The geo-location where the resource lives
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [BackupEngineBase](#backupenginebase) (ReadOnly): BackupEngineBaseResource properties
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record) (ReadOnly): Resource tags.
* **type**: 'Microsoft.RecoveryServices/vaults/backupEngines' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.RecoveryServices/vaults/backupFabrics/backupProtectionIntent@2026-10-31-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-10-31-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **eTag**: string: Optional ETag.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string: The geo-location where the resource lives
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [ProtectionIntent](#protectionintent): ProtectionIntentResource properties
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: 'Microsoft.RecoveryServices/vaults/backupFabrics/backupProtectionIntent' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.RecoveryServices/vaults/backupFabrics/protectionContainers@2026-10-31-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-10-31-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **eTag**: string: Optional ETag.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string: The geo-location where the resource lives
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [ProtectionContainer](#protectioncontainer): ProtectionContainerResource properties
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: 'Microsoft.RecoveryServices/vaults/backupFabrics/protectionContainers' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.RecoveryServices/vaults/backupFabrics/protectionContainers/operationResults@2026-10-31-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-10-31-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **eTag**: string (ReadOnly): Optional ETag.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (ReadOnly): The geo-location where the resource lives
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [ProtectionContainer](#protectioncontainer) (ReadOnly): ProtectionContainerResource properties
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record) (ReadOnly): Resource tags.
* **type**: 'Microsoft.RecoveryServices/vaults/backupFabrics/protectionContainers/operationResults' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.RecoveryServices/vaults/backupFabrics/protectionContainers/protectedItems@2026-10-31-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-10-31-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **eTag**: string: Optional ETag.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string: The geo-location where the resource lives
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [ProtectedItem](#protecteditem): ProtectedItemResource properties
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: 'Microsoft.RecoveryServices/vaults/backupFabrics/protectionContainers/protectedItems' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.RecoveryServices/vaults/backupFabrics/protectionContainers/protectedItems/operationResults@2026-10-31-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-10-31-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **eTag**: string (ReadOnly): Optional ETag.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (ReadOnly): The geo-location where the resource lives
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [ProtectedItem](#protecteditem) (ReadOnly): ProtectedItemResource properties
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record) (ReadOnly): Resource tags.
* **type**: 'Microsoft.RecoveryServices/vaults/backupFabrics/protectionContainers/protectedItems/operationResults' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.RecoveryServices/vaults/backupFabrics/protectionContainers/protectedItems/recoveryPoints@2026-10-31-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-10-31-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **eTag**: string (ReadOnly): Optional ETag.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (ReadOnly): The geo-location where the resource lives
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [RecoveryPoint](#recoverypoint) (ReadOnly): RecoveryPointResource properties
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record) (ReadOnly): Resource tags.
* **type**: 'Microsoft.RecoveryServices/vaults/backupFabrics/protectionContainers/protectedItems/recoveryPoints' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.RecoveryServices/vaults/backupJobs@2026-10-31-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-10-31-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **eTag**: string (ReadOnly): Optional ETag.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (ReadOnly): The geo-location where the resource lives
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [Job](#job) (ReadOnly): JobResource properties
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record) (ReadOnly): Resource tags.
* **type**: 'Microsoft.RecoveryServices/vaults/backupJobs' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.RecoveryServices/vaults/backupPolicies@2026-10-31-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-10-31-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **eTag**: string: Optional ETag.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string: The geo-location where the resource lives
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [ProtectionPolicy](#protectionpolicy): ProtectionPolicyResource properties
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: 'Microsoft.RecoveryServices/vaults/backupPolicies' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.RecoveryServices/vaults/backupPolicies/operationResults@2026-10-31-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-10-31-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **eTag**: string (ReadOnly): Optional ETag.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (ReadOnly): The geo-location where the resource lives
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [ProtectionPolicy](#protectionpolicy) (ReadOnly): ProtectionPolicyResource properties
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record) (ReadOnly): Resource tags.
* **type**: 'Microsoft.RecoveryServices/vaults/backupPolicies/operationResults' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.RecoveryServices/vaults/backupResourceGuardProxies@2026-10-31-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-10-31-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **eTag**: string: Optional ETag.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string: The geo-location where the resource lives
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [ResourceGuardProxyBase](#resourceguardproxybase): ResourceGuardProxyBaseResource properties
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: 'Microsoft.RecoveryServices/vaults/backupResourceGuardProxies' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.RecoveryServices/vaults/backupstorageconfig@2026-10-31-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-10-31-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **eTag**: string: Optional ETag.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string: The geo-location where the resource lives
* **name**: 'vaultstorageconfig' (Required, DeployTimeConstant): The resource name
* **properties**: [BackupResourceConfig](#backupresourceconfig): BackupResourceConfigResource properties
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: 'Microsoft.RecoveryServices/vaults/backupstorageconfig' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.RecoveryServices/vaults/privateEndpointConnections@2026-10-31-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-10-31-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **eTag**: string: Optional ETag.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string: The geo-location where the resource lives
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [PrivateEndpointConnection](#privateendpointconnection): PrivateEndpointConnectionResource properties
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: 'Microsoft.RecoveryServices/vaults/privateEndpointConnections' (ReadOnly, DeployTimeConstant): The resource type

## Function backup (Microsoft.RecoveryServices/vaults/backupFabrics/protectionContainers/protectedItems@2026-10-31-preview)
* **Resource**: Microsoft.RecoveryServices/vaults/backupFabrics/protectionContainers/protectedItems
* **ApiVersion**: 2026-10-31-preview
* **Input**: [BackupRequestResource](#backuprequestresource)
* **Output**: any

## Function backupCrossTenantVaultMappingStatus (Microsoft.RecoveryServices/vaults@2026-10-31-preview)
* **Resource**: Microsoft.RecoveryServices/vaults
* **ApiVersion**: 2026-10-31-preview
* **Output**: [CrossTenantVaultMappingStatusResponse](#crosstenantvaultmappingstatusresponse)

## Function backupJobsExport (Microsoft.RecoveryServices/vaults@2026-10-31-preview)
* **Resource**: Microsoft.RecoveryServices/vaults
* **ApiVersion**: 2026-10-31-preview
* **Output**: any

## Function backupPreValidateProtection (Microsoft.RecoveryServices/locations@2026-10-31-preview)
* **Resource**: Microsoft.RecoveryServices/locations
* **ApiVersion**: 2026-10-31-preview
* **Input**: [PreValidateEnableBackupRequest](#prevalidateenablebackuprequest)
* **Output**: [PreValidateEnableBackupResponse](#prevalidateenablebackupresponse)

## Function backupSecurityPIN (Microsoft.RecoveryServices/vaults@2026-10-31-preview)
* **Resource**: Microsoft.RecoveryServices/vaults
* **ApiVersion**: 2026-10-31-preview
* **Input**: [SecurityPinBase](#securitypinbase)
* **Output**: [TokenInformation](#tokeninformation)

## Function backupStatus (Microsoft.RecoveryServices/locations@2026-10-31-preview)
* **Resource**: Microsoft.RecoveryServices/locations
* **ApiVersion**: 2026-10-31-preview
* **Input**: [BackupStatusRequest](#backupstatusrequest)
* **Output**: [BackupStatusResponse](#backupstatusresponse)

## Function backupTriggerValidateOperation (Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings@2026-10-31-preview)
* **Resource**: Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings
* **ApiVersion**: 2026-10-31-preview
* **Input**: [ValidateOperationRequestResource](#validateoperationrequestresource)
* **Output**: [ValidateOperationsResponse](#validateoperationsresponse)

## Function backupTriggerValidateOperation (Microsoft.RecoveryServices/vaults@2026-10-31-preview)
* **Resource**: Microsoft.RecoveryServices/vaults
* **ApiVersion**: 2026-10-31-preview
* **Input**: [ValidateOperationRequestResource](#validateoperationrequestresource)
* **Output**: any

## Function backupValidateFeatures (Microsoft.RecoveryServices/locations@2026-10-31-preview)
* **Resource**: Microsoft.RecoveryServices/locations
* **ApiVersion**: 2026-10-31-preview
* **Input**: [FeatureSupportRequest](#featuresupportrequest)
* **Output**: [AzureVMResourceFeatureSupportResponse](#azurevmresourcefeaturesupportresponse)

## Function backupValidateOperation (Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings@2026-10-31-preview)
* **Resource**: Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings
* **ApiVersion**: 2026-10-31-preview
* **Input**: [ValidateOperationRequestResource](#validateoperationrequestresource)
* **Output**: [ValidateOperationsResponse](#validateoperationsresponse)

## Function backupValidateOperation (Microsoft.RecoveryServices/vaults@2026-10-31-preview)
* **Resource**: Microsoft.RecoveryServices/vaults
* **ApiVersion**: 2026-10-31-preview
* **Input**: [ValidateOperationRequestResource](#validateoperationrequestresource)
* **Output**: [ValidateOperationsResponse](#validateoperationsresponse)

## Function browse (Microsoft.RecoveryServices/vaults/backupFabrics/protectionContainers/protectedItems/recoveryPoints@2026-10-31-preview)
* **Resource**: Microsoft.RecoveryServices/vaults/backupFabrics/protectionContainers/protectedItems/recoveryPoints
* **ApiVersion**: 2026-10-31-preview
* **Input**: [AzureFileShareBrowseRecoveryPointRequestResource](#azurefilesharebrowserecoverypointrequestresource)
* **Output**: [AzureFileShareBrowseRecoveryPointResponseResource](#azurefilesharebrowserecoverypointresponseresource)

## Function cancel (Microsoft.RecoveryServices/vaults/backupJobs@2026-10-31-preview)
* **Resource**: Microsoft.RecoveryServices/vaults/backupJobs
* **ApiVersion**: 2026-10-31-preview
* **Output**: any

## Function configureSourceScan (Microsoft.RecoveryServices/vaults/backupFabrics/protectionContainers/protectedItems@2026-10-31-preview)
* **Resource**: Microsoft.RecoveryServices/vaults/backupFabrics/protectionContainers/protectedItems
* **ApiVersion**: 2026-10-31-preview
* **Input**: [ProtectedItemConfigureSourceScanRequest](#protecteditemconfiguresourcescanrequest)
* **Output**: [OperationStatus](#operationstatus)

## Function fetchTieringCost (Microsoft.RecoveryServices/vaults/backupTieringCost@2026-10-31-preview)
* **Resource**: Microsoft.RecoveryServices/vaults/backupTieringCost
* **ApiVersion**: 2026-10-31-preview
* **Input**: [FetchTieringCostInfoRequest](#fetchtieringcostinforequest)
* **Output**: [TieringCostInfo](#tieringcostinfo)

## Function generate (Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/vaultCredentials@2026-10-31-preview)
* **Resource**: Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/vaultCredentials
* **ApiVersion**: 2026-10-31-preview
* **Input**: [VaultCredentialCertificateRequest](#vaultcredentialcertificaterequest)
* **Output**: any

## Function getRecoveryPoints (Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/backupFabrics@2026-10-31-preview)
* **Resource**: Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/backupFabrics
* **ApiVersion**: 2026-10-31-preview
* **Input**: [FetchRPForBulkRestoreRequest](#fetchrpforbulkrestorerequest)
* **Output**: any

## Function getRPExtendedInfo (Microsoft.RecoveryServices/vaults/backupFabrics@2026-10-31-preview)
* **Resource**: Microsoft.RecoveryServices/vaults/backupFabrics
* **ApiVersion**: 2026-10-31-preview
* **Input**: [GetRPExtendedInfoRequestResource](#getrpextendedinforequestresource)
* **Output**: [RPExtendedInfoResourceList](#rpextendedinforesourcelist)

## Function inquire (Microsoft.RecoveryServices/vaults/backupFabrics/protectionContainers@2026-10-31-preview)
* **Resource**: Microsoft.RecoveryServices/vaults/backupFabrics/protectionContainers
* **ApiVersion**: 2026-10-31-preview
* **Output**: any

## Function listInstantItemRecoveryOperationResult (Microsoft.RecoveryServices/vaults/backupFabrics/protectionContainers/protectedItems/recoveryPoints@2026-10-31-preview)
* **Resource**: Microsoft.RecoveryServices/vaults/backupFabrics/protectionContainers/protectedItems/recoveryPoints
* **ApiVersion**: 2026-10-31-preview
* **Input**: [InstantItemRecoveryOperationResultRequest](#instantitemrecoveryoperationresultrequest)
* **Output**: [InstantItemRecoveryTarget](#instantitemrecoverytarget)

## Function move (Microsoft.RecoveryServices/vaults/backupFabrics/protectionContainers/protectedItems/recoveryPoints@2026-10-31-preview)
* **Resource**: Microsoft.RecoveryServices/vaults/backupFabrics/protectionContainers/protectedItems/recoveryPoints
* **ApiVersion**: 2026-10-31-preview
* **Input**: [MoveRPAcrossTiersRequest](#moverpacrosstiersrequest)
* **Output**: any

## Function preCheckRestore (Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/backupFabrics@2026-10-31-preview)
* **Resource**: Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/backupFabrics
* **ApiVersion**: 2026-10-31-preview
* **Input**: [RestoreRequestResource](#restorerequestresource)
* **Output**: any

## Function prepareDataMove (Microsoft.RecoveryServices/vaults/backupstorageconfig@2026-10-31-preview)
* **Resource**: Microsoft.RecoveryServices/vaults/backupstorageconfig
* **ApiVersion**: 2026-10-31-preview
* **Input**: [PrepareDataMoveRequest](#preparedatamoverequest)
* **Output**: any

## Function provisionInstantItemRecovery (Microsoft.RecoveryServices/vaults/backupFabrics/protectionContainers/protectedItems/recoveryPoints@2026-10-31-preview)
* **Resource**: Microsoft.RecoveryServices/vaults/backupFabrics/protectionContainers/protectedItems/recoveryPoints
* **ApiVersion**: 2026-10-31-preview
* **Input**: [ILRRequestResource](#ilrrequestresource)
* **Output**: any

## Function recoveryPointsRecommendedForMove (Microsoft.RecoveryServices/vaults/backupFabrics/protectionContainers/protectedItems@2026-10-31-preview)
* **Resource**: Microsoft.RecoveryServices/vaults/backupFabrics/protectionContainers/protectedItems
* **ApiVersion**: 2026-10-31-preview
* **Input**: [ListRecoveryPointsRecommendedForMoveRequest](#listrecoverypointsrecommendedformoverequest)
* **Output**: [RecoveryPointResourceList](#recoverypointresourcelist)

## Function refreshContainers (Microsoft.RecoveryServices/vaults/backupFabrics@2026-10-31-preview)
* **Resource**: Microsoft.RecoveryServices/vaults/backupFabrics
* **ApiVersion**: 2026-10-31-preview
* **Output**: any

## Function removeCrossTenantVaultMapping (Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings@2026-10-31-preview)
* **Resource**: Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings
* **ApiVersion**: 2026-10-31-preview
* **Input**: [RemoveCrossTenantVaultMappingRequest](#removecrosstenantvaultmappingrequest)
* **Output**: any

## Function restore (Microsoft.RecoveryServices/vaults/backupFabrics/protectionContainers/protectedItems/recoveryPoints@2026-10-31-preview)
* **Resource**: Microsoft.RecoveryServices/vaults/backupFabrics/protectionContainers/protectedItems/recoveryPoints
* **ApiVersion**: 2026-10-31-preview
* **Input**: [RestoreRequestResource](#restorerequestresource)
* **Output**: any

## Function restore (Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/backupFabrics/protectionContainers/protectedItems/recoveryPoints@2026-10-31-preview)
* **Resource**: Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/backupFabrics/protectionContainers/protectedItems/recoveryPoints
* **ApiVersion**: 2026-10-31-preview
* **Input**: [RestoreRequestResource](#restorerequestresource)
* **Output**: any

## Function restore (Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/backupFabrics@2026-10-31-preview)
* **Resource**: Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/backupFabrics
* **ApiVersion**: 2026-10-31-preview
* **Input**: [RestoreRequestResource](#restorerequestresource)
* **Output**: any

## Function revokeInstantItemRecovery (Microsoft.RecoveryServices/vaults/backupFabrics/protectionContainers/protectedItems/recoveryPoints@2026-10-31-preview)
* **Resource**: Microsoft.RecoveryServices/vaults/backupFabrics/protectionContainers/protectedItems/recoveryPoints
* **ApiVersion**: 2026-10-31-preview
* **Output**: any

## Function triggerDataMove (Microsoft.RecoveryServices/vaults/backupstorageconfig@2026-10-31-preview)
* **Resource**: Microsoft.RecoveryServices/vaults/backupstorageconfig
* **ApiVersion**: 2026-10-31-preview
* **Input**: [TriggerDataMoveRequest](#triggerdatamoverequest)
* **Output**: any

## Function unlockDelete (Microsoft.RecoveryServices/vaults/backupResourceGuardProxies@2026-10-31-preview)
* **Resource**: Microsoft.RecoveryServices/vaults/backupResourceGuardProxies
* **ApiVersion**: 2026-10-31-preview
* **Input**: [UnlockDeleteRequest](#unlockdeleterequest)
* **Output**: [UnlockDeleteResponse](#unlockdeleteresponse)

## AzureFileShareBrowseItem
### Properties
* **itemType**: 'AzureFile' | 'AzureFileDirectory' | string (Required): Type of the browse item.
* **name**: string (Required): Base name of the file or directory.
* **size**: int: Item size in bytes. Directories are returned with a size of zero.

## AzureFileShareBrowseRecoveryPointRequest
### Properties
* **continuationToken**: string: Opaque continuation token returned by the preceding browse response. Omit this property for the first page.
* **maxResults**: int {minValue: 1, maxValue: 1000}: Maximum number of items to return. If omitted, the service-configured page size is used.
* **objectType**: 'AzureFileShareBrowseRecoveryPointRequest': Identifies an Azure Files recovery point browse request. If omitted, the service uses
AzureFileShareBrowseRecoveryPointRequest.
* **parentPath**: string {maxLength: 2048}: Relative directory whose immediate children are returned. Omit this property, use an empty string, or use "/" to
browse the root. Non-root paths use forward slashes without a leading or trailing slash, repeated separators,
backslashes, "." or ".." components, or Azure Files reserved names. Each component can contain at most 255
characters and the path can contain at most 250 components.

## AzureFileShareBrowseRecoveryPointRequestResource
### Properties
* **properties**: [AzureFileShareBrowseRecoveryPointRequest](#azurefilesharebrowserecoverypointrequest) (Required): Azure Files recovery point browse parameters.

## AzureFileShareBrowseRecoveryPointResponse
### Properties
* **continuationToken**: string: Opaque token used to retrieve the next page. This property is omitted on the final page.
* **items**: [AzureFileShareBrowseItem](#azurefilesharebrowseitem)[] (Required): Immediate children of the requested parent directory in this page.
* **objectType**: 'AzureFileShareBrowseRecoveryPointResponse' (Required): Identifies an Azure Files recovery point browse response.

## AzureFileShareBrowseRecoveryPointResponseResource
### Properties
* **properties**: [AzureFileShareBrowseRecoveryPointResponse](#azurefilesharebrowserecoverypointresponse) (Required): One page of Azure Files recovery point browse results.

## AzureFileshareProtectedItemExtendedInfo
### Properties
* **oldestRecoveryPoint**: string: The oldest backup copy available for this item in the service.
* **policyState**: string: Indicates consistency of policy object and policy applied to this backup item.
* **recoveryPointCount**: int: Number of available backup copies associated with this backup item.
* **resourceState**: string (ReadOnly): Indicates the state of this resource. Possible values are from enum ResourceState {Invalid, Active, SoftDeleted, Deleted}
* **resourceStateSyncTime**: string (ReadOnly): The resource state sync time for this backup item.

## AzureIaaSVMErrorInfo
### Properties
* **errorCode**: int (ReadOnly): Error code.
* **errorString**: string (ReadOnly): Localized error string.
* **errorTitle**: string (ReadOnly): Title: Typically, the entity that the error pertains to.
* **recommendations**: string[] (ReadOnly): List of localized recommendations for above error code.

## AzureIaaSVMHealthDetails
### Properties
* **code**: int (ReadOnly): Health Code
* **message**: string (ReadOnly): Health Message
* **recommendations**: string[] (ReadOnly): Health Recommended Actions
* **title**: string (ReadOnly): Health Title

## AzureIaaSVMJobExtendedInfo
### Properties
* **dynamicErrorMessage**: string: Non localized error message on job execution.
* **estimatedRemainingDuration**: string: Time remaining for execution of this job.
* **internalPropertyBag**: [Record](#record): Job internal properties.
* **progressPercentage**: int: Indicates progress of the job. Null if it has not started or completed.
* **propertyBag**: [Record](#record): Job properties.
* **tasksList**: [AzureIaaSVMJobTaskDetails](#azureiaasvmjobtaskdetails)[]: List of tasks associated with this job.

## AzureIaaSVMJobTaskDetails
### Properties
* **duration**: string: Time elapsed for task.
* **endTime**: string: The end time.
* **instanceId**: string: The instanceId.
* **progressPercentage**: int: Progress of the task.
* **startTime**: string: The start time.
* **status**: string: The status.
* **taskExecutionDetails**: string: Details about execution of the task.
eg: number of bytes transferred etc
* **taskId**: string: The task display name.

## AzureIaaSVMProtectedItemExtendedInfo
### Properties
* **newestRecoveryPointInArchive**: string: The latest backup copy available for this backup item in archive tier
* **oldestRecoveryPoint**: string: The oldest backup copy available for this backup item across all tiers.
* **oldestRecoveryPointInArchive**: string: The oldest backup copy available for this backup item in archive tier
* **oldestRecoveryPointInVault**: string: The oldest backup copy available for this backup item in vault tier
* **policyInconsistent**: bool: Specifies if backup policy associated with the backup item is inconsistent.
* **recoveryPointCount**: int: Number of backup copies available for this backup item.

## AzureSqlProtectedItemExtendedInfo
### Properties
* **oldestRecoveryPoint**: string: The oldest backup copy available for this item in the service.
* **policyState**: string: State of the backup policy associated with this backup item.
* **recoveryPointCount**: int: Number of available backup copies associated with this backup item.

## AzureStorageErrorInfo
### Properties
* **errorCode**: int: Error code.
* **errorString**: string: Localized error string.
* **recommendations**: string[]: List of localized recommendations for above error code.

## AzureStorageJobExtendedInfo
### Properties
* **dynamicErrorMessage**: string: Non localized error message on job execution.
* **propertyBag**: [Record](#record): Job properties.
* **tasksList**: [AzureStorageJobTaskDetails](#azurestoragejobtaskdetails)[]: List of tasks for this job

## AzureStorageJobTaskDetails
### Properties
* **status**: string: The status.
* **taskId**: string: The task display name.

## AzureVMResourceFeatureSupportResponse
### Properties
* **supportStatus**: 'DefaultOFF' | 'DefaultON' | 'Invalid' | 'NotSupported' | 'Supported' | string: Support status of feature

## AzureVmWorkloadProtectedItemExtendedInfo
### Properties
* **newestRecoveryPointInArchive**: string: The latest backup copy available for this backup item in archive tier
* **oldestRecoveryPoint**: string: The oldest backup copy available for this backup item across all tiers.
* **oldestRecoveryPointInArchive**: string: The oldest backup copy available for this backup item in archive tier
* **oldestRecoveryPointInVault**: string: The oldest backup copy available for this backup item in vault tier
* **policyState**: string: Indicates consistency of policy object and policy applied to this backup item.
* **recoveryModel**: string: Indicates consistency of policy object and policy applied to this backup item.
* **recoveryPointCount**: int: Number of backup copies available for this backup item.

## AzureWorkloadContainerExtendedInfo
### Properties
* **hostServerName**: string: Host Os Name in case of Stand Alone and Cluster Name in case of distributed container.
* **inquiryInfo**: [InquiryInfo](#inquiryinfo): Inquiry Status for the container.
* **nodesList**: [DistributedNodesInfo](#distributednodesinfo)[]: List of the nodes in case of distributed container.

## AzureWorkloadErrorInfo
### Properties
* **additionalDetails**: string: Additional details for above error code.
* **errorCode**: int: Error code.
* **errorString**: string: Localized error string.
* **errorTitle**: string: Title: Typically, the entity that the error pertains to.
* **recommendations**: string[]: List of localized recommendations for above error code.

## AzureWorkloadJobExtendedInfo
### Properties
* **dynamicErrorMessage**: string: Non localized error message on job execution.
* **propertyBag**: [Record](#record): Job properties.
* **tasksList**: [AzureWorkloadJobTaskDetails](#azureworkloadjobtaskdetails)[]: List of tasks for this job

## AzureWorkloadJobTaskDetails
### Properties
* **status**: string: The status.
* **taskId**: string: The task display name.

## AzureWorkloadSQLRecoveryPointExtendedInfo
### Properties
* **dataDirectoryPaths**: [SQLDataDirectory](#sqldatadirectory)[]: List of data directory paths during restore operation.
* **dataDirectoryTimeInUTC**: string: UTC time at which data directory info was captured
* **includedDatabases**: [DatabaseInRP](#databaseinrp)[]: List of databases included in recovery point.
* **snapshotRecoveryPointInfo**: [SnapshotRecoveryPointInfo](#snapshotrecoverypointinfo): Detailed info of snapshot restore point.

## BackupEngineBase
* **Discriminator**: backupEngineType

### Base Properties
* **azureBackupAgentVersion**: string: Backup agent version
* **backupEngineId**: string: ID of the backup engine.
* **backupEngineState**: string: Status of the backup engine with the Recovery Services Vault. = {Active/Deleting/DeleteFailed}
* **backupManagementType**: 'AzureBackupServer' | 'AzureIaasVM' | 'AzureSql' | 'AzureStorage' | 'AzureWorkload' | 'DPM' | 'DefaultBackup' | 'Invalid' | 'MAB' | string: Type of backup management for the backup engine.
* **canReRegister**: bool: Flag indicating if the backup engine be registered, once already registered.
* **dpmVersion**: string: Backup engine version
* **extendedInfo**: [BackupEngineExtendedInfo](#backupengineextendedinfo): Extended info of the backupengine
* **friendlyName**: string: Friendly name of the backup engine.
* **healthStatus**: string: Backup status of the backup engine.
* **isAzureBackupAgentUpgradeAvailable**: bool: To check if backup agent upgrade available
* **isDpmUpgradeAvailable**: bool: To check if backup engine upgrade available
* **registrationStatus**: string: Registration status of the backup engine with the Recovery Services Vault.

### AzureBackupServerEngine
#### Properties
* **backupEngineType**: 'AzureBackupServerEngine' (Required): Type of the backup engine.

### DpmBackupEngine
#### Properties
* **backupEngineType**: 'DpmBackupEngine' (Required): Type of the backup engine.


## BackupEngineExtendedInfo
### Properties
* **availableDiskSpace**: int: Disk space currently available in the backup engine.
* **azureProtectedInstances**: int: Protected instances in the backup engine.
* **databaseName**: string: Database name of backup engine.
* **diskCount**: int: Number of disks in the backup engine.
* **protectedItemsCount**: int: Number of protected items in the backup engine.
* **protectedServersCount**: int: Number of protected servers in the backup engine.
* **refreshedAt**: string: Last refresh time in the backup engine.
* **usedDiskSpace**: int: Disk space used in the backup engine.

## BackupRequest
* **Discriminator**: objectType

### Base Properties

### AzureFileShareBackupRequest
#### Properties
* **objectType**: 'AzureFileShareBackupRequest' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.
* **recoveryPointExpiryTimeInUTC**: string: Backup copy will expire after the time specified (UTC).

### AzureWorkloadBackupRequest
#### Properties
* **backupType**: 'CopyOnlyFull' | 'Differential' | 'Full' | 'Incremental' | 'Invalid' | 'Log' | 'SnapshotCopyOnlyFull' | 'SnapshotFull' | string: Type of backup, viz. Full, Differential, Log or CopyOnlyFull
* **enableCompression**: bool: Bool for Compression setting
* **objectType**: 'AzureWorkloadBackupRequest' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.
* **recoveryPointExpiryTimeInUTC**: string: Backup copy will expire after the time specified (UTC).

### IaasVMBackupRequest
#### Properties
* **objectType**: 'IaasVMBackupRequest' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.
* **recoveryPointExpiryTimeInUTC**: string: Backup copy will expire after the time specified (UTC).


## BackupRequestResource
### Properties
* **eTag**: string: Optional ETag.
* **id**: string (ReadOnly): Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}
* **location**: string: Resource location.
* **name**: string (ReadOnly): The name of the resource
* **properties**: [BackupRequest](#backuprequest): BackupRequestResource properties
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: string (ReadOnly): The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"

## BackupResourceConfig
### Properties
* **crossRegionRestoreFlag**: bool: Opt in details of Cross Region Restore feature.
* **dedupState**: 'Disabled' | 'Enabled' | 'Invalid' | string: Vault Dedup state
* **storageModelType**: 'GeoRedundant' | 'Invalid' | 'LocallyRedundant' | 'ReadAccessGeoZoneRedundant' | 'ZoneRedundant' | string: Storage type
* **storageType**: 'GeoRedundant' | 'Invalid' | 'LocallyRedundant' | 'ReadAccessGeoZoneRedundant' | 'ZoneRedundant' | string: Storage type.
* **storageTypeState**: 'Invalid' | 'Locked' | 'Unlocked' | string: Locked or Unlocked. Once a machine is registered against a resource, the storageTypeState is always Locked.
* **xcoolState**: 'Disabled' | 'Enabled' | 'Invalid' | string: Vault x-cool state

## BackupResourceEncryptionConfigOrBackupResourceEncryptionConfigExtended
### Properties
* **encryptionAtRestType**: 'CustomerManaged' | 'Invalid' | 'MicrosoftManaged' | string: Encryption At Rest Type
* **infrastructureEncryptionState**: 'Disabled' | 'Enabled' | 'Invalid' | string
* **keyUri**: string: Key Vault Key URI
* **lastUpdateStatus**: 'Failed' | 'FirstInitialization' | 'Initialized' | 'Invalid' | 'NotEnabled' | 'PartiallyFailed' | 'PartiallySucceeded' | 'Succeeded' | string
* **subscriptionId**: string: Key Vault Subscription Id
* **userAssignedIdentity**: string (ReadOnly): User Assigned Identity Id
* **useSystemAssignedIdentity**: bool (ReadOnly): bool to indicate whether to use system Assigned Identity or not

## BackupResourceVaultConfig
### Properties
* **enhancedSecurityState**: 'Disabled' | 'Enabled' | 'Invalid' | string: Enabled or Disabled.
* **isSoftDeleteFeatureStateEditable**: bool: This flag is no longer in use. Please use 'softDeleteFeatureState' to set the soft delete state for the vault
* **resourceGuardOperationRequests**: string[]: ResourceGuard Operation Requests
* **softDeleteFeatureState**: 'AlwaysON' | 'Disabled' | 'Enabled' | 'Invalid' | string: Soft Delete feature state
* **softDeleteRetentionPeriodInDays**: int: Soft delete retention period in days
* **storageModelType**: 'GeoRedundant' | 'Invalid' | 'LocallyRedundant' | 'ReadAccessGeoZoneRedundant' | 'ZoneRedundant' | string: Storage type.
* **storageType**: 'GeoRedundant' | 'Invalid' | 'LocallyRedundant' | 'ReadAccessGeoZoneRedundant' | 'ZoneRedundant' | string: Storage type.
* **storageTypeState**: 'Invalid' | 'Locked' | 'Unlocked' | string: Locked or Unlocked. Once a machine is registered against a resource, the storageTypeState is always Locked.

## BackupStatusRequest
### Properties
* **poLogicalName**: string: Protectable Item Logical Name
* **resourceId**: string: Entire ARM resource id of the resource
* **resourceType**: 'AzureFileShare' | 'AzureSqlDb' | 'Client' | 'Exchange' | 'FileFolder' | 'GenericDataSource' | 'Invalid' | 'SAPAseDatabase' | 'SAPHanaDBInstance' | 'SAPHanaDatabase' | 'SQLDB' | 'SQLDataBase' | 'SQLInstance' | 'Sharepoint' | 'SystemState' | 'VM' | 'VMwareVM' | string: Container Type - VM, SQLPaaS, DPM, AzureFileShare...

## BackupStatusResponse
### Properties
* **acquireStorageAccountLock**: 'Acquire' | 'NotAcquire' | string: Specifies whether the storage account lock has been acquired or not
* **containerName**: string: Specifies the product specific container name. E.g. iaasvmcontainer;iaasvmcontainer;csname;vmname.
* **errorCode**: string: ErrorCode in case of intent failed
* **errorMessage**: string: ErrorMessage in case of intent failed.
* **fabricName**: 'Azure' | 'Invalid' | string: Specifies the fabric name - Azure or AD
* **policyName**: string: Specifies the policy name which is used for protection
* **protectedItemName**: string: Specifies the product specific ds name. E.g. vm;iaasvmcontainer;csname;vmname.
* **protectedItemsCount**: int: Number of protected items
* **protectionStatus**: 'Invalid' | 'NotProtected' | 'Protected' | 'Protecting' | 'ProtectionFailed' | string: Specifies whether the container is registered or not
* **registrationStatus**: string: Container registration status
* **vaultId**: string: Specifies the arm resource id of the vault

## BEKDetails
### Properties
* **secretData**: string: BEK data.
* **secretUrl**: string: Secret is BEK.
* **secretVaultId**: string: ID of the Key Vault where this Secret is stored.

## ClientScriptForConnect
### Properties
* **osType**: string: OS type - Windows, Linux etc. for which this file / folder restore client script works.
* **scriptContent**: string {sensitive}: File content of the client script for file / folder restore.
* **scriptExtension**: string: File extension of the client script for file / folder restore - .ps1 , .sh , etc.
* **scriptNameSuffix**: string: Mandatory suffix that should be added to the name of script that is given for download to user.
If its null or empty then , ignore it.
* **url**: string: URL of Executable from where to source the content. If this is not null then ScriptContent should not be used

## ContainerIdentityInfo
### Properties
* **aadTenantId**: string: Protection container identity - AAD Tenant
* **audience**: string: Protection container identity - Audience
* **servicePrincipalClientId**: string: Protection container identity - AAD Service Principal
* **uniqueName**: string: Unique name of the container

## CrossTenantVaultMappingProperties
### Properties
* **createdTime**: string (ReadOnly): Timestamp when the mapping was created.
* **mappingName**: string (ReadOnly): Name of the mapping.
* **provisioningState**: 'Accepted' | 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'Provisioning' | 'Updating' | string (ReadOnly): Provisioning state of the resource.
* **resourceGuardOperationRequests**: string[]: ResourceGuardOperationRequests on which LAC check will be performed.
* **sourceTenantId**: string {minLength: 36, maxLength: 36, pattern: "^[0-9a-fA-F]{8}-([0-9a-fA-F]{4}-){3}[0-9a-fA-F]{12}$"} (ReadOnly): Tenant ID of the source vault for cross-tenant mapping.
* **sourceVaultId**: string (Required): ARM resource ID of the source vault.

## CrossTenantVaultMappingStatusResponse
### Properties
* **mappingName**: string: Mapping name (if mapped).
* **mappingState**: 'Active' | 'Inactive' | string: Current state of the mapping.

## DailyRetentionFormat
### Properties
* **daysOfTheMonth**: [Day](#day)[]: List of days of the month.

## DailyRetentionSchedule
### Properties
* **retentionDuration**: [RetentionDuration](#retentionduration): Retention duration of retention Policy.
* **retentionTimes**: string[]: Retention times of retention policy.

## DailySchedule
### Properties
* **scheduleRunTimes**: string[]: List of times of day this schedule has to be run.

## DatabaseInRP
### Properties
* **datasourceId**: string: Datasource Id for the database.
* **datasourceName**: string: Datasource name for the database.

## DataDiskDetails
### Properties
* **encryptedDataDisks**: [DiskDetails](#diskdetails)[]: List of data disks in the VM which are encrypted at the time of backup. This will be used to provide Disk Encryption Set Id for each data disk.

## DataDiskEncryptionSettings
### Properties
* **dataDiskEncryptionIdentity**: string: Managed Identity resource Id used to encrypt the data disk during restore.
* **dataDiskEncryptionSetId**: string: Disk Encryption Set Id for Secured VM Data Disk. This will be used for all data disks if perDiskEncryptionSetIds is not provided. If perDiskEncryptionSetIds is provided, this will be ignored.
* **perDiskEncryptionSetIds**: [PerDiskEncryptionSetId](#perdiskencryptionsetid)[]: Per Disk Encryption Set Ids for Secured VM Data Disks. This will be used to provide Disk Encryption Set Id for each data disk.

## Day
### Properties
* **date**: int: Date of the month
* **isLast**: bool: Whether Date is last date of month

## DiskDetails
### Properties
* **diskName**: string: Disk name of the disk
* **lun**: int: LUN of the disk

## DiskExclusionProperties
### Properties
* **diskLunList**: int[]: List of Disks' Logical Unit Numbers (LUN) to be used for VM Protection.
* **isInclusionList**: bool: Flag to indicate whether DiskLunList is to be included/ excluded from backup.

## DiskInfo
### Properties
* **diskGuid**: string: GUID of the disk.
* **diskLocation**: string: Location of the disk.
* **diskNumber**: int: Disk number.
* **diskUniqueId**: string: Unique ID of the disk.
* **friendlyName**: string: Friendly name of the disk.
* **lun**: int: LUN of the disk.
* **managedDiskId**: string: ARM ID of the managed disk.
* **sizeInBytes**: int: Size of the disk in bytes.

## DiskInformation
### Properties
* **diskSizeInGb**: int: Size of the disk in GB.
* **lun**: int
* **name**: string
* **storageType**: string: Storage type of the disk.

## DistributedNodesInfo
### Properties
* **errorDetail**: [ErrorDetail](#errordetail): Error Details if the Status is non-success.
* **nodeName**: string: Name of the node under a distributed container.
* **sourceResourceId**: string: ARM resource id of the node
* **status**: string: Status of this Node.
Failed | Succeeded

## DPMContainerExtendedInfo
### Properties
* **lastRefreshedAt**: string: Last refresh time of the DPMContainer.

## DpmErrorInfo
### Properties
* **errorString**: string: Localized error string.
* **recommendations**: string[]: List of localized recommendations for above error code.

## DpmJobExtendedInfo
### Properties
* **dynamicErrorMessage**: string: Non localized error message on job execution.
* **propertyBag**: [Record](#record): The job properties.
* **tasksList**: [DpmJobTaskDetails](#dpmjobtaskdetails)[]: List of tasks associated with this job.

## DpmJobTaskDetails
### Properties
* **duration**: string: Time elapsed for task.
* **endTime**: string: The end time.
* **startTime**: string: The start time.
* **status**: string: The status.
* **taskId**: string: The task display name.

## DPMProtectedItemExtendedInfo
### Properties
* **diskStorageUsedInBytes**: string: Used Disk storage in bytes.
* **isCollocated**: bool: To check if backup item is collocated.
* **isPresentOnCloud**: bool: To check if backup item is cloud protected.
* **lastBackupStatus**: string: Last backup status information on backup item.
* **lastRefreshedAt**: string: Last refresh time on backup item.
* **oldestRecoveryPoint**: string: Oldest cloud recovery point time.
* **onPremiseLatestRecoveryPoint**: string: latest disk recovery point time.
* **onPremiseOldestRecoveryPoint**: string: Oldest disk recovery point time.
* **onPremiseRecoveryPointCount**: int: disk recovery point count.
* **protectableObjectLoadPath**: [Record](#record): Attribute to provide information on various DBs.
* **protected**: bool: To check if backup item is disk protected.
* **protectionGroupName**: string: Protection group name of the backup item.
* **recoveryPointCount**: int: cloud recovery point count.
* **totalDiskStorageSizeInBytes**: string: total Disk storage in bytes.

## EncryptionDetails
### Properties
* **encryptionEnabled**: bool: Identifies whether this backup copy represents an encrypted VM at the time of backup.
* **kekUrl**: string: Key Url.
* **kekVaultId**: string: ID of Key Vault where KEK is stored.
* **secretKeyUrl**: string: Secret Url.
* **secretKeyVaultId**: string: ID of Key Vault where Secret is stored.

## ErrorDetail
### Properties
* **code**: string (ReadOnly): Error code.
* **message**: string (ReadOnly): Error Message related to the Code.
* **recommendations**: string[] (ReadOnly): List of recommendation strings.

## ExtendedLocation
### Properties
* **name**: string: Name of the extended location.
* **type**: string: Type of the extended location. Possible values include: 'EdgeZone'

## ExtendedProperties
### Properties
* **diskExclusionProperties**: [DiskExclusionProperties](#diskexclusionproperties): Extended Properties for Disk Exclusion.
* **linuxVmApplicationName**: string: Linux VM name

## FeatureSupportRequest
* **Discriminator**: featureType

### Base Properties

### AzureBackupGoalFeatureSupportRequest
#### Properties
* **featureType**: 'AzureBackupGoals' (Required): backup support feature type.

### AzureVMResourceFeatureSupportRequest
#### Properties
* **featureType**: 'AzureVMResourceBackup' (Required): backup support feature type.
* **vmSize**: string: Size of the resource: VM size(A/D series etc) in case of IaasVM
* **vmSku**: string: SKUs (Premium/Managed etc) in case of IaasVM


## FetchRPForBulkRestoreRequest
### Properties
* **protectedItemIds**: string[]: Protected item IDs for which recovery points should be fetched.

## FetchTieringCostInfoRequest
* **Discriminator**: objectType

### Base Properties
* **sourceTierType**: 'ArchivedRP' | 'HardenedRP' | 'IASnapshotRP' | 'InstantRP' | 'Invalid' | string (Required): Source tier for the request
* **targetTierType**: 'ArchivedRP' | 'HardenedRP' | 'IASnapshotRP' | 'InstantRP' | 'Invalid' | string (Required): target tier for the request

### FetchTieringCostInfoForRehydrationRequest
#### Properties
* **containerName**: string (Required): Name of the protected item container
* **objectType**: 'FetchTieringCostInfoForRehydrationRequest' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.
* **protectedItemName**: string (Required): Name of the protectedItemName
* **recoveryPointId**: string (Required): ID of the backup copy for rehydration cost info needs to be fetched.
* **rehydrationPriority**: 'High' | 'Standard' | string (Required): Rehydration Priority

### FetchTieringCostSavingsInfoForPolicyRequest
#### Properties
* **objectType**: 'FetchTieringCostSavingsInfoForPolicyRequest' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.
* **policyName**: string (Required): Name of the backup policy for which the cost savings information is requested

### FetchTieringCostSavingsInfoForProtectedItemRequest
#### Properties
* **containerName**: string (Required): Name of the protected item container
* **objectType**: 'FetchTieringCostSavingsInfoForProtectedItemRequest' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.
* **protectedItemName**: string (Required): Name of the protectedItemName

### FetchTieringCostSavingsInfoForVaultRequest
#### Properties
* **objectType**: 'FetchTieringCostSavingsInfoForVaultRequest' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.


## FilesystemInfo
### Properties
* **accessPaths**: string[]: Drive letters / mount points pointing at this volume.
* **diskInfoList**: [DiskInfo](#diskinfo)[]: Physical disks that back this volume (or the storage pool).
* **fileSystemType**: string: Filesystem type (NTFS / ReFS / etc.).
* **isOnStorageSpace**: bool: True when this volume sits on a Windows Storage Spaces virtual disk.
* **label**: string: Volume label.
* **storageSpaceInfo**: [StorageSpaceInfo](#storagespaceinfo): Storage Spaces pool / virtual-disk identifiers.
* **volumeGuid**: string: Volume GUID path.

## GenericContainerExtendedInfo
### Properties
* **containerIdentityInfo**: [ContainerIdentityInfo](#containeridentityinfo): Container identity information
* **rawCertData**: string: Public key of container cert
* **serviceEndpoints**: [Record](#record): Azure Backup Service Endpoints for the container

## GetRPExtendedInfoRequest
### Properties
* **recoveryPointIds**: string[] {minLength: 1, maxLength: 1} (Required): ARM id of the recovery point whose additional details are to be fetched. Exactly one recovery point id can be
specified.

## GetRPExtendedInfoRequestResource
### Properties
* **eTag**: string: Optional ETag.
* **id**: string (ReadOnly): Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}
* **location**: string: Resource location.
* **name**: string (ReadOnly): The name of the resource
* **properties**: [GetRPExtendedInfoRequest](#getrpextendedinforequest) (Required): GetRPExtendedInfoRequestResource properties
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: string (ReadOnly): The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"

## HourlySchedule
### Properties
* **interval**: int: Interval at which backup needs to be triggered. For hourly the value
can be 4/6/8/12
* **scheduleWindowDuration**: int: To specify duration of the backup window
* **scheduleWindowStartTime**: string: To specify start time of the backup window

## IdentityBasedRestoreDetails
### Properties
* **objectType**: string: Gets the class type.
* **targetStorageAccountId**: string: Fully qualified ARM ID of the target storage account.

## IdentityInfo
### Properties
* **isSystemAssignedIdentity**: bool: To differentiate if the managed identity is system assigned or user assigned
* **managedIdentityResourceId**: string: Managed Identity Resource Id
Optional: Might not be required in the case of system assigned managed identity

## ILRRequest
* **Discriminator**: objectType

### Base Properties

### AzureFileShareProvisionILRRequest
#### Properties
* **objectType**: 'AzureFileShareProvisionILRRequest' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.
* **recoveryPointId**: string: Recovery point ID.
* **sourceResourceId**: string: Source Storage account ARM Id

### AzureFileShareProvisionVaultILRRequest
#### Properties
* **objectType**: 'AzureFileShareProvisionVaultILRRequest' (Required): Identifies a vaulted Azure Files Instant Item Recovery request.

### IaasVMILRRegistrationRequest
#### Properties
* **initiatorName**: string: iSCSI initiator name.
* **objectType**: 'IaasVMILRRegistrationRequest' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.
* **recoveryPointId**: string: ID of the IaaS VM backup copy from where the files/folders have to be restored.
* **renewExistingRegistration**: bool: Whether to renew existing registration with the iSCSI server.
* **virtualMachineId**: string: Fully qualified ARM ID of the virtual machine whose the files / folders have to be restored.


## ILRRequestResource
### Properties
* **eTag**: string: Optional ETag.
* **id**: string (ReadOnly): Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}
* **location**: string: Resource location.
* **name**: string (ReadOnly): The name of the resource
* **properties**: [ILRRequest](#ilrrequest): ILRRequestResource properties
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: string (ReadOnly): The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"

## InquiryInfo
### Properties
* **errorDetail**: [ErrorDetail](#errordetail): Error Details if the Status is non-success.
* **inquiryDetails**: [WorkloadInquiryDetails](#workloadinquirydetails)[]: Inquiry Details which will have workload specific details.
For e.g. - For SQL and oracle this will contain different details.
* **status**: string: Inquiry Status for this container such as
InProgress | Failed | Succeeded

## InquiryValidation
### Properties
* **additionalDetail**: string (ReadOnly): Error Additional Detail in case the status is non-success.
* **errorDetail**: [ErrorDetail](#errordetail): Error Detail in case the status is non-success.
* **protectableItemCount**: any (ReadOnly): Dictionary to store the count of ProtectableItems with key POType.
* **status**: string: Status for the Inquiry Validation.

## InstantItemRecoveryOperationResultRequest
### Properties
* **provisionInstantItemRecoveryOperationId**: string (Required): Operation ID returned by the prior provisionInstantItemRecovery action whose iSCSI mount scripts are to be retrieved.

## InstantItemRecoveryTarget
### Properties
* **clientScripts**: [ClientScriptForConnect](#clientscriptforconnect)[]: List of client scripts.

## InstantRPAdditionalDetails
### Properties
* **azureBackupRGNamePrefix**: string
* **azureBackupRGNameSuffix**: string

## Job
* **Discriminator**: jobType

### Base Properties
* **activityId**: string: ActivityId of job.
* **backupManagementType**: 'AzureBackupServer' | 'AzureIaasVM' | 'AzureSql' | 'AzureStorage' | 'AzureWorkload' | 'DPM' | 'DefaultBackup' | 'Invalid' | 'MAB' | string: Backup management type to execute the current job.
* **endTime**: string: The end time.
* **entityFriendlyName**: string: Friendly name of the entity on which the current job is executing.
* **operation**: string: The operation name.
* **startTime**: string: The start time.
* **status**: string: Job status.

### AzureIaaSVMJob
#### Properties
* **actionsInfo**: ('Cancellable' | 'Invalid' | 'Retriable')[]: Gets or sets the state/actions applicable on this job like cancel/retry.
* **containerName**: string: Container name of the entity on which the current job is executing.
* **duration**: string: Time elapsed during the execution of this job.
* **errorDetails**: [AzureIaaSVMErrorInfo](#azureiaasvmerrorinfo)[]: Error details on execution of this job.
* **extendedInfo**: [AzureIaaSVMJobExtendedInfo](#azureiaasvmjobextendedinfo): Additional information for this job.
* **isUserTriggered**: bool: Indicated that whether the job is adhoc(true) or scheduled(false)
* **jobType**: 'AzureIaaSVMJob' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.
* **virtualMachineVersion**: string: Specifies whether the backup item is a Classic or an Azure Resource Manager VM.

### AzureIaaSVMJobV2
#### Properties
* **actionsInfo**: ('Cancellable' | 'Invalid' | 'Retriable')[]: Gets or sets the state/actions applicable on this job like cancel/retry.
* **containerName**: string: Container name of the entity on which the current job is executing.
* **duration**: string: Time elapsed during the execution of this job.
* **errorDetails**: [AzureIaaSVMErrorInfo](#azureiaasvmerrorinfo)[]: Error details on execution of this job.
* **extendedInfo**: [AzureIaaSVMJobExtendedInfo](#azureiaasvmjobextendedinfo): Additional information for this job.
* **jobType**: 'AzureIaaSVMJobV2' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.
* **virtualMachineVersion**: string: Specifies whether the backup item is a Classic or an Azure Resource Manager VM.

### AzureStorageJob
#### Properties
* **actionsInfo**: ('Cancellable' | 'Invalid' | 'Retriable')[]: Gets or sets the state/actions applicable on this job like cancel/retry.
* **duration**: string: Time elapsed during the execution of this job.
* **errorDetails**: [AzureStorageErrorInfo](#azurestorageerrorinfo)[]: Error details on execution of this job.
* **extendedInfo**: [AzureStorageJobExtendedInfo](#azurestoragejobextendedinfo): Additional information about the job.
* **isUserTriggered**: bool: Indicated that whether the job is adhoc(true) or scheduled(false)
* **jobType**: 'AzureStorageJob' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.
* **storageAccountName**: string: Specifies friendly name of the storage account.
* **storageAccountVersion**: string: Specifies whether the Storage account is a Classic or an Azure Resource Manager Storage account.

### AzureWorkloadJob
#### Properties
* **actionsInfo**: ('Cancellable' | 'Invalid' | 'Retriable')[]: Gets or sets the state/actions applicable on this job like cancel/retry.
* **duration**: string: Time elapsed during the execution of this job.
* **errorDetails**: [AzureWorkloadErrorInfo](#azureworkloaderrorinfo)[]: Error details on execution of this job.
* **extendedInfo**: [AzureWorkloadJobExtendedInfo](#azureworkloadjobextendedinfo): Additional information about the job.
* **jobType**: 'AzureWorkloadJob' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.
* **workloadType**: string: Workload type of the job

### DpmJob
#### Properties
* **actionsInfo**: ('Cancellable' | 'Invalid' | 'Retriable')[]: The state/actions applicable on this job like cancel/retry.
* **containerName**: string: Name of cluster/server protecting current backup item, if any.
* **containerType**: string: Type of container.
* **dpmServerName**: string: DPM server name managing the backup item or backup job.
* **duration**: string: Time elapsed for job.
* **errorDetails**: [DpmErrorInfo](#dpmerrorinfo)[]: The errors.
* **extendedInfo**: [DpmJobExtendedInfo](#dpmjobextendedinfo): Additional information for this job.
* **jobType**: 'DpmJob' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.
* **workloadType**: string: Type of backup item.

### MabJob
#### Properties
* **actionsInfo**: ('Cancellable' | 'Invalid' | 'Retriable')[]: The state/actions applicable on jobs like cancel/retry.
* **duration**: string: Time taken by job to run.
* **errorDetails**: [MabErrorInfo](#maberrorinfo)[]: The errors.
* **extendedInfo**: [MabJobExtendedInfo](#mabjobextendedinfo): Additional information on the job.
* **jobType**: 'MabJob' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.
* **mabServerName**: string: Name of server protecting the DS.
* **mabServerType**: 'AzureBackupServerContainer' | 'AzureSqlContainer' | 'Cluster' | 'DPMContainer' | 'GenericContainer' | 'IaasVMContainer' | 'IaasVMServiceContainer' | 'Invalid' | 'MABContainer' | 'SQLAGWorkLoadContainer' | 'StorageContainer' | 'Unknown' | 'VCenter' | 'VMAppContainer' | 'Windows' | string: Server type of MAB container.
* **workloadType**: 'AzureFileShare' | 'AzureSqlDb' | 'Client' | 'Exchange' | 'FileFolder' | 'GenericDataSource' | 'Invalid' | 'SAPAseDatabase' | 'SAPHanaDBInstance' | 'SAPHanaDatabase' | 'SQLDB' | 'SQLDataBase' | 'SQLInstance' | 'Sharepoint' | 'SystemState' | 'VM' | 'VMwareVM' | string: Workload type of backup item.

### VaultJob
#### Properties
* **actionsInfo**: ('Cancellable' | 'Invalid' | 'Retriable')[]: Gets or sets the state/actions applicable on this job like cancel/retry.
* **duration**: string: Time elapsed during the execution of this job.
* **errorDetails**: [VaultJobErrorInfo](#vaultjoberrorinfo)[]: Error details on execution of this job.
* **extendedInfo**: [VaultJobExtendedInfo](#vaultjobextendedinfo): Additional information about the job.
* **jobType**: 'VaultJob' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.


## KEKDetails
### Properties
* **keyBackupData**: string: KEK data.
* **keyUrl**: string: Key is KEK.
* **keyVaultId**: string: Key Vault ID where this Key is stored.

## KeyAndSecretDetails
### Properties
* **bekDetails**: [BEKDetails](#bekdetails): BEK is bitlocker encryption key.
* **encryptionMechanism**: string: Encryption mechanism: None/ SinglePass/ DoublePass
* **kekDetails**: [KEKDetails](#kekdetails): KEK is encryption key for BEK.

## KPIResourceHealthDetails
### Properties
* **resourceHealthDetails**: [ResourceHealthDetails](#resourcehealthdetails)[]: Resource Health Status
* **resourceHealthStatus**: 'Healthy' | 'Invalid' | 'PersistentDegraded' | 'PersistentUnhealthy' | 'TransientDegraded' | 'TransientUnhealthy' | string: Resource Health Status

## ListRecoveryPointsRecommendedForMoveRequest
### Properties
* **excludedRPList**: string[]: List of Recovery Points excluded from Move
* **objectType**: string: Gets the class type.

## MabContainerExtendedInfo
### Properties
* **backupItems**: string[]: List of backup items associated with this container.
* **backupItemType**: 'AzureFileShare' | 'AzureSqlDb' | 'Client' | 'Exchange' | 'FileFolder' | 'GenericDataSource' | 'Invalid' | 'SAPAseDatabase' | 'SAPHanaDBInstance' | 'SAPHanaDatabase' | 'SQLDB' | 'SQLDataBase' | 'SQLInstance' | 'Sharepoint' | 'SystemState' | 'VM' | 'VMwareVM' | string: Type of backup items associated with this container.
* **lastBackupStatus**: string: Latest backup status of this container.
* **lastRefreshedAt**: string: Time stamp when this container was refreshed.
* **policyName**: string: Backup policy associated with this container.

## MABContainerHealthDetails
### Properties
* **code**: int: Health Code
* **message**: string: Health Message
* **recommendations**: string[]: Health Recommended Actions
* **title**: string: Health Title

## MabErrorInfo
### Properties
* **errorString**: string (ReadOnly): Localized error string.
* **recommendations**: string[] (ReadOnly): List of localized recommendations.

## MabFileFolderProtectedItemExtendedInfo
### Properties
* **lastRefreshedAt**: string: Last time when the agent data synced to service.
* **oldestRecoveryPoint**: string: The oldest backup copy available.
* **recoveryPointCount**: int: Number of backup copies associated with the backup item.

## MabJobExtendedInfo
### Properties
* **dynamicErrorMessage**: string: Non localized error message specific to this job.
* **propertyBag**: [Record](#record): The job properties.
* **tasksList**: [MabJobTaskDetails](#mabjobtaskdetails)[]: List of tasks for this job.

## MabJobTaskDetails
### Properties
* **duration**: string: Time elapsed for task.
* **endTime**: string: The end time.
* **startTime**: string: The start time.
* **status**: string: The status.
* **taskId**: string: The task display name.

## MonthlyRetentionSchedule
### Properties
* **retentionDuration**: [RetentionDuration](#retentionduration): Retention duration of retention Policy.
* **retentionScheduleDaily**: [DailyRetentionFormat](#dailyretentionformat): Daily retention format for monthly retention policy.
* **retentionScheduleFormatType**: 'Daily' | 'Invalid' | 'Weekly' | string: Retention schedule format type for monthly retention policy.
* **retentionScheduleWeekly**: [WeeklyRetentionFormat](#weeklyretentionformat): Weekly retention format for monthly retention policy.
* **retentionTimes**: string[]: Retention times of retention policy.

## MoveRPAcrossTiersRequest
### Properties
* **objectType**: string: Gets the class type.
* **sourceTierType**: 'ArchivedRP' | 'HardenedRP' | 'IASnapshotRP' | 'InstantRP' | 'Invalid' | string: Source tier from where RP needs to be moved
* **targetTierType**: 'ArchivedRP' | 'HardenedRP' | 'IASnapshotRP' | 'InstantRP' | 'Invalid' | string: Target tier where RP needs to be moved

## OperationStatus
### Properties
* **endTime**: string: Operation end time. Format: ISO-8601.
* **error**: [OperationStatusError](#operationstatuserror): Error information related to this operation.
* **id**: string: ID of the operation.
* **name**: string: Name of the operation.
* **properties**: [OperationStatusExtendedInfo](#operationstatusextendedinfo): Additional information associated with this operation.
* **startTime**: string: Operation start time. Format: ISO-8601.
* **status**: 'Canceled' | 'Failed' | 'InProgress' | 'Invalid' | 'Succeeded' | string: Operation status.

## OperationStatusError
### Properties
* **code**: string: Error code of the operation failure.
* **message**: string: Error message displayed if the operation failure.

## OperationStatusExtendedInfo
* **Discriminator**: objectType

### Base Properties

### OperationStatusJobExtendedInfo
#### Properties
* **jobId**: string: ID of the job created for this protected item.
* **objectType**: 'OperationStatusJobExtendedInfo' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.

### OperationStatusJobsExtendedInfo
#### Properties
* **failedJobsError**: [Record](#record): Stores all the failed jobs along with the corresponding error codes.
* **jobIds**: string[]: IDs of the jobs created for the protected item.
* **objectType**: 'OperationStatusJobsExtendedInfo' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.

### OperationStatusProvisionILRExtendedInfo
#### Properties
* **objectType**: 'OperationStatusProvisionILRExtendedInfo' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.
* **recoveryTarget**: [InstantItemRecoveryTarget](#instantitemrecoverytarget): Target details for file / folder restore.

### OperationStatusProvisionVaultILRExtendedInfo
#### Properties
* **objectType**: 'OperationStatusProvisionVaultILRExtendedInfo' (Required): Identifies vaulted Azure Files Instant Item Recovery operation status details.
* **sessionExpiryTimeInUtc**: string: UTC time when the provisioned browse session expires.

### OperationStatusValidateOperationExtendedInfo
#### Properties
* **objectType**: 'OperationStatusValidateOperationExtendedInfo' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.
* **validateOperationResponse**: [ValidateOperationResponse](#validateoperationresponse): Gets the validation operation response


## PerDiskEncryptionSetId
### Properties
* **diskEncryptionSetId**: string: Disk Encryption Set Id for Secured VM Data Disk
* **lun**: int: LUN for Secured VM Data Disk

## PointInTimeRange
### Properties
* **endTime**: string: End time of the time range for log recovery.
* **startTime**: string: Start time of the time range for log recovery.

## PrepareDataMoveRequest
### Properties
* **dataMoveLevel**: 'Container' | 'Invalid' | 'Vault' | string (Required): DataMove Level
* **ignoreMoved**: bool: Ignore the artifacts which are already moved.
* **sourceContainerArmIds**: string[]: Source Container ArmIds
This needs to be populated only if DataMoveLevel is set to container
* **targetRegion**: string (Required): Target Region
* **targetResourceId**: string (Required): ARM Id of target vault

## PreValidateEnableBackupRequest
### Properties
* **properties**: string: Configuration of VM if any needs to be validated like OS type etc
* **resourceId**: string: ARM Virtual Machine Id
* **resourceType**: 'AzureFileShare' | 'AzureSqlDb' | 'Client' | 'Exchange' | 'FileFolder' | 'GenericDataSource' | 'Invalid' | 'SAPAseDatabase' | 'SAPHanaDBInstance' | 'SAPHanaDatabase' | 'SQLDB' | 'SQLDataBase' | 'SQLInstance' | 'Sharepoint' | 'SystemState' | 'VM' | 'VMwareVM' | string: ProtectedItem Type- VM, SqlDataBase, AzureFileShare etc
* **vaultId**: string: ARM id of the Recovery Services Vault

## PreValidateEnableBackupResponse
### Properties
* **containerName**: string: Specifies the product specific container name. E.g. iaasvmcontainer;iaasvmcontainer;rgname;vmname. This is required
for portal
* **errorCode**: string: Response error code
* **errorMessage**: string: Response error message
* **protectedItemName**: string: Specifies the product specific ds name. E.g. vm;iaasvmcontainer;rgname;vmname. This is required for portal
* **recommendation**: string: Recommended action for user
* **status**: 'Failed' | 'Invalid' | 'Succeeded' | string: Validation Status

## PrivateEndpoint
### Properties
* **id**: string: Gets or sets id

## PrivateEndpointConnection
### Properties
* **groupIds**: ('AzureBackup' | 'AzureBackup_secondary' | 'AzureSiteRecovery' | string)[]: Group Ids for the Private Endpoint
* **privateEndpoint**: [PrivateEndpoint](#privateendpoint): Gets or sets private endpoint associated with the private endpoint connection
* **privateLinkServiceConnectionState**: [PrivateLinkServiceConnectionState](#privatelinkserviceconnectionstate): Gets or sets private link service connection state
* **provisioningState**: 'Deleting' | 'Failed' | 'Pending' | 'Succeeded' | string: Gets or sets provisioning state of the private endpoint connection

## PrivateLinkServiceConnectionState
### Properties
* **actionsRequired**: string: Gets or sets actions required
* **description**: string: Gets or sets description
* **status**: 'Approved' | 'Disconnected' | 'Pending' | 'Rejected' | string: Gets or sets the status

## ProtectedItem
* **Discriminator**: protectedItemType

### Base Properties
* **backupManagementType**: 'AzureBackupServer' | 'AzureIaasVM' | 'AzureSql' | 'AzureStorage' | 'AzureWorkload' | 'DPM' | 'DefaultBackup' | 'Invalid' | 'MAB' | string (ReadOnly): Type of backup management for the backed up item.
* **backupSetName**: string: Name of the backup set the backup item belongs to
* **containerName**: string: Unique name of container
* **createMode**: 'Default' | 'Invalid' | 'Recover' | string: Create mode to indicate recovery of existing soft deleted data source or creation of new data source.
* **deferredDeleteTimeInUTC**: string: Time for deferred deletion in UTC
* **deferredDeleteTimeRemaining**: string: Time remaining before the DS marked for deferred delete is permanently deleted
* **isArchiveEnabled**: bool: Flag to identify whether datasource is protected in archive
* **isDeferredDeleteScheduleUpcoming**: bool: Flag to identify whether the deferred deleted DS is to be purged soon
* **isRehydrate**: bool: Flag to identify that deferred deleted DS is to be moved into Pause state
* **isScheduledForDeferredDelete**: bool: Flag to identify whether the DS is scheduled for deferred delete
* **lastRecoveryPoint**: string: Timestamp when the last (latest) backup copy was created for this backup item.
* **policyId**: string: ID of the backup policy with which this item is backed up.
* **policyName**: string: Name of the policy used for protection
* **resourceGuardOperationRequests**: string[]: ResourceGuardOperationRequests on which LAC check will be performed
* **softDeleteRetentionPeriodInDays**: int: Soft delete retention period in days
* **sourceLocation**: string (ReadOnly): Source location of the protected item datasource.
* **sourceResourceId**: string: ARM ID of the resource to be backed up.
* **sourceSideScanInfo**: [SourceSideScanInfo](#sourcesidescaninfo): Source side threat information
* **vaultId**: string (ReadOnly): ID of the vault which protects this item
* **workloadType**: 'AzureFileShare' | 'AzureSqlDb' | 'Client' | 'Exchange' | 'FileFolder' | 'GenericDataSource' | 'Invalid' | 'SAPAseDatabase' | 'SAPHanaDBInstance' | 'SAPHanaDatabase' | 'SQLDB' | 'SQLDataBase' | 'SQLInstance' | 'Sharepoint' | 'SystemState' | 'VM' | 'VMwareVM' | string (ReadOnly): Type of workload this item represents.

### AzureFileshareProtectedItem
#### Properties
* **extendedInfo**: [AzureFileshareProtectedItemExtendedInfo](#azurefileshareprotecteditemextendedinfo): Additional information with this backup item.
* **friendlyName**: string: Friendly name of the fileshare represented by this backup item.
* **kpisHealths**: [TypeSpec.Record2](#typespecrecord2): Health details of different KPIs
* **lastBackupStatus**: string: Last backup operation status. Possible values: Healthy, Unhealthy.
* **lastBackupTime**: string: Timestamp of the last backup operation on this backup item.
* **protectedItemType**: 'AzureFileShareProtectedItem' (Required): backup item type.
* **protectionState**: 'BackupsSuspended' | 'IRPending' | 'Invalid' | 'Protected' | 'ProtectionError' | 'ProtectionPaused' | 'ProtectionStopped' | string: Backup state of this backup item.
* **protectionStatus**: string: Backup status of this backup item.

### AzureIaaSVMProtectedItem
#### Properties
* **existingBasicVMProtection**: 'DisableWithDeleteRPsNow' | string (WriteOnly): Specifies how existing Basic VM protection is handled when configuring protection.
* **extendedInfo**: [AzureIaaSVMProtectedItemExtendedInfo](#azureiaasvmprotecteditemextendedinfo): Additional information for this backup item.
* **extendedProperties**: [ExtendedProperties](#extendedproperties): Extended Properties for Azure IaasVM Backup.
* **friendlyName**: string (ReadOnly): Friendly name of the VM represented by this backup item.
* **healthDetails**: [AzureIaaSVMHealthDetails](#azureiaasvmhealthdetails)[]: Health details on this backup item.
* **healthStatus**: 'ActionRequired' | 'ActionSuggested' | 'Invalid' | 'Passed' | string (ReadOnly): Health status of protected item.
* **kpisHealths**: [TypeSpec.Record2](#typespecrecord2): Health details of different KPIs
* **lastBackupStatus**: string: Last backup operation status.
* **lastBackupTime**: string (ReadOnly): Timestamp of the last backup operation on this backup item.
* **policyType**: string (ReadOnly): Type of the policy used for protection
* **protectedItemDataId**: string (ReadOnly): Data ID of the protected item.
* **protectedItemType**: 'AzureIaaSVMProtectedItem' (Required): backup item type.
* **protectionState**: 'BackupsSuspended' | 'IRPending' | 'Invalid' | 'Protected' | 'ProtectionError' | 'ProtectionPaused' | 'ProtectionStopped' | string: Backup state of this backup item.
* **protectionStatus**: string: Backup status of this backup item.
* **virtualMachineId**: string (ReadOnly): Fully qualified ARM ID of the virtual machine represented by this item.

### AzureVmWorkloadProtectedItem
#### Properties
* **extendedInfo**: [AzureVmWorkloadProtectedItemExtendedInfo](#azurevmworkloadprotecteditemextendedinfo): Additional information for this backup item.
* **friendlyName**: string (ReadOnly): Friendly name of the DB represented by this backup item.
* **kpisHealths**: [TypeSpec.Record2](#typespecrecord2): Health details of different KPIs
* **lastBackupErrorDetail**: [ErrorDetail](#errordetail): Error details in last backup
* **lastBackupStatus**: 'Healthy' | 'IRPending' | 'Invalid' | 'Unhealthy' | string: Last backup operation status. Possible values: Healthy, Unhealthy.
* **lastBackupTime**: string: Timestamp of the last backup operation on this backup item.
* **nodesList**: [DistributedNodesInfo](#distributednodesinfo)[]: List of the nodes in case of distributed container.
* **parentName**: string: Parent name of the DB such as Instance or Availability Group.
* **parentType**: string: Parent type of protected item, example: for a DB, standalone server or distributed
* **protectedItemDataSourceId**: string: Data ID of the protected item.
* **protectedItemHealthStatus**: 'Healthy' | 'IRPending' | 'Invalid' | 'NotReachable' | 'Unhealthy' | string: Health status of the backup item, evaluated based on last heartbeat received
* **protectedItemType**: 'AzureVmWorkloadProtectedItem' (Required): backup item type.
* **protectionState**: 'BackupsSuspended' | 'IRPending' | 'Invalid' | 'Protected' | 'ProtectionError' | 'ProtectionPaused' | 'ProtectionStopped' | string: Backup state of this backup item.
* **protectionStatus**: string (ReadOnly): Backup status of this backup item.
* **serverName**: string: Host/Cluster Name for instance or AG

### AzureVmWorkloadSAPAseDatabaseProtectedItem
#### Properties
* **extendedInfo**: [AzureVmWorkloadProtectedItemExtendedInfo](#azurevmworkloadprotecteditemextendedinfo): Additional information for this backup item.
* **friendlyName**: string (ReadOnly): Friendly name of the DB represented by this backup item.
* **kpisHealths**: [TypeSpec.Record2](#typespecrecord2): Health details of different KPIs
* **lastBackupErrorDetail**: [ErrorDetail](#errordetail): Error details in last backup
* **lastBackupStatus**: 'Healthy' | 'IRPending' | 'Invalid' | 'Unhealthy' | string: Last backup operation status. Possible values: Healthy, Unhealthy.
* **lastBackupTime**: string: Timestamp of the last backup operation on this backup item.
* **nodesList**: [DistributedNodesInfo](#distributednodesinfo)[]: List of the nodes in case of distributed container.
* **parentName**: string: Parent name of the DB such as Instance or Availability Group.
* **parentType**: string: Parent type of protected item, example: for a DB, standalone server or distributed
* **protectedItemDataSourceId**: string: Data ID of the protected item.
* **protectedItemHealthStatus**: 'Healthy' | 'IRPending' | 'Invalid' | 'NotReachable' | 'Unhealthy' | string: Health status of the backup item, evaluated based on last heartbeat received
* **protectedItemType**: 'AzureVmWorkloadSAPAseDatabase' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.
* **protectionState**: 'BackupsSuspended' | 'IRPending' | 'Invalid' | 'Protected' | 'ProtectionError' | 'ProtectionPaused' | 'ProtectionStopped' | string: Backup state of this backup item.
* **protectionStatus**: string (ReadOnly): Backup status of this backup item.
* **serverName**: string: Host/Cluster Name for instance or AG

### AzureVmWorkloadSAPHanaDatabaseProtectedItem
#### Properties
* **extendedInfo**: [AzureVmWorkloadProtectedItemExtendedInfo](#azurevmworkloadprotecteditemextendedinfo): Additional information for this backup item.
* **friendlyName**: string (ReadOnly): Friendly name of the DB represented by this backup item.
* **kpisHealths**: [TypeSpec.Record2](#typespecrecord2): Health details of different KPIs
* **lastBackupErrorDetail**: [ErrorDetail](#errordetail): Error details in last backup
* **lastBackupStatus**: 'Healthy' | 'IRPending' | 'Invalid' | 'Unhealthy' | string: Last backup operation status. Possible values: Healthy, Unhealthy.
* **lastBackupTime**: string: Timestamp of the last backup operation on this backup item.
* **nodesList**: [DistributedNodesInfo](#distributednodesinfo)[]: List of the nodes in case of distributed container.
* **parentName**: string: Parent name of the DB such as Instance or Availability Group.
* **parentType**: string: Parent type of protected item, example: for a DB, standalone server or distributed
* **protectedItemDataSourceId**: string: Data ID of the protected item.
* **protectedItemHealthStatus**: 'Healthy' | 'IRPending' | 'Invalid' | 'NotReachable' | 'Unhealthy' | string: Health status of the backup item, evaluated based on last heartbeat received
* **protectedItemType**: 'AzureVmWorkloadSAPHanaDatabase' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.
* **protectionState**: 'BackupsSuspended' | 'IRPending' | 'Invalid' | 'Protected' | 'ProtectionError' | 'ProtectionPaused' | 'ProtectionStopped' | string: Backup state of this backup item.
* **protectionStatus**: string (ReadOnly): Backup status of this backup item.
* **serverName**: string: Host/Cluster Name for instance or AG

### AzureVmWorkloadSAPHanaDBInstanceProtectedItem
#### Properties
* **extendedInfo**: [AzureVmWorkloadProtectedItemExtendedInfo](#azurevmworkloadprotecteditemextendedinfo): Additional information for this backup item.
* **friendlyName**: string (ReadOnly): Friendly name of the DB represented by this backup item.
* **kpisHealths**: [TypeSpec.Record2](#typespecrecord2): Health details of different KPIs
* **lastBackupErrorDetail**: [ErrorDetail](#errordetail): Error details in last backup
* **lastBackupStatus**: 'Healthy' | 'IRPending' | 'Invalid' | 'Unhealthy' | string: Last backup operation status. Possible values: Healthy, Unhealthy.
* **lastBackupTime**: string: Timestamp of the last backup operation on this backup item.
* **nodesList**: [DistributedNodesInfo](#distributednodesinfo)[]: List of the nodes in case of distributed container.
* **parentName**: string: Parent name of the DB such as Instance or Availability Group.
* **parentType**: string: Parent type of protected item, example: for a DB, standalone server or distributed
* **protectedItemDataSourceId**: string: Data ID of the protected item.
* **protectedItemHealthStatus**: 'Healthy' | 'IRPending' | 'Invalid' | 'NotReachable' | 'Unhealthy' | string: Health status of the backup item, evaluated based on last heartbeat received
* **protectedItemType**: 'AzureVmWorkloadSAPHanaDBInstance' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.
* **protectionState**: 'BackupsSuspended' | 'IRPending' | 'Invalid' | 'Protected' | 'ProtectionError' | 'ProtectionPaused' | 'ProtectionStopped' | string: Backup state of this backup item.
* **protectionStatus**: string (ReadOnly): Backup status of this backup item.
* **serverName**: string: Host/Cluster Name for instance or AG

### AzureVmWorkloadSQLDatabaseProtectedItem
#### Properties
* **extendedInfo**: [AzureVmWorkloadProtectedItemExtendedInfo](#azurevmworkloadprotecteditemextendedinfo): Additional information for this backup item.
* **friendlyName**: string (ReadOnly): Friendly name of the DB represented by this backup item.
* **kpisHealths**: [TypeSpec.Record2](#typespecrecord2): Health details of different KPIs
* **lastBackupErrorDetail**: [ErrorDetail](#errordetail): Error details in last backup
* **lastBackupStatus**: 'Healthy' | 'IRPending' | 'Invalid' | 'Unhealthy' | string: Last backup operation status. Possible values: Healthy, Unhealthy.
* **lastBackupTime**: string: Timestamp of the last backup operation on this backup item.
* **nodesList**: [DistributedNodesInfo](#distributednodesinfo)[]: List of the nodes in case of distributed container.
* **parentName**: string: Parent name of the DB such as Instance or Availability Group.
* **parentProtectedItem**: string: Name of the parent protected item (e.g., SQL Instance name) when this database is protected as part of a parent.
* **parentType**: string: Parent type of protected item, example: for a DB, standalone server or distributed
* **protectedItemDataSourceId**: string: Data ID of the protected item.
* **protectedItemHealthStatus**: 'Healthy' | 'IRPending' | 'Invalid' | 'NotReachable' | 'Unhealthy' | string: Health status of the backup item, evaluated based on last heartbeat received
* **protectedItemType**: 'AzureVmWorkloadSQLDatabase' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.
* **protectionLevel**: 'Database' | 'DatabaseUnderInstance' | string: Protection type in case protected as part of a parent.
* **protectionState**: 'BackupsSuspended' | 'IRPending' | 'Invalid' | 'Protected' | 'ProtectionError' | 'ProtectionPaused' | 'ProtectionStopped' | string: Backup state of this backup item.
* **protectionStatus**: string (ReadOnly): Backup status of this backup item.
* **serverName**: string: Host/Cluster Name for instance or AG

### AzureVmWorkloadSQLInstanceProtectedItem
#### Properties
* **childDatabaseNameList**: string[]: Name of Child Dbs protected under this parent.
* **extendedInfo**: [AzureVmWorkloadProtectedItemExtendedInfo](#azurevmworkloadprotecteditemextendedinfo): Additional information for this backup item.
* **friendlyName**: string (ReadOnly): Friendly name of the DB represented by this backup item.
* **instanceProtectionReadiness**: 'PartialProtection' | 'ProtectionError' | 'Ready' | 'ScheduleDisabled' | 'Unknown' | string: The state of instance protection.
* **kpisHealths**: [TypeSpec.Record2](#typespecrecord2): Health details of different KPIs
* **lastBackupErrorDetail**: [ErrorDetail](#errordetail): Error details in last backup
* **lastBackupStatus**: 'Healthy' | 'IRPending' | 'Invalid' | 'Unhealthy' | string: Last backup operation status. Possible values: Healthy, Unhealthy.
* **lastBackupTime**: string: Timestamp of the last backup operation on this backup item.
* **nodesList**: [DistributedNodesInfo](#distributednodesinfo)[]: List of the nodes in case of distributed container.
* **parentName**: string: Parent name of the DB such as Instance or Availability Group.
* **parentType**: string: Parent type of protected item, example: for a DB, standalone server or distributed
* **protectedItemDataSourceId**: string: Data ID of the protected item.
* **protectedItemHealthStatus**: 'Healthy' | 'IRPending' | 'Invalid' | 'NotReachable' | 'Unhealthy' | string: Health status of the backup item, evaluated based on last heartbeat received
* **protectedItemType**: 'AzureVmWorkloadSQLInstance' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.
* **protectionState**: 'BackupsSuspended' | 'IRPending' | 'Invalid' | 'Protected' | 'ProtectionError' | 'ProtectionPaused' | 'ProtectionStopped' | string: Backup state of this backup item.
* **protectionStatus**: string (ReadOnly): Backup status of this backup item.
* **serverName**: string: Host/Cluster Name for instance or AG

### DPMProtectedItem
#### Properties
* **backupEngineName**: string: Backup Management server protecting this backup item
* **extendedInfo**: [DPMProtectedItemExtendedInfo](#dpmprotecteditemextendedinfo): Extended info of the backup item.
* **friendlyName**: string: Friendly name of the managed item
* **protectedItemType**: 'DPMProtectedItem' (Required): backup item type.
* **protectionState**: 'BackupsSuspended' | 'IRPending' | 'Invalid' | 'Protected' | 'ProtectionError' | 'ProtectionPaused' | 'ProtectionStopped' | string: Protection state of the backup engine

### GenericProtectedItem
#### Properties
* **fabricName**: string: Name of this backup item's fabric.
* **friendlyName**: string: Friendly name of the container.
* **policyState**: string: Indicates consistency of policy object and policy applied to this backup item.
* **protectedItemId**: int: Data Plane Service ID of the protected item.
* **protectedItemType**: 'GenericProtectedItem' (Required): backup item type.
* **protectionState**: 'BackupsSuspended' | 'IRPending' | 'Invalid' | 'Protected' | 'ProtectionError' | 'ProtectionPaused' | 'ProtectionStopped' | string: Backup state of this backup item.
* **sourceAssociations**: [Record](#record): Loosely coupled (type, value) associations (example - parent of a protected item)

### MabFileFolderProtectedItem
#### Properties
* **computerName**: string: Name of the computer associated with this backup item.
* **deferredDeleteSyncTimeInUTC**: int: Sync time for deferred deletion in UTC
* **extendedInfo**: [MabFileFolderProtectedItemExtendedInfo](#mabfilefolderprotecteditemextendedinfo): Additional information with this backup item.
* **friendlyName**: string: Friendly name of this backup item.
* **lastBackupStatus**: string: Status of last backup operation.
* **lastBackupTime**: string: Timestamp of the last backup operation on this backup item.
* **protectedItemType**: 'MabFileFolderProtectedItem' (Required): backup item type.
* **protectionState**: string: Protected, ProtectionStopped, IRPending or ProtectionError

### AzureIaaSClassicComputeVMProtectedItem
#### Properties
* **existingBasicVMProtection**: 'DisableWithDeleteRPsNow' | string (WriteOnly): Specifies how existing Basic VM protection is handled when configuring protection.
* **extendedInfo**: [AzureIaaSVMProtectedItemExtendedInfo](#azureiaasvmprotecteditemextendedinfo): Additional information for this backup item.
* **extendedProperties**: [ExtendedProperties](#extendedproperties): Extended Properties for Azure IaasVM Backup.
* **friendlyName**: string (ReadOnly): Friendly name of the VM represented by this backup item.
* **healthDetails**: [AzureIaaSVMHealthDetails](#azureiaasvmhealthdetails)[]: Health details on this backup item.
* **healthStatus**: 'ActionRequired' | 'ActionSuggested' | 'Invalid' | 'Passed' | string (ReadOnly): Health status of protected item.
* **kpisHealths**: [TypeSpec.Record2](#typespecrecord2): Health details of different KPIs
* **lastBackupStatus**: string: Last backup operation status.
* **lastBackupTime**: string (ReadOnly): Timestamp of the last backup operation on this backup item.
* **policyType**: string (ReadOnly): Type of the policy used for protection
* **protectedItemDataId**: string (ReadOnly): Data ID of the protected item.
* **protectedItemType**: 'Microsoft.ClassicCompute/virtualMachines' (Required): backup item type.
* **protectionState**: 'BackupsSuspended' | 'IRPending' | 'Invalid' | 'Protected' | 'ProtectionError' | 'ProtectionPaused' | 'ProtectionStopped' | string: Backup state of this backup item.
* **protectionStatus**: string: Backup status of this backup item.
* **virtualMachineId**: string (ReadOnly): Fully qualified ARM ID of the virtual machine represented by this item.

### AzureIaaSComputeVMProtectedItem
#### Properties
* **existingBasicVMProtection**: 'DisableWithDeleteRPsNow' | string (WriteOnly): Specifies how existing Basic VM protection is handled when configuring protection.
* **extendedInfo**: [AzureIaaSVMProtectedItemExtendedInfo](#azureiaasvmprotecteditemextendedinfo): Additional information for this backup item.
* **extendedProperties**: [ExtendedProperties](#extendedproperties): Extended Properties for Azure IaasVM Backup.
* **friendlyName**: string (ReadOnly): Friendly name of the VM represented by this backup item.
* **healthDetails**: [AzureIaaSVMHealthDetails](#azureiaasvmhealthdetails)[]: Health details on this backup item.
* **healthStatus**: 'ActionRequired' | 'ActionSuggested' | 'Invalid' | 'Passed' | string (ReadOnly): Health status of protected item.
* **kpisHealths**: [TypeSpec.Record2](#typespecrecord2): Health details of different KPIs
* **lastBackupStatus**: string: Last backup operation status.
* **lastBackupTime**: string (ReadOnly): Timestamp of the last backup operation on this backup item.
* **policyType**: string (ReadOnly): Type of the policy used for protection
* **protectedItemDataId**: string (ReadOnly): Data ID of the protected item.
* **protectedItemType**: 'Microsoft.Compute/virtualMachines' (Required): backup item type.
* **protectionState**: 'BackupsSuspended' | 'IRPending' | 'Invalid' | 'Protected' | 'ProtectionError' | 'ProtectionPaused' | 'ProtectionStopped' | string: Backup state of this backup item.
* **protectionStatus**: string: Backup status of this backup item.
* **virtualMachineId**: string (ReadOnly): Fully qualified ARM ID of the virtual machine represented by this item.

### AzureSqlProtectedItem
#### Properties
* **extendedInfo**: [AzureSqlProtectedItemExtendedInfo](#azuresqlprotecteditemextendedinfo): Additional information for this backup item.
* **protectedItemDataId**: string: Internal ID of a backup item. Used by Azure SQL Backup engine to contact Recovery Services.
* **protectedItemType**: 'Microsoft.Sql/servers/databases' (Required): backup item type.
* **protectionState**: 'BackupsSuspended' | 'IRPending' | 'Invalid' | 'Protected' | 'ProtectionError' | 'ProtectionPaused' | 'ProtectionStopped' | string: Backup state of the backed up item.


## ProtectedItemConfigureSourceScanRequest
### Properties
* **sourceScanAction**: 'Disable' | 'Enable' | string: Source scan action to perform

## ProtectedItemRestoreDetailsBase
### Properties
* **diskEncryptionSetId**: string: DiskEncryptionSet's ID needed if the VM needs to be encrypted at rest during restore with customer managed key.
* **recoveryPointId**: string (Required): ID of the backup copy to be recovered.
* **securedVMDetails**: [SecuredVMDetails](#securedvmdetails): Stores Secured VM Details.
* **sourceResourceId**: string (Required): Fully qualified ARM ID of the VM which is being recovered.
* **targetVirtualMachineId**: string: This is the complete ARM Id of the VM that will be created.

## ProtectionContainer
* **Discriminator**: containerType

### Base Properties
* **backupManagementType**: 'AzureBackupServer' | 'AzureIaasVM' | 'AzureSql' | 'AzureStorage' | 'AzureWorkload' | 'DPM' | 'DefaultBackup' | 'Invalid' | 'MAB' | string: Type of backup management for the container.
* **friendlyName**: string: Friendly name of the container.
* **healthStatus**: string: Status of health of the container.
* **protectableObjectType**: string: Type of the protectable object associated with this container
* **registrationStatus**: string: Status of registration of the container with the Recovery Services Vault.
* **sourceLocation**: string (ReadOnly): Source location of the container

### AzureBackupServerContainer
#### Properties
* **canReRegister**: bool: Specifies whether the container is re-registrable.
* **containerId**: string: ID of container.
* **containerType**: 'AzureBackupServerContainer' (Required): Type of the container. The value of this property for: 1. Compute Azure VM is Microsoft.Compute/virtualMachines 2.
Classic Compute Azure VM is Microsoft.ClassicCompute/virtualMachines 3. Windows machines (like MAB, DPM etc) is
Windows 4. Azure SQL instance is AzureSqlContainer. 5. Storage containers is StorageContainer. 6. Azure workload
Backup is VMAppContainer
* **dpmAgentVersion**: string: Backup engine Agent version
* **dpmServers**: string[]: List of BackupEngines protecting the container
* **extendedInfo**: [DPMContainerExtendedInfo](#dpmcontainerextendedinfo): Extended Info of the container.
* **protectedItemCount**: int: Number of protected items in the BackupEngine
* **protectionStatus**: string: Protection status of the container.
* **upgradeAvailable**: bool: To check if upgrade available

### AzureSqlContainer
#### Properties
* **containerType**: 'AzureSqlContainer' (Required): Type of the container. The value of this property for: 1. Compute Azure VM is Microsoft.Compute/virtualMachines 2.
Classic Compute Azure VM is Microsoft.ClassicCompute/virtualMachines 3. Windows machines (like MAB, DPM etc) is
Windows 4. Azure SQL instance is AzureSqlContainer. 5. Storage containers is StorageContainer. 6. Azure workload
Backup is VMAppContainer

### AzureWorkloadContainer
#### Properties
* **containerType**: 'AzureWorkloadContainer' (Required): Type of the container. The value of this property for: 1. Compute Azure VM is Microsoft.Compute/virtualMachines 2.
Classic Compute Azure VM is Microsoft.ClassicCompute/virtualMachines 3. Windows machines (like MAB, DPM etc) is
Windows 4. Azure SQL instance is AzureSqlContainer. 5. Storage containers is StorageContainer. 6. Azure workload
Backup is VMAppContainer
* **extendedInfo**: [AzureWorkloadContainerExtendedInfo](#azureworkloadcontainerextendedinfo): Additional details of a workload container.
* **lastUpdatedTime**: string: Time stamp when this container was updated.
* **operationType**: 'Invalid' | 'Register' | 'Rehydrate' | 'Reregister' | string: Re-Do Operation
* **sourceResourceId**: string: ARM ID of the virtual machine represented by this Azure Workload Container
* **workloadType**: 'AzureFileShare' | 'AzureSqlDb' | 'Client' | 'Exchange' | 'FileFolder' | 'GenericDataSource' | 'Invalid' | 'SAPAseDatabase' | 'SAPHanaDBInstance' | 'SAPHanaDatabase' | 'SQLDB' | 'SQLDataBase' | 'SQLInstance' | 'Sharepoint' | 'SystemState' | 'VM' | 'VMwareVM' | string: Workload type for which registration was sent.

### DpmContainer
#### Properties
* **canReRegister**: bool: Specifies whether the container is re-registrable.
* **containerId**: string: ID of container.
* **containerType**: 'DPMContainer' (Required): Type of the container. The value of this property for: 1. Compute Azure VM is Microsoft.Compute/virtualMachines 2.
Classic Compute Azure VM is Microsoft.ClassicCompute/virtualMachines 3. Windows machines (like MAB, DPM etc) is
Windows 4. Azure SQL instance is AzureSqlContainer. 5. Storage containers is StorageContainer. 6. Azure workload
Backup is VMAppContainer
* **dpmAgentVersion**: string: Backup engine Agent version
* **dpmServers**: string[]: List of BackupEngines protecting the container
* **extendedInfo**: [DPMContainerExtendedInfo](#dpmcontainerextendedinfo): Extended Info of the container.
* **protectedItemCount**: int: Number of protected items in the BackupEngine
* **protectionStatus**: string: Protection status of the container.
* **upgradeAvailable**: bool: To check if upgrade available

### GenericContainer
#### Properties
* **containerType**: 'GenericContainer' (Required): Type of the container. The value of this property for: 1. Compute Azure VM is Microsoft.Compute/virtualMachines 2.
Classic Compute Azure VM is Microsoft.ClassicCompute/virtualMachines 3. Windows machines (like MAB, DPM etc) is
Windows 4. Azure SQL instance is AzureSqlContainer. 5. Storage containers is StorageContainer. 6. Azure workload
Backup is VMAppContainer
* **extendedInformation**: [GenericContainerExtendedInfo](#genericcontainerextendedinfo): Extended information (not returned in List container API calls)
* **fabricName**: string: Name of the container's fabric

### IaaSVMContainer
#### Properties
* **containerType**: 'IaasVMContainer' (Required): Type of the container. The value of this property for: 1. Compute Azure VM is Microsoft.Compute/virtualMachines 2.
Classic Compute Azure VM is Microsoft.ClassicCompute/virtualMachines 3. Windows machines (like MAB, DPM etc) is
Windows 4. Azure SQL instance is AzureSqlContainer. 5. Storage containers is StorageContainer. 6. Azure workload
Backup is VMAppContainer
* **resourceGroup**: string: Resource group name of Recovery Services Vault.
* **virtualMachineId**: string: Fully qualified ARM url of the virtual machine represented by this Azure IaaS VM container.
* **virtualMachineVersion**: string: Specifies whether the container represents a Classic or an Azure Resource Manager VM.

### AzureIaaSClassicComputeVMContainer
#### Properties
* **containerType**: 'Microsoft.ClassicCompute/virtualMachines' (Required): Type of the container. The value of this property for: 1. Compute Azure VM is Microsoft.Compute/virtualMachines 2.
Classic Compute Azure VM is Microsoft.ClassicCompute/virtualMachines 3. Windows machines (like MAB, DPM etc) is
Windows 4. Azure SQL instance is AzureSqlContainer. 5. Storage containers is StorageContainer. 6. Azure workload
Backup is VMAppContainer
* **resourceGroup**: string: Resource group name of Recovery Services Vault.
* **virtualMachineId**: string: Fully qualified ARM url of the virtual machine represented by this Azure IaaS VM container.
* **virtualMachineVersion**: string: Specifies whether the container represents a Classic or an Azure Resource Manager VM.

### AzureIaaSComputeVMContainer
#### Properties
* **containerType**: 'Microsoft.Compute/virtualMachines' (Required): Type of the container. The value of this property for: 1. Compute Azure VM is Microsoft.Compute/virtualMachines 2.
Classic Compute Azure VM is Microsoft.ClassicCompute/virtualMachines 3. Windows machines (like MAB, DPM etc) is
Windows 4. Azure SQL instance is AzureSqlContainer. 5. Storage containers is StorageContainer. 6. Azure workload
Backup is VMAppContainer
* **resourceGroup**: string: Resource group name of Recovery Services Vault.
* **virtualMachineId**: string: Fully qualified ARM url of the virtual machine represented by this Azure IaaS VM container.
* **virtualMachineVersion**: string: Specifies whether the container represents a Classic or an Azure Resource Manager VM.

### AzureSQLAGWorkloadContainerProtectionContainer
#### Properties
* **containerType**: 'SQLAGWorkLoadContainer' (Required): Type of the container. The value of this property for: 1. Compute Azure VM is Microsoft.Compute/virtualMachines 2.
Classic Compute Azure VM is Microsoft.ClassicCompute/virtualMachines 3. Windows machines (like MAB, DPM etc) is
Windows 4. Azure SQL instance is AzureSqlContainer. 5. Storage containers is StorageContainer. 6. Azure workload
Backup is VMAppContainer
* **extendedInfo**: [AzureWorkloadContainerExtendedInfo](#azureworkloadcontainerextendedinfo): Additional details of a workload container.
* **lastUpdatedTime**: string: Time stamp when this container was updated.
* **operationType**: 'Invalid' | 'Register' | 'Rehydrate' | 'Reregister' | string: Re-Do Operation
* **sourceResourceId**: string: ARM ID of the virtual machine represented by this Azure Workload Container
* **workloadType**: 'AzureFileShare' | 'AzureSqlDb' | 'Client' | 'Exchange' | 'FileFolder' | 'GenericDataSource' | 'Invalid' | 'SAPAseDatabase' | 'SAPHanaDBInstance' | 'SAPHanaDatabase' | 'SQLDB' | 'SQLDataBase' | 'SQLInstance' | 'Sharepoint' | 'SystemState' | 'VM' | 'VMwareVM' | string: Workload type for which registration was sent.

### AzureStorageContainer
#### Properties
* **accessType**: 'IdentityBased' | 'KeyBased' | string: Whether access to the storage account is key-based or identity-based.
When `IdentityBased`, `identityInfo` must be provided to identify the
managed identity used to access the storage account.
* **acquireStorageAccountLock**: 'Acquire' | 'NotAcquire' | string: Whether storage account lock is to be acquired for this container or not.
* **containerType**: 'StorageContainer' (Required): Type of the container. The value of this property for: 1. Compute Azure VM is Microsoft.Compute/virtualMachines 2.
Classic Compute Azure VM is Microsoft.ClassicCompute/virtualMachines 3. Windows machines (like MAB, DPM etc) is
Windows 4. Azure SQL instance is AzureSqlContainer. 5. Storage containers is StorageContainer. 6. Azure workload
Backup is VMAppContainer
* **identityInfo**: [IdentityInfo](#identityinfo): Managed identity information required to access the storage account.
* **operationType**: 'Invalid' | 'Register' | 'Rehydrate' | 'Reregister' | string: Re-Do Operation
* **protectedItemCount**: int: Number of items backed up in this container.
* **resourceGroup**: string: Resource group name of Recovery Services Vault.
* **sourceResourceId**: string: Fully qualified ARM url.
* **storageAccountVersion**: string: Storage account version.

### AzureVMAppContainerProtectionContainer
#### Properties
* **containerType**: 'VMAppContainer' (Required): Type of the container. The value of this property for: 1. Compute Azure VM is Microsoft.Compute/virtualMachines 2.
Classic Compute Azure VM is Microsoft.ClassicCompute/virtualMachines 3. Windows machines (like MAB, DPM etc) is
Windows 4. Azure SQL instance is AzureSqlContainer. 5. Storage containers is StorageContainer. 6. Azure workload
Backup is VMAppContainer
* **extendedInfo**: [AzureWorkloadContainerExtendedInfo](#azureworkloadcontainerextendedinfo): Additional details of a workload container.
* **lastUpdatedTime**: string: Time stamp when this container was updated.
* **operationType**: 'Invalid' | 'Register' | 'Rehydrate' | 'Reregister' | string: Re-Do Operation
* **sourceResourceId**: string: ARM ID of the virtual machine represented by this Azure Workload Container
* **workloadType**: 'AzureFileShare' | 'AzureSqlDb' | 'Client' | 'Exchange' | 'FileFolder' | 'GenericDataSource' | 'Invalid' | 'SAPAseDatabase' | 'SAPHanaDBInstance' | 'SAPHanaDatabase' | 'SQLDB' | 'SQLDataBase' | 'SQLInstance' | 'Sharepoint' | 'SystemState' | 'VM' | 'VMwareVM' | string: Workload type for which registration was sent.

### MabContainer
#### Properties
* **agentVersion**: string: Agent version of this container.
* **canReRegister**: bool: Can the container be registered one more time.
* **containerHealthState**: string: Health state of mab container.
* **containerId**: int: ContainerID represents the container.
* **containerType**: 'Windows' (Required): Type of the container. The value of this property for: 1. Compute Azure VM is Microsoft.Compute/virtualMachines 2.
Classic Compute Azure VM is Microsoft.ClassicCompute/virtualMachines 3. Windows machines (like MAB, DPM etc) is
Windows 4. Azure SQL instance is AzureSqlContainer. 5. Storage containers is StorageContainer. 6. Azure workload
Backup is VMAppContainer
* **extendedInfo**: [MabContainerExtendedInfo](#mabcontainerextendedinfo): Additional information for this container
* **mabContainerHealthDetails**: [MABContainerHealthDetails](#mabcontainerhealthdetails)[]: Health details on this mab container.
* **protectedItemCount**: int: Number of items backed up in this container.


## ProtectionIntent
* **Discriminator**: protectionIntentItemType

### Base Properties
* **backupManagementType**: 'AzureBackupServer' | 'AzureIaasVM' | 'AzureSql' | 'AzureStorage' | 'AzureWorkload' | 'DPM' | 'DefaultBackup' | 'Invalid' | 'MAB' | string: Type of backup management for the backed up item.
* **itemId**: string: ID of the item which is getting protected, In case of Azure Vm , it is ProtectedItemId
* **policyId**: string: ID of the backup policy with which this item is backed up.
* **protectionState**: 'Invalid' | 'NotProtected' | 'Protected' | 'Protecting' | 'ProtectionFailed' | string: Backup state of this backup item.
* **sourceResourceId**: string: ARM ID of the resource to be backed up.

### AzureResourceProtectionIntent
#### Properties
* **friendlyName**: string: Friendly name of the VM represented by this backup item.
* **protectionIntentItemType**: 'AzureResourceItem' (Required): backup protectionIntent type.

### AzureWorkloadAutoProtectionIntent
#### Properties
* **protectionIntentItemType**: 'AzureWorkloadAutoProtectionIntent' (Required): backup protectionIntent type.

### AzureWorkloadContainerAutoProtectionIntent
#### Properties
* **protectionIntentItemType**: 'AzureWorkloadContainerAutoProtectionIntent' (Required): backup protectionIntent type.

### AzureWorkloadSQLAutoProtectionIntent
#### Properties
* **protectionIntentItemType**: 'AzureWorkloadSQLAutoProtectionIntent' (Required): backup protectionIntent type.
* **workloadItemType**: 'Invalid' | 'SAPAseDatabase' | 'SAPAseSystem' | 'SAPHanaDBInstance' | 'SAPHanaDatabase' | 'SAPHanaSystem' | 'SQLDataBase' | 'SQLInstance' | string: Workload item type of the item for which intent is to be set

### AzureRecoveryServiceVaultProtectionIntent
#### Properties
* **protectionIntentItemType**: 'RecoveryServiceVaultItem' (Required): backup protectionIntent type.


## ProtectionPolicy
* **Discriminator**: backupManagementType

### Base Properties
* **protectedItemsCount**: int: Number of items associated with this policy.
* **resourceGuardOperationRequests**: string[]: ResourceGuard Operation Requests

### AzureIaaSVMProtectionPolicy
#### Properties
* **backupManagementType**: 'AzureIaasVM' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.
* **instantAccessDurationMinutes**: int {minValue: 60, maxValue: 300}: Duration in minutes for which the Instant Access snapshot is retained, when instantAccessSnapshotEnabled
is true. Must be between 60 and 300 minutes; defaults to 300 minutes if not specified.
* **instantAccessSnapshotEnabled**: bool: Specifies whether Instant Access snapshot is enabled for the policy. If false or omitted,
instantAccessDurationMinutes is ignored and no Instant Access snapshot is retained.
* **instantRPDetails**: [InstantRPAdditionalDetails](#instantrpadditionaldetails)
* **instantRpRetentionRangeInDays**: int: Instant RP retention policy range in days
* **policyType**: 'Invalid' | 'V1' | 'V2' | string
* **retentionPolicy**: [RetentionPolicy](#retentionpolicy): Retention policy with the details on backup copy retention ranges.
* **schedulePolicy**: [SchedulePolicy](#schedulepolicy): Backup schedule specified as part of backup policy.
* **snapshotConsistencyType**: 'OnlyCrashConsistent' | string
* **tieringPolicy**: [TypeSpec.Record3](#typespecrecord3): Tiering policy to automatically move RPs to another tier
Key is Target Tier, defined in RecoveryPointTierType enum.
Tiering policy specifies the criteria to move RP to the target tier.
* **timeZone**: string: TimeZone optional input as string. For example: TimeZone = "Pacific Standard Time".

### AzureSqlProtectionPolicy
#### Properties
* **backupManagementType**: 'AzureSql' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.
* **retentionPolicy**: [RetentionPolicy](#retentionpolicy): Retention policy details.

### AzureFileShareProtectionPolicy
#### Properties
* **backupManagementType**: 'AzureStorage' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.
* **retentionPolicy**: [RetentionPolicy](#retentionpolicy): Retention policy with the details on backup copy retention ranges.
* **schedulePolicy**: [SchedulePolicy](#schedulepolicy): Backup schedule specified as part of backup policy.
* **timeZone**: string: TimeZone optional input as string. For example: TimeZone = "Pacific Standard Time".
* **vaultRetentionPolicy**: [VaultRetentionPolicy](#vaultretentionpolicy): Retention policy with the details on hardened backup copy retention ranges.
* **workLoadType**: 'AzureFileShare' | 'AzureSqlDb' | 'Client' | 'Exchange' | 'FileFolder' | 'GenericDataSource' | 'Invalid' | 'SAPAseDatabase' | 'SAPHanaDBInstance' | 'SAPHanaDatabase' | 'SQLDB' | 'SQLDataBase' | 'SQLInstance' | 'Sharepoint' | 'SystemState' | 'VM' | 'VMwareVM' | string: Type of workload for the backup management

### AzureVmWorkloadProtectionPolicy
#### Properties
* **backupManagementType**: 'AzureWorkload' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.
* **makePolicyConsistent**: bool: Fix the policy inconsistency
* **settings**: [Settings](#settings): Common settings for the backup management
* **subProtectionPolicy**: [SubProtectionPolicy](#subprotectionpolicy)[]: List of sub-protection policies which includes schedule and retention
* **vmWorkloadPolicyType**: 'Invalid' | 'SnapshotV1' | 'SnapshotV2' | 'Streaming' | string: Type of the protection policy
* **workLoadType**: 'AzureFileShare' | 'AzureSqlDb' | 'Client' | 'Exchange' | 'FileFolder' | 'GenericDataSource' | 'Invalid' | 'SAPAseDatabase' | 'SAPHanaDBInstance' | 'SAPHanaDatabase' | 'SQLDB' | 'SQLDataBase' | 'SQLInstance' | 'Sharepoint' | 'SystemState' | 'VM' | 'VMwareVM' | string: Type of workload for the backup management

### GenericProtectionPolicy
#### Properties
* **backupManagementType**: 'GenericProtectionPolicy' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.
* **fabricName**: string: Name of this policy's fabric.
* **subProtectionPolicy**: [SubProtectionPolicy](#subprotectionpolicy)[]: List of sub-protection policies which includes schedule and retention
* **timeZone**: string: TimeZone optional input as string. For example: TimeZone = "Pacific Standard Time".

### MabProtectionPolicy
#### Properties
* **backupManagementType**: 'MAB' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.
* **retentionPolicy**: [RetentionPolicy](#retentionpolicy): Retention policy details.
* **schedulePolicy**: [SchedulePolicy](#schedulepolicy): Backup schedule of backup policy.


## Record
### Properties
### Additional Properties
* **Additional Properties Type**: string

## RecoveryPoint
* **Discriminator**: objectType

### Base Properties
* **threatInfo**: [ThreatInfo](#threatinfo)[]: Recovery point threat information.
* **threatStatus**: 'Healthy' | 'NotAvailable' | 'UnHealthy' | 'Unknown' | 'Warning' | string: Threat status of the recovery point

### AzureFileShareRecoveryPoint
#### Properties
* **fileShareSnapshotUri**: string: Contains Url to the snapshot of fileshare, if applicable
* **objectType**: 'AzureFileShareRecoveryPoint' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.
* **recoveryPointProperties**: [RecoveryPointProperties](#recoverypointproperties): Properties of Recovery Point
* **recoveryPointSizeInGB**: int: Contains recovery point size
* **recoveryPointTierDetails**: [RecoveryPointTierInformation](#recoverypointtierinformation)[]: Recovery point tier information.
* **recoveryPointTime**: string: Time at which this backup copy was created.
* **recoveryPointType**: string: Type of the backup copy. Specifies whether it is a crash consistent backup or app consistent.

### AzureWorkloadPointInTimeRecoveryPoint
#### Properties
* **objectType**: 'AzureWorkloadPointInTimeRecoveryPoint' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.
* **recoveryPointMoveReadinessInfo**: [TypeSpec.Record](#typespecrecord): Eligibility of RP to be moved to another tier
* **recoveryPointProperties**: [RecoveryPointProperties](#recoverypointproperties): Properties of Recovery Point
* **recoveryPointTierDetails**: [RecoveryPointTierInformationV2](#recoverypointtierinformationv2)[]: Recovery point tier information.
* **recoveryPointTimeInUTC**: string: UTC time at which recovery point was created
* **timeRanges**: [PointInTimeRange](#pointintimerange)[]: List of log ranges
* **type**: 'Differential' | 'Full' | 'Incremental' | 'Invalid' | 'Log' | 'SnapshotCopyOnlyFull' | 'SnapshotFull' | string: Type of restore point

### AzureWorkloadRecoveryPoint
#### Properties
* **objectType**: 'AzureWorkloadRecoveryPoint' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.
* **recoveryPointMoveReadinessInfo**: [TypeSpec.Record](#typespecrecord): Eligibility of RP to be moved to another tier
* **recoveryPointProperties**: [RecoveryPointProperties](#recoverypointproperties): Properties of Recovery Point
* **recoveryPointTierDetails**: [RecoveryPointTierInformationV2](#recoverypointtierinformationv2)[]: Recovery point tier information.
* **recoveryPointTimeInUTC**: string: UTC time at which recovery point was created
* **type**: 'Differential' | 'Full' | 'Incremental' | 'Invalid' | 'Log' | 'SnapshotCopyOnlyFull' | 'SnapshotFull' | string: Type of restore point

### AzureWorkloadSAPAsePointInTimeRecoveryPoint
#### Properties
* **objectType**: 'AzureWorkloadSAPAsePointInTimeRecoveryPoint' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.
* **recoveryPointMoveReadinessInfo**: [TypeSpec.Record](#typespecrecord): Eligibility of RP to be moved to another tier
* **recoveryPointProperties**: [RecoveryPointProperties](#recoverypointproperties): Properties of Recovery Point
* **recoveryPointTierDetails**: [RecoveryPointTierInformationV2](#recoverypointtierinformationv2)[]: Recovery point tier information.
* **recoveryPointTimeInUTC**: string: UTC time at which recovery point was created
* **timeRanges**: [PointInTimeRange](#pointintimerange)[]: List of log ranges
* **type**: 'Differential' | 'Full' | 'Incremental' | 'Invalid' | 'Log' | 'SnapshotCopyOnlyFull' | 'SnapshotFull' | string: Type of restore point

### AzureWorkloadSAPAseRecoveryPoint
#### Properties
* **objectType**: 'AzureWorkloadSAPAseRecoveryPoint' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.
* **recoveryPointMoveReadinessInfo**: [TypeSpec.Record](#typespecrecord): Eligibility of RP to be moved to another tier
* **recoveryPointProperties**: [RecoveryPointProperties](#recoverypointproperties): Properties of Recovery Point
* **recoveryPointTierDetails**: [RecoveryPointTierInformationV2](#recoverypointtierinformationv2)[]: Recovery point tier information.
* **recoveryPointTimeInUTC**: string: UTC time at which recovery point was created
* **type**: 'Differential' | 'Full' | 'Incremental' | 'Invalid' | 'Log' | 'SnapshotCopyOnlyFull' | 'SnapshotFull' | string: Type of restore point

### AzureWorkloadSAPHanaPointInTimeRecoveryPoint
#### Properties
* **objectType**: 'AzureWorkloadSAPHanaPointInTimeRecoveryPoint' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.
* **recoveryPointMoveReadinessInfo**: [TypeSpec.Record](#typespecrecord): Eligibility of RP to be moved to another tier
* **recoveryPointProperties**: [RecoveryPointProperties](#recoverypointproperties): Properties of Recovery Point
* **recoveryPointTierDetails**: [RecoveryPointTierInformationV2](#recoverypointtierinformationv2)[]: Recovery point tier information.
* **recoveryPointTimeInUTC**: string: UTC time at which recovery point was created
* **timeRanges**: [PointInTimeRange](#pointintimerange)[]: List of log ranges
* **type**: 'Differential' | 'Full' | 'Incremental' | 'Invalid' | 'Log' | 'SnapshotCopyOnlyFull' | 'SnapshotFull' | string: Type of restore point

### AzureWorkloadSAPHanaRecoveryPoint
#### Properties
* **objectType**: 'AzureWorkloadSAPHanaRecoveryPoint' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.
* **recoveryPointMoveReadinessInfo**: [TypeSpec.Record](#typespecrecord): Eligibility of RP to be moved to another tier
* **recoveryPointProperties**: [RecoveryPointProperties](#recoverypointproperties): Properties of Recovery Point
* **recoveryPointTierDetails**: [RecoveryPointTierInformationV2](#recoverypointtierinformationv2)[]: Recovery point tier information.
* **recoveryPointTimeInUTC**: string: UTC time at which recovery point was created
* **type**: 'Differential' | 'Full' | 'Incremental' | 'Invalid' | 'Log' | 'SnapshotCopyOnlyFull' | 'SnapshotFull' | string: Type of restore point

### AzureWorkloadSQLPointInTimeRecoveryPoint
#### Properties
* **extendedInfo**: [AzureWorkloadSQLRecoveryPointExtendedInfo](#azureworkloadsqlrecoverypointextendedinfo): Extended Info that provides data directory details. Will be populated in two cases:
When a specific recovery point is accessed using GetRecoveryPoint
Or when ListRecoveryPoints is called for Log RP only with ExtendedInfo query filter
* **objectType**: 'AzureWorkloadSQLPointInTimeRecoveryPoint' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.
* **recoveryPointMoveReadinessInfo**: [TypeSpec.Record](#typespecrecord): Eligibility of RP to be moved to another tier
* **recoveryPointProperties**: [RecoveryPointProperties](#recoverypointproperties): Properties of Recovery Point
* **recoveryPointTierDetails**: [RecoveryPointTierInformationV2](#recoverypointtierinformationv2)[]: Recovery point tier information.
* **recoveryPointTimeInUTC**: string: UTC time at which recovery point was created
* **timeRanges**: [PointInTimeRange](#pointintimerange)[]: List of log ranges
* **type**: 'Differential' | 'Full' | 'Incremental' | 'Invalid' | 'Log' | 'SnapshotCopyOnlyFull' | 'SnapshotFull' | string: Type of restore point

### AzureWorkloadSQLRecoveryPoint
#### Properties
* **extendedInfo**: [AzureWorkloadSQLRecoveryPointExtendedInfo](#azureworkloadsqlrecoverypointextendedinfo): Extended Info that provides data directory details. Will be populated in two cases:
When a specific recovery point is accessed using GetRecoveryPoint
Or when ListRecoveryPoints is called for Log RP only with ExtendedInfo query filter
* **objectType**: 'AzureWorkloadSQLRecoveryPoint' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.
* **recoveryPointMoveReadinessInfo**: [TypeSpec.Record](#typespecrecord): Eligibility of RP to be moved to another tier
* **recoveryPointProperties**: [RecoveryPointProperties](#recoverypointproperties): Properties of Recovery Point
* **recoveryPointTierDetails**: [RecoveryPointTierInformationV2](#recoverypointtierinformationv2)[]: Recovery point tier information.
* **recoveryPointTimeInUTC**: string: UTC time at which recovery point was created
* **type**: 'Differential' | 'Full' | 'Incremental' | 'Invalid' | 'Log' | 'SnapshotCopyOnlyFull' | 'SnapshotFull' | string: Type of restore point

### GenericRecoveryPoint
#### Properties
* **friendlyName**: string: Friendly name of the backup copy.
* **objectType**: 'GenericRecoveryPoint' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.
* **recoveryPointAdditionalInfo**: string: Additional information associated with this backup copy.
* **recoveryPointProperties**: [RecoveryPointProperties](#recoverypointproperties): Properties of Recovery Point
* **recoveryPointTime**: string: Time at which this backup copy was created.
* **recoveryPointType**: string: Type of the backup copy.

### IaasVMRecoveryPoint
#### Properties
* **dataDiskMetadata**: [DataDiskDetails](#datadiskdetails): Data disk metadata for the VM recovery point
* **extendedLocation**: [ExtendedLocation](#extendedlocation): Extended location of the VM recovery point,
should be null if VM is in public cloud
* **isInstantIlrSessionActive**: bool: Is the session to recover items from this backup copy still active.
* **isManagedVirtualMachine**: bool: Whether VM is with Managed Disks
* **isPrivateAccessEnabledOnAnyDisk**: bool: This flag denotes if any of the disks in the VM are using Private access network setting
* **isSourceVMEncrypted**: bool: Identifies whether the VM was encrypted when the backup copy is created.
* **keyAndSecret**: [KeyAndSecretDetails](#keyandsecretdetails): Required details for recovering an encrypted VM. Applicable only when IsSourceVMEncrypted is true.
* **objectType**: 'IaasVMRecoveryPoint' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.
* **originalStorageAccountOption**: bool: Original Storage Account Option
* **osType**: string: OS type
* **recoveryPointAdditionalInfo**: string: Additional information associated with this backup copy.
* **recoveryPointDiskConfiguration**: [RecoveryPointDiskConfiguration](#recoverypointdiskconfiguration): Disk configuration
* **recoveryPointMoveReadinessInfo**: [TypeSpec.Record](#typespecrecord): Eligibility of RP to be moved to another tier
* **recoveryPointProperties**: [RecoveryPointProperties](#recoverypointproperties): Properties of Recovery Point
* **recoveryPointTierDetails**: [RecoveryPointTierInformationV2](#recoverypointtierinformationv2)[]: Recovery point tier information.
* **recoveryPointTime**: string: Time at which this backup copy was created.
* **recoveryPointType**: string: Type of the backup copy.
* **securityType**: string: Security Type of the Disk
* **sourceVMStorageType**: string: Storage type of the VM whose backup copy is created.
* **virtualMachineSize**: string: Virtual Machine Size
* **zones**: string[]: Identifies the zone of the VM at the time of backup. Applicable only for zone-pinned Vms


## RecoveryPointDiskConfiguration
### Properties
* **excludedDiskList**: [DiskInformation](#diskinformation)[]: Information of disks excluded from backup
* **includedDiskList**: [DiskInformation](#diskinformation)[]: Information of disks included in backup
* **numberOfDisksAttachedToVm**: int: Number of disks attached to the VM
* **numberOfDisksIncludedInBackup**: int: Number of disks included in backup

## RecoveryPointImmutabilityProperties
### Properties
* **expiryTime**: string: Expiry time of immutability in UTC. Omitted when immutability is as per policy.
* **isImmutable**: bool (Required): Whether the recovery point is immutable.

## RecoveryPointMoveReadinessInfo
### Properties
* **additionalInfo**: string
* **isReadyForMove**: bool

## RecoveryPointProperties
### Properties
* **expiryTime**: string: Expiry time of Recovery Point in UTC.
* **immutabilityProperties**: [RecoveryPointImmutabilityProperties](#recoverypointimmutabilityproperties): Immutability properties of the recovery point.
* **isSoftDeleted**: bool: Bool to indicate whether RP is in soft delete state or not
* **ruleName**: string: Rule name tagged on Recovery Point that governs life cycle

## RecoveryPointRehydrationInfo
### Properties
* **rehydrationPriority**: 'High' | 'Standard' | string: Rehydration Priority
* **rehydrationRetentionDuration**: string: How long the rehydrated RP should be kept
Should be ISO8601 Duration format e.g. "P7D"

## RecoveryPointResource
### Properties
* **eTag**: string: Optional ETag.
* **id**: string (ReadOnly): Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}
* **location**: string: The geo-location where the resource lives
* **name**: string (Required, ReadOnly): RecoveryPointID represents the backed up data to be fetched.
* **properties**: [RecoveryPoint](#recoverypoint): RecoveryPointResource properties
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: string (ReadOnly): The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"

## RecoveryPointResourceList
### Properties
* **nextLink**: string: The URI to fetch the next page of resources, with each API call returning up to 200 resources per page. Use ListNext() to fetch the next page if the total number of resources exceeds 200.
* **value**: [RecoveryPointResource](#recoverypointresource)[]: List of resources.

## RecoveryPointTierInformation
### Properties
* **extendedInfo**: [Record](#record): Recovery point tier status.
* **status**: 'Deleted' | 'Disabled' | 'Invalid' | 'Rehydrated' | 'Valid' | string: Recovery point tier status.
* **type**: 'ArchivedRP' | 'HardenedRP' | 'IASnapshotRP' | 'InstantRP' | 'Invalid' | string: Recovery point tier type.

## RecoveryPointTierInformationV2
### Properties
* **extendedInfo**: [Record](#record): Recovery point tier status.
* **status**: 'Deleted' | 'Disabled' | 'Invalid' | 'Rehydrated' | 'Valid' | string: Recovery point tier status.
* **type**: 'ArchivedRP' | 'HardenedRP' | 'IASnapshotRP' | 'InstantRP' | 'Invalid' | string: Recovery point tier type.

## RemoveCrossTenantVaultMappingRequest
### Properties
* **resourceGuardOperationRequests**: string[]: ResourceGuardOperationRequests on which LAC check will be performed.

## ResourceGuardOperationDetail
### Properties
* **defaultResourceRequest**: string
* **vaultCriticalOperation**: string

## ResourceGuardProxyBase
### Properties
* **description**: string
* **lastUpdatedTime**: string
* **resourceGuardOperationDetails**: [ResourceGuardOperationDetail](#resourceguardoperationdetail)[]
* **resourceGuardResourceId**: string (Required)

## ResourceHealthDetails
### Properties
* **code**: int (ReadOnly): Health Code
* **message**: string (ReadOnly): Health Message
* **recommendations**: string[] (ReadOnly): Health Recommended Actions
* **title**: string (ReadOnly): Health Title

## RestoreFileSpecs
### Properties
* **fileSpecType**: string: Indicates what the Path variable stands for
* **path**: string: Source File/Folder path
* **targetFolderPath**: string: Destination folder path in target FileShare

## RestoreRequest
* **Discriminator**: objectType

### Base Properties
* **resourceGuardOperationRequests**: string[]: ResourceGuardOperationRequests on which LAC check will be performed

### AzureFileShareRestoreRequest
#### Properties
* **copyOptions**: 'CreateCopy' | 'FailOnConflict' | 'Invalid' | 'Overwrite' | 'Skip' | string: Options to resolve copy conflicts.
* **identityInfo**: [IdentityInfo](#identityinfo): Managed identity information required to access the storage account.
* **objectType**: 'AzureFileShareRestoreRequest' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.
* **recoveryType**: 'AlternateLocation' | 'Invalid' | 'Offline' | 'OriginalLocation' | 'RestoreDisks' | string: Type of this recovery.
* **restoreFileSpecs**: [RestoreFileSpecs](#restorefilespecs)[]: List of Source Files/Folders(which need to recover) and TargetFolderPath details
* **restoreRequestType**: 'FullShareRestore' | 'Invalid' | 'ItemLevelRestore' | string: Restore Type (FullShareRestore or ItemLevelRestore)
* **sourceResourceId**: string: Source storage account ARM Id
* **targetDetails**: [TargetAFSRestoreInfo](#targetafsrestoreinfo): Target File Share Details

### AzureWorkloadPointInTimeRestoreRequest
#### Properties
* **objectType**: 'AzureWorkloadPointInTimeRestoreRequest' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.
* **pointInTime**: string: PointInTime value
* **propertyBag**: [Record](#record): Workload specific property bag.
* **recoveryMode**: 'FileRecovery' | 'Invalid' | 'RecoveryUsingSnapshot' | 'SnapshotAttach' | 'SnapshotAttachAndRecover' | 'WorkloadRecovery' | string: Defines whether the current recovery mode is file restore or database restore
* **recoveryType**: 'AlternateLocation' | 'Invalid' | 'Offline' | 'OriginalLocation' | 'RestoreDisks' | string: Type of this recovery.
* **snapshotRestoreParameters**: [SnapshotRestoreParameters](#snapshotrestoreparameters): Additional details for snapshot recovery
Currently used for snapshot for SAP Hana.
* **sourceResourceId**: string: Fully qualified ARM ID of the VM on which workload that was running is being recovered.
* **targetInfo**: [TargetRestoreInfo](#targetrestoreinfo): Details of target database
* **targetResourceGroupName**: string: Defines the Resource group of the Target VM
* **targetVirtualMachineId**: string: This is the complete ARM Id of the target VM
For e.g. /subscriptions/{subId}/resourcegroups/{rg}/provider/Microsoft.Compute/virtualmachines/{vm}
* **userAssignedManagedIdentityDetails**: [UserAssignedManagedIdentityDetails](#userassignedmanagedidentitydetails): User Assigned managed identity details
Currently used for snapshot.

### AzureWorkloadRestoreRequest
#### Properties
* **objectType**: 'AzureWorkloadRestoreRequest' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.
* **propertyBag**: [Record](#record): Workload specific property bag.
* **recoveryMode**: 'FileRecovery' | 'Invalid' | 'RecoveryUsingSnapshot' | 'SnapshotAttach' | 'SnapshotAttachAndRecover' | 'WorkloadRecovery' | string: Defines whether the current recovery mode is file restore or database restore
* **recoveryType**: 'AlternateLocation' | 'Invalid' | 'Offline' | 'OriginalLocation' | 'RestoreDisks' | string: Type of this recovery.
* **snapshotRestoreParameters**: [SnapshotRestoreParameters](#snapshotrestoreparameters): Additional details for snapshot recovery
Currently used for snapshot for SAP Hana.
* **sourceResourceId**: string: Fully qualified ARM ID of the VM on which workload that was running is being recovered.
* **targetInfo**: [TargetRestoreInfo](#targetrestoreinfo): Details of target database
* **targetResourceGroupName**: string: Defines the Resource group of the Target VM
* **targetVirtualMachineId**: string: This is the complete ARM Id of the target VM
For e.g. /subscriptions/{subId}/resourcegroups/{rg}/provider/Microsoft.Compute/virtualmachines/{vm}
* **userAssignedManagedIdentityDetails**: [UserAssignedManagedIdentityDetails](#userassignedmanagedidentitydetails): User Assigned managed identity details
Currently used for snapshot.

### AzureWorkloadSAPAsePointInTimeRestoreRequest
#### Properties
* **objectType**: 'AzureWorkloadSAPAsePointInTimeRestoreRequest' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.
* **pointInTime**: string: PointInTime value
* **propertyBag**: [Record](#record): Workload specific property bag.
* **recoveryMode**: 'FileRecovery' | 'Invalid' | 'RecoveryUsingSnapshot' | 'SnapshotAttach' | 'SnapshotAttachAndRecover' | 'WorkloadRecovery' | string: Defines whether the current recovery mode is file restore or database restore
* **recoveryType**: 'AlternateLocation' | 'Invalid' | 'Offline' | 'OriginalLocation' | 'RestoreDisks' | string: Type of this recovery.
* **snapshotRestoreParameters**: [SnapshotRestoreParameters](#snapshotrestoreparameters): Additional details for snapshot recovery
Currently used for snapshot for SAP Hana.
* **sourceResourceId**: string: Fully qualified ARM ID of the VM on which workload that was running is being recovered.
* **targetInfo**: [TargetRestoreInfo](#targetrestoreinfo): Details of target database
* **targetResourceGroupName**: string: Defines the Resource group of the Target VM
* **targetVirtualMachineId**: string: This is the complete ARM Id of the target VM
For e.g. /subscriptions/{subId}/resourcegroups/{rg}/provider/Microsoft.Compute/virtualmachines/{vm}
* **userAssignedManagedIdentityDetails**: [UserAssignedManagedIdentityDetails](#userassignedmanagedidentitydetails): User Assigned managed identity details
Currently used for snapshot.

### AzureWorkloadSAPAseRestoreRequest
#### Properties
* **objectType**: 'AzureWorkloadSAPAseRestoreRequest' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.
* **propertyBag**: [Record](#record): Workload specific property bag.
* **recoveryMode**: 'FileRecovery' | 'Invalid' | 'RecoveryUsingSnapshot' | 'SnapshotAttach' | 'SnapshotAttachAndRecover' | 'WorkloadRecovery' | string: Defines whether the current recovery mode is file restore or database restore
* **recoveryType**: 'AlternateLocation' | 'Invalid' | 'Offline' | 'OriginalLocation' | 'RestoreDisks' | string: Type of this recovery.
* **snapshotRestoreParameters**: [SnapshotRestoreParameters](#snapshotrestoreparameters): Additional details for snapshot recovery
Currently used for snapshot for SAP Hana.
* **sourceResourceId**: string: Fully qualified ARM ID of the VM on which workload that was running is being recovered.
* **targetInfo**: [TargetRestoreInfo](#targetrestoreinfo): Details of target database
* **targetResourceGroupName**: string: Defines the Resource group of the Target VM
* **targetVirtualMachineId**: string: This is the complete ARM Id of the target VM
For e.g. /subscriptions/{subId}/resourcegroups/{rg}/provider/Microsoft.Compute/virtualmachines/{vm}
* **userAssignedManagedIdentityDetails**: [UserAssignedManagedIdentityDetails](#userassignedmanagedidentitydetails): User Assigned managed identity details
Currently used for snapshot.

### AzureWorkloadSAPHanaPointInTimeRestoreRequest
#### Properties
* **objectType**: 'AzureWorkloadSAPHanaPointInTimeRestoreRequest' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.
* **pointInTime**: string: PointInTime value
* **propertyBag**: [Record](#record): Workload specific property bag.
* **recoveryMode**: 'FileRecovery' | 'Invalid' | 'RecoveryUsingSnapshot' | 'SnapshotAttach' | 'SnapshotAttachAndRecover' | 'WorkloadRecovery' | string: Defines whether the current recovery mode is file restore or database restore
* **recoveryType**: 'AlternateLocation' | 'Invalid' | 'Offline' | 'OriginalLocation' | 'RestoreDisks' | string: Type of this recovery.
* **snapshotRestoreParameters**: [SnapshotRestoreParameters](#snapshotrestoreparameters): Additional details for snapshot recovery
Currently used for snapshot for SAP Hana.
* **sourceResourceId**: string: Fully qualified ARM ID of the VM on which workload that was running is being recovered.
* **targetInfo**: [TargetRestoreInfo](#targetrestoreinfo): Details of target database
* **targetResourceGroupName**: string: Defines the Resource group of the Target VM
* **targetVirtualMachineId**: string: This is the complete ARM Id of the target VM
For e.g. /subscriptions/{subId}/resourcegroups/{rg}/provider/Microsoft.Compute/virtualmachines/{vm}
* **userAssignedManagedIdentityDetails**: [UserAssignedManagedIdentityDetails](#userassignedmanagedidentitydetails): User Assigned managed identity details
Currently used for snapshot.

### AzureWorkloadSAPHanaPointInTimeRestoreWithRehydrateRequest
#### Properties
* **objectType**: 'AzureWorkloadSAPHanaPointInTimeRestoreWithRehydrateRequest' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.
* **pointInTime**: string: PointInTime value
* **propertyBag**: [Record](#record): Workload specific property bag.
* **recoveryMode**: 'FileRecovery' | 'Invalid' | 'RecoveryUsingSnapshot' | 'SnapshotAttach' | 'SnapshotAttachAndRecover' | 'WorkloadRecovery' | string: Defines whether the current recovery mode is file restore or database restore
* **recoveryPointRehydrationInfo**: [RecoveryPointRehydrationInfo](#recoverypointrehydrationinfo): RP Rehydration Info
* **recoveryType**: 'AlternateLocation' | 'Invalid' | 'Offline' | 'OriginalLocation' | 'RestoreDisks' | string: Type of this recovery.
* **snapshotRestoreParameters**: [SnapshotRestoreParameters](#snapshotrestoreparameters): Additional details for snapshot recovery
Currently used for snapshot for SAP Hana.
* **sourceResourceId**: string: Fully qualified ARM ID of the VM on which workload that was running is being recovered.
* **targetInfo**: [TargetRestoreInfo](#targetrestoreinfo): Details of target database
* **targetResourceGroupName**: string: Defines the Resource group of the Target VM
* **targetVirtualMachineId**: string: This is the complete ARM Id of the target VM
For e.g. /subscriptions/{subId}/resourcegroups/{rg}/provider/Microsoft.Compute/virtualmachines/{vm}
* **userAssignedManagedIdentityDetails**: [UserAssignedManagedIdentityDetails](#userassignedmanagedidentitydetails): User Assigned managed identity details
Currently used for snapshot.

### AzureWorkloadSAPHanaRestoreRequest
#### Properties
* **objectType**: 'AzureWorkloadSAPHanaRestoreRequest' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.
* **propertyBag**: [Record](#record): Workload specific property bag.
* **recoveryMode**: 'FileRecovery' | 'Invalid' | 'RecoveryUsingSnapshot' | 'SnapshotAttach' | 'SnapshotAttachAndRecover' | 'WorkloadRecovery' | string: Defines whether the current recovery mode is file restore or database restore
* **recoveryType**: 'AlternateLocation' | 'Invalid' | 'Offline' | 'OriginalLocation' | 'RestoreDisks' | string: Type of this recovery.
* **snapshotRestoreParameters**: [SnapshotRestoreParameters](#snapshotrestoreparameters): Additional details for snapshot recovery
Currently used for snapshot for SAP Hana.
* **sourceResourceId**: string: Fully qualified ARM ID of the VM on which workload that was running is being recovered.
* **targetInfo**: [TargetRestoreInfo](#targetrestoreinfo): Details of target database
* **targetResourceGroupName**: string: Defines the Resource group of the Target VM
* **targetVirtualMachineId**: string: This is the complete ARM Id of the target VM
For e.g. /subscriptions/{subId}/resourcegroups/{rg}/provider/Microsoft.Compute/virtualmachines/{vm}
* **userAssignedManagedIdentityDetails**: [UserAssignedManagedIdentityDetails](#userassignedmanagedidentitydetails): User Assigned managed identity details
Currently used for snapshot.

### AzureWorkloadSAPHanaRestoreWithRehydrateRequest
#### Properties
* **objectType**: 'AzureWorkloadSAPHanaRestoreWithRehydrateRequest' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.
* **propertyBag**: [Record](#record): Workload specific property bag.
* **recoveryMode**: 'FileRecovery' | 'Invalid' | 'RecoveryUsingSnapshot' | 'SnapshotAttach' | 'SnapshotAttachAndRecover' | 'WorkloadRecovery' | string: Defines whether the current recovery mode is file restore or database restore
* **recoveryPointRehydrationInfo**: [RecoveryPointRehydrationInfo](#recoverypointrehydrationinfo): RP Rehydration Info
* **recoveryType**: 'AlternateLocation' | 'Invalid' | 'Offline' | 'OriginalLocation' | 'RestoreDisks' | string: Type of this recovery.
* **snapshotRestoreParameters**: [SnapshotRestoreParameters](#snapshotrestoreparameters): Additional details for snapshot recovery
Currently used for snapshot for SAP Hana.
* **sourceResourceId**: string: Fully qualified ARM ID of the VM on which workload that was running is being recovered.
* **targetInfo**: [TargetRestoreInfo](#targetrestoreinfo): Details of target database
* **targetResourceGroupName**: string: Defines the Resource group of the Target VM
* **targetVirtualMachineId**: string: This is the complete ARM Id of the target VM
For e.g. /subscriptions/{subId}/resourcegroups/{rg}/provider/Microsoft.Compute/virtualmachines/{vm}
* **userAssignedManagedIdentityDetails**: [UserAssignedManagedIdentityDetails](#userassignedmanagedidentitydetails): User Assigned managed identity details
Currently used for snapshot.

### AzureWorkloadSQLPointInTimeRestoreRequest
#### Properties
* **alternateDirectoryPaths**: [SQLDataDirectoryMapping](#sqldatadirectorymapping)[]: Data directory details
* **isNonRecoverable**: bool: SQL specific property where user can chose to set no-recovery when restore operation is tried
* **objectType**: 'AzureWorkloadSQLPointInTimeRestoreRequest' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.
* **pointInTime**: string: PointInTime value
* **propertyBag**: [Record](#record): Workload specific property bag.
* **recoveryMode**: 'FileRecovery' | 'Invalid' | 'RecoveryUsingSnapshot' | 'SnapshotAttach' | 'SnapshotAttachAndRecover' | 'WorkloadRecovery' | string: Defines whether the current recovery mode is file restore or database restore
* **recoveryType**: 'AlternateLocation' | 'Invalid' | 'Offline' | 'OriginalLocation' | 'RestoreDisks' | string: Type of this recovery.
* **shouldUseAlternateTargetLocation**: bool: Default option set to true. If this is set to false, alternate data directory must be provided
* **snapshotRestoreParameters**: [SnapshotRestoreParameters](#snapshotrestoreparameters): Additional details for snapshot recovery
Currently used for snapshot for SAP Hana.
* **sourceResourceId**: string: Fully qualified ARM ID of the VM on which workload that was running is being recovered.
* **targetInfo**: [TargetRestoreInfo](#targetrestoreinfo): Details of target database
* **targetResourceGroupName**: string: Defines the Resource group of the Target VM
* **targetVirtualMachineId**: string: This is the complete ARM Id of the target VM
For e.g. /subscriptions/{subId}/resourcegroups/{rg}/provider/Microsoft.Compute/virtualmachines/{vm}
* **userAssignedManagedIdentityDetails**: [UserAssignedManagedIdentityDetails](#userassignedmanagedidentitydetails): User Assigned managed identity details
Currently used for snapshot.

### AzureWorkloadSQLPointInTimeRestoreWithRehydrateRequest
#### Properties
* **alternateDirectoryPaths**: [SQLDataDirectoryMapping](#sqldatadirectorymapping)[]: Data directory details
* **isNonRecoverable**: bool: SQL specific property where user can chose to set no-recovery when restore operation is tried
* **objectType**: 'AzureWorkloadSQLPointInTimeRestoreWithRehydrateRequest' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.
* **pointInTime**: string: PointInTime value
* **propertyBag**: [Record](#record): Workload specific property bag.
* **recoveryMode**: 'FileRecovery' | 'Invalid' | 'RecoveryUsingSnapshot' | 'SnapshotAttach' | 'SnapshotAttachAndRecover' | 'WorkloadRecovery' | string: Defines whether the current recovery mode is file restore or database restore
* **recoveryPointRehydrationInfo**: [RecoveryPointRehydrationInfo](#recoverypointrehydrationinfo): RP Rehydration Info
* **recoveryType**: 'AlternateLocation' | 'Invalid' | 'Offline' | 'OriginalLocation' | 'RestoreDisks' | string: Type of this recovery.
* **shouldUseAlternateTargetLocation**: bool: Default option set to true. If this is set to false, alternate data directory must be provided
* **snapshotRestoreParameters**: [SnapshotRestoreParameters](#snapshotrestoreparameters): Additional details for snapshot recovery
Currently used for snapshot for SAP Hana.
* **sourceResourceId**: string: Fully qualified ARM ID of the VM on which workload that was running is being recovered.
* **targetInfo**: [TargetRestoreInfo](#targetrestoreinfo): Details of target database
* **targetResourceGroupName**: string: Defines the Resource group of the Target VM
* **targetVirtualMachineId**: string: This is the complete ARM Id of the target VM
For e.g. /subscriptions/{subId}/resourcegroups/{rg}/provider/Microsoft.Compute/virtualmachines/{vm}
* **userAssignedManagedIdentityDetails**: [UserAssignedManagedIdentityDetails](#userassignedmanagedidentitydetails): User Assigned managed identity details
Currently used for snapshot.

### AzureWorkloadSQLRestoreRequest
#### Properties
* **alternateDirectoryPaths**: [SQLDataDirectoryMapping](#sqldatadirectorymapping)[]: Data directory details
* **isNonRecoverable**: bool: SQL specific property where user can chose to set no-recovery when restore operation is tried
* **objectType**: 'AzureWorkloadSQLRestoreRequest' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.
* **propertyBag**: [Record](#record): Workload specific property bag.
* **recoveryMode**: 'FileRecovery' | 'Invalid' | 'RecoveryUsingSnapshot' | 'SnapshotAttach' | 'SnapshotAttachAndRecover' | 'WorkloadRecovery' | string: Defines whether the current recovery mode is file restore or database restore
* **recoveryType**: 'AlternateLocation' | 'Invalid' | 'Offline' | 'OriginalLocation' | 'RestoreDisks' | string: Type of this recovery.
* **shouldUseAlternateTargetLocation**: bool: Default option set to true. If this is set to false, alternate data directory must be provided
* **snapshotRestoreParameters**: [SnapshotRestoreParameters](#snapshotrestoreparameters): Additional details for snapshot recovery
Currently used for snapshot for SAP Hana.
* **sourceResourceId**: string: Fully qualified ARM ID of the VM on which workload that was running is being recovered.
* **targetInfo**: [TargetRestoreInfo](#targetrestoreinfo): Details of target database
* **targetResourceGroupName**: string: Defines the Resource group of the Target VM
* **targetVirtualMachineId**: string: This is the complete ARM Id of the target VM
For e.g. /subscriptions/{subId}/resourcegroups/{rg}/provider/Microsoft.Compute/virtualmachines/{vm}
* **userAssignedManagedIdentityDetails**: [UserAssignedManagedIdentityDetails](#userassignedmanagedidentitydetails): User Assigned managed identity details
Currently used for snapshot.

### AzureWorkloadSQLRestoreWithRehydrateRequest
#### Properties
* **alternateDirectoryPaths**: [SQLDataDirectoryMapping](#sqldatadirectorymapping)[]: Data directory details
* **isNonRecoverable**: bool: SQL specific property where user can chose to set no-recovery when restore operation is tried
* **objectType**: 'AzureWorkloadSQLRestoreWithRehydrateRequest' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.
* **propertyBag**: [Record](#record): Workload specific property bag.
* **recoveryMode**: 'FileRecovery' | 'Invalid' | 'RecoveryUsingSnapshot' | 'SnapshotAttach' | 'SnapshotAttachAndRecover' | 'WorkloadRecovery' | string: Defines whether the current recovery mode is file restore or database restore
* **recoveryPointRehydrationInfo**: [RecoveryPointRehydrationInfo](#recoverypointrehydrationinfo): RP Rehydration Info
* **recoveryType**: 'AlternateLocation' | 'Invalid' | 'Offline' | 'OriginalLocation' | 'RestoreDisks' | string: Type of this recovery.
* **shouldUseAlternateTargetLocation**: bool: Default option set to true. If this is set to false, alternate data directory must be provided
* **snapshotRestoreParameters**: [SnapshotRestoreParameters](#snapshotrestoreparameters): Additional details for snapshot recovery
Currently used for snapshot for SAP Hana.
* **sourceResourceId**: string: Fully qualified ARM ID of the VM on which workload that was running is being recovered.
* **targetInfo**: [TargetRestoreInfo](#targetrestoreinfo): Details of target database
* **targetResourceGroupName**: string: Defines the Resource group of the Target VM
* **targetVirtualMachineId**: string: This is the complete ARM Id of the target VM
For e.g. /subscriptions/{subId}/resourcegroups/{rg}/provider/Microsoft.Compute/virtualmachines/{vm}
* **userAssignedManagedIdentityDetails**: [UserAssignedManagedIdentityDetails](#userassignedmanagedidentitydetails): User Assigned managed identity details
Currently used for snapshot.

### IaaSVMBulkRestoreRequest
#### Properties
* **diskEncryptionSetId**: string: DiskEncryptionSet's ID needed if the VMs need to be encrypted at rest during restore with customer managed key.
* **extendedLocation**: [ExtendedLocation](#extendedlocation): Target extended location where the VMs should be restored.
* **identityBasedRestoreDetails**: [IdentityBasedRestoreDetails](#identitybasedrestoredetails): IaaS VM workload specific restore details for restores using managed identity.
* **identityInfo**: [IdentityInfo](#identityinfo): Managed Identity information required to access customer storage account.
* **objectType**: 'IaaSVMBulkRestoreRequest' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.
* **protectedItemRestoreDetails**: [ProtectedItemRestoreDetailsBase](#protecteditemrestoredetailsbase)[] (Required): Restore details for each protected item included in the bulk restore request.
* **recoveryType**: 'AlternateLocation' | 'Invalid' | 'Offline' | 'OriginalLocation' | 'RestoreDisks' | string (Required): Type of this recovery.
* **region**: string: Region in which the virtual machines are restored.
* **restoreWithManagedDisks**: bool: Flag to denote if unmanaged disk VMs should be restored with managed disks.
* **skipPreOLRBackup**: bool: Flag to skip pre-OLR backup before restore.
* **storageAccountId**: string (Required): Fully qualified ARM ID of the storage account to which the VMs have to be restored.
* **subnetId**: string: Subnet ID associated with the restored virtual machines.
* **targetDiskNetworkAccessSettings**: [TargetDiskNetworkAccessSettings](#targetdisknetworkaccesssettings): Specifies target network access settings for disks of VMs to be restored.
* **targetResourceGroupId**: string (Required): This is the ARM Id of the resource group that you want to create for this Virtual machine and other artifacts.
* **targetSubscriptionId**: string: Target subscription ID for the bulk restore operation.
* **targetVmNamePrefix**: string: Prefix to use for target VM names created by the bulk restore.
* **virtualNetworkId**: string: This is the virtual network Id of the vnet that will be attached to the restored virtual machines.
* **zones**: string[]: Target zones where the VMs and their disks should be restored.

### IaasVMRestoreRequest
#### Properties
* **affinityGroup**: string: Affinity group associated to VM to be restored. Used only for Classic Compute Virtual Machines.
* **createNewCloudService**: bool: Should a new cloud service be created while restoring the VM. If this is false, VM will be restored to the same
cloud service as it was at the time of backup.
* **diskEncryptionSetId**: string: DiskEncryptionSet's ID - needed if the VM needs to be encrypted at rest during restore with customer managed key.
* **encryptionDetails**: [EncryptionDetails](#encryptiondetails): Details needed if the VM was encrypted at the time of backup.
* **extendedLocation**: [ExtendedLocation](#extendedlocation): Target extended location where the VM should be restored,
should be null if restore is to be done in public cloud
* **identityBasedRestoreDetails**: [IdentityBasedRestoreDetails](#identitybasedrestoredetails): IaaS VM workload specific restore details for restores using managed identity.
* **identityInfo**: [IdentityInfo](#identityinfo): Managed Identity information required to access customer storage account.
* **objectType**: 'IaasVMRestoreRequest' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.
* **originalStorageAccountOption**: bool: Original Storage Account Option
* **recoveryPointId**: string: ID of the backup copy to be recovered.
* **recoveryType**: 'AlternateLocation' | 'Invalid' | 'Offline' | 'OriginalLocation' | 'RestoreDisks' | string: Type of this recovery.
* **region**: string: Region in which the virtual machine is restored.
* **restoreDiskLunList**: int[]: List of Disk LUNs for partial restore
* **restoreWithManagedDisks**: bool: Flag to denote of an Unmanaged disk VM should be restored with Managed disks.
* **securedVMDetails**: [SecuredVMDetails](#securedvmdetails): Stores Secured VM Details
* **sourceResourceId**: string: Fully qualified ARM ID of the VM which is being recovered.
* **storageAccountId**: string: Fully qualified ARM ID of the storage account to which the VM has to be restored.
* **subnetId**: string: Subnet ID, is the subnet ID associated with the to be restored VM. For Classic VMs it would be
{VnetID}/Subnet/{SubnetName} and, for the Azure Resource Manager VMs it would be ARM resource ID used to represent
the subnet.
* **targetDiskNetworkAccessSettings**: [TargetDiskNetworkAccessSettings](#targetdisknetworkaccesssettings): Specifies target network access settings for disks of VM to be restored,
* **targetDomainNameId**: string: Fully qualified ARM ID of the domain name to be associated to the VM being restored. This applies only to Classic
Virtual Machines.
* **targetResourceGroupId**: string: This is the ARM Id of the resource group that you want to create for this Virtual machine and other artifacts.
For e.g. /subscriptions/{subId}/resourcegroups/{rg}
* **targetVirtualMachineId**: string: This is the complete ARM Id of the VM that will be created.
For e.g. /subscriptions/{subId}/resourcegroups/{rg}/provider/Microsoft.Compute/virtualmachines/{vm}
* **virtualNetworkId**: string: This is the virtual network Id of the vnet that will be attached to the virtual machine.
User will be validated for join action permissions in the linked access.
* **zones**: string[]: Target zone where the VM and its disks should be restored.

### IaasVMRestoreWithRehydrationRequest
#### Properties
* **affinityGroup**: string: Affinity group associated to VM to be restored. Used only for Classic Compute Virtual Machines.
* **createNewCloudService**: bool: Should a new cloud service be created while restoring the VM. If this is false, VM will be restored to the same
cloud service as it was at the time of backup.
* **diskEncryptionSetId**: string: DiskEncryptionSet's ID - needed if the VM needs to be encrypted at rest during restore with customer managed key.
* **encryptionDetails**: [EncryptionDetails](#encryptiondetails): Details needed if the VM was encrypted at the time of backup.
* **extendedLocation**: [ExtendedLocation](#extendedlocation): Target extended location where the VM should be restored,
should be null if restore is to be done in public cloud
* **identityBasedRestoreDetails**: [IdentityBasedRestoreDetails](#identitybasedrestoredetails): IaaS VM workload specific restore details for restores using managed identity.
* **identityInfo**: [IdentityInfo](#identityinfo): Managed Identity information required to access customer storage account.
* **objectType**: 'IaasVMRestoreWithRehydrationRequest' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.
* **originalStorageAccountOption**: bool: Original Storage Account Option
* **recoveryPointId**: string: ID of the backup copy to be recovered.
* **recoveryPointRehydrationInfo**: [RecoveryPointRehydrationInfo](#recoverypointrehydrationinfo): RP Rehydration Info
* **recoveryType**: 'AlternateLocation' | 'Invalid' | 'Offline' | 'OriginalLocation' | 'RestoreDisks' | string: Type of this recovery.
* **region**: string: Region in which the virtual machine is restored.
* **restoreDiskLunList**: int[]: List of Disk LUNs for partial restore
* **restoreWithManagedDisks**: bool: Flag to denote of an Unmanaged disk VM should be restored with Managed disks.
* **securedVMDetails**: [SecuredVMDetails](#securedvmdetails): Stores Secured VM Details
* **sourceResourceId**: string: Fully qualified ARM ID of the VM which is being recovered.
* **storageAccountId**: string: Fully qualified ARM ID of the storage account to which the VM has to be restored.
* **subnetId**: string: Subnet ID, is the subnet ID associated with the to be restored VM. For Classic VMs it would be
{VnetID}/Subnet/{SubnetName} and, for the Azure Resource Manager VMs it would be ARM resource ID used to represent
the subnet.
* **targetDiskNetworkAccessSettings**: [TargetDiskNetworkAccessSettings](#targetdisknetworkaccesssettings): Specifies target network access settings for disks of VM to be restored,
* **targetDomainNameId**: string: Fully qualified ARM ID of the domain name to be associated to the VM being restored. This applies only to Classic
Virtual Machines.
* **targetResourceGroupId**: string: This is the ARM Id of the resource group that you want to create for this Virtual machine and other artifacts.
For e.g. /subscriptions/{subId}/resourcegroups/{rg}
* **targetVirtualMachineId**: string: This is the complete ARM Id of the VM that will be created.
For e.g. /subscriptions/{subId}/resourcegroups/{rg}/provider/Microsoft.Compute/virtualmachines/{vm}
* **virtualNetworkId**: string: This is the virtual network Id of the vnet that will be attached to the virtual machine.
User will be validated for join action permissions in the linked access.
* **zones**: string[]: Target zone where the VM and its disks should be restored.


## RestoreRequestResource
### Properties
* **eTag**: string: Optional ETag.
* **id**: string (ReadOnly): Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}
* **location**: string: Resource location.
* **name**: string (ReadOnly): The name of the resource
* **properties**: [RestoreRequest](#restorerequest): RestoreRequestResource properties
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: string (ReadOnly): The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"

## RetentionDuration
### Properties
* **count**: int: Count of duration types. Retention duration is obtained by the counting the duration type Count times.
For example, when Count = 3 and DurationType = Weeks, retention duration will be three weeks.
* **durationType**: 'Days' | 'Invalid' | 'Months' | 'Weeks' | 'Years' | string: Retention duration type of retention policy.

## RetentionPolicy
* **Discriminator**: retentionPolicyType

### Base Properties

### LongTermRetentionPolicy
#### Properties
* **dailySchedule**: [DailyRetentionSchedule](#dailyretentionschedule): Daily retention schedule of the protection policy.
* **monthlySchedule**: [MonthlyRetentionSchedule](#monthlyretentionschedule): Monthly retention schedule of the protection policy.
* **retentionPolicyType**: 'LongTermRetentionPolicy' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.
* **weeklySchedule**: [WeeklyRetentionSchedule](#weeklyretentionschedule): Weekly retention schedule of the protection policy.
* **yearlySchedule**: [YearlyRetentionSchedule](#yearlyretentionschedule): Yearly retention schedule of the protection policy.

### SimpleRetentionPolicy
#### Properties
* **retentionDuration**: [RetentionDuration](#retentionduration): Retention duration of the protection policy.
* **retentionPolicyType**: 'SimpleRetentionPolicy' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.


## RPExtendedInfo
* **Discriminator**: objectType

### Base Properties

### IaasVMRPExtendedInfo
#### Properties
* **dataDisks**: [DiskInformation](#diskinformation)[]: Data disks of the backed up virtual machine.
* **objectType**: 'IaasVMRPExtendedInfo' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.
* **osDisk**: [DiskInformation](#diskinformation): OS disk of the backed up virtual machine. The lun of the OS disk is always -1, since a logical unit number is
only assigned to data disks.


## RPExtendedInfoResource
### Properties
* **eTag**: string: Optional ETag.
* **id**: string (ReadOnly): Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}
* **location**: string: Resource location.
* **name**: string (ReadOnly): The name of the resource
* **properties**: [RPExtendedInfo](#rpextendedinfo): RPExtendedInfoResource properties
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: string (ReadOnly): The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"

## RPExtendedInfoResourceList
### Properties
* **nextLink**: string: The URI to fetch the next page of resources, with each API call returning up to 200 resources per page. Use ListNext() to fetch the next page if the total number of resources exceeds 200.
* **value**: [RPExtendedInfoResource](#rpextendedinforesource)[]: List of resources.

## SchedulePolicy
* **Discriminator**: schedulePolicyType

### Base Properties

### LogSchedulePolicy
#### Properties
* **scheduleFrequencyInMins**: int: Frequency of the log schedule operation of this policy in minutes.
* **schedulePolicyType**: 'LogSchedulePolicy' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.

### LongTermSchedulePolicy
#### Properties
* **schedulePolicyType**: 'LongTermSchedulePolicy' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.

### SimpleSchedulePolicy
#### Properties
* **hourlySchedule**: [HourlySchedule](#hourlyschedule): Hourly Schedule of this Policy
* **schedulePolicyType**: 'SimpleSchedulePolicy' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.
* **scheduleRunDays**: ('Friday' | 'Monday' | 'Saturday' | 'Sunday' | 'Thursday' | 'Tuesday' | 'Wednesday')[]: List of days of week this schedule has to be run.
* **scheduleRunFrequency**: 'Daily' | 'Hourly' | 'Invalid' | 'Weekly' | string: Frequency of the schedule operation of this policy.
* **scheduleRunTimes**: string[]: List of times of day this schedule has to be run.
* **scheduleWeeklyFrequency**: int: At every number weeks this schedule has to be run.

### SimpleSchedulePolicyV2
#### Properties
* **dailySchedule**: [DailySchedule](#dailyschedule): Daily schedule of this policy
* **hourlySchedule**: [HourlySchedule](#hourlyschedule): hourly schedule of this policy
* **schedulePolicyType**: 'SimpleSchedulePolicyV2' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.
* **scheduleRunFrequency**: 'Daily' | 'Hourly' | 'Invalid' | 'Weekly' | string: Frequency of the schedule operation of this policy.
* **weeklySchedule**: [WeeklySchedule](#weeklyschedule): Weekly schedule of this policy


## SecuredVMDetails
### Properties
* **dataDiskEncryptionSettings**: [DataDiskEncryptionSettings](#datadiskencryptionsettings): Data disk encryption settings for Secured VM. This will be used to provide Disk Encryption Set Id for each data disk.
* **securedVMOsDiskEncryptionSetId**: string: Gets or Sets Disk Encryption Set Id for Secured VM OS Disk

## SecurityPinBase
### Properties
* **resourceGuardOperationRequests**: string[]: ResourceGuard Operation Requests

## Settings
### Properties
* **isCompression**: bool: Workload compression flag. This has been added so that 'isSqlCompression'
will be deprecated once clients upgrade to consider this flag.
* **issqlcompression**: bool: SQL compression flag
* **timeZone**: string: TimeZone optional input as string. For example: TimeZone = "Pacific Standard Time".

## SnapshotBackupAdditionalDetails
### Properties
* **instantRPDetails**: string
* **instantRpRetentionRangeInDays**: int
* **userAssignedManagedIdentityDetails**: [UserAssignedManagedIdentityDetails](#userassignedmanagedidentitydetails): User assigned managed identity details

## SnapshotRecoveryPointInfo
### Properties
* **snapshotResourceGroup**: string: Resource Group of snapshot restore point.
* **sourceFilesystemInfo**: [FilesystemInfo](#filesysteminfo)[]: Per volume filesystem metadata captured on the VM.

## SnapshotRestoreParameters
### Properties
* **disksToDetachOnClash**: string[]: List of disk ARM IDs the customer should detach in case of filesystem clash.
* **logPointInTimeForDBRecovery**: string
* **skipAttachAndMount**: bool

## SourceSideScanInfo
### Properties
* **sourceSideScanStatus**: 'ConfigurationFailed' | 'Configured' | 'NotApplicable' | 'NotConfigured' | string: Threat status of the container
* **sourceSideScanSummary**: 'Healthy' | 'NoThreatsReported' | 'NotApplicable' | 'Suspicious' | 'Unknown' | string: Threat summary for the container

## SQLDataDirectory
### Properties
* **logicalName**: string: Logical name of the file
* **path**: string: File path
* **type**: 'Data' | 'Invalid' | 'Log' | string: Type of data directory mapping

## SQLDataDirectoryMapping
### Properties
* **mappingType**: 'Data' | 'Invalid' | 'Log' | string: Type of data directory mapping
* **sourceLogicalName**: string: Restore source logical name path
* **sourcePath**: string: Restore source path
* **targetPath**: string: Target path

## StorageSpaceInfo
### Properties
* **storagePoolFriendlyName**: string: Friendly name of the storage pool.
* **storagePoolUniqueId**: string: Unique ID of the storage pool.
* **virtualDiskFriendlyName**: string: Friendly name of the virtual disk.
* **virtualDiskUniqueId**: string: Unique ID of the virtual disk.

## SubProtectionPolicy
### Properties
* **policyType**: 'CopyOnlyFull' | 'Differential' | 'Full' | 'Incremental' | 'Invalid' | 'Log' | 'SnapshotCopyOnlyFull' | 'SnapshotFull' | string: Type of backup policy type
* **retentionPolicy**: [RetentionPolicy](#retentionpolicy): Retention policy with the details on backup copy retention ranges.
* **schedulePolicy**: [SchedulePolicy](#schedulepolicy): Backup schedule specified as part of backup policy.
* **snapshotBackupAdditionalDetails**: [SnapshotBackupAdditionalDetails](#snapshotbackupadditionaldetails): Snapshot Backup related fields for WorkloadType SaPHanaSystem
* **tieringPolicy**: [TypeSpec.Record3](#typespecrecord3): Tiering policy to automatically move RPs to another tier.
Key is Target Tier, defined in RecoveryPointTierType enum.
Tiering policy specifies the criteria to move RP to the target tier.

## SystemData
### Properties
* **createdAt**: string: The timestamp of resource creation (UTC).
* **createdBy**: string: The identity that created the resource.
* **createdByType**: 'Application' | 'Key' | 'ManagedIdentity' | 'User' | string: The type of identity that created the resource.
* **lastModifiedAt**: string: The timestamp of resource last modification (UTC)
* **lastModifiedBy**: string: The identity that last modified the resource.
* **lastModifiedByType**: 'Application' | 'Key' | 'ManagedIdentity' | 'User' | string: The type of identity that last modified the resource.

## TargetAFSRestoreInfo
### Properties
* **name**: string: File share name
* **targetResourceId**: string: Target file share resource ARM ID

## TargetDiskNetworkAccessSettings
### Properties
* **targetDiskAccessId**: string: Gets or sets the ARM resource ID of the target disk access to be used when TargetDiskNetworkAccessOption is set to TargetDiskNetworkAccessOption.UseNew
* **targetDiskNetworkAccessOption**: 'EnablePrivateAccessForAllDisks' | 'EnablePublicAccessForAllDisks' | 'SameAsOnSourceDisks': Network access settings to be used for restored disks

## TargetRestoreInfo
### Properties
* **containerId**: string: Resource Id name of the container in which Target DataBase resides
* **databaseName**: string: Database name InstanceName/DataBaseName for SQL or System/DbName for SAP Hana
* **overwriteOption**: 'FailOnConflict' | 'Invalid' | 'Overwrite' | string: Can Overwrite if Target DataBase already exists
* **targetDirectoryForFileRestore**: string: Target directory location for restore as files.

## ThreatInfo
### Properties
* **lastUpdatedTime**: string (ReadOnly): Timestamp when the last (latest)threat information was sent
* **threatDescription**: string (ReadOnly): Threat Description
* **threatEndTime**: string (ReadOnly): End timestamp of the threat
* **threatSeverity**: 'Critical' | 'High' | 'Informational' | 'Warning' | string: Threat Severity Types
* **threatStartTime**: string (ReadOnly): Start timestamp of the threat
* **threatState**: 'Active' | 'Ignored' | 'InProgress' | 'Resolved' | string: Threat Status Types
* **threatTitle**: string (ReadOnly): Threat Subject
* **threatURI**: string (ReadOnly): threat details link

## TieringCostInfo
* **Discriminator**: objectType

### Base Properties

### TieringCostRehydrationInfo
#### Properties
* **objectType**: 'TieringCostRehydrationInfo' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.
* **rehydrationSizeInBytes**: int (Required): Rehydration size in bytes
* **retailRehydrationCostPerGBPerMonth**: int (Required): Source tier to target tier rehydration cost per GB per month

### TieringCostSavingInfo
#### Properties
* **objectType**: 'TieringCostSavingInfo' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.
* **retailSourceTierCostPerGBPerMonth**: int (Required): Source tier retail cost per GB per month
* **retailTargetTierCostPerGBPerMonth**: int (Required): Target tier retail cost per GB per month
* **sourceTierSizeReductionInBytes**: int (Required): Source tier size reduction in bytes after moving all the recommended backup points to target tier
* **targetTierSizeIncreaseInBytes**: int (Required): Target tier size increase in bytes after moving all the recommended backup points to target tier


## TieringPolicy
### Properties
* **duration**: int: Number of days/weeks/months/years to retain backups in current tier before tiering.
Used only if TieringMode is set to TierAfter
* **durationType**: 'Days' | 'Invalid' | 'Months' | 'Weeks' | 'Years' | string: Retention duration type: days/weeks/months/years
Used only if TieringMode is set to TierAfter
* **tieringMode**: 'DoNotTier' | 'Invalid' | 'TierAfter' | 'TierRecommended' | string: Tiering Mode to control automatic tiering of recovery points. Supported values are:
1. TierRecommended: Tier all recovery points recommended to be tiered
2. TierAfter: Tier all recovery points after a fixed period, as specified in duration + durationType below.
3. DoNotTier: Do not tier any recovery points

## TokenInformation
### Properties
* **expiryTimeInUtcTicks**: int: Expiry time of token.
* **securityPIN**: string: Security PIN
* **token**: string: Token value.

## TriggerDataMoveRequest
### Properties
* **correlationId**: string (Required): Correlation Id
* **dataMoveLevel**: 'Container' | 'Invalid' | 'Vault' | string (Required): DataMove Level
* **pauseGC**: bool: Pause GC
* **sourceContainerArmIds**: string[]: Source Container ArmIds
* **sourceRegion**: string (Required): Source Region
* **sourceResourceId**: string (Required): ARM Id of source vault

## TypeSpec.Record
### Properties
### Additional Properties
* **Additional Properties Type**: [RecoveryPointMoveReadinessInfo](#recoverypointmovereadinessinfo)

## TypeSpec.Record2
### Properties
### Additional Properties
* **Additional Properties Type**: [KPIResourceHealthDetails](#kpiresourcehealthdetails)

## TypeSpec.Record3
### Properties
### Additional Properties
* **Additional Properties Type**: [TieringPolicy](#tieringpolicy)

## UnlockDeleteRequest
### Properties
* **resourceGuardOperationRequests**: string[]
* **resourceToBeDeleted**: string

## UnlockDeleteResponse
### Properties
* **unlockDeleteExpiryTime**: string: This is the time when unlock delete privileges will get expired.

## UserAssignedIdentityProperties
### Properties
* **clientId**: string: The client ID of the assigned identity.
* **principalId**: string: The principal ID of the assigned identity.

## UserAssignedManagedIdentityDetails
### Properties
* **identityArmId**: string: The ARM id of the assigned identity.
* **identityName**: string: The name of the assigned identity.
* **userAssignedIdentityProperties**: [UserAssignedIdentityProperties](#userassignedidentityproperties): User assigned managed identity properties

## ValidateOperationRequest
* **Discriminator**: objectType

### Base Properties

### ValidateAzureWorkloadRestoreOperationRequest
#### Properties
* **objectType**: 'ValidateAzureWorkloadRestoreOperationRequest' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.
* **restoreRequest**: [RestoreRequest](#restorerequest): Sets restore request to be validated

### ValidateIaasVMRestoreOperationRequest
#### Properties
* **objectType**: 'ValidateIaasVMRestoreOperationRequest' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.
* **restoreRequest**: [RestoreRequest](#restorerequest): Sets restore request to be validated

### ValidateRestoreOperationRequest
#### Properties
* **objectType**: 'ValidateRestoreOperationRequest' (Required): This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.
* **restoreRequest**: [RestoreRequest](#restorerequest): Sets restore request to be validated


## ValidateOperationRequestResource
### Properties
* **id**: string (Required): Recovery point ID.
* **properties**: [ValidateOperationRequest](#validateoperationrequest) (Required): ValidateOperationRequestResource properties

## ValidateOperationResponse
### Properties
* **validationResults**: [ErrorDetail](#errordetail)[]: Gets the validation result

## ValidateOperationsResponse
### Properties
* **validateOperationResponse**: [ValidateOperationResponse](#validateoperationresponse): Base class for validate operation response.

## VaultCredentialCertificateCreateOptions
### Properties
* **validityInHours**: int: Validity period of the generated certificate in hours.

## VaultCredentialCertificateProperties
### Properties
* **aadAudience**: string: AAD audience URI for the vault.
* **aadAuthority**: string: AAD authority URL.
* **aadTenantId**: string {minLength: 36, maxLength: 36, pattern: "^[0-9a-fA-F]{8}-([0-9a-fA-F]{4}-){3}[0-9a-fA-F]{12}$"}: AAD tenant ID of the source vault.
* **authType**: 'AzureActiveDirectory' | string: Authentication type.
* **azureManagementEndpointAudience**: string: Azure management endpoint audience.
* **certificate**: string: Base64-encoded certificate data.
* **friendlyName**: string: Certificate friendly name.
* **issuer**: string: Certificate issuer.
* **provisioningState**: 'Accepted' | 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'Provisioning' | 'Updating' | string (ReadOnly): Provisioning state of the vault credential certificate.
* **resourceId**: int: IDM resource ID of the vault.
* **servicePrincipalClientId**: string {minLength: 36, maxLength: 36, pattern: "^[0-9a-fA-F]{8}-([0-9a-fA-F]{4}-){3}[0-9a-fA-F]{12}$"}: Service principal client ID for the vault.
* **servicePrincipalObjectId**: string {minLength: 36, maxLength: 36, pattern: "^[0-9a-fA-F]{8}-([0-9a-fA-F]{4}-){3}[0-9a-fA-F]{12}$"}: Service principal object ID for the vault.
* **serviceResourceId**: string: String form of the IDM resource ID.
* **subject**: string: Certificate subject.
* **thumbprint**: string: Certificate thumbprint.
* **validFrom**: string: Certificate validity start date.
* **validTo**: string: Certificate validity end date.

## VaultCredentialCertificateRequest
### Properties
* **certificateCreateOptions**: [VaultCredentialCertificateCreateOptions](#vaultcredentialcertificatecreateoptions): Options for certificate generation.

## VaultJobErrorInfo
### Properties
* **errorCode**: int: Error code.
* **errorString**: string: Localized error string.
* **recommendations**: string[]: List of localized recommendations for above error code.

## VaultJobExtendedInfo
### Properties
* **propertyBag**: [Record](#record): Job properties.

## VaultRetentionPolicy
### Properties
* **snapshotRetentionInDays**: int (Required)
* **vaultRetention**: [RetentionPolicy](#retentionpolicy) (Required): Base class for retention policy.

## WeeklyRetentionFormat
### Properties
* **daysOfTheWeek**: ('Friday' | 'Monday' | 'Saturday' | 'Sunday' | 'Thursday' | 'Tuesday' | 'Wednesday')[]: List of days of the week.
* **weeksOfTheMonth**: ('First' | 'Fourth' | 'Invalid' | 'Last' | 'Second' | 'Third')[]: List of weeks of month.

## WeeklyRetentionSchedule
### Properties
* **daysOfTheWeek**: ('Friday' | 'Monday' | 'Saturday' | 'Sunday' | 'Thursday' | 'Tuesday' | 'Wednesday')[]: List of days of week for weekly retention policy.
* **retentionDuration**: [RetentionDuration](#retentionduration): Retention duration of retention Policy.
* **retentionTimes**: string[]: Retention times of retention policy.

## WeeklySchedule
### Properties
* **scheduleRunDays**: ('Friday' | 'Monday' | 'Saturday' | 'Sunday' | 'Thursday' | 'Tuesday' | 'Wednesday')[]
* **scheduleRunTimes**: string[]: List of times of day this schedule has to be run.

## WorkloadInquiryDetails
### Properties
* **inquiryValidation**: [InquiryValidation](#inquiryvalidation): Inquiry validation such as permissions and other backup validations.
* **itemCount**: int: Contains the protectable item Count inside this Container.
* **type**: string: Type of the Workload such as SQL, Oracle etc.

## YearlyRetentionSchedule
### Properties
* **monthsOfYear**: ('April' | 'August' | 'December' | 'February' | 'Invalid' | 'January' | 'July' | 'June' | 'March' | 'May' | 'November' | 'October' | 'September')[]: List of months of year of yearly retention policy.
* **retentionDuration**: [RetentionDuration](#retentionduration): Retention duration of retention Policy.
* **retentionScheduleDaily**: [DailyRetentionFormat](#dailyretentionformat): Daily retention format for yearly retention policy.
* **retentionScheduleFormatType**: 'Daily' | 'Invalid' | 'Weekly' | string: Retention schedule format for yearly retention policy.
* **retentionScheduleWeekly**: [WeeklyRetentionFormat](#weeklyretentionformat): Weekly retention format for yearly retention policy.
* **retentionTimes**: string[]: Retention times of retention policy.

