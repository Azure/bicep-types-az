# Microsoft.AzureResilienceManagement @ 2026-12-31-preview

## Resource Microsoft.AzureResilienceManagement/drills@2026-12-31-preview
* **Readable Scope(s)**: Extension
* **Writable Scope(s)**: Extension
### Properties
* **apiVersion**: '2026-12-31-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **identity**: [ManagedServiceIdentity](#managedserviceidentity): The managed service identities assigned to this resource.
* **name**: string {pattern: "^[a-zA-Z0-9-]{3,24}$"} (Required, DeployTimeConstant): The resource name
* **properties**: [DrillProperties](#drillproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.AzureResilienceManagement/drills' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.AzureResilienceManagement/drills/drillResources@2026-12-31-preview
* **Readable Scope(s)**: Extension
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-12-31-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$"} (Required, DeployTimeConstant): The resource name
* **properties**: [DrillResourceProperties](#drillresourceproperties) (ReadOnly): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.AzureResilienceManagement/drills/drillResources' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.AzureResilienceManagement/drills/drillRuns@2026-12-31-preview
* **Readable Scope(s)**: Extension
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-12-31-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$"} (Required, DeployTimeConstant): The resource name
* **properties**: [DrillRunProperties](#drillrunproperties) (ReadOnly): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.AzureResilienceManagement/drills/drillRuns' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.AzureResilienceManagement/drills/drillRuns/drillRunResources@2026-12-31-preview
* **Readable Scope(s)**: Extension
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-12-31-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$"} (Required, DeployTimeConstant): The resource name
* **properties**: [DrillRunResourceProperties](#drillrunresourceproperties) (ReadOnly): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.AzureResilienceManagement/drills/drillRuns/drillRunResources' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.AzureResilienceManagement/goalAssignments@2026-12-31-preview
* **Readable Scope(s)**: Extension
* **Writable Scope(s)**: Extension
### Properties
* **apiVersion**: '2026-12-31-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^[a-zA-Z0-9-]{3,24}$"} (Required, DeployTimeConstant): The resource name
* **properties**: [GoalAssignmentProperties](#goalassignmentproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.AzureResilienceManagement/goalAssignments' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.AzureResilienceManagement/goalAssignments/goalResources@2026-12-31-preview
* **Readable Scope(s)**: Extension
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-12-31-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^[a-zA-Z0-9-]{3,24}$"} (Required, DeployTimeConstant): The resource name
* **properties**: [GoalResourceProperties](#goalresourceproperties) (ReadOnly): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.AzureResilienceManagement/goalAssignments/goalResources' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.AzureResilienceManagement/recoveryPlans@2026-12-31-preview
* **Readable Scope(s)**: Extension
* **Writable Scope(s)**: Extension
### Properties
* **apiVersion**: '2026-12-31-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **identity**: [ManagedServiceIdentity](#managedserviceidentity): The managed service identities assigned to this resource.
* **name**: string {pattern: "^[a-zA-Z0-9-]{5,24}$"} (Required, DeployTimeConstant): The resource name
* **properties**: [RecoveryPlanProperties](#recoveryplanproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.AzureResilienceManagement/recoveryPlans' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.AzureResilienceManagement/recoveryPlans/recoveryConfigProfiles@2026-12-31-preview
* **Readable Scope(s)**: Extension
* **Writable Scope(s)**: Extension
### Properties
* **apiVersion**: '2026-12-31-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^[A-Za-z0-9_]([A-Za-z0-9_.-]{0,126}[A-Za-z0-9_])?$"} (Required, DeployTimeConstant): The resource name
* **properties**: [RecoveryConfigProfileProperties](#recoveryconfigprofileproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.AzureResilienceManagement/recoveryPlans/recoveryConfigProfiles' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.AzureResilienceManagement/recoveryPlans/recoveryJobs@2026-12-31-preview
* **Readable Scope(s)**: Extension
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-12-31-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$"} (Required, DeployTimeConstant): The resource name
* **properties**: [RecoveryJobProperties](#recoveryjobproperties) (ReadOnly): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.AzureResilienceManagement/recoveryPlans/recoveryJobs' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.AzureResilienceManagement/recoveryPlans/recoveryJobs/recoveryJobResources@2026-12-31-preview
* **Readable Scope(s)**: Extension
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-12-31-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$"} (Required, DeployTimeConstant): The resource name
* **properties**: [RecoveryJobResourceProperties](#recoveryjobresourceproperties) (ReadOnly): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.AzureResilienceManagement/recoveryPlans/recoveryJobs/recoveryJobResources' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.AzureResilienceManagement/recoveryPlans/recoveryResources@2026-12-31-preview
* **Readable Scope(s)**: Extension
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-12-31-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$"} (Required, DeployTimeConstant): The resource name
* **properties**: [RecoveryResourceProperties](#recoveryresourceproperties) (ReadOnly): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.AzureResilienceManagement/recoveryPlans/recoveryResources' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.AzureResilienceManagement/unifiedResilienceItems@2026-12-31-preview
* **Readable Scope(s)**: Extension
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-12-31-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^[a-zA-Z0-9-]{3,24}$"} (Required, DeployTimeConstant): The resource name
* **properties**: [UnifiedResilienceItemProperties](#unifiedresilienceitemproperties) (ReadOnly): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.AzureResilienceManagement/unifiedResilienceItems' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.AzureResilienceManagement/usagePlans@2026-12-31-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-12-31-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (Required): The geo-location where the resource lives
* **name**: string {pattern: "^[a-zA-Z0-9-]{3,24}$"} (Required, DeployTimeConstant): The resource name
* **properties**: [UsagePlanProperties](#usageplanproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: 'Microsoft.AzureResilienceManagement/usagePlans' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.AzureResilienceManagement/usagePlans/enrollments@2026-12-31-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-12-31-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^[a-zA-Z0-9-]{3,24}$"} (Required, DeployTimeConstant): The resource name
* **properties**: [EnrollmentProperties](#enrollmentproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.AzureResilienceManagement/usagePlans/enrollments' (ReadOnly, DeployTimeConstant): The resource type

## Function addNotes (Microsoft.AzureResilienceManagement/drills/drillRuns@2026-12-31-preview)
* **Resource**: Microsoft.AzureResilienceManagement/drills/drillRuns
* **ApiVersion**: 2026-12-31-preview
* **Input**: [DrillRunAddNotesRequest](#drillrunaddnotesrequest)
* **Output**: [DrillRunActionResponse](#drillrunactionresponse)

## Function addOrUpdateResources (Microsoft.AzureResilienceManagement/drills@2026-12-31-preview)
* **Resource**: Microsoft.AzureResilienceManagement/drills
* **ApiVersion**: 2026-12-31-preview
* **Input**: [AddOrUpdateResourcesRequest](#addorupdateresourcesrequest)
* **Output**: any

## Function cancel (Microsoft.AzureResilienceManagement/recoveryPlans/recoveryJobs@2026-12-31-preview)
* **Resource**: Microsoft.AzureResilienceManagement/recoveryPlans/recoveryJobs
* **ApiVersion**: 2026-12-31-preview
* **Input**: [RecoveryActionRequest](#recoveryactionrequest)
* **Output**: [ErrorResponse](#errorresponse)

## Function checkReadiness (Microsoft.AzureResilienceManagement/recoveryPlans@2026-12-31-preview)
* **Resource**: Microsoft.AzureResilienceManagement/recoveryPlans
* **ApiVersion**: 2026-12-31-preview
* **Output**: [RecoveryPlanActionBaseResponse](#recoveryplanactionbaseresponse)

## Function end (Microsoft.AzureResilienceManagement/drills@2026-12-31-preview)
* **Resource**: Microsoft.AzureResilienceManagement/drills
* **ApiVersion**: 2026-12-31-preview
* **Input**: [DrillEndRequest](#drillendrequest)
* **Output**: [DrillActionResponse](#drillactionresponse)

## Function failover (Microsoft.AzureResilienceManagement/recoveryPlans@2026-12-31-preview)
* **Resource**: Microsoft.AzureResilienceManagement/recoveryPlans
* **ApiVersion**: 2026-12-31-preview
* **Input**: [FailoverRequest](#failoverrequest)
* **Output**: [RecoveryPlanActionBaseResponse](#recoveryplanactionbaseresponse)

## Function failOver (Microsoft.AzureResilienceManagement/drills/drillRuns@2026-12-31-preview)
* **Resource**: Microsoft.AzureResilienceManagement/drills/drillRuns
* **ApiVersion**: 2026-12-31-preview
* **Input**: [DrillRunFailoverRequest](#drillrunfailoverrequest)
* **Output**: [DrillRunActionResponse](#drillrunactionresponse)

## Function failoverCommit (Microsoft.AzureResilienceManagement/recoveryPlans@2026-12-31-preview)
* **Resource**: Microsoft.AzureResilienceManagement/recoveryPlans
* **ApiVersion**: 2026-12-31-preview
* **Output**: [RecoveryPlanActionBaseResponse](#recoveryplanactionbaseresponse)

## Function fetchRecoveryPoints (Microsoft.AzureResilienceManagement/recoveryPlans@2026-12-31-preview)
* **Resource**: Microsoft.AzureResilienceManagement/recoveryPlans
* **ApiVersion**: 2026-12-31-preview
* **Input**: [FetchRecoveryPointsRequest](#fetchrecoverypointsrequest)
* **Output**: [FetchRecoveryPointsResult](#fetchrecoverypointsresult)

## Function finalize (Microsoft.AzureResilienceManagement/recoveryPlans@2026-12-31-preview)
* **Resource**: Microsoft.AzureResilienceManagement/recoveryPlans
* **ApiVersion**: 2026-12-31-preview
* **Output**: [ErrorResponse](#errorresponse)

## Function generateReport (Microsoft.AzureResilienceManagement/drills/drillRuns@2026-12-31-preview)
* **Resource**: Microsoft.AzureResilienceManagement/drills/drillRuns
* **ApiVersion**: 2026-12-31-preview
* **Output**: [DrillReportSummary](#drillreportsummary)

## Function listReportDownloadUrl (Microsoft.AzureResilienceManagement/drills/drillRuns@2026-12-31-preview)
* **Resource**: Microsoft.AzureResilienceManagement/drills/drillRuns
* **ApiVersion**: 2026-12-31-preview
* **Input**: [ListReportDownloadUrlRequest](#listreportdownloadurlrequest)
* **Output**: [ListReportDownloadUrlResponse](#listreportdownloadurlresponse)

## Function markAsComplete (Microsoft.AzureResilienceManagement/drills/drillRuns@2026-12-31-preview)
* **Resource**: Microsoft.AzureResilienceManagement/drills/drillRuns
* **ApiVersion**: 2026-12-31-preview
* **Input**: [MarkAsCompleteRequest](#markascompleterequest)
* **Output**: [MarkAsCompleteResponse](#markascompleteresponse)

## Function recommendCapacity (Microsoft.AzureResilienceManagement/goalAssignments@2026-12-31-preview)
* **Resource**: Microsoft.AzureResilienceManagement/goalAssignments
* **ApiVersion**: 2026-12-31-preview
* **Input**: [RecommendCapacityRequest](#recommendcapacityrequest)
* **Output**: [RecommendCapacityResult](#recommendcapacityresult)

## Function refreshGoalResources (Microsoft.AzureResilienceManagement/goalAssignments@2026-12-31-preview)
* **Resource**: Microsoft.AzureResilienceManagement/goalAssignments
* **ApiVersion**: 2026-12-31-preview
* **Output**: [RefreshGoalResourcesResponse](#refreshgoalresourcesresponse)

## Function reprotect (Microsoft.AzureResilienceManagement/recoveryPlans@2026-12-31-preview)
* **Resource**: Microsoft.AzureResilienceManagement/recoveryPlans
* **ApiVersion**: 2026-12-31-preview
* **Input**: [ReprotectRequest](#reprotectrequest)
* **Output**: [RecoveryPlanActionBaseResponse](#recoveryplanactionbaseresponse)

## Function reprotect (Microsoft.AzureResilienceManagement/drills/drillRuns@2026-12-31-preview)
* **Resource**: Microsoft.AzureResilienceManagement/drills/drillRuns
* **ApiVersion**: 2026-12-31-preview
* **Input**: [DrillRunReprotectRequest](#drillrunreprotectrequest)
* **Output**: [DrillRunActionResponse](#drillrunactionresponse)

## Function restore (Microsoft.AzureResilienceManagement/recoveryPlans@2026-12-31-preview)
* **Resource**: Microsoft.AzureResilienceManagement/recoveryPlans
* **ApiVersion**: 2026-12-31-preview
* **Input**: [RecoveryPlanRestoreContent](#recoveryplanrestorecontent)
* **Output**: [RecoveryPlanActionBaseResponse](#recoveryplanactionbaseresponse)

## Function resume (Microsoft.AzureResilienceManagement/recoveryPlans/recoveryJobs@2026-12-31-preview)
* **Resource**: Microsoft.AzureResilienceManagement/recoveryPlans/recoveryJobs
* **ApiVersion**: 2026-12-31-preview
* **Input**: [RecoveryActionRequest](#recoveryactionrequest)
* **Output**: [ErrorResponse](#errorresponse)

## Function resume (Microsoft.AzureResilienceManagement/drills/drillRuns@2026-12-31-preview)
* **Resource**: Microsoft.AzureResilienceManagement/drills/drillRuns
* **ApiVersion**: 2026-12-31-preview
* **Output**: [DrillRunActionResponse](#drillrunactionresponse)

## Function resyncReadinessCheck (Microsoft.AzureResilienceManagement/drills@2026-12-31-preview)
* **Resource**: Microsoft.AzureResilienceManagement/drills
* **ApiVersion**: 2026-12-31-preview
* **Output**: any

## Function retry (Microsoft.AzureResilienceManagement/recoveryPlans/recoveryJobs@2026-12-31-preview)
* **Resource**: Microsoft.AzureResilienceManagement/recoveryPlans/recoveryJobs
* **ApiVersion**: 2026-12-31-preview
* **Output**: [ErrorResponse](#errorresponse)

## Function start (Microsoft.AzureResilienceManagement/drills@2026-12-31-preview)
* **Resource**: Microsoft.AzureResilienceManagement/drills
* **ApiVersion**: 2026-12-31-preview
* **Input**: [DrillStartRequest](#drillstartrequest)
* **Output**: [DrillActionResponse](#drillactionresponse)

## Function testFailover (Microsoft.AzureResilienceManagement/recoveryPlans@2026-12-31-preview)
* **Resource**: Microsoft.AzureResilienceManagement/recoveryPlans
* **ApiVersion**: 2026-12-31-preview
* **Input**: [FailoverRequest](#failoverrequest)
* **Output**: [RecoveryPlanActionBaseResponse](#recoveryplanactionbaseresponse)

## Function testFailoverCleanup (Microsoft.AzureResilienceManagement/recoveryPlans@2026-12-31-preview)
* **Resource**: Microsoft.AzureResilienceManagement/recoveryPlans
* **ApiVersion**: 2026-12-31-preview
* **Input**: [TestFailoverCleanupRequest](#testfailovercleanuprequest)
* **Output**: [RecoveryPlanActionBaseResponse](#recoveryplanactionbaseresponse)

## Function updateGoalResources (Microsoft.AzureResilienceManagement/goalAssignments@2026-12-31-preview)
* **Resource**: Microsoft.AzureResilienceManagement/goalAssignments
* **ApiVersion**: 2026-12-31-preview
* **Input**: [UpdateGoalResourceRequest](#updategoalresourcerequest)
* **Output**: [UpdateGoalResourceResponse](#updategoalresourceresponse)

## Function updateResources (Microsoft.AzureResilienceManagement/recoveryPlans@2026-12-31-preview)
* **Resource**: Microsoft.AzureResilienceManagement/recoveryPlans
* **ApiVersion**: 2026-12-31-preview
* **Input**: [UpdateRecoveryResourcesRequest](#updaterecoveryresourcesrequest)
* **Output**: [UpdateRecoveryResourcesResponse](#updaterecoveryresourcesresponse)

## Function validateForExecution (Microsoft.AzureResilienceManagement/drills@2026-12-31-preview)
* **Resource**: Microsoft.AzureResilienceManagement/drills
* **ApiVersion**: 2026-12-31-preview
* **Input**: [ValidateForExecutionRequest](#validateforexecutionrequest)
* **Output**: [ValidateForExecutionResponse](#validateforexecutionresponse)

## Function validateForFailover (Microsoft.AzureResilienceManagement/recoveryPlans@2026-12-31-preview)
* **Resource**: Microsoft.AzureResilienceManagement/recoveryPlans
* **ApiVersion**: 2026-12-31-preview
* **Input**: [FailoverRequest](#failoverrequest)
* **Output**: [ValidateForRecoveryOperationBaseResponse](#validateforrecoveryoperationbaseresponse)

## Function validateForFailoverCommit (Microsoft.AzureResilienceManagement/recoveryPlans@2026-12-31-preview)
* **Resource**: Microsoft.AzureResilienceManagement/recoveryPlans
* **ApiVersion**: 2026-12-31-preview
* **Output**: [ValidateForRecoveryOperationBaseResponse](#validateforrecoveryoperationbaseresponse)

## Function validateForOperation (Microsoft.AzureResilienceManagement/recoveryPlans@2026-12-31-preview)
* **Resource**: Microsoft.AzureResilienceManagement/recoveryPlans
* **ApiVersion**: 2026-12-31-preview
* **Input**: [ValidateForOperationRequest](#validateforoperationrequest)
* **Output**: [ErrorResponse](#errorresponse)

## Function validateForReprotect (Microsoft.AzureResilienceManagement/recoveryPlans@2026-12-31-preview)
* **Resource**: Microsoft.AzureResilienceManagement/recoveryPlans
* **ApiVersion**: 2026-12-31-preview
* **Input**: [ReprotectRequest](#reprotectrequest)
* **Output**: [ValidateForRecoveryOperationBaseResponse](#validateforrecoveryoperationbaseresponse)

## Function validateForRestore (Microsoft.AzureResilienceManagement/recoveryPlans@2026-12-31-preview)
* **Resource**: Microsoft.AzureResilienceManagement/recoveryPlans
* **ApiVersion**: 2026-12-31-preview
* **Input**: [RecoveryPlanRestoreContent](#recoveryplanrestorecontent)
* **Output**: [RecoveryPlanActionBaseResponse](#recoveryplanactionbaseresponse)

## Function validateForTestFailover (Microsoft.AzureResilienceManagement/recoveryPlans@2026-12-31-preview)
* **Resource**: Microsoft.AzureResilienceManagement/recoveryPlans
* **ApiVersion**: 2026-12-31-preview
* **Input**: [FailoverRequest](#failoverrequest)
* **Output**: [ValidateForRecoveryOperationBaseResponse](#validateforrecoveryoperationbaseresponse)

## Function validateForTestFailoverCleanup (Microsoft.AzureResilienceManagement/recoveryPlans@2026-12-31-preview)
* **Resource**: Microsoft.AzureResilienceManagement/recoveryPlans
* **ApiVersion**: 2026-12-31-preview
* **Output**: [ValidateForRecoveryOperationBaseResponse](#validateforrecoveryoperationbaseresponse)

## AddOrUpdateResourcesRequest
### Properties
* **faultDurationInMin**: int {minValue: 0} (Required): Duration of faults.
* **forceInclusionAndUpdate**: 'Disable' | 'Enable' | string: Whether to allow inclusion and update despite attention reasons.
* **resourceLists**: [ResourceLists](#resourcelists): Add, Update, Delete resource lists

## AssetPropertiesOfDrill
### Properties
* **region**: string (Required): Region where Drill's internal resources will be created.
* **resourceGroup**: string {minLength: 1, maxLength: 90, pattern: "^[-\w\._\(\)]+$"}: Resource group where Drill's internal resources will be created. If not specified, defaults to 'AzureResilienceManagementDrills'. This value is immutable after drill creation.
* **subscription**: string (Required): Subscription where Drill's internal resources will be created.

## AssociatedIdentity
### Properties
* **type**: 'None' | 'SystemAssigned' | 'SystemAssigned,UserAssigned' | 'UserAssigned' | string (Required): Identity type linked with the resource
* **userAssignedIdentity**: string: User assigned identity id linked with the resource

## AttentionReason
### Properties
* **chaosResource**: 'Exists' | 'NotExists' | string: Chaos resource for faulting exists or not.
* **chaosResourceCreationFailureReasons**: string[]: Reason for Chaos Resource Creation failure
* **chaosResourceUserMsi**: 'Exists' | 'NotExists' | string: User MSI associated with chaos resource object is deleted.
* **discoveryRuleExists**: 'Exists' | 'NotExists' | string: Whether the selected discovery rule still exists.
* **drillMonitoringErrors**: [ErrorDetails](#errordetails)[]: Errors related to Drill Monitoring resources.
* **drillMonitoringResources**: 'Exists' | 'NotExists' | string (ReadOnly): Monitoring Resources created for Drill
* **drillRbacOnChaosResource**: 'NotSet' | 'Set' | string: Drill object does not have the necessary RBAC to run the chaos resource.
* **drillRbacOnGoalAssignment**: 'NotSet' | 'Set' | string: Drill object does not have the necessary RBAC on Goal Assignment.
* **drillRbacOnHealthModel**: 'NotSet' | 'Set' | string: Whether the Drill identity has the necessary RBAC (Reader) to read the selected Azure Health Model.
* **drillRbacOnMonitoringResources**: 'NotSet' | 'Set' | string: Drill MSI does not have the necessary RBAC to read the Drill Monitoring resources.
* **drillRbacOnRecoveryPlan**: 'NotSet' | 'Set' | string: Drill object does not have the necessary RBAC to run the Recovery Plan.
* **drillRbacOnSli**: 'NotSet' | 'Set' | string: Rolled-up RBAC state: NotSet if the Drill identity is missing the necessary RBAC to read any selected SLI.
* **drillUserMsi**: 'Exists' | 'NotExists' | string: User MSI associated with Drill object is deleted.
* **goalAssignment**: 'Exists' | 'NotExists' | string: Goal Assignment not present.
* **healthModelAssociatedWithServiceGroup**: 'Exists' | 'NotExists' | string (ReadOnly): Indicates whether any entity in the selected Azure Health Model references the Drill Service Group through properties.signalGroups.azureResource.azureResourceId.
* **healthModelExists**: 'Exists' | 'NotExists' | string: Whether the selected Azure Health Model still exists.
* **includedResourceInDrill**: 'Exists' | 'NotExists' | string: Included resource in Drill.
* **missingRequiredResourceProviders**: string[]: List of required required Azure resource providers that are not registered in the subscription specified for chaos resource.
* **monitoringRbacOnDrillResources**: 'NotSet' | 'Set' | string: Monitoring RBAC required by Drill MSI not setup on the target resources.
* **monitoringSourceNotConfigured**: bool: Neither an Azure Health Model nor an SLI is configured for the Drill. Execution is blocked until a monitoring source is configured.
* **rbacNeededForDrillOnChaosResource**: string[]: Permissions needed by the Drill MSI to run the chaos resource.
* **rbacNeededForDrillOnDrillMonitoringResources**: string[]: Permissions needed by the Drill MSI to Upload service group health data for monitoring.
* **rbacNeededForDrillOnDrillResources**: string[]: Permissions needed by the Drill MSI to read health metrics data for resources in service group.
* **rbacNeededForDrillOnGoalAssignment**: string[]: Permissions needed by the Drill MSI on Goal Assignment.
* **rbacNeededForDrillOnHealthModel**: string[]: Permissions needed by the Drill identity to read the selected Azure Health Model.
* **rbacNeededForDrillOnRecoveryPlan**: string[]: Permissions needed by the Drill MSI to run the Recovery Plan.
* **rbacOnTargetResources**: 'NotSet' | 'Set' | string: RBAC required by Chaos Resource MSI not setup on the target resources.
* **recoveryPlan**: 'Exists' | 'NotExists' | string: Recovery plan not present.
* **recoveryPlanAndDrillResourcesState**: 'InSync' | 'OutOfSync' | string: Resources associated in Recovery Plan and Drill are out of sync.
* **roReadiness**: 'Ready' | 'UnderEdit' | 'Warning' | string: Associated RO ready or not.
* **runbookFaultRbacOnTargets**: 'NotSet' | 'Set' | string: RBAC required by AutomationAccount for runbook MSI not setup on the target resources.
* **serviceGroupAndDrillResourcesState**: 'InSync' | 'OutOfSync' | string: Resources in Service Group and Drill are out of sync.
* **sliAttentionStatuses**: [SliAttentionStatus](#sliattentionstatus)[]: Per-SLI attention status for each SLI selected for Drill monitoring.

## ChaosResourcePropertiesOfDrill
### Properties
* **chaosResourceId**: string (ReadOnly): Chaos Resource created for this Drill
* **chaosResourceIdentityForFaults**: [AssociatedIdentity](#associatedidentity) (Required): Identity to be used by the Chaos Resource for invoking faults on resources.
* **faultDurationInMin**: int {minValue: 0} (ReadOnly): Duration of faults.
* **identity**: [AssociatedIdentity](#associatedidentity) (Required): Identity to use for Chaos Resource operations.

## CustomFaultDetails
### Properties
* **faultName**: string {minLength: 3, maxLength: 100} (Required): fault name
* **scriptResourceId**: string (Required): ID of ARM resource used for automation (e.g. Automation runbook URL).

## CyberRecoveryRestoreReadinessStatus
### Properties
* **errorDetails**: [ErrorDetail](#errordetail) (ReadOnly): Error details for the most recent execution of the recovery orchestration plan.
* **jobId**: string (ReadOnly): The resource ID of the recovery job that ran the restore readiness check.
* **lastExecutedAt**: string (ReadOnly): The most recent execution time of the recovery orchestration plan in UTC.
* **operationStatus**: 'Canceled' | 'CompletedWithWarning' | 'Failed' | 'InProgress' | 'NotStarted' | 'Succeeded' | 'ValidationFailed' | 'ValidationInProgress' | string (ReadOnly): The status of the most recent execution of the recovery orchestration plan.
* **triggeredBy**: 'System' | 'User' | string (ReadOnly): Whether the restore readiness check was triggered by a user or by the system.

## DiskReprotectInputDetails
### Properties
* **diskResourceId**: string: Disk Resource Id to Reprotect
* **stagingStorageAccountResourceId**: string: The staging StorageAccount Resource Id.

## DrillActionResponse
### Properties
* **jobId**: string (ReadOnly): JobId of the Drill

## DrillEndRequest
### Properties
* **attestation**: 'Failed' | 'Success' | string (Required): Attestation Status
* **attestationNotes**: string (Required): Notes

## DrillProperties
* **Discriminator**: drillType

### Base Properties
* **attentionReason**: [AttentionReason](#attentionreason) (ReadOnly): Attention reason if the ReadinessState is 'NeedsAttention'.
* **chaosResourceProperties**: [ChaosResourcePropertiesOfDrill](#chaosresourcepropertiesofdrill): Chaos Resource properties.
* **drillAssetProperties**: [AssetPropertiesOfDrill](#assetpropertiesofdrill): Properties for internal resources that are created for the Drill.
* **errorDetails**: [ErrorDetail](#errordetail) (ReadOnly): Error details associated with the resource.
* **executionReadinessState**: 'NeedsAttention' | 'Ready' | string (ReadOnly): Readiness state of the Drill.
* **executionState**: 'NotRunning' | 'Paused' | 'Running' | string (ReadOnly): Execution state of the Drill. Whether it is currently running or not.
* **goalAssignmentProperties**: [GoalAssignmentPropertiesOfDrill](#goalassignmentpropertiesofdrill): Goal Assignment properties.
* **healthModelMonitoringProperties**: [HealthModelMonitoringProperties](#healthmodelmonitoringproperties): Azure Health Model monitoring properties of the Drill.
* **lastResyncReadinessCheckTime**: string (ReadOnly): Last resync and readiness check time.
* **lastRunProperties**: [LastRunProperties](#lastrunproperties) (ReadOnly): Last run properties.
* **lastSyncTime**: string (ReadOnly): Last sync time.
* **monitoringProperties**: [MonitoringPropertiesOfDrill](#monitoringpropertiesofdrill): Monitoring properties of the Drill.
* **provisioningState**: 'Accepted' | 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'NeedsAttention' | 'Provisioning' | 'Updating' (ReadOnly): Status of the last operation.
* **rbacSetupMode**: 'AutomatedBuiltinRoles' | 'AutomatedCustomRole' | 'Manual' | string: RBAC setup mode.
* **recoveryPlanProperties**: [RecoveryPlanPropertiesOfDrill](#recoveryplanpropertiesofdrill): ROPlan properties.
* **serviceGroupId**: string (ReadOnly): Parent SG resource.
* **sliMonitoringProperties**: [SliMonitoringProperties](#slimonitoringproperties): SLI monitoring properties of the Drill.
* **systemMetadata**: [SystemMetadata](#systemmetadata) (ReadOnly): Internal System Metadata, to be used by internal components only.

### RegionalDrillProperties
#### Properties
* **drillType**: 'Regional' (Required): The discriminator for the Drill object hierarchy.

### ZonalDrillProperties
#### Properties
* **drillType**: 'Zonal' (Required): The discriminator for the Drill object hierarchy.
* **vmsPresent**: 'Absent' | 'Present' | string (ReadOnly): An indication whether a VM is included in this Zonal Drill. If not, RO is not needed.


## DrillReportSummary
### Properties
* **availableFormats**: ('Html' | string)[] (ReadOnly): Formats the report is currently available for download in.
* **finalizationState**: 'Finalized' | 'NotFinalized' | string (ReadOnly): Finalization state of the report. A finalized report is immutable.
* **generationStatus**: 'Failed' | 'InProgress' | 'NotStarted' | 'Succeeded' | string (ReadOnly): Overall report generation status for the Drill Run.
* **lastError**: [ErrorDetails](#errordetails) (ReadOnly): Error from the last failed report generation attempt.
* **lastGeneratedTimestamp**: string (ReadOnly): Timestamp of the last successful report generation.
* **schemaVersion**: string (ReadOnly): Schema version of the generated report content.
* **stageStatuses**: [ReportStageStatus](#reportstagestatus)[] (ReadOnly): Per-stage report generation statuses.

## DrillResourceAttentionReason
### Properties
* **faultRbacOnTargetResource**: 'NotSet' | 'Set' | string: Chaos Resource MSI does not have the desired RBAC on the resource.
* **monitoringRbacOnTargets**: 'NotSet' | 'Set' | string: RBAC required by Drill MSI on the target resource for monitoring.
* **resourceState**: ('InDrillNotInRecoveryPlan' | 'InDrillNotInServiceGroup' | 'InRecoveryPlanNotInDrill' | 'InServiceGroupNotInDrill' | 'ResourceStateIncompatibleWithFault' | string)[]: Drill Resource State (wrt SG and RO).
* **runbookFaultRbacOnTargets**: 'NotSet' | 'Set' | string: RBAC required by AutomationAccount for runbook MSI not setup on the target resources.

## DrillResourceProperties
* **Discriminator**: drillType

### Base Properties
* **activeLocations**: string[] (ReadOnly): Active location and zones of the Azure resource.
* **advisorRecommendationTypeId**: string (ReadOnly): Recommendation Type Id for the recommendation.
* **attentionReason**: [DrillResourceAttentionReason](#drillresourceattentionreason) (ReadOnly): Attention reason if the Status is 'NeedsAttention'.
* **faultEligibility**: 'Eligible' | 'Ineligible' | 'Unknown' | string (ReadOnly): Normal fault eligibility for a drill resource. Currently populated for regional resources only.
Omitted until evaluated. Eligibility does not indicate inclusion or readiness,
and force inclusion does not change this value.
* **faultIneligibleReason**: 'RecoveryPlanNotConfigured' | 'ResourceNotIncludedInRecoveryPlan' | string (ReadOnly): Reason the resource is ineligible under normal fault inclusion policy. Currently populated for regional resources only.
Contains the single applicable recovery-plan reason when Ineligible.
Omitted when Eligible, Unknown, or not yet evaluated. Failed or incomplete recovery-plan reads do not establish non-inclusion.
Binding and permission errors are reported separately in attentionReason and error fields.
* **faultProperties**: [FaultProperties](#faultproperties) (ReadOnly): Fault Properties
* **faultState**: 'CustomScript' | 'NotDefined' | 'SystemNative' | string (ReadOnly): Fault State of the Drill resource
* **forceInclusionState**: 'Disable' | 'Enable' | string (ReadOnly): ForceInclusion status for this resource. Has the customer forceIncluded it?
* **inclusionState**: 'Excluded' | 'Included' | string: Inclusion State of the Drill resource in Drill
* **monitoringRbacAssignmentError**: [ErrorDetails](#errordetails) (ReadOnly): Monitoring RBAC assignment error, if any.
* **provisioningState**: 'Accepted' | 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'NeedsAttention' | 'Provisioning' | 'Updating' (ReadOnly): Provisioning state
* **rbacAssignmentError**: [ErrorDetails](#errordetails) (ReadOnly): Last RBAC assignment error, if any.
* **readinessState**: 'NeedsAttention' | 'Ready' | string (ReadOnly): Readiness State of the Drill resource
* **recoveryLocations**: string[] (ReadOnly): List of recovery locations and zones of the Azure resource.
* **recoveryPlanExclusionReason**: 'ExcludedFromRecoveryPlan' | 'ProtectionStatus' | string (ReadOnly): Exclusion reason of the Drill resource in Recovery Plan
* **recoveryPlanInclusionState**: 'Excluded' | 'Included' | string (ReadOnly): Inclusion State of the Drill resource in Recovery Plan
* **resourceId**: string (Required): ARM Id of the underlying resource.
* **resourceProtectionSolutionType**: 'AzureBackupDataProtection' | 'AzureBackupRecoveryServices' | 'AzureCosmosDB' | 'AzureNative' | 'AzureNetAppFiles' | 'AzureServiceBus' | 'AzureSiteRecovery' | 'AzureStorageAccount' | 'AzureTemplate' | 'CrossZoneVMRecovery' | 'CustomRunbook' | 'None' | string (ReadOnly): Protection Solution Type of the Drill resource
* **resourceType**: string (Required): Type of the Drill resource.

### RegionalDrillResourceProperties
#### Properties
* **advisorRegionalRecommendationId**: string (ReadOnly): Azure resource ID of the matching regional Advisor recommendation instance.
The recommendation type is identified separately by advisorRecommendationTypeId.
Omitted when no matching recommendation exists.
* **drillType**: 'Regional' (Required): The discriminator for the Drill Resource object hierarchy. Matches the parent Drill type.
* **regionalResiliencyStatus**: 'NotResilient' | 'Resilient' | string (ReadOnly): Regional resiliency status reported by the selected regional protection solution.
Resilient corresponds to an available true posture value; NotResilient corresponds to an available false value.
Omitted when the posture is unknown or unavailable; unavailable data is not reported as NotResilient.
* **replicationMode**: 'ActiveActive' | 'ActivePassive' | 'None' | string (ReadOnly): Replication mode of the selected regional protection solution.
Omitted when no applicable mode is available.

### ZonalDrillResourceProperties
#### Properties
* **activePhysicalZones**: string[] (ReadOnly): Active Resource location and physical zones of Azure Resource.
* **advisorHaRecommendationId**: string (ReadOnly): Associated Advisor Recommendation link, if HA is not enabled on this resource.
* **drillType**: 'Zonal' (Required): The discriminator for the Drill Resource object hierarchy. Matches the parent Drill type.
* **haStatus**: 'Enabled' | 'NotEnabled' | string (ReadOnly): HA status of the Drill resource
* **recoveryPhysicalZones**: string[] (ReadOnly): Recovery Resource location and physical zones of HA Azure Resource.


## DrillResourceQualification
### Properties
* **drillsQualifiedResource**: [DrillsQualifiedResource](#drillsqualifiedresource) (Required, ReadOnly): Drill resource.
* **resourceQualificationDetails**: [ResourceQualificationDetails](#resourcequalificationdetails) (Required, ReadOnly): Details of qualification for the operation.

## DrillRunActionResponse
### Properties
* **jobId**: string (ReadOnly): JobId of the RO job.

## DrillRunAddNotesRequest
### Properties
* **author**: string (ReadOnly): System generated Object Id of the notes author.
* **notes**: string: The notes string.
* **timestamp**: string (ReadOnly): System generated current Timestamp.

## DrillRunFailoverRequest
### Properties
* **autoFailover**: 'Disable' | 'Enable' | string (Required): AutoFailover - whether to pause between Fault and Failover for manual input.
* **failoverProperties**: [FailoverRequest](#failoverrequest) (Required): The failover properties.

## DrillRunProperties
### Properties
* **attestation**: 'Failed' | 'Success' | string (ReadOnly): Attestation of this Drill Run.
* **currentActiveOperationId**: string (ReadOnly): The currently active operationID on this Drill Run. There can be only one active.
* **drillId**: string (ReadOnly): Parent Drill resource.
* **drillMode**: 'Failover' | string (ReadOnly): Drill mode.
* **duration**: string (ReadOnly): The time elapsed during the execution of this job.
* **endTime**: string (ReadOnly): The end time of the job execution.
* **errorDetails**: [JobErrorInfo](#joberrorinfo): Details of any errors that occurred during the execution of this job.
* **executionConfigurations**: [ExecutionConfigurations](#executionconfigurations) (ReadOnly): Execution configurations for the job.
* **jobExtendedInfo**: [JobExtendedInfo](#jobextendedinfo): Additional information about the job.
* **jobType**: 'DrillRun' (Required): Discriminator for the Job object hierarchy.
* **notes**: string[] (ReadOnly): Notes for this Drill.
* **operation**: string (ReadOnly): The operation that this job is intended to perform.
* **recoveryTimeObjective**: 'PT15M' | 'PT1H' | 'PT24H' | 'PT4H' | string (ReadOnly): Recovery time objective for the drill run.
* **report**: [DrillReportSummary](#drillreportsummary) (ReadOnly): Summary of report generation for this Drill Run.
* **resourceId**: string (ReadOnly): The resource for which this job was created. This is typically the resource that the job is intended to manage or operate on.
* **retryDetails**: [JobRetryDetails](#jobretrydetails)[]: Details of any retries that have been attempted for this job.
* **startTime**: string (ReadOnly): The start time of the job execution.
* **status**: 'Cancelled' | 'Cancelling' | 'Completed' | 'CompletedWithWarnings' | 'Failed' | 'InProgress' | 'NotApplicable' | 'NotStarted' | 'Paused' | 'Pending' | 'Skipped' | string (ReadOnly): The current status of the job execution.
* **supportedVerbsForStage**: [SupportedVerbsForStage](#supportedverbsforstage)[] (ReadOnly): Matrix of Actions supported on Operations.
* **triggeredBy**: 'System' | 'User' | string (ReadOnly): Indicates whether the job was triggered by the system or a user.
* **userComments**: [JobUserComment](#jobusercomment)[] (ReadOnly): User Comments.

## DrillRunReprotectRequest
### Properties
* **reprotectProperties**: [ReprotectRequest](#reprotectrequest) (Required): The reprotect properties.

## DrillRunResourceProperties
### Properties
* **duration**: string (ReadOnly): The time elapsed during the execution of this job.
* **endTime**: string (ReadOnly): The end time of the job execution.
* **errorDetails**: [JobErrorInfo](#joberrorinfo): Details of any errors that occurred during the execution of this job.
* **jobExtendedInfo**: [JobExtendedInfo](#jobextendedinfo): Additional information about the job.
* **jobId**: string (ReadOnly): Id of the Job under which this job-resource exists.
* **jobResourceType**: 'DrillRun' (Required): Discriminator for the Job object hierarchy.
* **operation**: string (ReadOnly): The operation that this job is intended to perform.
* **provisioningState**: 'Accepted' | 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'NeedsAttention' | 'Provisioning' | 'Updating' (ReadOnly): The provisioning state of the Drill Run Resource.
* **resourceId**: string (ReadOnly): The resource for which this job was created. This is typically the resource that the job is intended to manage or operate on.
* **retryDetails**: [JobRetryDetails](#jobretrydetails)[]: Details of any retries that have been attempted for this job.
* **startTime**: string (ReadOnly): The start time of the job execution.
* **status**: 'Cancelled' | 'Cancelling' | 'Completed' | 'CompletedWithWarnings' | 'Failed' | 'InProgress' | 'NotApplicable' | 'NotStarted' | 'Paused' | 'Pending' | 'Skipped' | string (ReadOnly): The current status of the job execution.
* **taskId**: string (ReadOnly): Id of the job-task to which this job resource is associated.
* **taskName**: string (ReadOnly): Friendly name of the job-task to which this job resource is associated.
* **userComments**: [JobUserComment](#jobusercomment)[] (ReadOnly): User Comments.

## DrillsQualifiedResource
### Properties
* **activeLocations**: string[] (ReadOnly): Active Resource location and zones of Azure Resource.
* **activePhysicalZones**: string[] (ReadOnly): Active Resource location and physical zones of Azure Resource.
* **drillInclusionState**: 'Excluded' | 'Included' | string (ReadOnly): Inclusion State of the Drill resource in Drill
* **drillResourceId**: string (ReadOnly): Drill Resource ID of the Azure resource.
* **faultProperties**: [FaultProperties](#faultproperties) (ReadOnly): Fault Properties
* **faultState**: 'CustomScript' | 'NotDefined' | 'SystemNative' | string (ReadOnly): Fault State of the Drill resource
* **protectionStatus**: 'HighlyAvailable' | 'NotProtected' | 'Protected' | 'Unknown' | string (ReadOnly): A status that indicates the protection status of a resource with an Azure solution for regional or zonal recovery.
* **recoveryInclusionState**: 'Excluded' | 'Included' | string (ReadOnly): A state that indicates the resource status with respect to the recovery orchestration plan.
* **recoveryLocations**: string[] (ReadOnly): Recovery Resource location and zones of HA Azure Resource.
* **recoveryPhysicalZones**: string[] (ReadOnly): Recovery Resource location and physical zones of HA Azure Resource.
* **resourceId**: string (Required, ReadOnly): ARM Resource ID of the Azure resource.
* **resourceProtectionSolutionDisplayName**: string (ReadOnly): Resource Protection Solution Display Name
* **resourceProtectionSolutions**: [ResourceProtectionSolutionSettings](#resourceprotectionsolutionsettings)[] (ReadOnly): A list of ResourceProtectionSolutions with which the recovery orchestration resource is protected.
* **selectedProtectionSolutionSetting**: [ResourceBaseProtectionSolutionSetting](#resourcebaseprotectionsolutionsetting) (ReadOnly): Resource protection solution settings of the protection solutions recovery orchestration resource is protected with.
* **selectedProtectionSolutionType**: 'AzureBackupDataProtection' | 'AzureBackupRecoveryServices' | 'AzureCosmosDB' | 'AzureNative' | 'AzureNetAppFiles' | 'AzureServiceBus' | 'AzureSiteRecovery' | 'AzureStorageAccount' | 'AzureTemplate' | 'CrossZoneVMRecovery' | 'CustomRunbook' | 'None' | string (ReadOnly): A setting that indicates the protection solution selected.

## DrillStartRequest
### Properties
* **mode**: 'Failover' | string (Required): Mode of starting the Drill

## EffectiveConfiguration
### Properties
* **workloadConfig**: [WorkloadConfig](#workloadconfig) (Required, ReadOnly): The effective workload configuration.

## EnrollmentProperties
### Properties
* **errorDetails**: [ErrorDetail](#errordetail) (ReadOnly): Details of any errors encountered during Enrollment create or update.
* **provisioningState**: 'Accepted' | 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'NeedsAttention' | 'Provisioning' | 'Updating' (ReadOnly): Provisioning state of the enrollment.
* **serviceGroupId**: string (Required): ARM resource identifier of the service group associated with this usage plan.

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

## ErrorDetails
### Properties
* **code**: string (Required): Error code.
* **message**: string (Required): Error message.
* **recommendations**: string[]: A list of recommendations to resolve the error.

## ErrorResponse
### Properties
* **error**: [ErrorDetail](#errordetail): The error object.

## ExecutionConfigurations
### Properties
* **userConsent**: 'Allowed' | 'Unspecified' | string (Required): User consent for performing recovery action.

## FailoverRequest
### Properties
* **failoverDirection**: 'FromSpecificLocations' | string (Required): Type of Failover direction.
* **failoverRequestProperties**: [FailoverRequestProperties](#failoverrequestproperties): Additional properties for Failover.

## FailoverRequestProperties
### Properties
* **executionConfigurations**: [ExecutionConfigurations](#executionconfigurations): Execution configurations for the recovery action.
* **selectedResourceIds**: string[]: Selected recovery resource Ids to be processed. If not provided, all qualified resources based on the source location(s) will be processed.
* **sourceLocations**: string[] (Required): Source locations from where resources to be failed-over.

## FaultDetails
### Properties
* **faultName**: string {minLength: 1, maxLength: 100} (Required): fault name
* **faultUrn**: string {minLength: 1} (Required): fault urn.
* **targetResourceId**: string (Required): ARMId of the target resource where fault will be applied. For non-NSG, same as ResourceId. For NSG, its the NSG resource and not the actual resource which is to be simulated for faulting.

## FaultProperties
### Properties
* **availableFaults**: [FaultDetails](#faultdetails)[] (ReadOnly): Available faults for this resource.
* **customFault**: [CustomFaultDetails](#customfaultdetails): Custom Fault Details selected by user
* **defaultFault**: [FaultDetails](#faultdetails) (ReadOnly): Default fault provided by the system.
* **overriddenDefaultFault**: [FaultDetails](#faultdetails): Override fault provided by the user.

## FetchRecoveryPointsRequest
### Properties
* **recoveryGroups**: [RecoveryGroupsInput](#recoverygroupsinput)[]: Selected recovery groups and their optional recovery point policy overrides.
* **recoveryPointPolicy**: [RecoveryPointPolicy](#recoverypointpolicy): The request-wide recovery point policy override.
* **recoveryResources**: [RecoveryResourcePolicySet](#recoveryresourcepolicyset)[]: Selected sets of recovery resources, each with an optional shared recovery point policy override.

## FetchRecoveryPointsResult
### Properties
* **recoveryPoints**: [RecoveryPointDetails](#recoverypointdetails)[]: Selections that correlate recovery resources with their selected recovery points.

## GoalAssignmentProperties
### Properties
* **errorDetails**: [ErrorDetail](#errordetail) (ReadOnly): Details of any errors encountered during the operation.
* **provisioningState**: 'Accepted' | 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'NeedsAttention' | 'Provisioning' | 'Updating' (ReadOnly): The provisioning state of the goal assignment.
* **regionalObjectives**: [RegionalObjectives](#regionalobjectives): Recovery objectives targeted for regional resiliency.
* **requireRegionalResiliency**: bool: Whether regional resiliency is required for this goal assignment.
* **requireZonalResiliency**: bool (Required): Whether zonal resiliency is required for this goal assignment.
* **serviceLevelResources**: [ServiceLevelResource](#servicelevelresource)[]: List of service level resources.

## GoalAssignmentPropertiesOfDrill
### Properties
* **goalAssignmentId**: string (ReadOnly): Goal assignment id.
* **identity**: [AssociatedIdentity](#associatedidentity) (Required): Identity to use for goal assignment operations.

## GoalResource
### Properties
* **id**: string (ReadOnly): Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}
* **name**: string {pattern: "^[a-zA-Z0-9-]{3,24}$"} (Required, ReadOnly): The name of the goal resource.
* **properties**: [GoalResourceProperties](#goalresourceproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: string (ReadOnly): The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"

## GoalResourceProperties
### Properties
* **provisioningState**: 'Accepted' | 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'NeedsAttention' | 'Provisioning' | 'Updating' (ReadOnly): The provisioning state of the goal resource.
* **regionalResiliency**: [ResiliencyProperties](#resiliencyproperties): The regional resiliency posture for the ARM resource, including participation, attestation, exclusion reason, and user confirmations.
* **resourceArmId**: string (Required): The fully qualified ARM resource ID represented by this goal resource.
* **zonalResiliency**: [ResiliencyProperties](#resiliencyproperties): The zonal resiliency posture for the ARM resource, including participation, attestation, exclusion reason, and user confirmations.

## GoalsData
### Properties
* **assignmentId**: string (Required): Arm id of the goal assignment.
* **regionalResiliency**: [UnifiedResilienceItemGoalRequirement](#unifiedresilienceitemgoalrequirement): Regional resiliency goal copied from the goal assignment.
* **zonalResiliency**: [UnifiedResilienceItemGoalRequirement](#unifiedresilienceitemgoalrequirement): Zonal resiliency goal copied from the goal assignment.

## HealthModelMonitoringProperties
### Properties
* **healthModelId**: string (Required): Full ARM Id of the Azure Health Model selected for Drill monitoring.
* **identity**: [AssociatedIdentity](#associatedidentity) (Required): Identity that the Drill uses to read the Azure Health Model. The Drill is granted Reader on the Health Model for this identity.

## IncludeOrUpdateResource
### Properties
* **faultProperties**: [FaultProperties](#faultproperties): Fault properties.
* **id**: string (Required): Id of the DrillResource to be included (NOT the ARM Id of the underlying resource).

## JobAdditionalDetail
### Properties
* **name**: string (Required): The name of the job detail.
* **value**: string (Required): The value of the job detail.

## JobErrorInfo
### Properties
* **additionalErrorDetails**: [JobErrorInfo](#joberrorinfo)[] (ReadOnly): Structured child errors that provide additional details about this error. Each child can contain further errors.
* **errorCode**: string (ReadOnly): A code representing the error.
* **errorMessage**: string (ReadOnly): A detailed message explaining the error.
* **recommendations**: string[] (ReadOnly): A list of recommendations to resolve the error.

## JobExtendedInfo
### Properties
* **additionalDetails**: [JobAdditionalDetail](#jobadditionaldetail)[] (ReadOnly): Additional job details as name-value pairs. The service can add new names without an API version change; clients should ignore unrecognized names.
* **dynamicErrorMessage**: string (ReadOnly): Non localized error message on job execution.
* **tasksList**: [JobTaskDetail](#jobtaskdetail)[] (ReadOnly): List of tasks associated with this job.

## JobRetryDetails
### Properties
* **duration**: string (ReadOnly): The time elapsed during the execution of this job.
* **endTime**: string (ReadOnly): The end time of the job execution.
* **errorDetails**: [JobErrorInfo](#joberrorinfo): Details of any errors that occurred during the execution of this job.
* **retryAttempt**: int (Required): The retry attempt number of the job.
* **startTime**: string (ReadOnly): The start time of the job execution.
* **status**: 'Cancelled' | 'Cancelling' | 'Completed' | 'CompletedWithWarnings' | 'Failed' | 'InProgress' | 'NotApplicable' | 'NotStarted' | 'Paused' | 'Pending' | 'Skipped' | string (ReadOnly): The current status of the job execution.
* **userComments**: [JobUserComment](#jobusercomment)[] (ReadOnly): User Comments.

## JobTaskDetail
### Properties
* **duration**: string (ReadOnly): The time elapsed during the execution of this job.
* **endTime**: string (ReadOnly): The end time of the job execution.
* **errorDetails**: [JobErrorInfo](#joberrorinfo): Details of any errors that occurred during the execution of this job.
* **linkedJobIds**: string[] (ReadOnly): Identifiers of linked jobs to this task.
* **retryDetails**: [JobRetryDetails](#jobretrydetails)[] (ReadOnly): Retry details of the task.
* **startTime**: string (ReadOnly): The start time of the job execution.
* **status**: 'Cancelled' | 'Cancelling' | 'Completed' | 'CompletedWithWarnings' | 'Failed' | 'InProgress' | 'NotApplicable' | 'NotStarted' | 'Paused' | 'Pending' | 'Skipped' | string (ReadOnly): The current status of the job execution.
* **subTasksList**: [JobTaskDetail](#jobtaskdetail)[] (ReadOnly): List of sub-tasks associated with this job.
* **taskId**: string (ReadOnly): Identifier of the task.
* **taskName**: string (ReadOnly): Friendly name of the task.
* **userComments**: [JobUserComment](#jobusercomment)[] (ReadOnly): User Comments.

## JobUserComment
### Properties
* **comments**: string (ReadOnly): User Comment
* **commentTime**: string (ReadOnly): The time of user comment.
* **commentType**: 'Description' | 'ResumeReason' | string (ReadOnly): The type of the user comment.

## LastRunProperties
### Properties
* **lastRunAttestation**: 'Failed' | 'Success' | string (ReadOnly): Attestation state of the last run of this Drill.
* **lastRunDuration**: string (ReadOnly): Timespan of the last run of this Drill.
* **lastRunRecoveryTimeActual**: string (ReadOnly): Actual recovery time of the last run of this Drill.
* **lastRunState**: 'Cancelled' | 'Cancelling' | 'Completed' | 'CompletedWithWarnings' | 'Failed' | 'InProgress' | 'NotApplicable' | 'NotStarted' | 'Paused' | 'Pending' | 'Skipped' | string (ReadOnly): Status of the last run of this Drill.
* **lastRunTime**: string (ReadOnly): Timestamp of the last run of this Drill.

## ListReportDownloadUrlRequest
### Properties
* **format**: 'Html' | string: Format of the report to download. Defaults to Html when not specified.

## ListReportDownloadUrlResponse
### Properties
* **downloadUrl**: string (ReadOnly): Short-lived, read-only URL to download the report.
* **expiryTimestamp**: string (ReadOnly): Timestamp at which the download URL expires.
* **format**: 'Html' | string (ReadOnly): Format of the report the download URL refers to.

## ManagedServiceIdentity
### Properties
* **principalId**: string {minLength: 36, maxLength: 36, pattern: "^[0-9a-fA-F]{8}-([0-9a-fA-F]{4}-){3}[0-9a-fA-F]{12}$"} (ReadOnly): The service principal ID of the system assigned identity. This property will only be provided for a system assigned identity.
* **tenantId**: string {minLength: 36, maxLength: 36, pattern: "^[0-9a-fA-F]{8}-([0-9a-fA-F]{4}-){3}[0-9a-fA-F]{12}$"} (ReadOnly): The tenant ID of the system assigned identity. This property will only be provided for a system assigned identity.
* **type**: 'None' | 'SystemAssigned' | 'SystemAssigned,UserAssigned' | 'UserAssigned' | string (Required): The type of managed identity assigned to this resource.
* **userAssignedIdentities**: [TypeSpec.Record](#typespecrecord): The identities assigned to this resource by the user.

## MarkAsCompleteRequest
### Properties
* **drillRunStage**: 'Failover' | 'FailoverReverse' | 'FaultInjection' | 'Reprotect' | 'ReprotectReverse' | string (Required): State of the Drill Run.

## MarkAsCompleteResponse
### Properties
* **supportedVerbsForStage**: [SupportedVerbsForStage](#supportedverbsforstage)[] (ReadOnly): Matrix of Actions supported on Operations.

## MonitoringPropertiesOfDrill
### Properties
* **dataCollectionEndpointId**: string (ReadOnly): Full ARM Id of the Data collection endpoint created by Resiliency service which will route data for service group and its resources.
* **identity**: [AssociatedIdentity](#associatedidentity): Identity to use for Drill monitoring operations.
* **logAnalyticsWorkspaceId**: string (ReadOnly): Full ARM Id of the Log analytics workspace created by Resiliency service where health data is collected.
* **rawMetricsDataCollectionRuleId**: string (ReadOnly): Full ARM Id of the Data collection rule created by Resiliency service which will route data for RAW health data for service group resources.
* **serviceGroupMetricsDataCollectionRuleId**: string (ReadOnly): Full ARM Id of the Data collection rule created by Resiliency service which will route data for Aggregate health data of service group.

## OperationQualificationDetails
### Properties
* **notQualifiedReasons**: string[]: Reasons for resource not qualified for the operation.
* **qualificationState**: 'Excluded' | 'NotQualified' | 'Qualified' | 'Unknown' | string (Required): Resource qualification state for the operation.
* **resourceFeasibilityReviews**: [ResourceFeasibilityReview](#resourcefeasibilityreview)[] {maxLength: 10}: Advisory resource feasibility reviews. Absent when no review was evaluated for this resource.

## ProtectedItemDetails
### Properties
* **containerResourceId**: string (ReadOnly): The Azure resource identifier of the container for a non-Azure-resource child.
* **location**: string (ReadOnly): The location of the protected resource.
* **protectedItemId**: string (ReadOnly): The Azure resource identifier of the protected item in the backup vault.
* **protectionState**: 'NotProtected' | 'Protected' | 'Unknown' | string (ReadOnly): The current backup protection state of the item.
* **recoveryLocations**: string[] {minLength: 0, maxLength: 1} (ReadOnly): The locations that support recovery of the protected item.
* **vaultResourceId**: string (ReadOnly): The Azure resource identifier of the backup vault protecting the item.

## RecommendCapacityRequest
### Properties
* **resourceIds**: string[] {maxLength: 50} (Required): Azure resource IDs to evaluate for resiliency. Pass an empty array to automatically discover and evaluate non-resilient resources in the service group. Maximum 50 resources per request.

## RecommendCapacityResourceResult
### Properties
* **capacityAssessment**: string: Human-readable assessment of this resource's resiliency posture. Contains actionable recommendations when available, or null when the AI advisor is unavailable.
* **category**: 'RegionUnsupported' | 'SkuCapacityConstrained' | 'SkuIneligible' | 'Unsupported' | 'ZrEligible' | string: Resiliency eligibility classification for this resource. See ResiliencyEligibilityCategory for possible values.
* **error**: string: Error message if the resource could not be evaluated (e.g., resource not found or access denied). Other fields may be empty when this is set.
* **links**: string[]: Links to relevant Azure documentation for configuring resiliency.
* **location**: string: Azure region where the resource is deployed (e.g., 'eastus', 'westeurope').
* **resourceId**: string (Required): Fully qualified ARM resource ID of the evaluated resource.
* **resourceType**: string: ARM resource type (e.g., 'Microsoft.Compute/virtualMachines', 'Microsoft.Storage/storageAccounts').
* **skuName**: string: Current SKU or pricing tier of the resource (e.g., 'Standard_D4s_v3', 'Standard_LRS').
* **steps**: string[]: Ordered list of actions to enable or improve resiliency for this resource.
* **suggestedRegions**: string[]: Alternative Azure regions that support resiliency for this resource type. Populated when the current region does not support the required redundancy.
* **suggestedSkus**: string[]: Alternative SKUs that support redundancy for this resource type in the current region. Populated when the current SKU is not eligible for resiliency.

## RecommendCapacityResult
### Properties
* **agentError**: string: Error message from the AI advisor, if the advisory enrichment failed. The deterministic assessment results are still available even when this field is set.
* **recommendations**: string[] (Required): High-level recommendations that apply across multiple resources (e.g., regional migration patterns, common SKU upgrades).
* **resourceCapacities**: [RecommendCapacityResourceResult](#recommendcapacityresourceresult)[] (Required): Individual resiliency assessment for each evaluated resource.

## Record
### Properties
### Additional Properties
* **Additional Properties Type**: string

## RecoveryActionRequest
### Properties
* **description**: string {maxLength: 100}: User-provided input for the action.

## RecoveryConfigProfileAssociation
### Properties
* **recoveryConfigProfileId**: string (Required): The Azure resource identifier of the plan-scoped recovery configuration profile.
* **workloadType**: 'AzureFileShare' | 'AzureVm' | 'OracleInAzureVm' | 'SapAseInAzureVm' | 'SapHanaInAzureVm' | 'SqlDatabaseInAzureVm' | string (Required): The workload type configured by the profile.

## RecoveryConfigProfileProperties
### Properties
* **attentionReasons**: string[] (ReadOnly): Structured reasons that the profile requires attention.
* **effectiveConfiguration**: [EffectiveConfiguration](#effectiveconfiguration) (ReadOnly): The effective profile configuration resolved at read time.
* **needsAttention**: bool (ReadOnly): Indicates whether the profile requires user attention.
* **provisioningState**: 'Accepted' | 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'NeedsAttention' | 'Provisioning' | 'Updating' (ReadOnly): The provisioning state of the recovery configuration profile.
* **recoveryPointPolicy**: [RecoveryPointPolicy](#recoverypointpolicy): Default recovery point selection.
* **targetScope**: [TargetScope](#targetscope) (Required): The subscription and location targeted by this profile.
* **workloadConfig**: [WorkloadConfig](#workloadconfig) (Required): The workload-specific recovery configuration.
* **workloadType**: 'AzureFileShare' | 'AzureVm' | 'OracleInAzureVm' | 'SapAseInAzureVm' | 'SapHanaInAzureVm' | 'SqlDatabaseInAzureVm' | string (ReadOnly): The workload type configured by this profile. This response-only value is populated by the service from workloadConfig.workloadType.

## RecoveryGroup
### Properties
* **id**: string (ReadOnly): Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}
* **name**: string {pattern: "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$"} (Required, ReadOnly): The unique name (GUID) of the recovery orchestration group.
* **properties**: [RecoveryGroupProperties](#recoverygroupproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: string (ReadOnly): The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"

## RecoveryGroupActionSettings
### Properties
* **actionDescription**: string (ReadOnly): User description of the action.
* **actionName**: string (ReadOnly): Name of the action.
* **actionSequence**: int (ReadOnly): Sequence number for the action.
* **actionTask**: 'None' | 'PostActionTask' | 'PreActionTask' | string (ReadOnly): The action task associated with this job resource.
* **recoveryGroupActionType**: 'CustomRunbook' | 'ManualAction' | string (ReadOnly): Type of the recovery group action.

## RecoveryGroupBaseAction
* **Discriminator**: type

### Base Properties
* **description**: string {maxLength: 100}: A description of the recovery orchestration group action, containing the instructions to be performed during this action.
* **name**: string {pattern: "^[a-zA-Z0-9-]{3,24}$"} (Required): The name of the recovery orchestration group action.
* **timeoutInMinutes**: int {minValue: 0, maxValue: 10000} (Required): The maximum amount of time, in minutes, allowed for the action to complete before it times out.

### RecoveryGroupCustomRunbookAction
#### Properties
* **actionResourceId**: string: The ARM Resource ID of the resource that includes the actionable script, such as a Runbook in an Automation Account.
* **associatedIdentity**: [AssociatedIdentity](#associatedidentity): The identity associated with actionResourceId for RBAC.
* **parameters**: [Record](#record): Key-value parameters for the operation.
* **type**: 'CustomRunbook' (Required): The type of the recovery orchestration group action.

### RecoveryGroupManualAction
#### Properties
* **type**: 'ManualAction' (Required): The type of the recovery orchestration group action.


## RecoveryGroupProperties
### Properties
* **description**: string {minLength: 5, maxLength: 50} (Required): A description of the recovery orchestration group.
* **groupUniqueId**: string {pattern: "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$"} (Required): A unique id for the recovery orchestration group, which is a GUID.
* **orderId**: int {minValue: 0, maxValue: 15} (Required): The order ID of the recovery orchestration group.
* **postActions**: [RecoveryGroupBaseAction](#recoverygroupbaseaction)[] {maxLength: 10}: Post-actions for the recovery orchestration group.
* **preActions**: [RecoveryGroupBaseAction](#recoverygroupbaseaction)[] {maxLength: 10}: Pre-actions for the recovery orchestration group.
* **resiliencyGroupProperties**: [RecoveryGroupResiliencyProperties](#recoverygroupresiliencyproperties): Resiliency-specific properties for the recovery orchestration group.

## RecoveryGroupResiliencyProperties
* **Discriminator**: resiliencyType

### Base Properties

### CyberResiliencyGroupProperties
#### Properties
* **recoveryConfigProfileAssociations**: [RecoveryConfigProfileAssociation](#recoveryconfigprofileassociation)[] {minLength: 0, maxLength: 1}: Recovery configuration profiles associated by workload type.
* **resiliencyType**: 'CyberResiliency' (Required): The resiliency type represented by these properties.

### InfrastructureResiliencyGroupProperties
#### Properties
* **resiliencyType**: 'InfrastructureResiliency' (Required): The resiliency type represented by these properties.


## RecoveryGroupsInput
### Properties
* **recoveryGroupId**: string {pattern: "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$"} (Required): The GUID identifying the recovery group within the recovery plan.
* **recoveryPointPolicy**: [RecoveryPointPolicy](#recoverypointpolicy): A request-only recovery point policy for the selected recovery group. An explicit resource recovery point selection takes precedence; this policy overrides operation and profile defaults. Restore and ValidateForRestore Exclude filters cannot specify a recovery group policy.

## RecoveryGroupsSetting
### Properties
* **additionalGroups**: [RecoveryGroup](#recoverygroup)[] {maxLength: 14}: Additional recovery orchestration group settings.
* **defaultGroup**: [RecoveryGroup](#recoverygroup) (Required): The default recovery orchestration group setting. Every recovery orchestration plan has a default recovery orchestration group.

## RecoveryJobProperties
### Properties
* **duration**: string (ReadOnly): The time elapsed during the execution of this job.
* **endTime**: string (ReadOnly): The end time of the job execution.
* **errorDetails**: [JobErrorInfo](#joberrorinfo): Details of any errors that occurred during the execution of this job.
* **executionConfigurations**: [ExecutionConfigurations](#executionconfigurations) (ReadOnly): Execution configurations for the job.
* **jobExtendedInfo**: [JobExtendedInfo](#jobextendedinfo): Additional information about the job.
* **jobType**: 'RecoveryPlan' (Required): Discriminator for the Job object hierarchy.
* **operation**: string (ReadOnly): The operation that this job is intended to perform.
* **provisioningState**: 'Accepted' | 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'NeedsAttention' | 'Provisioning' | 'Updating' (ReadOnly): The provisioning state of the recovery job.
* **resourceId**: string (ReadOnly): The resource for which this job was created. This is typically the resource that the job is intended to manage or operate on.
* **retryDetails**: [JobRetryDetails](#jobretrydetails)[]: Details of any retries that have been attempted for this job.
* **startTime**: string (ReadOnly): The start time of the job execution.
* **status**: 'Cancelled' | 'Cancelling' | 'Completed' | 'CompletedWithWarnings' | 'Failed' | 'InProgress' | 'NotApplicable' | 'NotStarted' | 'Paused' | 'Pending' | 'Skipped' | string (ReadOnly): The current status of the job execution.
* **triggeredBy**: 'System' | 'User' | string (ReadOnly): Indicates whether the job was triggered by the system or a user.
* **userComments**: [JobUserComment](#jobusercomment)[] (ReadOnly): User Comments.

## RecoveryJobResourceProperties
### Properties
* **duration**: string (ReadOnly): The time elapsed during the execution of this job.
* **endTime**: string (ReadOnly): The end time of the job execution.
* **errorDetails**: [JobErrorInfo](#joberrorinfo): Details of any errors that occurred during the execution of this job.
* **jobExtendedInfo**: [JobExtendedInfo](#jobextendedinfo): Additional information about the job.
* **jobId**: string (ReadOnly): Id of the Job under which this job-resource exists.
* **jobResourceType**: 'RecoveryPlan' (Required): Discriminator for the Job object hierarchy.
* **operation**: string (ReadOnly): The operation that this job is intended to perform.
* **protectionSolutionType**: 'AzureBackupDataProtection' | 'AzureBackupRecoveryServices' | 'AzureCosmosDB' | 'AzureNative' | 'AzureNetAppFiles' | 'AzureServiceBus' | 'AzureSiteRecovery' | 'AzureStorageAccount' | 'AzureTemplate' | 'CrossZoneVMRecovery' | 'CustomRunbook' | 'None' | string (ReadOnly): A setting that indicates the protection solution selected.
* **provisioningState**: 'Accepted' | 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'NeedsAttention' | 'Provisioning' | 'Updating' (ReadOnly): The provisioning state of the recovery job resource.
* **recoveryGroupActionSettings**: [RecoveryGroupActionSettings](#recoverygroupactionsettings) (ReadOnly): The recovery action settings.
* **recoveryGroupId**: string (ReadOnly): The unique identifier of the recovery orchestration group that contains the resource.
* **resourceId**: string (ReadOnly): The resource for which this job was created. This is typically the resource that the job is intended to manage or operate on.
* **retryDetails**: [JobRetryDetails](#jobretrydetails)[]: Details of any retries that have been attempted for this job.
* **startTime**: string (ReadOnly): The start time of the job execution.
* **status**: 'Cancelled' | 'Cancelling' | 'Completed' | 'CompletedWithWarnings' | 'Failed' | 'InProgress' | 'NotApplicable' | 'NotStarted' | 'Paused' | 'Pending' | 'Skipped' | string (ReadOnly): The current status of the job execution.
* **taskId**: string (ReadOnly): Id of the job-task to which this job resource is associated.
* **taskName**: string (ReadOnly): Friendly name of the job-task to which this job resource is associated.
* **userComments**: [JobUserComment](#jobusercomment)[] (ReadOnly): User Comments.

## RecoveryPlanActionBaseResponse
### Properties
* **jobId**: string (Required): JobId of the job triggered for Recovery Orchestration Plan.

## RecoveryPlanFailoverOperationStatus
### Properties
* **errorDetails**: [ErrorDetail](#errordetail) (ReadOnly): Error details for the most recent execution of the recovery orchestration plan.
* **lastExecutedAt**: string (ReadOnly): The most recent execution time of the recovery orchestration plan in UTC.
* **operationStatus**: 'Canceled' | 'CompletedWithWarning' | 'Failed' | 'InProgress' | 'NotStarted' | 'Succeeded' | 'ValidationFailed' | 'ValidationInProgress' | string (ReadOnly): The status of the most recent execution of the recovery orchestration plan.
* **recoveryTimeActual**: string (ReadOnly): The actual recovery time of the most recent recovery orchestration plan.

## RecoveryPlanOperationStatus
### Properties
* **errorDetails**: [ErrorDetail](#errordetail) (ReadOnly): Error details for the most recent execution of the recovery orchestration plan.
* **lastExecutedAt**: string (ReadOnly): The most recent execution time of the recovery orchestration plan in UTC.
* **operationStatus**: 'Canceled' | 'CompletedWithWarning' | 'Failed' | 'InProgress' | 'NotStarted' | 'Succeeded' | 'ValidationFailed' | 'ValidationInProgress' | string (ReadOnly): The status of the most recent execution of the recovery orchestration plan.

## RecoveryPlanProperties
### Properties
* **errorDetails**: [ErrorDetail](#errordetail) (ReadOnly): Error details associated with the resource.
* **latestFailoverStatus**: [RecoveryPlanFailoverOperationStatus](#recoveryplanfailoveroperationstatus) (ReadOnly): The status of the most recent failover operation executed.
* **latestValidationStatus**: [RecoveryPlanOperationStatus](#recoveryplanoperationstatus) (ReadOnly): The status of the most recent validation performed.
* **planDescription**: string {minLength: 5, maxLength: 50} (Required): A description of the recovery orchestration plan.
* **planState**: 'Ready' | 'UnderEdit' | 'Warning' | string (ReadOnly): The current state of the recovery orchestration plan.
* **planType**: 'CyberRecovery' | 'Regional' | 'Zonal' | string (Required, WriteOnly): The type of the recovery orchestration plan, which can be set during creation but cannot be changed afterward.
* **provisioningState**: 'Accepted' | 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'NeedsAttention' | 'Provisioning' | 'Updating' (ReadOnly): The provisioning state of the recovery orchestration plan.
* **recoveryGroupsSetting**: [RecoveryGroupsSetting](#recoverygroupssetting) (Required): Settings for the recovery orchestration groups associated with the recovery orchestration plan.
* **resiliencyPlanProperties**: [RecoveryPlanResiliencyProperties](#recoveryplanresiliencyproperties): Resiliency-specific properties for the recovery plan.

## RecoveryPlanPropertiesOfDrill
### Properties
* **identity**: [AssociatedIdentity](#associatedidentity) (Required): Identity to use for RecoveryPlan operations.
* **recoveryPlanId**: string (ReadOnly): Recovery Orchestration plan associated with this Drill.
* **recoveryPlanResourceExcludedCount**: int (ReadOnly): Excluded resource count in RecoveryPlan.

## RecoveryPlanResiliencyProperties
* **Discriminator**: resiliencyType

### Base Properties

### CyberResiliencyPlanProperties
#### Properties
* **latestRestoreReadinessStatus**: [CyberRecoveryRestoreReadinessStatus](#cyberrecoveryrestorereadinessstatus) (ReadOnly): The status of the most recent restore readiness check of the recovery plan.
* **resiliencyType**: 'CyberResiliency' (Required): The resiliency type represented by these properties.
* **targetEnvironment**: [TargetEnvironment](#targetenvironment) (Required): The required subscriptions and locations where recovery is targeted.

### InfrastructureResiliencyPlanProperties
#### Properties
* **resiliencyType**: 'InfrastructureResiliency' (Required): The resiliency type represented by these properties.


## RecoveryPlanRestoreContent
### Properties
* **recoveryPointPolicy**: [RecoveryPointPolicy](#recoverypointpolicy): The operation-wide recovery point policy. An explicit resource recoveryPointId or pointInTime takes precedence, followed by a recovery group policy, this operation policy, the associated profile policy, and finally Latest. All overrides are transient and do not modify saved profiles.
* **resourceFilter**: [RestoreResourceFilter](#restoreresourcefilter): An optional filter over the recovery plan's included resource catalog. Omission selects all included resources.

## RecoveryPointDetails
### Properties
* **backupType**: 'FullDifferential' | 'FullDifferentialAndLog' | 'Snapshot' | 'SnapshotAndLog' | string: The backup mechanism of the selected recovery point for database workloads.
* **recoveryGroupId**: string {pattern: "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$"}: The GUID of the recovery group that contains the recovery resource.
* **recoveryPointId**: string: The identifier of the selected backup service recovery point. This is a numeric (long) value represented as a string.
* **recoveryPointTime**: string: The UTC time at which the selected recovery point was created.
* **recoveryPointType**: 'AppConsistent' | 'CrashConsistent' | 'FileSystemConsistent' | string: The consistency of the selected recovery point for virtual machine and Azure Files workloads.
* **recoveryResourceId**: string {pattern: "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$"}: The GUID identifying the recovery resource within the recovery plan.
* **threatStatus**: string: The optional threat status reported by the backup service.

## RecoveryPointPolicy
### Properties
* **backupType**: ('FullDifferential' | 'FullDifferentialAndLog' | 'Snapshot' | 'SnapshotAndLog' | string)[] {minLength: 1} (Required): The explicit, non-empty list of unique backup mechanisms to consider. Random selection cannot include a backup type that contains log backups, even when other mechanisms are also selected.
* **endTime**: string: The inclusive upper time bound. Required with startTime for Random selection when lookbackDuration is omitted; optional for Latest selection. Mutually exclusive with lookbackDuration.
* **lookbackDuration**: string: A positive, fixed ISO 8601 duration for relative Random selection, such as P10D or PT12H. Only days, hours, minutes, and seconds are supported; calendar-dependent months and years are not supported. Mutually exclusive with startTime and endTime. The service resolves the duration to absolute bounds at execution time without modifying the saved profile.
* **recoveryPointHealthStatus**: 'All' | 'HealthyAndUnknown' | 'HealthyOnly' | string: The health filter for discrete recovery points. Omission means All. Log and point-in-time recovery candidates are not health-filtered.
* **startTime**: string: The inclusive lower time bound. Required with endTime for Random selection when lookbackDuration is omitted; optional for Latest selection. Mutually exclusive with lookbackDuration.
* **type**: 'Latest' | 'Random' | string (Required): The recovery point selection policy type.

## RecoveryResource
### Properties
* **id**: string (ReadOnly): Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}
* **name**: string {pattern: "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$"} (Required, ReadOnly): The unique name (Guid) of the recovery resource
* **properties**: [RecoveryResourceProperties](#recoveryresourceproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: string (ReadOnly): The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"

## RecoveryResourcePolicySet
### Properties
* **recoveryPointPolicy**: [RecoveryPointPolicy](#recoverypointpolicy): The recovery point policy override shared by the recovery resources in this set.
* **recoveryResourceIds**: (string {pattern: "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$"})[] (Required): GUIDs identifying recovery resources within the recovery plan.

## RecoveryResourceProperties
### Properties
* **associatedIdentity**: [AssociatedIdentity](#associatedidentity): Identity details associated to the resource, which will be used for performing any operations on it
* **attentionReasons**: string[] (ReadOnly): Reason for the resource to be in need of attention
* **errorDetails**: [ErrorDetail](#errordetail) (ReadOnly): Error details associated with the resource.
* **inclusionDisabledReasons**: ('NotRecoverableInTargetLocations' | 'ResourceActiveActiveProtection' | 'ResourceHighlyAvailable' | string)[] (ReadOnly): Reasons why inclusion of the resource in a recovery plan is disabled.
* **inclusionState**: 'Excluded' | 'Included' | string: A state that indicates the resource status with respect to the recovery orchestration plan.
* **needsAttention**: bool (ReadOnly): Indicating if resource needs user attention and action, details will be found in attentionReasons
* **protectionStatus**: 'HighlyAvailable' | 'NotProtected' | 'Protected' | 'Unknown' | string (ReadOnly): A status that indicates the protection status of a resource with an Azure solution for regional or zonal recovery.
* **provisioningState**: 'Accepted' | 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'NeedsAttention' | 'Provisioning' | 'Updating' (ReadOnly): Provisioning state
* **recoveryGroupId**: string {pattern: "[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$"}: The recovery orchestration group id associated with the recovery resources.
* **recoveryResourceUniqueId**: string {pattern: "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$"} (Required): A unique id for the recovery resource, which is a GUID.
* **resiliencyResourceProperties**: [RecoveryResourceResiliencyProperties](#recoveryresourceresiliencyproperties): Resiliency-specific properties for the recovery resource.
* **resourceId**: string (ReadOnly): Resource ID of the Azure resource associated with the recovery orchestration plan and linked to the recovery resource.
* **resourceLocation**: string (ReadOnly): Original location of the Azure resource associated with the recovery orchestration plan and linked to the recovery resource.
* **resourcePhysicalZones**: string[] (ReadOnly): Physical zones of the Azure resource associated with the recovery orchestration plan and linked to the recovery resource.
* **resourceProtectionSolutions**: [ResourceProtectionSolutionSettings](#resourceprotectionsolutionsettings)[] (ReadOnly): A list of ResourceProtectionSolutions with which the recovery orchestration resource is protected.
* **selectedProtectionSolutionSetting**: [ResourceBaseProtectionSolutionSetting](#resourcebaseprotectionsolutionsetting): Resource protection solution settings of the protection solutions recovery orchestration resource is protected with.
* **selectedProtectionSolutionType**: 'AzureBackupDataProtection' | 'AzureBackupRecoveryServices' | 'AzureCosmosDB' | 'AzureNative' | 'AzureNetAppFiles' | 'AzureServiceBus' | 'AzureSiteRecovery' | 'AzureStorageAccount' | 'AzureTemplate' | 'CrossZoneVMRecovery' | 'CustomRunbook' | 'None' | string: A setting that indicates the protection solution selected.

## RecoveryResourceQualification
### Properties
* **operationQualificationDetails**: [OperationQualificationDetails](#operationqualificationdetails) (Required): Details of qualification for the operation.
* **recoveryResource**: [RecoveryResource](#recoveryresource) (Required): Recovery orchestration resource.

## RecoveryResourceResiliencyProperties
* **Discriminator**: resiliencyType

### Base Properties

### CyberResiliencyResourceProperties
#### Properties
* **inclusionEligibility**: 'CanBeIncluded' | 'CannotBeIncluded' | 'Unsupported' | string (ReadOnly): The resource's eligibility for inclusion for the configured targets.
* **membershipThroughServiceGroupMembers**: string[] (ReadOnly): The service group member identifiers through which this resource was discovered.
* **protectedItemDetails**: [ProtectedItemDetails](#protecteditemdetails)[] {minLength: 0, maxLength: 5} (ReadOnly): The backup protection details for the protected items associated with this resource.
* **recoveryConfigProfileId**: string: The Azure resource identifier of the per-resource recovery configuration profile override.
* **resiliencyType**: 'CyberResiliency' (Required): The resiliency type represented by these properties.
* **workloadType**: 'AzureFileShare' | 'AzureVm' | 'OracleInAzureVm' | 'SapAseInAzureVm' | 'SapHanaInAzureVm' | 'SqlDatabaseInAzureVm' | string (ReadOnly): The workload type of the Azure resource linked to the recovery resource.

### InfrastructureResiliencyResourceProperties
#### Properties
* **resiliencyType**: 'InfrastructureResiliency' (Required): The resiliency type represented by these properties.


## RecoveryResourcesInput
### Properties
* **pointInTime**: string: An optional UTC timestamp for point-in-time recovery of the selected resource. Mutually exclusive with recoveryPointId and not allowed in Exclude filters. The service validates that the resource supports point-in-time recovery and that the timestamp is recoverable.
* **recoveryPointId**: string {minLength: 1}: An optional recovery point name or full recovery point Azure resource ID. The service verifies ownership against the selected resource's backup protected items. Mutually exclusive with pointInTime and not allowed in Exclude filters.
* **recoveryResourceId**: string {pattern: "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$"} (Required): The GUID identifying the recovery resource within the selected recovery plan. This is not an Azure resource ID or a backup protected item ID.

## RefreshGoalResourcesResponse
### Properties
* **lastRefreshTime**: string: Time when the refresh operation was last performed.
* **resourceCount**: int: Total count of resources under the goal assignment after refresh.

## RegionalObjectives
### Properties
* **targetRecoveryPointObjective**: 'PT15M' | 'PT1H' | 'PT24H' | 'PT4H' | string (Required): Target regional recovery point objective. eg, PT15M for 15 minutes.
* **targetRecoveryTimeObjective**: 'PT15M' | 'PT1H' | 'PT24H' | 'PT4H' | string (Required): Target regional recovery time objective. eg, PT1H for 1 hour.

## ReportStageStatus
### Properties
* **drillRunStage**: 'Failover' | 'FailoverReverse' | 'FaultInjection' | 'Reprotect' | 'ReprotectReverse' | string (Required): Name of the Drill Run stage this status applies to.
* **generationStatus**: 'Failed' | 'InProgress' | 'NotStarted' | 'Succeeded' | string (ReadOnly): Report generation status for this stage.
* **lastAttemptTimestamp**: string (ReadOnly): Timestamp of the last report generation attempt for this stage.
* **lastError**: [ErrorDetails](#errordetails) (ReadOnly): Error from the last failed report generation attempt for this stage.

## ReprotectRequest
### Properties
* **reprotectRequestProperties**: [ReprotectRequestProperties](#reprotectrequestproperties): Additional properties for Reprotect.

## ReprotectRequestProperties
### Properties
* **selectedResourceIds**: string[]: Selected recovery resource Ids to be processed. If not provided, all qualified resources will be processed.

## ResiliencyProperties
### Properties
* **attestationStatus**: 'ManuallyAttested' | 'NotAttested' | string: Indicates whether the ARM resource's resiliency posture is manually attested.
* **exclusionReason**: 'FailedOverResource' | 'UnsupportedResource' | 'UserSelectedExclusion' | string (ReadOnly): The reason the ARM resource is excluded from resiliency goals.
* **goalParticipation**: 'Excluded' | 'Included' | string: Indicates whether the ARM resource is excluded from resiliency recommendations.
* **userConfirmation**: [UserConfirmationItem](#userconfirmationitem)[]: User confirmations for resiliency solutions recommended for the ARM resource.

## ResourceBaseProtectionSolutionSetting
* **Discriminator**: protectionSolutionType

### Base Properties

### ResourceCosmosDBProtectionSetting
#### Properties
* **protectionSolutionType**: 'AzureCosmosDB' (Required): A setting that indicates Azure Cosmos DB protection.

### ResourceNativeProtectionSolutionSetting
#### Properties
* **protectionSolutionType**: 'AzureNative' (Required): A setting that indicates the resource protected with which recovery solution.

### ResourceNetAppFilesProtectionSetting
#### Properties
* **protectionSolutionType**: 'AzureNetAppFiles' (Required): A setting that indicates Azure NetApp Files protection.

### ResourceServiceBusProtectionSetting
#### Properties
* **protectionSolutionType**: 'AzureServiceBus' (Required): A setting that indicates Azure Service Bus protection.

### ResourceSiteRecoveryProtectionSetting
#### Properties
* **protectionSolutionType**: 'AzureSiteRecovery' (Required): A setting that indicates the resource protected with which recovery solution.
* **reprotectParams**: [ResourceSiteRecoveryReprotectParams](#resourcesiterecoveryreprotectparams): Reprotect params for azure site recovery solution.
* **testFailoverCleanupParams**: [ResourceSiteRecoveryTestFailoverCleanupParams](#resourcesiterecoverytestfailovercleanupparams): Test failover params for azure site recovery solution.
* **testFailoverParams**: [ResourceSiteRecoveryTestFailoverParams](#resourcesiterecoverytestfailoverparams): Test failover params for azure site recovery solution.

### ResourceStorageAccountProtectionSetting
#### Properties
* **protectionSolutionType**: 'AzureStorageAccount' (Required): A setting that indicates Azure Storage account protection.

### ResourceAzureTemplateProtectionSetting
#### Properties
* **deploymentLocation**: string: The location used to store deployment metadata. Required when deploymentScope is a subscription.
* **deploymentScope**: string (Required): The Azure Resource Manager scope at which the recovery template is deployed. Must be the
subscription containing the protected resource, or a resource group within it; deployments
above subscription scope are not supported.
* **protectionSolutionType**: 'AzureTemplate' (Required): A setting that indicates Azure Resource Manager template-based recovery.
* **templateSpecVersionId**: string (Required): The Azure resource ID of the Template Spec version to deploy.

### ResourceCrossZoneVmRecoveryProtectionSetting
#### Properties
* **capacityReservationGroupId**: string: ARM resource ID of the Capacity Reservation Group (in the same subscription as the VM) to use when moving the VM to the target zone.
* **protectionSolutionType**: 'CrossZoneVMRecovery' (Required): A setting that indicates the resource protected with which recovery solution.
* **targetZone**: string: Customer-requested logical target availability zone for zonal failover (a positive availability-zone id, e.g. "1", "2", "3"; additional zones are accepted where the region exposes them). Always optional; when omitted the service selects a healthy zone. Immutable per failover.

### ResourceCustomProtectionSetting
#### Properties
* **failoverAction**: [ResourceCustomProtectionAction](#resourcecustomprotectionaction): The Azure resource ID hosting the failover automation script.
* **failoverCommitAction**: [ResourceCustomProtectionAction](#resourcecustomprotectionaction): The Azure resource ID hosting the failover commit automation script.
* **protectionSolutionType**: 'CustomRunbook' (Required): A setting that indicates the resource protected with which recovery solution.
* **reprotectAction**: [ResourceCustomProtectionAction](#resourcecustomprotectionaction): The Azure resource ID hosting the reprotect automation script.
* **testFailoverAction**: [ResourceCustomProtectionAction](#resourcecustomprotectionaction): The Azure resource ID hosting the test failover automation script.
* **testFailoverCleanupAction**: [ResourceCustomProtectionAction](#resourcecustomprotectionaction): The Azure resource ID hosting the test failover cleanup automation script.


## ResourceCustomProtectionAction
### Properties
* **resourceId**: string (Required): The Azure resource ID hosting the custom action automation script.

## ResourceFeasibilityReview
### Properties
* **currentTargetSku**: [SkuDetails](#skudetails): The SKU the resource is currently configured to recover into, enriched for comparison against the recommendations. Absent when it could not be resolved, and always absent on `Passed` and `NotApplicable` reviews.
* **feasibilityType**: 'SkuCapacity' | string (Required): The resource feasibility review type.
* **recommendedTargetSkus**: [SkuDetails](#skudetails)[] {maxLength: 5}: Alternative SKUs surfaced for this review. Absent or empty means a `Flagged` review has no alternatives, an `Unavailable` review has no applicable recommendations to surface, or the review has a minimal `Passed` / `NotApplicable` outcome. Callers should treat an absent array and an empty array identically.
* **resourceType**: string {pattern: "^[a-zA-Z0-9]+\.[a-zA-Z0-9]+(/[a-zA-Z0-9]+)+$"} (Required): Fully qualified ARM resource type evaluated, e.g. `Microsoft.Compute/virtualMachines`.
* **status**: 'Flagged' | 'NotApplicable' | 'Passed' | 'Unavailable' | string (Required): Outcome of this feasibility review.

## ResourceLists
### Properties
* **excludeResources**: string[]: Excluded resource
* **includeResources**: [IncludeOrUpdateResource](#includeorupdateresource)[]: Include resource
* **updateResources**: [IncludeOrUpdateResource](#includeorupdateresource)[]: Update resource

## ResourceProtectionSolutionSettings
### Properties
* **activeLocation**: string (ReadOnly): Active location of the Azure resource associated with the recovery orchestration plan and linked to the recovery resource.
* **activeLocations**: string[] (ReadOnly): Active locations of the Azure resource associated with the recovery orchestration plan and linked to the recovery resource.
* **activePhysicalZones**: string[] (ReadOnly): Active Resource location and physical zones of Azure Resource.
* **failoverState**: 'FailedOver' | 'FailedOverCommitPending' | 'FailedOverReprotectPending' | 'None' | string (ReadOnly): Failover state of the recovery orchestration resource.
* **isAutoFailover**: bool (Required, ReadOnly): Is AutoFailover configured for the resource replication.
* **primaryResource**: string (ReadOnly): Primary resource which is getting replicated.
* **protectionSolutionType**: 'AzureBackupDataProtection' | 'AzureBackupRecoveryServices' | 'AzureCosmosDB' | 'AzureNative' | 'AzureNetAppFiles' | 'AzureServiceBus' | 'AzureSiteRecovery' | 'AzureStorageAccount' | 'AzureTemplate' | 'CrossZoneVMRecovery' | 'CustomRunbook' | 'None' | string (ReadOnly): A setting that indicates the resource protected with which recovery solution.
* **protectionStatus**: 'HighlyAvailable' | 'NotProtected' | 'Protected' | 'Unknown' | string (ReadOnly): A status that indicates the protection status of a resource with an Azure solution for regional or zonal recovery.
* **recoveryLocations**: string[] (ReadOnly): List of recovery locations of the Azure resource associated with the recovery orchestration plan and linked to the recovery resource.
* **replicaResources**: string[] (ReadOnly): List of Replica resources to which replication is happening.
* **replicationMode**: 'ActiveActive' | 'ActivePassive' | 'None' | string: Replication mode configured for the protected resource.
* **replicationRole**: 'Primary' | 'Replica' | 'Unknown' | string (ReadOnly): Specifies the role of the resource in the replication process.
* **resourceId**: string (ReadOnly): Resource ID of the Azure resource associated with the recovery orchestration plan and linked to the recovery resource.
* **testFailoverState**: 'None' | 'TestFailoverCleanupPending' | string (ReadOnly): TestFailover state of the recovery orchestration resource.

## ResourceQualificationDetails
### Properties
* **drillQualificationState**: 'Excluded' | 'NotQualified' | 'Qualified' | 'Unknown' | string (Required, ReadOnly): Resource qualification state for the operation.
* **drillsNotQualifiedReasons**: ('ResourceLocationNotMatchingWithSourceLocation' | 'ResourceNotIncludedInDrill' | 'ResourceNotIncludedInRecoveryPlan' | 'ResourceZoneNotMatchingWithSourceZone' | string)[] (ReadOnly): Reasons for resource not qualified for the drills operation.
* **recoveryNotQualifiedReasons**: string[] (ReadOnly): Reasons for resource not qualified for the recovery operation.
* **recoveryQualificationState**: 'Excluded' | 'NotQualified' | 'Qualified' | 'Unknown' | string (Required, ReadOnly): Resource qualification state for the operation.

## ResourceSiteRecoveryReprotectParams
### Properties
* **diskReprotectInputDetails**: [DiskReprotectInputDetails](#diskreprotectinputdetails)[]: Disk Reprotect Input Details

## ResourceSiteRecoveryTestFailoverCleanupParams
### Properties
* **comments**: string: Comments for testfailover cleanup

## ResourceSiteRecoveryTestFailoverParams
### Properties
* **networkResourceId**: string: The Azure network resource is which will be used for test failover virtual machine.

## RestoreResourceFilter
### Properties
* **filterType**: 'Exclude' | 'Include' | string (Required): Whether matching resources are included in or excluded from the request.
* **recoveryGroups**: [RecoveryGroupsInput](#recoverygroupsinput)[]: Recovery group selectors and optional request-only recovery point policy overrides. Duplicate recoveryGroupId values are not allowed.
* **recoveryResources**: [RecoveryResourcesInput](#recoveryresourcesinput)[]: Recovery resource GUID selectors with optional per-resource recovery point IDs or point-in-time selections. Duplicate recoveryResourceId values are not allowed.
* **workloadTypes**: ('AzureFileShare' | 'AzureVm' | 'OracleInAzureVm' | 'SapAseInAzureVm' | 'SapHanaInAzureVm' | 'SqlDatabaseInAzureVm' | string)[]: Workload selectors combined with the recovery resource and recovery group selectors by union.

## ServiceLevelResource
### Properties
* **serviceLevelIndicatorResourceId**: string (Required): The ARM resource ID of the service-level indicator resource.

## SkuDetails
### Properties
* **currency**: string: ISO 4217 currency code for `monthlyPrice`.
* **monthlyPrice**: int: Estimated monthly price. Absent when pricing is unavailable.
* **offeringId**: string: Identifier of the Azure offering used to estimate `monthlyPrice`.
* **ram**: int: Memory in GiB for the SKU. Absent when SKU specifications are unavailable.
* **sku**: string (Required): The Azure SKU name.
* **vCpu**: int: Number of virtual CPUs for the SKU. Absent when SKU specifications are unavailable.

## SliAttentionStatus
### Properties
* **drillRbacOnDestinationAmw**: 'NotSet' | 'Set' | string (ReadOnly): Rolled-up RBAC state: NotSet if the Drill identity is missing Monitoring Reader on any of the SLI's destination Azure Monitor Workspaces.
* **exists**: 'Exists' | 'NotExists' | string (ReadOnly): Whether the selected SLI still exists.
* **rbacNeededOnDestinationAmws**: string[] (ReadOnly): The destination Azure Monitor Workspaces that are still missing the Monitoring Reader grant for the Drill identity.
* **sliId**: string (Required): Full ARM Id of the SLI this status refers to.
* **type**: 'Availability' | 'Latency' | string (Required): User-declared category of the SLI.
* **typeMatch**: 'Matched' | 'Mismatched' | string (ReadOnly): Whether the user-declared SLI type matches the SLI's actual category.

## SliMonitoringProperties
### Properties
* **identity**: [AssociatedIdentity](#associatedidentity) (Required): Identity that the Drill uses to read evaluated SLI results from each SLI's destination Azure Monitor Workspace. The Drill is granted Monitoring Reader on every destination AMW of every selected SLI for this identity.
* **slis**: [SliSelection](#sliselection)[] {minLength: 1, maxLength: 2} (Required): The SLIs selected for Drill monitoring. Maximum of two entries: at most one Availability and one Latency. Duplicate types or duplicate SLI Ids are rejected.

## SliSelection
### Properties
* **sliId**: string (Required): Full ARM Id of the SLI.
* **type**: 'Availability' | 'Latency' | string (Required): User-declared category of the SLI. Must be unique across the selected SLIs.

## SupportedVerbsForStage
### Properties
* **drillRunStage**: 'Failover' | 'FailoverReverse' | 'FaultInjection' | 'Reprotect' | 'ReprotectReverse' | string (Required): Name of stage.
* **supportedVerbs**: ('Cancel' | 'MarkAsComplete' | 'Retry' | 'Start' | string)[] (Required): Supported Verbs for stage.

## SystemData
### Properties
* **createdAt**: string: The timestamp of resource creation (UTC).
* **createdBy**: string: The identity that created the resource.
* **createdByType**: 'Application' | 'Key' | 'ManagedIdentity' | 'User' | string: The type of identity that created the resource.
* **lastModifiedAt**: string: The timestamp of resource last modification (UTC)
* **lastModifiedBy**: string: The identity that last modified the resource.
* **lastModifiedByType**: 'Application' | 'Key' | 'ManagedIdentity' | 'User' | string: The type of identity that last modified the resource.

## SystemMetadata
### Properties
* **initialConfig**: 'Complete' | 'Pending' | string (Required): Indicates if the Initial system configuration of the Drill is complete or not.
* **resourceTypeCategories**: ('AzureSiteRecoveryVMsPresent' | string)[] (ReadOnly): An indication whether a intrested resource type is present in drill resource.

## TargetEnvironment
### Properties
* **targetLocations**: string[] {minLength: 1, maxLength: 1} (Required): The Azure locations available as recovery targets.
* **targetSubscriptionIds**: (string {minLength: 36, maxLength: 36, pattern: "^[0-9a-fA-F]{8}-([0-9a-fA-F]{4}-){3}[0-9a-fA-F]{12}$"})[] {minLength: 1, maxLength: 1} (Required): The subscription identifiers available as recovery targets.

## TargetResourceSpec
### Properties
* **armResourceType**: string (Required): The full Azure resource type of the target. Supported types include Microsoft.Resources/resourceGroups, Microsoft.Compute/virtualMachines, Microsoft.Network/virtualNetworks, Microsoft.Network/virtualNetworks/subnets, Microsoft.Storage/storageAccounts, Microsoft.Compute/diskEncryptionSets, Microsoft.KeyVault/vaults, and Microsoft.Network/networkSecurityGroups. The service validates supported target resource types.
* **dependsOn**: string[]: The target resources that this target depends on.
* **provisioningMode**: 'Existing' | string: How the target resource is provisioned.
* **resourceId**: string: The Azure resource identifier of the existing target. Required when provisioningMode is Existing.

## TargetScope
### Properties
* **location**: string (Required): The target Azure location.
* **subscriptionId**: string {minLength: 36, maxLength: 36, pattern: "^[0-9a-fA-F]{8}-([0-9a-fA-F]{4}-){3}[0-9a-fA-F]{12}$"} (Required): The target Azure subscription identifier.

## TestFailoverCleanupRequest
### Properties
* **comments**: string {maxLength: 1024}: Comments for test failover cleanup.

## TypeSpec.Record
### Properties
### Additional Properties
* **Additional Properties Type**: [UserAssignedIdentity](#userassignedidentity) | null

## UnifiedResilienceItemBillingInfo
### Properties
* **errorDetails**: [ErrorDetail](#errordetail) (ReadOnly): Details of any errors encountered while resolving the billing information.
* **usagePlanArmId**: string: Arm id of the usage plan applied to the service group.
* **usagePlanEnrollmentArmId**: string: Arm id of the usage plan enrollment that links the usage plan to the service group.
* **usagePlanEnrollmentCreatedOn**: string: The date and time when the usage plan enrollment was created.
* **usagePlanEnrollmentLastUpdatedOn**: string: The date and time when the usage plan enrollment was last updated.

## UnifiedResilienceItemGoalRequirement
### Properties
* **required**: bool (Required): Whether the goal is required for the service group.

## UnifiedResilienceItemProperties
### Properties
* **billingInfo**: [UnifiedResilienceItemBillingInfo](#unifiedresilienceitembillinginfo): Usage plan and enrollment billing information for the service group.
* **goals**: [GoalsData](#goalsdata) (Required): Computed and copied data of resilience goals.
* **lastModifiedTime**: string (Required): Last modified time of the unified resilience item.
* **provisioningState**: 'Accepted' | 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'NeedsAttention' | 'Provisioning' | 'Updating' (ReadOnly): Provisioning state
* **resiliencyPosture**: [UnifiedResilienceItemResiliencyPosture](#unifiedresilienceitemresiliencyposture) (Required): Resiliency posture computed for the service group.

## UnifiedResilienceItemRegionalResiliencyPosture
### Properties
* **enabledResourceCount**: int: Count of resources that have regional resiliency enabled.
* **estimatedRecoveryPointObjective**: 'PT15M' | 'PT1H' | 'PT24H' | 'PT4H' | string: The estimated recovery point objective computed for the service group, expressed as an ISO 8601 duration.
* **evaluationDateTime**: string: The date and time when the regional resiliency posture was last evaluated.
* **notEnabledResourceCount**: int: Count of resources that do not have regional resiliency enabled.
* **notEvaluatedResourceCount**: int: Count of resources that have not been evaluated for regional resiliency.
* **userConfirmationNeededCount**: int: Count of resources that require user confirmation for regional resiliency.

## UnifiedResilienceItemResiliencyPosture
### Properties
* **regionalResiliency**: [UnifiedResilienceItemRegionalResiliencyPosture](#unifiedresilienceitemregionalresiliencyposture): The regional resiliency section of the resiliency posture.
* **zonalResiliency**: [UnifiedResilienceItemZonalResiliencyPosture](#unifiedresilienceitemzonalresiliencyposture) (Required): The zonal resiliency section of the resiliency posture.

## UnifiedResilienceItemZonalResiliencyPosture
### Properties
* **enabledResourceCount**: int: Count of resources that have zonal resiliency enabled.
* **evaluationDateTime**: string: The date and time when the zonal resiliency posture was last evaluated.
* **notEnabledResourceCount**: int: Count of resources that do not have zonal resiliency enabled.
* **notEvaluatedResourceCount**: int: Count of resources that have not been evaluated for zonal resiliency.
* **userConfirmationNeededCount**: int: Count of resources that require user confirmation for zonal resiliency.

## UpdateGoalResourceRequest
### Properties
* **resources**: [GoalResource](#goalresource)[] (Required): The goal resources to update.

## UpdateGoalResourceResponse
### Properties
* **resources**: [GoalResource](#goalresource)[] (Required): The updated goal resources.

## UpdateRecoveryResourcesRequest
### Properties
* **resourcesToRemove**: string[]: A list of recovery orchestration resources that need to be removed from the recovery orchestration plan.
* **resourcesToUpdate**: [RecoveryResource](#recoveryresource)[]: A list of recovery orchestration resources whose properties need to be updated.

## UpdateRecoveryResourcesResponse
### Properties
* **failedResources**: [RecoveryResource](#recoveryresource)[]: A list of error details associated with resources for which the update has failed.

## UsagePlanProperties
### Properties
* **errorDetails**: [ErrorDetail](#errordetail) (ReadOnly): Details of any errors encountered during Usage Plan create or update.
* **planType**: 'Standard' | string: The type of the usage plan.
* **provisioningState**: 'Accepted' | 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'NeedsAttention' | 'Provisioning' | 'Updating' (ReadOnly): Provisioning state of the usage plan.

## UserConfirmationItem
### Properties
* **confirmationStatus**: 'ApprovalNotNeeded' | 'ApprovalPending' | 'ApprovedByUser' | 'RejectedByUser' | string (Required): The confirmation status of the high availability solution.
* **reasonForRequestingConfirmation**: 'VmInMultiZoneScaleSetStatelessOnly' | 'ZonePinnedZrsDataDisksConditional' | string: The reason for requesting user confirmation for the high availability solution.
* **solutionDisplayName**: 'VmInMultiZoneVmss' | 'ZonePinnedVmWithZrsDisk' | string (Required): The solution display name of the high availability solution.

## ValidateForExecutionProperties
### Properties
* **operationName**: 'Failover' | 'FailoverReverse' | 'Reprotect' | 'ReprotectReverse' | string: Operation name for which the validation is being done. This is needed to determine the set of validations to be done for the operation.
* **sourceLocations**: string[]: Physiscal Source locations from where resources to be failed-over or faulted.

## ValidateForExecutionRequest
### Properties
* **validateForExecutionProperties**: [ValidateForExecutionProperties](#validateforexecutionproperties): Additional properties for Validate for execute.

## ValidateForExecutionResponse
### Properties
* **drillResourceQualifications**: [DrillResourceQualification](#drillresourcequalification)[] (Required, ReadOnly): Qualification details of resources for the operation.

## ValidateForOperationRequest
### Properties
* **operationName**: 'Failover' | 'FailoverCommit' | 'Reprotect' | 'TestFailover' | 'TestFailoverCleanup' | string (Required): Operation Name to validate.

## ValidateForRecoveryOperationBaseResponse
### Properties
* **recoveryResourceQualifications**: [RecoveryResourceQualification](#recoveryresourcequalification)[] (Required): Qualification details of resources for the operation.

## WorkloadConfig
* **Discriminator**: workloadType

### Base Properties

### FileShareRecoveryConfig
#### Properties
* **copyOptions**: 'Overwrite' | 'Skip' | string: The behavior when a copied file already exists.
* **identity**: [ManagedServiceIdentity](#managedserviceidentity): The system-assigned and/or user-assigned managed identities used for restore.
* **storageAccount**: [TargetResourceSpec](#targetresourcespec) (Required): The target storage account.
* **targetFolderPath**: string: The destination folder path in the target file share.
* **targetNamePrefix**: string: The prefix used when naming recovered file shares.
* **workloadType**: 'AzureFileShare' (Required): The workload type represented by this configuration.

### VmRecoveryConfig
#### Properties
* **diskEncryptionSet**: [TargetResourceSpec](#targetresourcespec): The target disk encryption set.
* **identity**: [ManagedServiceIdentity](#managedserviceidentity): The system-assigned and/or user-assigned managed identities used for restore.
* **recoveryType**: 'AlternateLocation' | 'CreateNewVM' | 'RestoreAsDisks' | 'RestoreAsFiles' | string: The virtual machine recovery behavior. Defaults to creating a new virtual machine.
* **resourceGroup**: [TargetResourceSpec](#targetresourcespec): The target resource group.
* **storageAccount**: [TargetResourceSpec](#targetresourcespec): The target storage account.
* **subnet**: [TargetResourceSpec](#targetresourcespec): The target subnet.
* **targetNamePrefix**: string: The prefix used when naming recovered virtual machines.
* **virtualNetwork**: [TargetResourceSpec](#targetresourcespec): The target virtual network.
* **workloadType**: 'AzureVm' (Required): The workload type represented by this configuration.
* **zones**: string[]: The target availability zones.

### OracleInAzureVmRecoveryConfig
#### Properties
* **instanceName**: string: The target database instance name.
* **overwriteOption**: int | int | int | int: The behavior when the restore target already exists.
* **recoveryType**: 'AlternateLocation' | 'CreateNewVM' | 'RestoreAsDisks' | 'RestoreAsFiles' | string: The database recovery behavior. Defaults to recovery at an alternate location.
* **targetDirectoryForFileRestore**: string: The target directory location for restoring a database as files.
* **targetNamePrefix**: string: The prefix used when naming recovered databases.
* **targetVaultId**: string: The Azure resource identifier of the target vault.
* **targetVirtualMachineId**: string: The Azure resource identifier of the target virtual machine.
* **workloadType**: 'OracleInAzureVm' (Required): The workload type represented by this configuration.

### SapAseInAzureVmRecoveryConfig
#### Properties
* **instanceName**: string: The target database instance name.
* **overwriteOption**: int | int | int | int: The behavior when the restore target already exists.
* **recoveryType**: 'AlternateLocation' | 'CreateNewVM' | 'RestoreAsDisks' | 'RestoreAsFiles' | string: The database recovery behavior. Defaults to recovery at an alternate location.
* **targetDirectoryForFileRestore**: string: The target directory location for restoring a database as files.
* **targetNamePrefix**: string: The prefix used when naming recovered databases.
* **targetVaultId**: string: The Azure resource identifier of the target vault.
* **targetVirtualMachineId**: string: The Azure resource identifier of the target virtual machine.
* **workloadType**: 'SapAseInAzureVm' (Required): The workload type represented by this configuration.

### SapHanaInAzureVmRecoveryConfig
#### Properties
* **instanceName**: string: The target database instance name.
* **overwriteOption**: int | int | int | int: The behavior when the restore target already exists.
* **recoveryType**: 'AlternateLocation' | 'CreateNewVM' | 'RestoreAsDisks' | 'RestoreAsFiles' | string: The database recovery behavior. Defaults to recovery at an alternate location.
* **targetDirectoryForFileRestore**: string: The target directory location for restoring a database as files.
* **targetNamePrefix**: string: The prefix used when naming recovered databases.
* **targetVaultId**: string: The Azure resource identifier of the target vault.
* **targetVirtualMachineId**: string: The Azure resource identifier of the target virtual machine.
* **workloadType**: 'SapHanaInAzureVm' (Required): The workload type represented by this configuration.

### SqlDatabaseInAzureVmRecoveryConfig
#### Properties
* **instanceName**: string: The target database instance name.
* **isNonRecoverable**: bool: Indicates whether the database is left in the NORECOVERY state after restore.
* **overwriteOption**: int | int | int | int: The behavior when the restore target already exists.
* **recoveryType**: 'AlternateLocation' | 'CreateNewVM' | 'RestoreAsDisks' | 'RestoreAsFiles' | string: The database recovery behavior. Defaults to recovery at an alternate location.
* **targetDirectoryForFileRestore**: string: The target directory location for restoring a database as files.
* **targetNamePrefix**: string: The prefix used when naming recovered databases.
* **targetPhysicalPath**: string: The target physical directory path on the target virtual machine where the restored database data (.mdf), log (.ldf), and secondary data (.ndf) files are placed.
* **targetVaultId**: string: The Azure resource identifier of the target vault.
* **targetVirtualMachineId**: string: The Azure resource identifier of the target virtual machine.
* **workloadType**: 'SqlDatabaseInAzureVm' (Required): The workload type represented by this configuration.


