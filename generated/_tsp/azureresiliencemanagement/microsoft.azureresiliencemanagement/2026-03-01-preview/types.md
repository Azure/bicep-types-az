# Microsoft.AzureResilienceManagement @ 2026-03-01-preview

## Resource Microsoft.AzureResilienceManagement/drills@2026-03-01-preview
* **Readable Scope(s)**: Extension
* **Writable Scope(s)**: Extension
### Properties
* **apiVersion**: '2026-03-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **identity**: [ManagedServiceIdentity](#managedserviceidentity): The managed service identities assigned to this resource.
* **name**: string {pattern: "^[a-zA-Z0-9-]{3,24}$"} (Required, DeployTimeConstant): The resource name
* **properties**: [DrillProperties](#drillproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.AzureResilienceManagement/drills' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.AzureResilienceManagement/drills/drillResources@2026-03-01-preview
* **Readable Scope(s)**: Extension
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-03-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$"} (Required, DeployTimeConstant): The resource name
* **properties**: [DrillResourceProperties](#drillresourceproperties) (ReadOnly): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.AzureResilienceManagement/drills/drillResources' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.AzureResilienceManagement/drills/drillRuns@2026-03-01-preview
* **Readable Scope(s)**: Extension
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-03-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$"} (Required, DeployTimeConstant): The resource name
* **properties**: [DrillRunProperties](#drillrunproperties) (ReadOnly): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.AzureResilienceManagement/drills/drillRuns' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.AzureResilienceManagement/drills/drillRuns/chaosJobs@2026-03-01-preview
* **Readable Scope(s)**: Extension
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-03-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$"} (Required, DeployTimeConstant): The resource name
* **properties**: [ChaosJobProperties](#chaosjobproperties) (ReadOnly): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.AzureResilienceManagement/drills/drillRuns/chaosJobs' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.AzureResilienceManagement/drills/drillRuns/chaosJobs/chaosJobChildJobs@2026-03-01-preview
* **Readable Scope(s)**: Extension
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-03-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$"} (Required, DeployTimeConstant): The resource name
* **properties**: [ChaosJobChildJobProperties](#chaosjobchildjobproperties) (ReadOnly): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.AzureResilienceManagement/drills/drillRuns/chaosJobs/chaosJobChildJobs' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.AzureResilienceManagement/drills/drillRuns/chaosJobs/chaosJobResources@2026-03-01-preview
* **Readable Scope(s)**: Extension
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-03-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$"} (Required, DeployTimeConstant): The resource name
* **properties**: [ChaosJobResourceProperties](#chaosjobresourceproperties) (ReadOnly): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.AzureResilienceManagement/drills/drillRuns/chaosJobs/chaosJobResources' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.AzureResilienceManagement/drills/drillRuns/drillRunChildJobs@2026-03-01-preview
* **Readable Scope(s)**: Extension
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-03-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$"} (Required, DeployTimeConstant): The resource name
* **properties**: [DrillRunChildJobProperties](#drillrunchildjobproperties) (ReadOnly): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.AzureResilienceManagement/drills/drillRuns/drillRunChildJobs' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.AzureResilienceManagement/drills/drillRuns/drillRunResources@2026-03-01-preview
* **Readable Scope(s)**: Extension
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-03-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$"} (Required, DeployTimeConstant): The resource name
* **properties**: [DrillRunResourceProperties](#drillrunresourceproperties) (ReadOnly): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.AzureResilienceManagement/drills/drillRuns/drillRunResources' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.AzureResilienceManagement/goalAssignments@2026-03-01-preview
* **Readable Scope(s)**: Extension
* **Writable Scope(s)**: Extension
### Properties
* **apiVersion**: '2026-03-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^[a-zA-Z0-9-]{3,24}$"} (Required, DeployTimeConstant): The resource name
* **properties**: [GoalAssignmentProperties](#goalassignmentproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.AzureResilienceManagement/goalAssignments' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.AzureResilienceManagement/goalAssignments/goalResources@2026-03-01-preview
* **Readable Scope(s)**: Extension
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-03-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^[a-zA-Z0-9-]{3,24}$"} (Required, DeployTimeConstant): The resource name
* **properties**: [GoalResourceProperties](#goalresourceproperties) (ReadOnly): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.AzureResilienceManagement/goalAssignments/goalResources' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.AzureResilienceManagement/goalTemplates@2026-03-01-preview
* **Readable Scope(s)**: Extension
* **Writable Scope(s)**: Extension
### Properties
* **apiVersion**: '2026-03-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^[a-zA-Z0-9-]{3,24}$"} (Required, DeployTimeConstant): The resource name
* **properties**: [GoalTemplateProperties](#goaltemplateproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.AzureResilienceManagement/goalTemplates' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.AzureResilienceManagement/recoveryPlans@2026-03-01-preview
* **Readable Scope(s)**: Extension
* **Writable Scope(s)**: Extension
### Properties
* **apiVersion**: '2026-03-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **identity**: [ManagedServiceIdentity](#managedserviceidentity): The managed service identities assigned to this resource.
* **name**: string {pattern: "^[a-zA-Z0-9-]{5,24}$"} (Required, DeployTimeConstant): The resource name
* **properties**: [RecoveryPlanProperties](#recoveryplanproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.AzureResilienceManagement/recoveryPlans' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.AzureResilienceManagement/recoveryPlans/recoveryJobs@2026-03-01-preview
* **Readable Scope(s)**: Extension
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-03-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$"} (Required, DeployTimeConstant): The resource name
* **properties**: [RecoveryJobProperties](#recoveryjobproperties) (ReadOnly): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.AzureResilienceManagement/recoveryPlans/recoveryJobs' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.AzureResilienceManagement/recoveryPlans/recoveryJobs/recoveryChildJobs@2026-03-01-preview
* **Readable Scope(s)**: Extension
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-03-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$"} (Required, DeployTimeConstant): The resource name
* **properties**: [RecoveryChildJobProperties](#recoverychildjobproperties) (ReadOnly): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.AzureResilienceManagement/recoveryPlans/recoveryJobs/recoveryChildJobs' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.AzureResilienceManagement/recoveryPlans/recoveryJobs/recoveryJobResources@2026-03-01-preview
* **Readable Scope(s)**: Extension
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-03-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$"} (Required, DeployTimeConstant): The resource name
* **properties**: [RecoveryJobResourceProperties](#recoveryjobresourceproperties) (ReadOnly): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.AzureResilienceManagement/recoveryPlans/recoveryJobs/recoveryJobResources' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.AzureResilienceManagement/recoveryPlans/recoveryResources@2026-03-01-preview
* **Readable Scope(s)**: Extension
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-03-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$"} (Required, DeployTimeConstant): The resource name
* **properties**: [RecoveryResourceProperties](#recoveryresourceproperties) (ReadOnly): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.AzureResilienceManagement/recoveryPlans/recoveryResources' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.AzureResilienceManagement/unifiedResilienceItems@2026-03-01-preview
* **Readable Scope(s)**: Extension
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-03-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^[a-zA-Z0-9-]{3,24}$"} (Required, DeployTimeConstant): The resource name
* **properties**: [UnifiedResilienceItemProperties](#unifiedresilienceitemproperties) (ReadOnly): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.AzureResilienceManagement/unifiedResilienceItems' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.AzureResilienceManagement/usagePlans@2026-03-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-03-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (Required): The geo-location where the resource lives
* **name**: string {pattern: "^[a-zA-Z0-9-]{3,24}$"} (Required, DeployTimeConstant): The resource name
* **properties**: [UsagePlanProperties](#usageplanproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: 'Microsoft.AzureResilienceManagement/usagePlans' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.AzureResilienceManagement/usagePlans/enrollments@2026-03-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-03-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^[a-zA-Z0-9-]{3,24}$"} (Required, DeployTimeConstant): The resource name
* **properties**: [EnrollmentProperties](#enrollmentproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.AzureResilienceManagement/usagePlans/enrollments' (ReadOnly, DeployTimeConstant): The resource type

## Function addNotes (Microsoft.AzureResilienceManagement/drills/drillRuns@2026-03-01-preview)
* **Resource**: Microsoft.AzureResilienceManagement/drills/drillRuns
* **ApiVersion**: 2026-03-01-preview
* **Input**: [DrillRunAddNotesRequest](#drillrunaddnotesrequest)
* **Output**: [DrillRunActionResponse](#drillrunactionresponse)

## Function addOrUpdateResources (Microsoft.AzureResilienceManagement/drills@2026-03-01-preview)
* **Resource**: Microsoft.AzureResilienceManagement/drills
* **ApiVersion**: 2026-03-01-preview
* **Input**: [AddOrUpdateResourcesRequest](#addorupdateresourcesrequest)
* **Output**: [AddOrUpdateResourcesResponse](#addorupdateresourcesresponse)

## Function cancel (Microsoft.AzureResilienceManagement/recoveryPlans/recoveryJobs@2026-03-01-preview)
* **Resource**: Microsoft.AzureResilienceManagement/recoveryPlans/recoveryJobs
* **ApiVersion**: 2026-03-01-preview
* **Input**: [RecoveryActionRequest](#recoveryactionrequest)
* **Output**: [ErrorResponse](#errorresponse)

## Function checkReadiness (Microsoft.AzureResilienceManagement/recoveryPlans@2026-03-01-preview)
* **Resource**: Microsoft.AzureResilienceManagement/recoveryPlans
* **ApiVersion**: 2026-03-01-preview
* **Output**: [RecoveryPlanActionBaseResponse](#recoveryplanactionbaseresponse)

## Function end (Microsoft.AzureResilienceManagement/drills@2026-03-01-preview)
* **Resource**: Microsoft.AzureResilienceManagement/drills
* **ApiVersion**: 2026-03-01-preview
* **Input**: [DrillEndRequest](#drillendrequest)
* **Output**: [DrillActionResponse](#drillactionresponse)

## Function failover (Microsoft.AzureResilienceManagement/recoveryPlans@2026-03-01-preview)
* **Resource**: Microsoft.AzureResilienceManagement/recoveryPlans
* **ApiVersion**: 2026-03-01-preview
* **Input**: [FailoverRequest](#failoverrequest)
* **Output**: [RecoveryPlanActionBaseResponse](#recoveryplanactionbaseresponse)

## Function failOver (Microsoft.AzureResilienceManagement/drills/drillRuns@2026-03-01-preview)
* **Resource**: Microsoft.AzureResilienceManagement/drills/drillRuns
* **ApiVersion**: 2026-03-01-preview
* **Input**: [DrillRunFailoverRequest](#drillrunfailoverrequest)
* **Output**: [DrillRunActionResponse](#drillrunactionresponse)

## Function failoverCommit (Microsoft.AzureResilienceManagement/recoveryPlans@2026-03-01-preview)
* **Resource**: Microsoft.AzureResilienceManagement/recoveryPlans
* **ApiVersion**: 2026-03-01-preview
* **Output**: [RecoveryPlanActionBaseResponse](#recoveryplanactionbaseresponse)

## Function finalize (Microsoft.AzureResilienceManagement/recoveryPlans@2026-03-01-preview)
* **Resource**: Microsoft.AzureResilienceManagement/recoveryPlans
* **ApiVersion**: 2026-03-01-preview
* **Output**: [ErrorResponse](#errorresponse)

## Function markAsComplete (Microsoft.AzureResilienceManagement/drills/drillRuns@2026-03-01-preview)
* **Resource**: Microsoft.AzureResilienceManagement/drills/drillRuns
* **ApiVersion**: 2026-03-01-preview
* **Input**: [MarkAsCompleteRequest](#markascompleterequest)
* **Output**: [MarkAsCompleteResponse](#markascompleteresponse)

## Function recommendCapacity (Microsoft.AzureResilienceManagement/goalAssignments@2026-03-01-preview)
* **Resource**: Microsoft.AzureResilienceManagement/goalAssignments
* **ApiVersion**: 2026-03-01-preview
* **Input**: [RecommendCapacityRequest](#recommendcapacityrequest)
* **Output**: [RecommendCapacityResult](#recommendcapacityresult)

## Function refreshGoalResources (Microsoft.AzureResilienceManagement/goalAssignments@2026-03-01-preview)
* **Resource**: Microsoft.AzureResilienceManagement/goalAssignments
* **ApiVersion**: 2026-03-01-preview
* **Output**: [RefreshGoalResourcesResponse](#refreshgoalresourcesresponse)

## Function refreshReadinessState (Microsoft.AzureResilienceManagement/drills@2026-03-01-preview)
* **Resource**: Microsoft.AzureResilienceManagement/drills
* **ApiVersion**: 2026-03-01-preview
* **Output**: any

## Function reprotect (Microsoft.AzureResilienceManagement/recoveryPlans@2026-03-01-preview)
* **Resource**: Microsoft.AzureResilienceManagement/recoveryPlans
* **ApiVersion**: 2026-03-01-preview
* **Input**: [ReprotectRequest](#reprotectrequest)
* **Output**: [RecoveryPlanActionBaseResponse](#recoveryplanactionbaseresponse)

## Function reprotect (Microsoft.AzureResilienceManagement/drills/drillRuns@2026-03-01-preview)
* **Resource**: Microsoft.AzureResilienceManagement/drills/drillRuns
* **ApiVersion**: 2026-03-01-preview
* **Output**: [DrillRunActionResponse](#drillrunactionresponse)

## Function resume (Microsoft.AzureResilienceManagement/recoveryPlans/recoveryJobs@2026-03-01-preview)
* **Resource**: Microsoft.AzureResilienceManagement/recoveryPlans/recoveryJobs
* **ApiVersion**: 2026-03-01-preview
* **Input**: [RecoveryActionRequest](#recoveryactionrequest)
* **Output**: [ErrorResponse](#errorresponse)

## Function resume (Microsoft.AzureResilienceManagement/drills/drillRuns@2026-03-01-preview)
* **Resource**: Microsoft.AzureResilienceManagement/drills/drillRuns
* **ApiVersion**: 2026-03-01-preview
* **Output**: [DrillRunActionResponse](#drillrunactionresponse)

## Function resyncReadinessCheck (Microsoft.AzureResilienceManagement/drills@2026-03-01-preview)
* **Resource**: Microsoft.AzureResilienceManagement/drills
* **ApiVersion**: 2026-03-01-preview
* **Output**: any

## Function retry (Microsoft.AzureResilienceManagement/recoveryPlans/recoveryJobs@2026-03-01-preview)
* **Resource**: Microsoft.AzureResilienceManagement/recoveryPlans/recoveryJobs
* **ApiVersion**: 2026-03-01-preview
* **Output**: [ErrorResponse](#errorresponse)

## Function start (Microsoft.AzureResilienceManagement/drills@2026-03-01-preview)
* **Resource**: Microsoft.AzureResilienceManagement/drills
* **ApiVersion**: 2026-03-01-preview
* **Input**: [DrillStartRequest](#drillstartrequest)
* **Output**: [DrillActionResponse](#drillactionresponse)

## Function testFailover (Microsoft.AzureResilienceManagement/recoveryPlans@2026-03-01-preview)
* **Resource**: Microsoft.AzureResilienceManagement/recoveryPlans
* **ApiVersion**: 2026-03-01-preview
* **Input**: [FailoverRequest](#failoverrequest)
* **Output**: [RecoveryPlanActionBaseResponse](#recoveryplanactionbaseresponse)

## Function testFailOver (Microsoft.AzureResilienceManagement/drills/drillRuns@2026-03-01-preview)
* **Resource**: Microsoft.AzureResilienceManagement/drills/drillRuns
* **ApiVersion**: 2026-03-01-preview
* **Input**: [DrillRunTestFailoverRequest](#drillruntestfailoverrequest)
* **Output**: [DrillRunActionResponse](#drillrunactionresponse)

## Function testFailoverCleanup (Microsoft.AzureResilienceManagement/recoveryPlans@2026-03-01-preview)
* **Resource**: Microsoft.AzureResilienceManagement/recoveryPlans
* **ApiVersion**: 2026-03-01-preview
* **Input**: [TestFailoverCleanupRequest](#testfailovercleanuprequest)
* **Output**: [RecoveryPlanActionBaseResponse](#recoveryplanactionbaseresponse)

## Function testFailOverCleanup (Microsoft.AzureResilienceManagement/drills/drillRuns@2026-03-01-preview)
* **Resource**: Microsoft.AzureResilienceManagement/drills/drillRuns
* **ApiVersion**: 2026-03-01-preview
* **Input**: [DrillRunTestFailoverCleanupRequest](#drillruntestfailovercleanuprequest)
* **Output**: [DrillRunActionResponse](#drillrunactionresponse)

## Function updateGoalResources (Microsoft.AzureResilienceManagement/goalAssignments@2026-03-01-preview)
* **Resource**: Microsoft.AzureResilienceManagement/goalAssignments
* **ApiVersion**: 2026-03-01-preview
* **Input**: [UpdateGoalResourceRequest](#updategoalresourcerequest)
* **Output**: [UpdateGoalResourceResponse](#updategoalresourceresponse)

## Function updateResources (Microsoft.AzureResilienceManagement/recoveryPlans@2026-03-01-preview)
* **Resource**: Microsoft.AzureResilienceManagement/recoveryPlans
* **ApiVersion**: 2026-03-01-preview
* **Input**: [UpdateRecoveryResourcesRequest](#updaterecoveryresourcesrequest)
* **Output**: [UpdateRecoveryResourcesResponse](#updaterecoveryresourcesresponse)

## Function validateForExecution (Microsoft.AzureResilienceManagement/drills@2026-03-01-preview)
* **Resource**: Microsoft.AzureResilienceManagement/drills
* **ApiVersion**: 2026-03-01-preview
* **Input**: [ValidateForExecutionRequest](#validateforexecutionrequest)
* **Output**: [ValidateForExecutionResponse](#validateforexecutionresponse)

## Function validateForFailover (Microsoft.AzureResilienceManagement/recoveryPlans@2026-03-01-preview)
* **Resource**: Microsoft.AzureResilienceManagement/recoveryPlans
* **ApiVersion**: 2026-03-01-preview
* **Input**: [FailoverRequest](#failoverrequest)
* **Output**: [ValidateForRecoveryOperationBaseResponse](#validateforrecoveryoperationbaseresponse)

## Function validateForFailoverCommit (Microsoft.AzureResilienceManagement/recoveryPlans@2026-03-01-preview)
* **Resource**: Microsoft.AzureResilienceManagement/recoveryPlans
* **ApiVersion**: 2026-03-01-preview
* **Output**: [ValidateForRecoveryOperationBaseResponse](#validateforrecoveryoperationbaseresponse)

## Function validateForOperation (Microsoft.AzureResilienceManagement/recoveryPlans@2026-03-01-preview)
* **Resource**: Microsoft.AzureResilienceManagement/recoveryPlans
* **ApiVersion**: 2026-03-01-preview
* **Input**: [ValidateForOperationRequest](#validateforoperationrequest)
* **Output**: [ErrorResponse](#errorresponse)

## Function validateForReprotect (Microsoft.AzureResilienceManagement/recoveryPlans@2026-03-01-preview)
* **Resource**: Microsoft.AzureResilienceManagement/recoveryPlans
* **ApiVersion**: 2026-03-01-preview
* **Input**: [ReprotectRequest](#reprotectrequest)
* **Output**: [ValidateForRecoveryOperationBaseResponse](#validateforrecoveryoperationbaseresponse)

## Function validateForTestFailover (Microsoft.AzureResilienceManagement/recoveryPlans@2026-03-01-preview)
* **Resource**: Microsoft.AzureResilienceManagement/recoveryPlans
* **ApiVersion**: 2026-03-01-preview
* **Input**: [FailoverRequest](#failoverrequest)
* **Output**: [ValidateForRecoveryOperationBaseResponse](#validateforrecoveryoperationbaseresponse)

## Function validateForTestFailoverCleanup (Microsoft.AzureResilienceManagement/recoveryPlans@2026-03-01-preview)
* **Resource**: Microsoft.AzureResilienceManagement/recoveryPlans
* **ApiVersion**: 2026-03-01-preview
* **Output**: [ValidateForRecoveryOperationBaseResponse](#validateforrecoveryoperationbaseresponse)

## AddOrUpdateResourcesRequest
### Properties
* **faultDurationInMin**: int {minValue: 0} (Required): Duration of faults.
* **forceInclusionAndUpdate**: 'Disable' | 'Enable' | string: Whether to allow inclusion and update despite attention reasons.
* **resourceLists**: [ResourceLists](#resourcelists): Add, Update, Delete resource lists

## AddOrUpdateResourcesResponse
### Properties
* **failedExcludeResourceList**: [FailedDrillResource](#faileddrillresource)[] (ReadOnly): Failed Exclude resources.
* **failedIncludeResourceList**: [FailedDrillResource](#faileddrillresource)[] (ReadOnly): Failed Include resources.
* **failedUpdateResourceList**: [FailedDrillResource](#faileddrillresource)[] (ReadOnly): Failed Update resources.

## AnonymousModel1
### Properties
* **failoverDirection**: string (Required): Direction of the failover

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
* **chaosExperimentUserMsi**: 'Exists' | 'NotExists' | string: User MSI associated with chaos experiment object is deleted.
* **chaosResource**: 'Exists' | 'NotExists' | string: Chaos resource for faulting exists or not.
* **chaosResourceCreationFailureReasons**: string[]: Reason for Chaos Resource Creation failure
* **chaosResourceUserMsi**: 'Exists' | 'NotExists' | string: User MSI associated with chaos resource object is deleted.
* **drillMonitoringErrors**: [ErrorDetails](#errordetails)[]: Errors related to Drill Monitoring resources.
* **drillMonitoringResources**: 'Exists' | 'NotExists' | string (ReadOnly): Monitoring Resources created for Drill
* **drillRbacOnAzureHealthModel**: 'NotSet' | 'Set' | string: Drill object does not have the necessary RBAC to read the Azure Health Model.
* **drillRbacOnAzureMonitoringWorkspace**: 'NotSet' | 'Set' | string: Drill object does not have the necessary RBAC to read the Azure Monitoring Workspace account.
* **drillRbacOnChaosResource**: 'NotSet' | 'Set' | string: Drill object does not have the necessary RBAC to run the chaos resource.
* **drillRbacOnExperiment**: 'NotSet' | 'Set' | string: Drill object does not have the necessary RBAC to run the chaos experiment.
* **drillRbacOnMonitoringResources**: 'NotSet' | 'Set' | string: Drill MSI does not have the necessary RBAC to read the Drill Monitoring resources.
* **drillRbacOnRecoveryPlan**: 'NotSet' | 'Set' | string: Drill object does not have the necessary RBAC to run the Recovery Plan.
* **drillRbacOnSlo**: 'NotSet' | 'Set' | string: Drill object does not have the necessary RBAC to read the SLO object.
* **drillUserMsi**: 'Exists' | 'NotExists' | string: User MSI associated with Drill object is deleted.
* **faultRbacOnTargets**: 'NotSet' | 'Set' | string: RBAC required by Experiment MSI not setup on the target resources.
* **includedResourceInDrill**: 'Exists' | 'NotExists' | string: Included resource in Drill.
* **missingRequiredResourceProviders**: string[]: List of required required Azure resource providers that are not registered in the subscription specified for chaos resource.
* **monitoringRbacOnDrillResources**: 'NotSet' | 'Set' | string: Monitoring RBAC required by Drill MSI not setup on the target resources.
* **rbacNeededForDrillOnAzureHealthModel**: string[]: Permissions needed by the Drill MSI to read Azure Health Model.
* **rbacNeededForDrillOnAzureMonitoringWorkspace**: string[]: Permissions needed by the Drill MSI to read Azure Monitoring Workspace account.
* **rbacNeededForDrillOnChaosResource**: string[]: Permissions needed by the Drill MSI to run the chaos resource.
* **rbacNeededForDrillOnDrillMonitoringResources**: string[]: Permissions needed by the Drill MSI to Upload service group health data for monitoring.
* **rbacNeededForDrillOnDrillResources**: string[]: Permissions needed by the Drill MSI to read health metrics data for resources in service group.
* **rbacNeededForDrillOnExperiment**: string[]: Permissions needed by the Drill MSI to run the chaos experiment.
* **rbacNeededForDrillOnRecoveryPlan**: string[]: Permissions needed by the Drill MSI to run the Recovery Plan.
* **rbacNeededForDrillOnSlo**: string[]: Permissions needed by the Drill MSI to read SLO object.
* **rbacOnTargetResources**: 'NotSet' | 'Set' | string: RBAC required by Chaos Resource MSI not setup on the target resources.
* **recoveryPlanAndDrillResourcesState**: 'InSync' | 'OutOfSync' | string: Resources associated in Recovery Plan and Drill are out of sync.
* **roReadiness**: 'Ready' | 'UnderEdit' | 'Warning' | string: Associated RO ready or not.
* **runbookFaultRbacOnTargets**: 'NotSet' | 'Set' | string: RBAC required by AutomationAccount for runbook MSI not setup on the target resources.
* **serviceGroupAndDrillResourcesState**: 'InSync' | 'OutOfSync' | string: Resources in Service Group and Drill are out of sync.
* **targets**: 'Exists' | 'NotExists' | string: One or more Target or Capability object is deleted.

## ChaosExperimentPropertiesOfDrill
### Properties
* **chaosExperimentId**: string (ReadOnly): Chaos Experiment resource created for this Drill
* **chaosExperimentIdentityForFaults**: [AssociatedIdentity](#associatedidentity): Identity to be used by the Chaos Experiment for invoking faults on resources.
* **faultDurationInMin**: int {minValue: 0} (ReadOnly): Duration of faults.
* **identity**: [AssociatedIdentity](#associatedidentity): Identity to use for Chaos Experiment operations.
* **region**: string: Region for chaosExperiment resource.
* **subscription**: string: Subscription for chaosExperiment resource.

## ChaosJobChildJobProperties
### Properties
* **duration**: string (ReadOnly): The time elapsed during the execution of this job.
* **endTime**: string (ReadOnly): The end time of the job execution.
* **errorDetails**: [JobErrorInfo](#joberrorinfo): Details of any errors that occurred during the execution of this job.
* **jobExtendedInfo**: [JobExtendedInfo](#jobextendedinfo): Additional information about the job.
* **jobType**: 'ChaosExperimentChild' (Required): Discriminator for the Job Type hierarchy.
* **operation**: string (ReadOnly): The operation that this job is intended to perform.
* **parentJobId**: string (ReadOnly): The unique identifier of the parent job under which this child job exists.
* **parentJobResourceId**: string (ReadOnly): The resource identifier of the parent job's job resource for which this child job is created.
* **parentJobRetryAttempt**: int (ReadOnly): The retry count of the task within the parent job for which this child job is created.
* **parentJobTaskId**: string (ReadOnly): The unique identifier of the task within the parent job for which this child job is created.
* **parentJobTaskName**: string (ReadOnly): The friendly name of the task within the parent job for which this child job is created.
* **provisioningState**: 'Accepted' | 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'Provisioning' | 'Updating' (ReadOnly): The provisioning state of the recovery child job.
* **resourceId**: string (ReadOnly): The resource for which this job was created. This is typically the resource that the job is intended to manage or operate on.
* **retryDetails**: [JobRetryDetails](#jobretrydetails)[]: Details of any retries that have been attempted for this job.
* **startTime**: string (ReadOnly): The start time of the job execution.
* **status**: 'Cancelled' | 'Cancelling' | 'Completed' | 'CompletedWithWarnings' | 'Failed' | 'InProgress' | 'NotApplicable' | 'NotStarted' | 'Paused' | 'Pending' | 'Skipped' | string (ReadOnly): The current status of the job execution.
* **userComments**: [JobUserComment](#jobusercomment)[] (ReadOnly): User Comments.

## ChaosJobProperties
### Properties
* **duration**: string (ReadOnly): The time elapsed during the execution of this job.
* **endTime**: string (ReadOnly): The end time of the job execution.
* **errorDetails**: [JobErrorInfo](#joberrorinfo): Details of any errors that occurred during the execution of this job.
* **executionConfigurations**: [ExecutionConfigurations](#executionconfigurations) (ReadOnly): Execution configurations for the job.
* **jobExtendedInfo**: [JobExtendedInfo](#jobextendedinfo): Additional information about the job.
* **jobType**: 'ChaosExperiment' (Required): Discriminator for the Job Type hierarchy.
* **operation**: string (ReadOnly): The operation that this job is intended to perform.
* **provisioningState**: 'Accepted' | 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'Provisioning' | 'Updating' (ReadOnly): The provisioning state of the recovery child job.
* **resourceId**: string (ReadOnly): The resource for which this job was created. This is typically the resource that the job is intended to manage or operate on.
* **retryDetails**: [JobRetryDetails](#jobretrydetails)[]: Details of any retries that have been attempted for this job.
* **startTime**: string (ReadOnly): The start time of the job execution.
* **status**: 'Cancelled' | 'Cancelling' | 'Completed' | 'CompletedWithWarnings' | 'Failed' | 'InProgress' | 'NotApplicable' | 'NotStarted' | 'Paused' | 'Pending' | 'Skipped' | string (ReadOnly): The current status of the job execution.
* **triggeredBy**: 'System' | 'User' | string (ReadOnly): Indicates whether the job was triggered by the system or a user.
* **userComments**: [JobUserComment](#jobusercomment)[] (ReadOnly): User Comments.

## ChaosJobResourceProperties
### Properties
* **duration**: string (ReadOnly): The time elapsed during the execution of this job.
* **endTime**: string (ReadOnly): The end time of the job execution.
* **errorDetails**: [JobErrorInfo](#joberrorinfo): Details of any errors that occurred during the execution of this job.
* **jobExtendedInfo**: [JobExtendedInfo](#jobextendedinfo): Additional information about the job.
* **jobId**: string (ReadOnly): Id of the Job under which this job-resource exists.
* **jobResourceType**: 'ChaosExperiment' (Required): Discriminator for the Job object hierarchy.
* **operation**: string (ReadOnly): The operation that this job is intended to perform.
* **provisioningState**: 'Accepted' | 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'Provisioning' | 'Updating' (ReadOnly): The provisioning state of the Drill Run Resource.
* **resourceId**: string (ReadOnly): The resource for which this job was created. This is typically the resource that the job is intended to manage or operate on.
* **retryDetails**: [JobRetryDetails](#jobretrydetails)[]: Details of any retries that have been attempted for this job.
* **startTime**: string (ReadOnly): The start time of the job execution.
* **status**: 'Cancelled' | 'Cancelling' | 'Completed' | 'CompletedWithWarnings' | 'Failed' | 'InProgress' | 'NotApplicable' | 'NotStarted' | 'Paused' | 'Pending' | 'Skipped' | string (ReadOnly): The current status of the job execution.
* **taskId**: string (ReadOnly): Id of the job-task to which this job resource is associated.
* **taskName**: string (ReadOnly): Friendly name of the job-task to which this job resource is associated.
* **userComments**: [JobUserComment](#jobusercomment)[] (ReadOnly): User Comments.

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
* **chaosExperimentProperties**: [ChaosExperimentPropertiesOfDrill](#chaosexperimentpropertiesofdrill): Chaos Experiment properties.
* **chaosResourceProperties**: [ChaosResourcePropertiesOfDrill](#chaosresourcepropertiesofdrill): Chaos Resource properties.
* **drillAssetProperties**: [AssetPropertiesOfDrill](#assetpropertiesofdrill): Properties for internal resources that are created for the Drill.
* **errorDetails**: [ErrorDetail](#errordetail) (ReadOnly): Error details associated with the resource.
* **executionReadinessState**: 'NeedsAttention' | 'Ready' | string (ReadOnly): Readiness state of the Drill.
* **executionState**: 'NotRunning' | 'Paused' | 'Running' | string (ReadOnly): Execution state of the Drill. Whether it is currently running or not.
* **healthModelProperties**: [HealthModelPropertiesOfDrill](#healthmodelpropertiesofdrill): HealthModel properties.
* **lastResyncReadinessCheckTime**: string (ReadOnly): Last resync and readiness check time.
* **lastRunProperties**: [LastRunProperties](#lastrunproperties) (ReadOnly): Last run properties.
* **lastSyncTime**: string (ReadOnly): Last sync time.
* **managedOnBehalfOfConfiguration**: [ManagedOnBehalfOfConfiguration](#managedonbehalfofconfiguration) (ReadOnly): Managed RG v2 properties.
* **metricsProperties**: [MetricsPropertiesOfDrill](#metricspropertiesofdrill): Metric properties.
* **monitoringProperties**: [MonitoringPropertiesOfDrill](#monitoringpropertiesofdrill): Monitoring properties of the Drill.
* **provisioningState**: 'Accepted' | 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'Provisioning' | 'Updating' (ReadOnly): Status of the last operation.
* **rbacSetupMode**: 'AutomatedBuiltinRoles' | 'AutomatedCustomRole' | 'Manual' | string: RBAC setup mode.
* **recoveryPlanProperties**: [RecoveryPlanPropertiesOfDrill](#recoveryplanpropertiesofdrill): ROPlan properties.
* **serviceGroupId**: string (ReadOnly): Parent SG resource.
* **systemMetadata**: [SystemMetadata](#systemmetadata) (ReadOnly): Internal System Metadata, to be used by internal components only.

### RegionalDrillProperties
#### Properties
* **drillType**: 'Regional' (Required): The discriminator for the Drill object hierarchy.

### ZonalDrillProperties
#### Properties
* **drillType**: 'Zonal' (Required): The discriminator for the Drill object hierarchy.
* **vmsPresent**: 'Absent' | 'Present' | string (ReadOnly): An indication whether a VM is included in this Zonal Drill. If not, RO is not needed.


## DrillResourceAttentionReason
### Properties
* **faultRbacOnTarget**: 'NotSet' | 'Set' | string: Experiment MSI does not have the desired RBAC on the resource.
* **faultRbacOnTargetResource**: 'NotSet' | 'Set' | string: Chaos Resource MSI does not have the desired RBAC on the resource.
* **monitoringRbacOnTargets**: 'NotSet' | 'Set' | string: RBAC required by Drill MSI on the target resource for monitoring.
* **resourceState**: ('InDrillNotInRecoveryPlan' | 'InDrillNotInServiceGroup' | 'InRecoveryPlanNotInDrill' | 'InServiceGroupNotInDrill' | 'ResourceStateIncompatibleWithFault' | string)[]: Drill Resource State (wrt SG and RO).
* **runbookFaultRbacOnTargets**: 'NotSet' | 'Set' | string: RBAC required by AutomationAccount for runbook MSI not setup on the target resources.
* **target**: 'Exists' | 'NotExists' | string: Target extension resource is missing on the resource.

## DrillResourceProperties
### Properties
* **activeLocations**: string[] (ReadOnly): Active location and zones of the Azure resource.
* **activePhysicalZones**: string[] (ReadOnly): Active Resource location and physical zones of Azure Resource.
* **advisorHaRecommendationId**: string (ReadOnly): Associated Advisor Recommendation link, if HA is not enabled on this resource.
* **advisorRecommendationTypeId**: string (ReadOnly): Recommendation Type Id for the recommendation.
* **attentionReason**: [DrillResourceAttentionReason](#drillresourceattentionreason) (ReadOnly): Attention reason if the Status is 'NeedsAttention'.
* **faultProperties**: [FaultProperties](#faultproperties) (ReadOnly): Fault Properties
* **faultState**: 'CustomScript' | 'NotDefined' | 'SystemNative' | string (ReadOnly): Fault State of the Drill resource
* **forceInclusionState**: 'Disable' | 'Enable' | string (ReadOnly): ForceInclusion status for this resource. Has the customer forceIncluded it?
* **haStatus**: 'Enabled' | 'NotEnabled' | string (ReadOnly): HA status of the Drill resource
* **inclusionState**: 'Excluded' | 'Included' | string: Inclusion State of the Drill resource in Drill
* **monitoringRbacAssignmentError**: [ErrorDetails](#errordetails) (ReadOnly): Monitoring RBAC assignment error, if any.
* **provisioningState**: 'Accepted' | 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'Provisioning' | 'Updating' (ReadOnly): Provisioning state
* **rbacAssignmentError**: [ErrorDetails](#errordetails) (ReadOnly): Last RBAC assignment error, if any.
* **readinessState**: 'NeedsAttention' | 'Ready' | string (ReadOnly): Readiness State of the Drill resource
* **recoveryLocations**: string[] (ReadOnly): List of recovery locations and zones of the Azure resource.
* **recoveryPhysicalZones**: string[] (ReadOnly): Recovery Resource location and physical zones of HA Azure Resource.
* **recoveryPlanExclusionReason**: 'ExcludedFromRecoveryPlan' | 'ProtectionStatus' | string (ReadOnly): Exclusion reason of the Drill resource in Recovery Plan
* **recoveryPlanInclusionState**: 'Excluded' | 'Included' | string (ReadOnly): Inclusion State of the Drill resource in Recovery Plan
* **resourceId**: string (Required): ARM Id of the underlying resource.
* **resourceProtectionSolutionType**: 'AzureNative' | 'AzureSiteRecovery' | 'CrossZoneVMRecovery' | 'CustomRunbook' | 'None' | string (ReadOnly): Protection Solution Type of the Drill resource
* **resourceType**: string (Required): Type of the Drill resource.
* **targetAndCapabilityAssignmentError**: [ErrorDetails](#errordetails) (ReadOnly): Last Target and Capability assignment error, if any.
* **targetResourceAssignmentError**: [ErrorDetails](#errordetails) (ReadOnly): Last Target Resource RBAC assignment error, if any.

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

## DrillRunChildJobProperties
### Properties
* **duration**: string (ReadOnly): The time elapsed during the execution of this job.
* **endTime**: string (ReadOnly): The end time of the job execution.
* **errorDetails**: [JobErrorInfo](#joberrorinfo): Details of any errors that occurred during the execution of this job.
* **jobExtendedInfo**: [JobExtendedInfo](#jobextendedinfo): Additional information about the job.
* **jobType**: 'DrillRunChild' (Required): Discriminator for the Job Type hierarchy.
* **operation**: string (ReadOnly): The operation that this job is intended to perform.
* **parentJobId**: string (ReadOnly): The unique identifier of the parent job under which this child job exists.
* **parentJobResourceId**: string (ReadOnly): The resource identifier of the parent job's job resource for which this child job is created.
* **parentJobRetryAttempt**: int (ReadOnly): The retry count of the task within the parent job for which this child job is created.
* **parentJobTaskId**: string (ReadOnly): The unique identifier of the task within the parent job for which this child job is created.
* **parentJobTaskName**: string (ReadOnly): The friendly name of the task within the parent job for which this child job is created.
* **provisioningState**: 'Accepted' | 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'Provisioning' | 'Updating' (ReadOnly): The provisioning state of the recovery child job.
* **resourceId**: string (ReadOnly): The resource for which this job was created. This is typically the resource that the job is intended to manage or operate on.
* **retryDetails**: [JobRetryDetails](#jobretrydetails)[]: Details of any retries that have been attempted for this job.
* **startTime**: string (ReadOnly): The start time of the job execution.
* **status**: 'Cancelled' | 'Cancelling' | 'Completed' | 'CompletedWithWarnings' | 'Failed' | 'InProgress' | 'NotApplicable' | 'NotStarted' | 'Paused' | 'Pending' | 'Skipped' | string (ReadOnly): The current status of the job execution.
* **userComments**: [JobUserComment](#jobusercomment)[] (ReadOnly): User Comments.

## DrillRunFailoverRequest
### Properties
* **autoFailover**: 'Disable' | 'Enable' | string (Required): AutoFailover - whether to pause between Fault and Failover for manual input.
* **failoverProperties**: [FailoverRequest](#failoverrequest) (Required): The failover properties.

## DrillRunProperties
### Properties
* **attestation**: 'Failed' | 'Success' | string (ReadOnly): Attestation of this Drill Run.
* **currentActiveOperationId**: string (ReadOnly): The currently active operationID on this Drill Run. There can be only one active.
* **drillId**: string (ReadOnly): Parent Drill resource.
* **drillMode**: 'Failover' | 'TestFailover' | string (ReadOnly): Drill mode.
* **duration**: string (ReadOnly): The time elapsed during the execution of this job.
* **endTime**: string (ReadOnly): The end time of the job execution.
* **errorDetails**: [JobErrorInfo](#joberrorinfo): Details of any errors that occurred during the execution of this job.
* **executionConfigurations**: [ExecutionConfigurations](#executionconfigurations) (ReadOnly): Execution configurations for the job.
* **healthStatus**: 'Degraded' | 'Healthy' | 'Unhealthy' | string (ReadOnly): Measured health status through the drill run.
* **jobExtendedInfo**: [JobExtendedInfo](#jobextendedinfo): Additional information about the job.
* **jobType**: 'DrillRun' (Required): Discriminator for the Job object hierarchy.
* **metricValue**: string (ReadOnly): Measured aggregated Metric value through the drill run.
* **notes**: string[] (ReadOnly): Notes for this Drill.
* **operation**: string (ReadOnly): The operation that this job is intended to perform.
* **resourceId**: string (ReadOnly): The resource for which this job was created. This is typically the resource that the job is intended to manage or operate on.
* **retryDetails**: [JobRetryDetails](#jobretrydetails)[]: Details of any retries that have been attempted for this job.
* **startTime**: string (ReadOnly): The start time of the job execution.
* **status**: 'Cancelled' | 'Cancelling' | 'Completed' | 'CompletedWithWarnings' | 'Failed' | 'InProgress' | 'NotApplicable' | 'NotStarted' | 'Paused' | 'Pending' | 'Skipped' | string (ReadOnly): The current status of the job execution.
* **supportedVerbsForStage**: [SupportedVerbsForStage](#supportedverbsforstage)[] (ReadOnly): Matrix of Actions supported on Operations.
* **triggeredBy**: 'System' | 'User' | string (ReadOnly): Indicates whether the job was triggered by the system or a user.
* **userComments**: [JobUserComment](#jobusercomment)[] (ReadOnly): User Comments.

## DrillRunResourceProperties
### Properties
* **duration**: string (ReadOnly): The time elapsed during the execution of this job.
* **endTime**: string (ReadOnly): The end time of the job execution.
* **errorDetails**: [JobErrorInfo](#joberrorinfo): Details of any errors that occurred during the execution of this job.
* **jobExtendedInfo**: [JobExtendedInfo](#jobextendedinfo): Additional information about the job.
* **jobId**: string (ReadOnly): Id of the Job under which this job-resource exists.
* **jobResourceType**: 'DrillRun' (Required): Discriminator for the Job object hierarchy.
* **operation**: string (ReadOnly): The operation that this job is intended to perform.
* **provisioningState**: 'Accepted' | 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'Provisioning' | 'Updating' (ReadOnly): The provisioning state of the Drill Run Resource.
* **resourceId**: string (ReadOnly): The resource for which this job was created. This is typically the resource that the job is intended to manage or operate on.
* **retryDetails**: [JobRetryDetails](#jobretrydetails)[]: Details of any retries that have been attempted for this job.
* **startTime**: string (ReadOnly): The start time of the job execution.
* **status**: 'Cancelled' | 'Cancelling' | 'Completed' | 'CompletedWithWarnings' | 'Failed' | 'InProgress' | 'NotApplicable' | 'NotStarted' | 'Paused' | 'Pending' | 'Skipped' | string (ReadOnly): The current status of the job execution.
* **taskId**: string (ReadOnly): Id of the job-task to which this job resource is associated.
* **taskName**: string (ReadOnly): Friendly name of the job-task to which this job resource is associated.
* **userComments**: [JobUserComment](#jobusercomment)[] (ReadOnly): User Comments.

## DrillRunTestFailoverCleanupRequest
### Properties
* **comments**: string: Comments for the request.

## DrillRunTestFailoverRequest
### Properties
* **failoverProperties**: [FailoverRequest](#failoverrequest) (Required): The failover properties.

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
* **selectedProtectionSolutionType**: 'AzureNative' | 'AzureSiteRecovery' | 'CrossZoneVMRecovery' | 'CustomRunbook' | 'None' | string (ReadOnly): A setting that indicates the protection solution selected.

## DrillStartRequest
### Properties
* **mode**: 'Failover' | 'TestFailover' | string (Required): Mode of starting the Drill
* **recoveryPlanInputs**: [AnonymousModel1](#anonymousmodel1) (Required): Inputs needed for the Recovery Orchestration Plan

## EnrollmentProperties
### Properties
* **errorDetails**: [ErrorDetail](#errordetail) (ReadOnly): Details of any errors encountered during Enrollment create or update.
* **provisioningState**: 'Accepted' | 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'Provisioning' | 'Updating' (ReadOnly): Provisioning state of the enrollment.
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

## FailedDrillResource
### Properties
* **id**: string (Required): Id of the failed drill resource.
* **rbacAssignmentError**: [ErrorDetails](#errordetails) (ReadOnly): RBAC assignment error.
* **resourceId**: string (Required): Resource Id of the underlying resource of the failed Drill resource.
* **targetAndCapabilityAssignmentError**: [ErrorDetails](#errordetails) (ReadOnly): Target and Capability assignment error.
* **targetResourceAssignmentError**: [ErrorDetails](#errordetails) (ReadOnly): Target resource RBAC assignment error.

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

## GoalAssignmentProperties
### Properties
* **errorDetails**: [ErrorDetail](#errordetail) (ReadOnly): Details of any errors encountered during the operation.
* **goalAssignmentType**: 'Resiliency' | string (Required): The type of goal assignment.
* **goalTemplateId**: string (Required): Arm id of the goal template.
* **provisioningState**: 'Accepted' | 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'Provisioning' | 'Updating' (ReadOnly): The provisioning state of the goal assignment.
* **serviceLevelResources**: [ServiceLevelResource](#servicelevelresource)[]: List of service level resources.

## GoalResource
### Properties
* **id**: string (ReadOnly): Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}
* **name**: string {pattern: "^[a-zA-Z0-9-]{3,24}$"} (Required, ReadOnly): The name of the goal resource.
* **properties**: [GoalResourceProperties](#goalresourceproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: string (ReadOnly): The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"

## GoalResourceProperties
### Properties
* **disasterRecoveryAttestationStatus**: 'ManuallyAttested' | 'NotAttested' | string: Flag which depicts whether the Arm resource is manually attested for disaster recovery recommendation.
* **disasterRecoveryGoalParticipation**: 'Excluded' | 'Included' | string: Flag which depicts whether the Arm resource is excluded for disaster recovery recommendation.
* **exclusionReasonForDisasterRecoveryGoals**: 'FailedOverResource' | 'UnsupportedResource' | 'UserSelectedExclusion' | string (ReadOnly): Reason for exclusion from disaster recovery goals.
* **exclusionReasonForHighAvailabilityGoals**: 'FailedOverResource' | 'UnsupportedResource' | 'UserSelectedExclusion' | string (ReadOnly): Reason for exclusion from high availability goals.
* **highAvailabilityAttestationStatus**: 'ManuallyAttested' | 'NotAttested' | string (Required): Flag which depicts whether the Arm resource is manually attested for high availability recommendation.
* **highAvailabilityGoalParticipation**: 'Excluded' | 'Included' | string (Required): Flag which depicts whether the Arm resource is excluded for high availability recommendation.
* **provisioningState**: 'Accepted' | 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'Provisioning' | 'Updating' (ReadOnly): The provisioning state of the goal resource.
* **resourceArmId**: string (Required): The fully qualified ARM resource ID represented by this goal resource.
* **serviceGroupMemberships**: [ServiceGroupMembership](#servicegroupmembership)[] (ReadOnly): List of service groups of which this resource is memberof.
* **userConfirmationForHighAvailability**: [UserConfirmationForHighAvailabilityItem](#userconfirmationforhighavailabilityitem)[]: List of user confirmations for high availability solutions.

## GoalsData
### Properties
* **assignmentId**: string (Required): Arm id of the goal assignment.
* **regionalRecoveryPointEstimatedInMinutes**: 'PT15M' | 'PT1H' | 'PT24H' | 'PT4H' | string: Computed recovery point estimated for the service group in minutes.
* **regionalRecoveryPointObjectiveInMinutes**: 'PT15M' | 'PT1H' | 'PT24H' | 'PT4H' | string: Regional RPO set in resilience goal in minutes.
* **regionalRecoveryPointObjectiveStatus**: 'Healthy' | 'NotEvaluated' | 'Unhealthy' | string | string | string (Required): Regional RPO status of the service group.
* **regionalRecoveryTimeActualInMinutes**: 'PT15M' | 'PT1H' | 'PT24H' | 'PT4H' | string: Computed RTA for the service group in minutes.
* **regionalRecoveryTimeObjectiveInMinutes**: 'PT15M' | 'PT1H' | 'PT24H' | 'PT4H' | string: Regional RTO set in resilience goal in minutes.
* **regionalRecoveryTimeObjectiveStatus**: 'Healthy' | 'NotEvaluated' | 'Unhealthy' | string | string | string (Required): Regional RTO status of the service group.
* **requireDisasterRecovery**: 'NotRequired' | 'NotSelected' | 'Required' | string: Whether the resource is required for disaster recovery.
* **requireHighAvailability**: 'NotRequired' | 'NotSelected' | 'Required' | string: Whether the resource is required for high availability.
* **templateId**: string (Required): Arm id of the goal template.

## GoalTemplateProperties
### Properties
* **errorDetails**: [ErrorDetail](#errordetail) (ReadOnly): Details of any errors encountered during the operation.
* **goalType**: 'Resiliency' | string (Required): Type of Goal Template created by customer
* **provisioningState**: 'Accepted' | 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'Provisioning' | 'Updating' (ReadOnly): Provisioning state
* **regionalRecoveryPointObjective**: string: Regional recovery point objective specified by customer. eg, PT15M for 15 minutes
* **regionalRecoveryTimeObjective**: string: Regional recovery time objective specified by customer. eg, PT15M for 15 minutes
* **requireDisasterRecovery**: 'NotRequired' | 'Required' | string: Option specified by customer under disaster recovery section of goal template
* **requireHighAvailability**: 'NotRequired' | 'Required' | string: Option specified by customer under high availability section of goal template

## HealthModelPropertiesOfDrill
### Properties
* **healthModelId**: string (Required): Full ARM Id of the Health Model.
* **identity**: [AssociatedIdentity](#associatedidentity) (Required): Identity to use for Health Model operations.

## IncludeOrUpdateResource
### Properties
* **faultProperties**: [FaultProperties](#faultproperties): Fault properties.
* **id**: string (Required): Id of the DrillResource to be included (NOT the ARM Id of the underlying resource).

## JobErrorInfo
### Properties
* **errorCode**: string (ReadOnly): A code representing the error.
* **errorMessage**: string (ReadOnly): A detailed message explaining the error.
* **recommendations**: string[] (ReadOnly): A list of recommendations to resolve the error.

## JobExtendedInfo
### Properties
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
* **lastRunState**: 'Cancelled' | 'Cancelling' | 'Completed' | 'CompletedWithWarnings' | 'Failed' | 'InProgress' | 'NotApplicable' | 'NotStarted' | 'Paused' | 'Pending' | 'Skipped' | string (ReadOnly): Status of the last run of this Drill.
* **lastRunTime**: string (ReadOnly): Timestamp of the last run of this Drill.

## ManagedOnBehalfOfConfiguration
### Properties
* **moboBrokerResources**: [MoboBrokerResource](#mobobrokerresource)[] (ReadOnly): Associated MoboBrokerResources.

## ManagedServiceIdentity
### Properties
* **principalId**: string {minLength: 36, maxLength: 36, pattern: "^[0-9a-fA-F]{8}-([0-9a-fA-F]{4}-){3}[0-9a-fA-F]{12}$"} (ReadOnly): The service principal ID of the system assigned identity. This property will only be provided for a system assigned identity.
* **tenantId**: string {minLength: 36, maxLength: 36, pattern: "^[0-9a-fA-F]{8}-([0-9a-fA-F]{4}-){3}[0-9a-fA-F]{12}$"} (ReadOnly): The tenant ID of the system assigned identity. This property will only be provided for a system assigned identity.
* **type**: 'None' | 'SystemAssigned' | 'SystemAssigned,UserAssigned' | 'UserAssigned' | string (Required): The type of managed identity assigned to this resource.
* **userAssignedIdentities**: [TypeSpec.Record](#typespecrecord): The identities assigned to this resource by the user.

## MarkAsCompleteRequest
### Properties
* **drillRunStage**: 'Failover' | 'FailoverReverse' | 'FaultInjection' | 'Reprotect' | 'ReprotectReverse' | 'TestFailover' | 'TestFailoverCleanup' | string (Required): State of the Drill Run.

## MarkAsCompleteResponse
### Properties
* **supportedVerbsForStage**: [SupportedVerbsForStage](#supportedverbsforstage)[] (ReadOnly): Matrix of Actions supported on Operations.

## MetricsPropertiesOfDrill
### Properties
* **identity**: [AssociatedIdentity](#associatedidentity) (Required): Identity to use for metrics operations.
* **metricsToTrack**: [MetricsToTrack](#metricstotrack)[] (Required): Metrics associated with this Drill. These will be tracked through the Drill Run.

## MetricsToTrack
### Properties
* **destinationAmwAccountUrl**: string (Required): Destination AMW account where the time-series data of the metric lives.
* **metricId**: string (Required): Full url of the metric.
* **metricName**: string {minLength: 1} (Required): Name of the metric.

## MoboBrokerResource
### Properties
* **id**: string (ReadOnly): The fully qualified resource ID of the MoboBroker resource.
Example: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}`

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

## RecommendationsData
### Properties
* **highAvailability**: [RecommendationsHighAvailabilityData](#recommendationshighavailabilitydata) (Required): The high availability section of resilience recommendation.

## RecommendationsHighAvailabilityData
### Properties
* **enabledResourceCount**: int: Count of resources that have high availability enabled.
* **evaluationDateTime**: string: The date and time when the high availability recommendations were last evaluated.
* **notEnabledResourceCount**: int: Count of resources that do not have high availability enabled.
* **notEvaluatedResourceCount**: int: Count of resources that have not been evaluated for high availability.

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

## RecoveryChildJobProperties
### Properties
* **duration**: string (ReadOnly): The time elapsed during the execution of this job.
* **endTime**: string (ReadOnly): The end time of the job execution.
* **errorDetails**: [JobErrorInfo](#joberrorinfo): Details of any errors that occurred during the execution of this job.
* **jobExtendedInfo**: [JobExtendedInfo](#jobextendedinfo): Additional information about the job.
* **jobType**: 'RecoveryPlanChild' (Required): Discriminator for the Job Type hierarchy.
* **operation**: string (ReadOnly): The operation that this job is intended to perform.
* **parentJobId**: string (ReadOnly): The unique identifier of the parent job under which this child job exists.
* **parentJobResourceId**: string (ReadOnly): The resource identifier of the parent job's job resource for which this child job is created.
* **parentJobRetryAttempt**: int (ReadOnly): The retry count of the task within the parent job for which this child job is created.
* **parentJobTaskId**: string (ReadOnly): The unique identifier of the task within the parent job for which this child job is created.
* **parentJobTaskName**: string (ReadOnly): The friendly name of the task within the parent job for which this child job is created.
* **protectionSolutionType**: 'AzureNative' | 'AzureSiteRecovery' | 'CrossZoneVMRecovery' | 'CustomRunbook' | 'None' | string (ReadOnly): A setting that indicates the protection solution selected.
* **provisioningState**: 'Accepted' | 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'Provisioning' | 'Updating' (ReadOnly): The provisioning state of the recovery child job.
* **resourceId**: string (ReadOnly): The resource for which this job was created. This is typically the resource that the job is intended to manage or operate on.
* **retryDetails**: [JobRetryDetails](#jobretrydetails)[]: Details of any retries that have been attempted for this job.
* **startTime**: string (ReadOnly): The start time of the job execution.
* **status**: 'Cancelled' | 'Cancelling' | 'Completed' | 'CompletedWithWarnings' | 'Failed' | 'InProgress' | 'NotApplicable' | 'NotStarted' | 'Paused' | 'Pending' | 'Skipped' | string (ReadOnly): The current status of the job execution.
* **userComments**: [JobUserComment](#jobusercomment)[] (ReadOnly): User Comments.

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
* **provisioningState**: 'Accepted' | 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'Provisioning' | 'Updating' (ReadOnly): The provisioning state of the recovery job.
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
* **protectionSolutionType**: 'AzureNative' | 'AzureSiteRecovery' | 'CrossZoneVMRecovery' | 'CustomRunbook' | 'None' | string (ReadOnly): A setting that indicates the protection solution selected.
* **provisioningState**: 'Accepted' | 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'Provisioning' | 'Updating' (ReadOnly): The provisioning state of the recovery job resource.
* **recoveryGroupActionSettings**: [RecoveryGroupActionSettings](#recoverygroupactionsettings) (ReadOnly): The recovery action settings.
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
* **planType**: 'Regional' | 'Zonal' | string (Required, WriteOnly): The type of the recovery orchestration plan, which can be set during creation but cannot be changed afterward.
* **provisioningState**: 'Accepted' | 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'Provisioning' | 'Updating' (ReadOnly): The provisioning state of the recovery orchestration plan.
* **recoveryGroupsSetting**: [RecoveryGroupsSetting](#recoverygroupssetting) (Required): Settings for the recovery orchestration groups associated with the recovery orchestration plan.

## RecoveryPlanPropertiesOfDrill
### Properties
* **identity**: [AssociatedIdentity](#associatedidentity) (Required): Identity to use for RecoveryPlan operations.
* **recoveryPlanId**: string (ReadOnly): Recovery Orchestration plan associated with this Drill.
* **recoveryPlanResourceExcludedCount**: int (ReadOnly): Excluded resource count in RecoveryPlan.

## RecoveryResource
### Properties
* **id**: string (ReadOnly): Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}
* **name**: string {pattern: "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$"} (Required, ReadOnly): The unique name (Guid) of the recovery resource
* **properties**: [RecoveryResourceProperties](#recoveryresourceproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: string (ReadOnly): The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"

## RecoveryResourceProperties
### Properties
* **associatedIdentity**: [AssociatedIdentity](#associatedidentity): Identity details associated to the resource, which will be used for performing any operations on it
* **attentionReasons**: string[] (ReadOnly): Reason for the resource to be in need of attention
* **errorDetails**: [ErrorDetail](#errordetail) (ReadOnly): Error details associated with the resource.
* **inclusionState**: 'Excluded' | 'Included' | string: A state that indicates the resource status with respect to the recovery orchestration plan.
* **needsAttention**: bool (ReadOnly): Indicating if resource needs user attention and action, details will be found in attentionReasons
* **protectionStatus**: 'HighlyAvailable' | 'NotProtected' | 'Protected' | 'Unknown' | string (ReadOnly): A status that indicates the protection status of a resource with an Azure solution for regional or zonal recovery.
* **provisioningState**: 'Accepted' | 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'Provisioning' | 'Updating' (ReadOnly): Provisioning state
* **recoveryGroupId**: string {pattern: "[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$"}: The recovery orchestration group id associated with the recovery resources.
* **recoveryResourceUniqueId**: string {pattern: "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$"} (Required): A unique id for the recovery resource, which is a GUID.
* **resourceId**: string (ReadOnly): Resource ID of the Azure resource associated with the recovery orchestration plan and linked to the recovery resource.
* **resourceLocation**: string (ReadOnly): Original location of the Azure resource associated with the recovery orchestration plan and linked to the recovery resource.
* **resourcePhysicalZones**: string[] (ReadOnly): Physical zones of the Azure resource associated with the recovery orchestration plan and linked to the recovery resource.
* **resourceProtectionSolutions**: [ResourceProtectionSolutionSettings](#resourceprotectionsolutionsettings)[] (ReadOnly): A list of ResourceProtectionSolutions with which the recovery orchestration resource is protected.
* **selectedProtectionSolutionSetting**: [ResourceBaseProtectionSolutionSetting](#resourcebaseprotectionsolutionsetting): Resource protection solution settings of the protection solutions recovery orchestration resource is protected with.
* **selectedProtectionSolutionType**: 'AzureNative' | 'AzureSiteRecovery' | 'CrossZoneVMRecovery' | 'CustomRunbook' | 'None' | string: A setting that indicates the protection solution selected.

## RecoveryResourceQualification
### Properties
* **operationQualificationDetails**: [OperationQualificationDetails](#operationqualificationdetails) (Required): Details of qualification for the operation.
* **recoveryResource**: [RecoveryResource](#recoveryresource) (Required): Recovery orchestration resource.

## RefreshGoalResourcesResponse
### Properties
* **lastRefreshTime**: string: Time when the refresh operation was last performed.
* **resourceCount**: int: Total count of resources under the goal assignment after refresh.

## ReprotectRequest
### Properties
* **reprotectRequestProperties**: [ReprotectRequestProperties](#reprotectrequestproperties): Additional properties for Reprotect.

## ReprotectRequestProperties
### Properties
* **selectedResourceIds**: string[]: Selected recovery resource Ids to be processed. If not provided, all qualified resources will be processed.

## ResourceBaseProtectionSolutionSetting
* **Discriminator**: protectionSolutionType

### Base Properties

### ResourceNativeProtectionSolutionSetting
#### Properties
* **protectionSolutionType**: 'AzureNative' (Required): A setting that indicates the resource protected with which recovery solution.

### ResourceSiteRecoveryProtectionSetting
#### Properties
* **protectionSolutionType**: 'AzureSiteRecovery' (Required): A setting that indicates the resource protected with which recovery solution.
* **reprotectParams**: [ResourceSiteRecoveryReprotectParams](#resourcesiterecoveryreprotectparams): Reprotect params for azure site recovery solution.
* **testFailoverCleanupParams**: [ResourceSiteRecoveryTestFailoverCleanupParams](#resourcesiterecoverytestfailovercleanupparams): Test failover params for azure site recovery solution.
* **testFailoverParams**: [ResourceSiteRecoveryTestFailoverParams](#resourcesiterecoverytestfailoverparams): Test failover params for azure site recovery solution.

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
* **protectionSolutionType**: 'AzureNative' | 'AzureSiteRecovery' | 'CrossZoneVMRecovery' | 'CustomRunbook' | 'None' | string (ReadOnly): A setting that indicates the resource protected with which recovery solution.
* **protectionStatus**: 'HighlyAvailable' | 'NotProtected' | 'Protected' | 'Unknown' | string (ReadOnly): A status that indicates the protection status of a resource with an Azure solution for regional or zonal recovery.
* **recoveryLocations**: string[] (ReadOnly): List of recovery locations of the Azure resource associated with the recovery orchestration plan and linked to the recovery resource.
* **replicaResources**: string[] (ReadOnly): List of Replica resources to which replication is happening.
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

## ServiceGroupMembership
### Properties
* **membershipType**: 'Direct' | 'ThroughResourceGroup' | 'ThroughSubscription' | string (Required): Membership type of the service group to resource.
* **serviceGroupId**: string (Required): Arm Id of the service group.

## ServiceLevelResource
### Properties
* **serviceLevelIndicatorResourceId**: string (Required): The ARM resource ID of the service-level indicator resource.
* **serviceLevelObjectiveResourceId**: string (Required): The ARM resource ID of the service-level objective resource.

## SupportedVerbsForStage
### Properties
* **drillRunStage**: 'Failover' | 'FailoverReverse' | 'FaultInjection' | 'Reprotect' | 'ReprotectReverse' | 'TestFailover' | 'TestFailoverCleanup' | string (Required): Name of stage.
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

## TestFailoverCleanupRequest
### Properties
* **comments**: string {maxLength: 1024}: Comments for test failover cleanup.

## TypeSpec.Record
### Properties
### Additional Properties
* **Additional Properties Type**: [UserAssignedIdentity](#userassignedidentity) | null

## UnifiedResilienceItemProperties
### Properties
* **goals**: [GoalsData](#goalsdata) (Required): Computed and copied data of resilience goals.
* **lastModifiedTime**: string (Required): Last modified time of the unified resilience item.
* **provisioningState**: 'Accepted' | 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'Provisioning' | 'Updating' (ReadOnly): Provisioning state
* **recommendations**: [RecommendationsData](#recommendationsdata) (Required): Computed and copied data of Azure recommendations.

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
* **planType**: 'Basic' | 'Standard' | string: The type of the usage plan.
* **provisioningState**: 'Accepted' | 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'Provisioning' | 'Updating' (ReadOnly): Provisioning state of the usage plan.

## UserConfirmationForHighAvailabilityItem
### Properties
* **confirmationStatus**: 'ApprovalNotNeeded' | 'ApprovalPending' | 'ApprovedByUser' | 'RejectedByUser' | string (Required): The confirmation status of the high availability solution.
* **reasonForRequestingConfirmation**: 'VmInMultiZoneScaleSetStatelessOnly' | 'ZonePinnedZrsDataDisksConditional' | string: The reason for requesting user confirmation for the high availability solution.
* **solutionDisplayName**: 'VmInMultiZoneVmss' | 'ZonePinnedVmWithZrsDisk' | string (Required): The solution display name of the high availability solution.

## ValidateForExecutionProperties
### Properties
* **sourceLocations**: string[] (Required): Physiscal Source locations from where resources to be failed-over or faulted.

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

