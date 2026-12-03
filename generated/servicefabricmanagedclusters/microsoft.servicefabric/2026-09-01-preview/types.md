# Microsoft.ServiceFabric @ 2026-09-01-preview

## Resource Microsoft.ServiceFabric/managedClusters@2026-09-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-09-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): If eTag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.",
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (Required): The geo-location where the resource lives
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [ManagedClusterProperties](#managedclusterproperties): The managed cluster resource properties
* **sku**: [Sku](#sku) (Required): The sku of the managed cluster
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [TrackedResourceTags](#trackedresourcetags): Resource tags.
* **type**: 'Microsoft.ServiceFabric/managedClusters' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.ServiceFabric/managedClusters/applications@2026-09-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-09-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **identity**: [ManagedIdentity](#managedidentity): Describes the managed identities for an Azure resource.
* **location**: string: The geo-location where the resource lives
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [ApplicationResourceProperties](#applicationresourceproperties): The application resource properties.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [ApplicationResourceTags](#applicationresourcetags): Resource tags.
* **type**: 'Microsoft.ServiceFabric/managedClusters/applications' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.ServiceFabric/managedClusters/applications/services@2026-09-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-09-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string: The geo-location where the resource lives
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [ServiceResourceProperties](#serviceresourceproperties): The service resource properties.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [ServiceResourceTags](#serviceresourcetags): Resource tags.
* **type**: 'Microsoft.ServiceFabric/managedClusters/applications/services' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.ServiceFabric/managedClusters/applicationTypes@2026-09-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-09-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string: The geo-location where the resource lives
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [ApplicationTypeResourceProperties](#applicationtyperesourceproperties): The application type name properties
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [ApplicationTypeResourceTags](#applicationtyperesourcetags): Resource tags.
* **type**: 'Microsoft.ServiceFabric/managedClusters/applicationTypes' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.ServiceFabric/managedClusters/applicationTypes/versions@2026-09-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-09-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string: The geo-location where the resource lives
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [ApplicationTypeVersionResourceProperties](#applicationtypeversionresourceproperties): The properties of the application type version resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [ApplicationTypeVersionResourceTags](#applicationtypeversionresourcetags): Resource tags.
* **type**: 'Microsoft.ServiceFabric/managedClusters/applicationTypes/versions' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.ServiceFabric/managedClusters/nodeTypes@2026-09-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-09-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [NodeTypeProperties](#nodetypeproperties): The node type properties
* **sku**: [NodeTypeSku](#nodetypesku): The node type sku.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [NodeTypeTags](#nodetypetags): Resource tags.
* **type**: 'Microsoft.ServiceFabric/managedClusters/nodeTypes' (ReadOnly, DeployTimeConstant): The resource type

## Function applyMaintenanceWindow (Microsoft.ServiceFabric/managedClusters@2026-09-01-preview)
* **Resource**: Microsoft.ServiceFabric/managedClusters
* **ApiVersion**: 2026-09-01-preview
* **Input**: [ApplyMaintenanceWindowRequest](#applymaintenancewindowrequest)
* **Output**: any

## Function deallocate (Microsoft.ServiceFabric/managedClusters/nodeTypes@2026-09-01-preview)
* **Resource**: Microsoft.ServiceFabric/managedClusters/nodeTypes
* **ApiVersion**: 2026-09-01-preview
* **Input**: [NodeTypeActionParameters](#nodetypeactionparameters)
* **Output**: any

## Function deleteNode (Microsoft.ServiceFabric/managedClusters/nodeTypes@2026-09-01-preview)
* **Resource**: Microsoft.ServiceFabric/managedClusters/nodeTypes
* **ApiVersion**: 2026-09-01-preview
* **Input**: [NodeTypeActionParameters](#nodetypeactionparameters)
* **Output**: any

## Function fetchHealth (Microsoft.ServiceFabric/managedClusters/applications@2026-09-01-preview)
* **Resource**: Microsoft.ServiceFabric/managedClusters/applications
* **ApiVersion**: 2026-09-01-preview
* **Input**: [ApplicationFetchHealthRequest](#applicationfetchhealthrequest)
* **Output**: any

## Function fetchUpgradeStatus (Microsoft.ServiceFabric/managedClusters/applications@2026-09-01-preview)
* **Resource**: Microsoft.ServiceFabric/managedClusters/applications
* **ApiVersion**: 2026-09-01-preview
* **Output**: any

## Function getazresiliencystatus (Microsoft.ServiceFabric/managedClusters@2026-09-01-preview)
* **Resource**: Microsoft.ServiceFabric/managedClusters
* **ApiVersion**: 2026-09-01-preview
* **Output**: [ManagedAzResiliencyStatus](#managedazresiliencystatus)

## Function getFaultSimulation (Microsoft.ServiceFabric/managedClusters@2026-09-01-preview)
* **Resource**: Microsoft.ServiceFabric/managedClusters
* **ApiVersion**: 2026-09-01-preview
* **Input**: [FaultSimulationIdContent](#faultsimulationidcontent)
* **Output**: [FaultSimulation](#faultsimulation)

## Function getFaultSimulation (Microsoft.ServiceFabric/managedClusters/nodeTypes@2026-09-01-preview)
* **Resource**: Microsoft.ServiceFabric/managedClusters/nodeTypes
* **ApiVersion**: 2026-09-01-preview
* **Input**: [FaultSimulationIdContent](#faultsimulationidcontent)
* **Output**: [FaultSimulation](#faultsimulation)

## Function getMaintenanceWindowStatus (Microsoft.ServiceFabric/managedClusters@2026-09-01-preview)
* **Resource**: Microsoft.ServiceFabric/managedClusters
* **ApiVersion**: 2026-09-01-preview
* **Output**: [ManagedMaintenanceWindowStatus](#managedmaintenancewindowstatus)

## Function listFaultSimulation (Microsoft.ServiceFabric/managedClusters@2026-09-01-preview)
* **Resource**: Microsoft.ServiceFabric/managedClusters
* **ApiVersion**: 2026-09-01-preview
* **Output**: [FaultSimulationListResult](#faultsimulationlistresult)

## Function listFaultSimulation (Microsoft.ServiceFabric/managedClusters/nodeTypes@2026-09-01-preview)
* **Resource**: Microsoft.ServiceFabric/managedClusters/nodeTypes
* **ApiVersion**: 2026-09-01-preview
* **Output**: [FaultSimulationListResult](#faultsimulationlistresult)

## Function redeploy (Microsoft.ServiceFabric/managedClusters/nodeTypes@2026-09-01-preview)
* **Resource**: Microsoft.ServiceFabric/managedClusters/nodeTypes
* **ApiVersion**: 2026-09-01-preview
* **Input**: [NodeTypeActionParameters](#nodetypeactionparameters)
* **Output**: any

## Function reimage (Microsoft.ServiceFabric/managedClusters/nodeTypes@2026-09-01-preview)
* **Resource**: Microsoft.ServiceFabric/managedClusters/nodeTypes
* **ApiVersion**: 2026-09-01-preview
* **Input**: [NodeTypeActionParameters](#nodetypeactionparameters)
* **Output**: any

## Function reimageAllDisks (Microsoft.ServiceFabric/managedClusters/nodeTypes@2026-09-01-preview)
* **Resource**: Microsoft.ServiceFabric/managedClusters/nodeTypes
* **ApiVersion**: 2026-09-01-preview
* **Input**: [ReimageAllDisksParameters](#reimagealldisksparameters)
* **Output**: any

## Function restart (Microsoft.ServiceFabric/managedClusters/nodeTypes@2026-09-01-preview)
* **Resource**: Microsoft.ServiceFabric/managedClusters/nodeTypes
* **ApiVersion**: 2026-09-01-preview
* **Input**: [NodeTypeActionParameters](#nodetypeactionparameters)
* **Output**: any

## Function restartDeployedCodePackage (Microsoft.ServiceFabric/managedClusters/applications@2026-09-01-preview)
* **Resource**: Microsoft.ServiceFabric/managedClusters/applications
* **ApiVersion**: 2026-09-01-preview
* **Input**: [RestartDeployedCodePackageRequest](#restartdeployedcodepackagerequest)
* **Output**: any

## Function restartReplica (Microsoft.ServiceFabric/managedClusters/applications/services@2026-09-01-preview)
* **Resource**: Microsoft.ServiceFabric/managedClusters/applications/services
* **ApiVersion**: 2026-09-01-preview
* **Input**: [RestartReplicaRequest](#restartreplicarequest)
* **Output**: any

## Function resumeUpgrade (Microsoft.ServiceFabric/managedClusters/applications@2026-09-01-preview)
* **Resource**: Microsoft.ServiceFabric/managedClusters/applications
* **ApiVersion**: 2026-09-01-preview
* **Input**: [RuntimeResumeApplicationUpgradeParameters](#runtimeresumeapplicationupgradeparameters)
* **Output**: any

## Function start (Microsoft.ServiceFabric/managedClusters/nodeTypes@2026-09-01-preview)
* **Resource**: Microsoft.ServiceFabric/managedClusters/nodeTypes
* **ApiVersion**: 2026-09-01-preview
* **Input**: [NodeTypeActionParameters](#nodetypeactionparameters)
* **Output**: any

## Function startFaultSimulation (Microsoft.ServiceFabric/managedClusters@2026-09-01-preview)
* **Resource**: Microsoft.ServiceFabric/managedClusters
* **ApiVersion**: 2026-09-01-preview
* **Input**: [FaultSimulationContentWrapper](#faultsimulationcontentwrapper)
* **Output**: [FaultSimulation](#faultsimulation)

## Function startFaultSimulation (Microsoft.ServiceFabric/managedClusters/nodeTypes@2026-09-01-preview)
* **Resource**: Microsoft.ServiceFabric/managedClusters/nodeTypes
* **ApiVersion**: 2026-09-01-preview
* **Input**: [FaultSimulationContentWrapper](#faultsimulationcontentwrapper)
* **Output**: [FaultSimulation](#faultsimulation)

## Function startRollback (Microsoft.ServiceFabric/managedClusters/applications@2026-09-01-preview)
* **Resource**: Microsoft.ServiceFabric/managedClusters/applications
* **ApiVersion**: 2026-09-01-preview
* **Output**: any

## Function stopFaultSimulation (Microsoft.ServiceFabric/managedClusters@2026-09-01-preview)
* **Resource**: Microsoft.ServiceFabric/managedClusters
* **ApiVersion**: 2026-09-01-preview
* **Input**: [FaultSimulationIdContent](#faultsimulationidcontent)
* **Output**: [FaultSimulation](#faultsimulation)

## Function stopFaultSimulation (Microsoft.ServiceFabric/managedClusters/nodeTypes@2026-09-01-preview)
* **Resource**: Microsoft.ServiceFabric/managedClusters/nodeTypes
* **ApiVersion**: 2026-09-01-preview
* **Input**: [FaultSimulationIdContent](#faultsimulationidcontent)
* **Output**: [FaultSimulation](#faultsimulation)

## Function updateUpgrade (Microsoft.ServiceFabric/managedClusters/applications@2026-09-01-preview)
* **Resource**: Microsoft.ServiceFabric/managedClusters/applications
* **ApiVersion**: 2026-09-01-preview
* **Input**: [RuntimeUpdateApplicationUpgradeParameters](#runtimeupdateapplicationupgradeparameters)
* **Output**: any

## AdditionalNetworkInterfaceConfiguration
### Properties
* **dscpConfiguration**: [SubResource](#subresource): Specifies the DSCP configuration to apply to the network interface.
* **enableAcceleratedNetworking**: bool: Specifies whether the network interface is accelerated networking-enabled.
* **ipConfigurations**: [IpConfiguration](#ipconfiguration)[] (Required): Specifies the IP configurations of the network interface.
* **name**: string (Required): Name of the network interface.

## ApplicationFetchHealthRequest
### Properties
* **deployedApplicationsHealthStateFilter**: 'All' | 'Default' | 'Error' | 'None' | 'Ok' | 'Warning' | string: Allows filtering of the deployed applications health state objects returned in the result of application health query based on their health state.
* **eventsHealthStateFilter**: 'All' | 'Default' | 'Error' | 'None' | 'Ok' | 'Warning' | string: Allows filtering of the health events returned in the response based on health state.
* **excludeHealthStatistics**: bool: Indicates whether the health statistics should be returned as part of the query result. False by default. The statistics show the number of children entities in health state Ok, Warning, and Error.
* **servicesHealthStateFilter**: 'All' | 'Default' | 'Error' | 'None' | 'Ok' | 'Warning' | string: Allows filtering of the services health state objects returned in the result of services health query based on their health state.
* **timeout**: int: Request timeout for the health query in seconds. The default value is 60 seconds.

## ApplicationHealthPolicy
### Properties
* **considerWarningAsError**: bool (Required): Indicates whether warnings are treated with the same severity as errors.
* **defaultServiceTypeHealthPolicy**: [ServiceTypeHealthPolicy](#servicetypehealthpolicy): The health policy used by default to evaluate the health of a service type.
* **maxPercentUnhealthyDeployedApplications**: int (Required): The maximum allowed percentage of unhealthy deployed applications. Allowed values are Byte values from zero to 100.
The percentage represents the maximum tolerated percentage of deployed applications that can be unhealthy before the application is considered in error.
This is calculated by dividing the number of unhealthy deployed applications over the number of nodes where the application is currently deployed on in the cluster.
The computation rounds up to tolerate one failure on small numbers of nodes. Default percentage is zero.
* **serviceTypeHealthPolicyMap**: [ApplicationHealthPolicyServiceTypeHealthPolicyMap](#applicationhealthpolicyservicetypehealthpolicymap): The map with service type health policy per service type name. The map is empty by default.

## ApplicationHealthPolicyServiceTypeHealthPolicyMap
### Properties
### Additional Properties
* **Additional Properties Type**: [ServiceTypeHealthPolicy](#servicetypehealthpolicy)

## ApplicationResourceProperties
### Properties
* **managedIdentities**: [ApplicationUserAssignedIdentity](#applicationuserassignedidentity)[]: List of user assigned identities for the application, each mapped to a friendly name.
* **parameters**: [ApplicationResourcePropertiesParameters](#applicationresourcepropertiesparameters): List of application parameters with overridden values from their default values specified in the application manifest.
* **provisioningState**: string (ReadOnly): The current deployment or provisioning state, which only appears in the response
* **upgradePolicy**: [ApplicationUpgradePolicy](#applicationupgradepolicy): Describes the policy for a monitored application upgrade.
* **version**: string: The version of the application type as defined in the application manifest.
This name must be the full Arm Resource ID for the referenced application type version.

## ApplicationResourcePropertiesParameters
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ApplicationResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ApplicationTypeResourceProperties
### Properties
* **provisioningState**: string (ReadOnly): The current deployment or provisioning state, which only appears in the response.

## ApplicationTypeResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ApplicationTypeVersionResourceProperties
### Properties
* **appPackageUrl**: string (Required): The URL to the application package
* **provisioningState**: string (ReadOnly): The current deployment or provisioning state, which only appears in the response

## ApplicationTypeVersionResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ApplicationTypeVersionsCleanupPolicy
### Properties
* **maxUnusedVersionsToKeep**: int {minValue: 0} (Required): Number of unused versions per application type to keep.

## ApplicationUpgradePolicy
### Properties
* **applicationHealthPolicy**: [ApplicationHealthPolicy](#applicationhealthpolicy): Defines a health policy used to evaluate the health of an application or one of its children entities.
* **forceRestart**: bool: If true, then processes are forcefully restarted during upgrade even when the code version has not changed (the upgrade only changes configuration or data).
* **instanceCloseDelayDuration**: int: Duration in seconds, to wait before a stateless instance is closed, to allow the active requests to drain gracefully. This would be effective when the instance is closing during the application/cluster upgrade, only for those instances which have a non-zero delay duration configured in the service description.
* **recreateApplication**: bool: Determines whether the application should be recreated on update. If value=true, the rest of the upgrade policy parameters are not allowed.
* **rollingUpgradeMonitoringPolicy**: [RollingUpgradeMonitoringPolicy](#rollingupgrademonitoringpolicy): The policy used for monitoring the application upgrade
* **upgradeMode**: 'Monitored' | 'UnmonitoredAuto' | string: The mode used to monitor health during a rolling upgrade. The values are Monitored, and UnmonitoredAuto.
* **upgradeReplicaSetCheckTimeout**: int: The maximum amount of time to block processing of an upgrade domain and prevent loss of availability when there are unexpected issues. When this timeout expires, processing of the upgrade domain will proceed regardless of availability loss issues. The timeout is reset at the start of each upgrade domain. Valid values are between 0 and 42949672925 inclusive. (unsigned 32-bit integer). Unit is in seconds.

## ApplicationUserAssignedIdentity
### Properties
* **name**: string (Required): The friendly name of user assigned identity.
* **principalId**: string (Required): The principal id of user assigned identity.

## ApplyMaintenanceWindowRequest
### Properties
* **duration**: string: Duration of the maintenance window in hh:mm format. If not provided, defaults to 5 hours. Example: 08:30 for 8 and a half hours.
* **startDateTime**: string: Effective start date of the maintenance window in yyyy-MM-dd HH:mm format. If not provided, defaults to the current time.
* **timeZone**: string: Name of the timezone. List of timezones can be obtained by executing [System.TimeZoneInfo]::GetSystemTimeZones() in PowerShell. If not provided, defaults to UTC. Example: Pacific Standard Time, UTC, W. Europe Standard Time, Korea Standard Time, Central Australia Standard Time.

## AzureActiveDirectory
### Properties
* **clientApplication**: string: Azure active directory client application id.
* **clusterApplication**: string: Azure active directory cluster application id.
* **tenantId**: string: Azure active directory tenant id.

## ClientCertificate
### Properties
* **commonName**: string: Certificate common name.
* **isAdmin**: bool (Required): Indicates if the client certificate has admin access to the cluster. Non admin clients can perform only read only operations on the cluster.
* **issuerThumbprint**: string: Issuer thumbprint for the certificate. Only used together with CommonName.
* **thumbprint**: string: Certificate thumbprint.

## ClusterHealthPolicy
### Properties
* **maxPercentUnhealthyApplications**: int {minValue: 0, maxValue: 100} (Required): The maximum allowed percentage of unhealthy applications before reporting an error. For example, to allow 10% of applications to be unhealthy, this value would be 10.

The percentage represents the maximum tolerated percentage of applications that can be unhealthy before the cluster is considered in error.
If the percentage is respected but there is at least one unhealthy application, the health is evaluated as Warning.
This is calculated by dividing the number of unhealthy applications over the total number of application instances in the cluster, excluding applications of application types that are included in the ApplicationTypeHealthPolicyMap.
The computation rounds up to tolerate one failure on small numbers of applications. Default percentage is zero.
* **maxPercentUnhealthyNodes**: int {minValue: 0, maxValue: 100} (Required): The maximum allowed percentage of unhealthy nodes before reporting an error. For example, to allow 10% of nodes to be unhealthy, this value would be 10.

The percentage represents the maximum tolerated percentage of nodes that can be unhealthy before the cluster is considered in error.
If the percentage is respected but there is at least one unhealthy node, the health is evaluated as Warning.
The percentage is calculated by dividing the number of unhealthy nodes over the total number of nodes in the cluster.
The computation rounds up to tolerate one failure on small numbers of nodes. Default percentage is zero.

In large clusters, some nodes will always be down or out for repairs, so this percentage should be configured to tolerate that.

## ClusterMonitoringPolicy
### Properties
* **healthCheckRetryTimeout**: string (Required): The amount of time to retry health evaluation when the application or cluster is unhealthy before the upgrade rolls back. The timeout can be in either hh:mm:ss or in d.hh:mm:ss.ms format.
* **healthCheckStableDuration**: string (Required): The amount of time that the application or cluster must remain healthy before the upgrade proceeds to the next upgrade domain. The duration can be in either hh:mm:ss or in d.hh:mm:ss.ms format.
* **healthCheckWaitDuration**: string (Required): The length of time to wait after completing an upgrade domain before performing health checks. The duration can be in either hh:mm:ss or in d.hh:mm:ss.ms format.
* **upgradeDomainTimeout**: string (Required): The amount of time each upgrade domain has to complete before the upgrade rolls back. The timeout can be in either hh:mm:ss or in d.hh:mm:ss.ms format.
* **upgradeTimeout**: string (Required): The amount of time the overall upgrade has to complete before the upgrade rolls back. The timeout can be in either hh:mm:ss or in d.hh:mm:ss.ms format.

## ClusterUpgradeDeltaHealthPolicy
### Properties
* **maxPercentDeltaUnhealthyApplications**: int {minValue: 0, maxValue: 100}: The maximum allowed percentage of applications health degradation allowed during cluster upgrades.
The delta is measured between the state of the applications at the beginning of upgrade and the state of the applications at the time of the health evaluation.
The check is performed after every upgrade domain upgrade completion to make sure the global state of the cluster is within tolerated limits. System services are not included in this.
NOTE: This value will overwrite the value specified in properties.UpgradeDescription.HealthPolicy.MaxPercentUnhealthyApplications
* **maxPercentDeltaUnhealthyNodes**: int {minValue: 0, maxValue: 100} (Required): The maximum allowed percentage of nodes health degradation allowed during cluster upgrades.
The delta is measured between the state of the nodes at the beginning of upgrade and the state of the nodes at the time of the health evaluation.
The check is performed after every upgrade domain upgrade completion to make sure the global state of the cluster is within tolerated limits.
* **maxPercentUpgradeDomainDeltaUnhealthyNodes**: int {minValue: 0, maxValue: 100}: The maximum allowed percentage of upgrade domain nodes health degradation allowed during cluster upgrades.
The delta is measured between the state of the upgrade domain nodes at the beginning of upgrade and the state of the upgrade domain nodes at the time of the health evaluation.
The check is performed after every upgrade domain upgrade completion for all completed upgrade domains to make sure the state of the upgrade domains is within tolerated limits.

## ClusterUpgradePolicy
### Properties
* **deltaHealthPolicy**: [ClusterUpgradeDeltaHealthPolicy](#clusterupgradedeltahealthpolicy): The cluster delta health policy defines a health policy used to evaluate the health of the cluster during a cluster upgrade.
* **forceRestart**: bool: If true, then processes are forcefully restarted during upgrade even when the code version has not changed (the upgrade only changes configuration or data).
* **healthPolicy**: [ClusterHealthPolicy](#clusterhealthpolicy): The cluster health policy defines a health policy used to evaluate the health of the cluster during a cluster upgrade.
* **monitoringPolicy**: [ClusterMonitoringPolicy](#clustermonitoringpolicy): The cluster monitoring policy describes the parameters for monitoring an upgrade in Monitored mode.
* **upgradeReplicaSetCheckTimeout**: string: The maximum amount of time to block processing of an upgrade domain and prevent loss of availability when there are unexpected issues.
When this timeout expires, processing of the upgrade domain will proceed regardless of availability loss issues.
The timeout is reset at the start of each upgrade domain. The timeout can be in either hh:mm:ss or in d.hh:mm:ss.ms format.
This value must be between 00:00:00 and 49710.06:28:15 (unsigned 32 bit integer for seconds)

## EndpointRangeDescription
### Properties
* **endPort**: int (Required): End port of a range of ports
* **startPort**: int (Required): Starting port of a range of ports

## FaultSimulation
### Properties
* **details**: [FaultSimulationDetails](#faultsimulationdetails): Fault simulation details
* **endTime**: string: The end time of the fault simulation.
* **simulationId**: string: unique identifier for the fault simulation.
* **startTime**: string: The start time of the fault simulation.
* **status**: 'Active' | 'Done' | 'StartFailed' | 'Starting' | 'StopFailed' | 'Stopping' | string: Fault simulation status

## FaultSimulationConstraints
### Properties
* **expirationTime**: string: The absolute expiration timestamp (UTC) after which this fault simulation should be stopped if it's still active.

## FaultSimulationContent
* **Discriminator**: faultKind

### Base Properties
* **constraints**: [FaultSimulationConstraints](#faultsimulationconstraints): Constraints for Fault Simulation action.
* **force**: bool: Force the action to go through without any check on the cluster.

### ZoneFaultSimulationContent
#### Properties
* **faultKind**: 'Zone' (Required): The kind of fault to be simulated.
* **zones**: string[]: Indicates the zones of the fault simulation.


## FaultSimulationContentWrapper
### Properties
* **parameters**: [FaultSimulationContent](#faultsimulationcontent) (Required): Parameters for Fault Simulation start action.

## FaultSimulationDetails
### Properties
* **clusterId**: string: unique identifier for the cluster resource.
* **nodeTypeFaultSimulation**: [NodeTypeFaultSimulation](#nodetypefaultsimulation)[]: List of node type simulations associated with the cluster fault simulation.
* **operationId**: string: unique identifier for the operation associated with the fault simulation.
* **parameters**: [FaultSimulationContent](#faultsimulationcontent): Fault simulation parameters.

## FaultSimulationIdContent
### Properties
* **simulationId**: string (Required): unique identifier for the fault simulation.

## FaultSimulationListResult
### Properties
* **nextLink**: string: The link to the next page of items
* **value**: [FaultSimulation](#faultsimulation)[] (Required): The FaultSimulation items on this page

## FrontendConfiguration
### Properties
* **applicationGatewayBackendAddressPoolId**: string: The resource Id of application gateway backend address pool. The format of the resource Id is '/subscriptions/<subscriptionId>/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/applicationGateways/{applicationGatewayName}/backendAddressPools/{backendAddressPoolName}'.
* **ipAddressType**: 'IPv4' | 'IPv6' | string: The IP address type of this frontend configuration. If omitted the default value is IPv4.
* **loadBalancerBackendAddressPoolId**: string: The resource Id of the Load Balancer backend address pool that the VM instances of the node type are associated with. The format of the resource Id is '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/loadBalancers/{loadBalancerName}/backendAddressPools/{backendAddressPoolName}'.
* **loadBalancerInboundNatPoolId**: string: The resource Id of the Load Balancer inbound NAT pool that the VM instances of the node type are associated with. The format of the resource Id is '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/loadBalancers/{loadBalancerName}/inboundNatPools/{inboundNatPoolName}'.

## HostEndpointSettings
### Properties
* **inVMAccessControlProfileReferenceId**: string: Specifies the InVMAccessControlProfileVersion resource id in the format of /subscriptions/{SubscriptionId}/resourceGroups/{ResourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/inVMAccessControlProfiles/{profile}/versions/{version}
* **mode**: string: Specifies the execution mode. In Audit mode, the system acts as if it is enforcing the access control policy, including emitting access denial entries in the logs but it does not actually deny any requests to host endpoints. In Enforce mode, the system will enforce the access control and it is the recommended mode of operation.

## IpConfiguration
### Properties
* **applicationGatewayBackendAddressPools**: [SubResource](#subresource)[]: Specifies an array of references to backend address pools of application gateways. A node type can reference backend address pools of multiple application gateways. Multiple node types cannot use the same application gateway.
* **loadBalancerBackendAddressPools**: [SubResource](#subresource)[]: Specifies an array of references to backend address pools of load balancers. A node type can reference backend address pools of one public and one internal load balancer. Multiple node types cannot use the same basic sku load balancer.
* **loadBalancerInboundNatPools**: [SubResource](#subresource)[]: Specifies an array of references to inbound Nat pools of the load balancers. A node type can reference inbound nat pools of one public and one internal load balancer. Multiple node types cannot use the same basic sku load balancer.
* **name**: string (Required): Name of the network interface.
* **privateIPAddressVersion**: 'IPv4' | 'IPv6' | string: Specifies whether the IP configuration's private IP is IPv4 or IPv6. Default is IPv4.
* **publicIPAddressConfiguration**: [PublicIPAddressConfiguration](#publicipaddressconfiguration): The public IP address configuration of the network interface.
* **subnet**: [SubResource](#subresource): Specifies the subnet of the network interface.

## IpTag
### Properties
* **ipTagType**: string (Required): IP tag type. Example: FirstPartyUsage.
* **tag**: string (Required): IP tag associated with the public IP. Example: SQL, Storage etc.

## LoadBalancingRule
### Properties
* **backendPort**: int {minValue: 1, maxValue: 65534} (Required): The port used for internal connections on the endpoint. Acceptable values are between 1 and 65535.
* **frontendPort**: int {minValue: 1, maxValue: 65534} (Required): The port for the external endpoint. Port numbers for each rule must be unique within the Load Balancer. Acceptable values are between 1 and 65534.
* **loadDistribution**: string: The load distribution policy for this rule.
* **probePort**: int {minValue: 1, maxValue: 65534}: The prob port used by the load balancing rule. Acceptable values are between 1 and 65535.
* **probeProtocol**: 'http' | 'https' | 'tcp' | string (Required): the reference to the load balancer probe used by the load balancing rule.
* **probeRequestPath**: string: The probe request path. Only supported for HTTP/HTTPS probes.
* **protocol**: 'tcp' | 'udp' | string (Required): The reference to the transport protocol used by the load balancing rule.

## ManagedAzResiliencyStatus
### Properties
* **baseResourceStatus**: [ResourceAzStatus](#resourceazstatus)[]: List of Managed VM Sizes for Service Fabric Managed Clusters.
* **isClusterZoneResilient**: bool (ReadOnly): URL to get the next set of Managed VM Sizes if there are any.

## ManagedClusterProperties
### Properties
* **addonFeatures**: ('BackupRestoreService' | 'DnsService' | 'ResourceMonitorService' | string)[]: List of add-on features to enable on the cluster.
* **adminPassword**: string {sensitive}: VM admin user password.
* **adminUserName**: string (Required): VM admin user name.
* **allocatedOutboundPorts**: int: The number of outbound ports allocated for SNAT for each node in the backend pool of the default load balancer. The default value is 0 which provides dynamic port allocation based on pool size.
* **allowRdpAccess**: bool: Setting this to true enables RDP access to the VM. The default NSG rule opens RDP port to Internet which can be overridden with custom Network Security Rules. The default value for this setting is false.
* **applicationTypeVersionsCleanupPolicy**: [ApplicationTypeVersionsCleanupPolicy](#applicationtypeversionscleanuppolicy): The policy used to clean up unused versions.
* **autoGeneratedDomainNameLabelScope**: 'NoReuse' | 'ResourceGroupReuse' | 'SubscriptionReuse' | 'TenantReuse' | string: This property is the entry point to using a public CA cert for your cluster cert. It specifies the level of reuse allowed for the custom FQDN created, matching the subject of the public CA cert.
* **auxiliarySubnets**: [Subnet](#subnet)[]: Auxiliary subnets for the cluster.
* **azureActiveDirectory**: [AzureActiveDirectory](#azureactivedirectory): The AAD authentication settings of the cluster.
* **clientConnectionPort**: int: The port used for client connections to the cluster.
* **clients**: [ClientCertificate](#clientcertificate)[]: Client certificates that are allowed to manage the cluster.
* **clusterCertificateThumbprints**: string[] (ReadOnly): List of thumbprints of the cluster certificates.
* **clusterCodeVersion**: string: The Service Fabric runtime version of the cluster. This property is required when **clusterUpgradeMode** is set to 'Manual'. To get list of available Service Fabric versions for new clusters use [ClusterVersion API](./ClusterVersion.md). To get the list of available version for existing clusters use **availableClusterVersions**.
* **clusterId**: string (ReadOnly): A service generated unique identifier for the cluster resource.
* **clusterState**: 'BaselineUpgrade' | 'Deploying' | 'Ready' | 'UpgradeFailed' | 'Upgrading' | 'WaitingForNodes' | string (ReadOnly): The current state of the cluster.
* **clusterUpgradeCadence**: 'Wave0' | 'Wave1' | 'Wave2' | string: Indicates when new cluster runtime version upgrades will be applied after they are released. By default is Wave0. Only applies when **clusterUpgradeMode** is set to 'Automatic'.
* **clusterUpgradeMode**: 'Automatic' | 'Manual' | string: The upgrade mode of the cluster when new Service Fabric runtime version is available.
* **ddosProtectionPlanId**: string: Specify the resource id of a DDoS network protection plan that will be associated with the virtual network of the cluster.
* **dnsName**: string (Required): The cluster dns name.
* **enableAutoOSUpgrade**: bool: Enables automatic OS upgrade for node types created using OS images with version 'latest'. The default value for this setting is false.
* **enableHttpGatewayExclusiveAuthMode**: bool: If true, token-based authentication is not allowed on the HttpGatewayEndpoint. This is required to support TLS versions 1.3 and above. If token-based authentication is used, HttpGatewayTokenAuthConnectionPort must be defined.
* **enableIpv6**: bool: Setting this to true creates IPv6 address space for the default VNet used by the cluster. This setting cannot be changed once the cluster is created. The default value for this setting is false.
* **enableOutboundOnlyNodeTypes**: bool: Enable the creation of node types with only outbound traffic enabled. If set, a separate load balancer backend pool will be created for node types with inbound traffic enabled. Can only be set at the time of cluster creation.
* **enableServicePublicIP**: bool: Setting this to true will link the IPv4 address as the ServicePublicIP of the IPv6 address. It can only be set to True if IPv6 is enabled on the cluster.
* **fabricSettings**: [SettingsSectionDescription](#settingssectiondescription)[]: The list of custom fabric settings to configure the cluster.
* **fqdn**: string (ReadOnly): The fully qualified domain name associated with the public load balancer of the cluster.
* **httpGatewayConnectionPort**: int: The port used for HTTP connections to the cluster.
* **httpGatewayTokenAuthConnectionPort**: int: The port used for token-auth based HTTPS connections to the cluster. Cannot be set to the same port as HttpGatewayEndpoint.
* **ipTags**: [IpTag](#iptag)[]: The list of IP tags associated with the default public IP address of the cluster.
* **ipv4Address**: string (ReadOnly): The IPv4 address associated with the public load balancer of the cluster.
* **ipv6Address**: string (ReadOnly): IPv6 address for the cluster if IPv6 is enabled.
* **loadBalancingRules**: [LoadBalancingRule](#loadbalancingrule)[]: Load balancing rules that are applied to the public load balancer of the cluster.
* **networkSecurityRules**: [NetworkSecurityRule](#networksecurityrule)[]: Custom Network Security Rules that are applied to the Virtual Network of the cluster.
* **provisioningState**: 'Canceled' | 'Created' | 'Creating' | 'Deleted' | 'Deleting' | 'Failed' | 'None' | 'Other' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the managed cluster resource.
* **publicIPPrefixId**: string: Specify the resource id of a public IPv4 prefix that the load balancer will allocate a public IPv4 address from. This setting cannot be changed once the cluster is created.
* **publicIPv6PrefixId**: string: Specify the resource id of a public IPv6 prefix that the load balancer will allocate a public IPv6 address from. This setting cannot be changed once the cluster is created.
* **serviceEndpoints**: [ServiceEndpoint](#serviceendpoint)[]: Service endpoints for subnets in the cluster.
* **skipManagedNsgAssignment**: bool: Determines whether to skip the assignment of the managed network security group (SF-NSG) to the cluster subnet when using a bring-your-own virtual network (BYOVNET) configuration. The default value is false.
* **subnetId**: string: If specified, the node types for the cluster are created in this subnet instead of the default VNet. The **networkSecurityRules** specified for the cluster are also applied to this subnet. This setting cannot be changed once the cluster is created.
* **upgradeDescription**: [ClusterUpgradePolicy](#clusterupgradepolicy): The policy to use when upgrading the cluster.
* **useCustomVnet**: bool: For new clusters, this parameter indicates that it uses Bring your own VNet, but the subnet is specified at node type level; and for such clusters, the subnetId property is required for node types.
* **VMImage**: string: The VM image the node types are configured with. This property controls the Service Fabric component packages to be used for the cluster. Allowed values are: 'Windows'. The default value is 'Windows'.
* **zonalResiliency**: bool: Indicates if the cluster has zone resiliency.
* **zonalUpdateMode**: 'Fast' | 'Standard' | string: Indicates the update mode for Cross Az clusters.

## ManagedIdentity
### Properties
* **principalId**: string (ReadOnly): The principal id of the managed identity. This property will only be provided for a system assigned identity.
* **tenantId**: string (ReadOnly): The tenant id of the managed identity. This property will only be provided for a system assigned identity.
* **type**: 'None' | 'SystemAssigned' | 'SystemAssigned, UserAssigned' | 'UserAssigned': The type of managed identity for the resource.
* **userAssignedIdentities**: [ManagedIdentityUserAssignedIdentities](#managedidentityuserassignedidentities): The list of user identities associated with the resource. The user identity dictionary key references will be ARM resource ids in the form:
'/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.

## ManagedIdentityUserAssignedIdentities
### Properties
### Additional Properties
* **Additional Properties Type**: [UserAssignedIdentity](#userassignedidentity)

## ManagedMaintenanceWindowStatus
### Properties
* **canApplyUpdates**: bool (ReadOnly): If updates can be applied.
* **isRegionReady**: bool (ReadOnly): Indicates if the region is ready to configure maintenance windows.
* **isWindowActive**: bool (ReadOnly): If maintenance window is active.
* **isWindowEnabled**: bool (ReadOnly): If maintenance window is enabled on this cluster.
* **lastWindowEndTimeUTC**: string (ReadOnly): Last window end time in UTC.
* **lastWindowStartTimeUTC**: string (ReadOnly): Last window start time in UTC.
* **lastWindowStatusUpdateAtUTC**: string (ReadOnly): Last window update time in UTC.

## NetworkSecurityRule
### Properties
* **access**: 'allow' | 'deny' | string (Required): The network traffic is allowed or denied.
* **description**: string: Network security rule description.
* **destinationAddressPrefix**: string: The destination address prefix. CIDR or destination IP range. Asterisk '*' can also be used to match all source IPs. Default tags such as 'VirtualNetwork', 'AzureLoadBalancer' and 'Internet' can also be used.
* **destinationAddressPrefixes**: string[]: The destination address prefixes. CIDR or destination IP ranges.
* **destinationPortRange**: string: he destination port or range. Integer or range between 0 and 65535. Asterisk '*' can also be used to match all ports.
* **destinationPortRanges**: string[]: The destination port ranges.
* **direction**: 'inbound' | 'outbound' | string (Required): Network security rule direction.
* **name**: string (Required): Network security rule name.
* **priority**: int {minValue: 1000, maxValue: 3000} (Required): The priority of the rule. The value can be in the range 1000 to 3000. Values outside this range are reserved for Service Fabric ManagerCluster Resource Provider. The priority number must be unique for each rule in the collection. The lower the priority number, the higher the priority of the rule.
* **protocol**: 'ah' | 'esp' | 'http' | 'https' | 'icmp' | 'tcp' | 'udp' | string (Required): Network protocol this rule applies to.
* **sourceAddressPrefix**: string: The CIDR or source IP range. Asterisk '*' can also be used to match all source IPs. Default tags such as 'VirtualNetwork', 'AzureLoadBalancer' and 'Internet' can also be used. If this is an ingress rule, specifies where network traffic originates from.
* **sourceAddressPrefixes**: string[]: The CIDR or source IP ranges.
* **sourcePortRange**: string: The source port or range. Integer or range between 0 and 65535. Asterisk '*' can also be used to match all ports.
* **sourcePortRanges**: string[]: The source port ranges.

## NodeTypeActionParameters
### Properties
* **force**: bool: Force the action to go through.
* **nodes**: string[]: List of node names from the node type.
* **updateType**: 'ByUpgradeDomain' | 'Default' | string: Specifies the way the operation will be performed.

## NodeTypeFaultSimulation
### Properties
* **nodeTypeName**: string: Node type name.
* **operationId**: string: Current or latest asynchronous operation identifier on the node type.
* **operationStatus**: 'Aborted' | 'Canceled' | 'Created' | 'Failed' | 'Started' | 'Succeeded' | string (ReadOnly): Current or latest asynchronous operation status on the node type
* **status**: 'Active' | 'Done' | 'StartFailed' | 'Starting' | 'StopFailed' | 'Stopping' | string: Fault simulation status

## NodeTypeNatConfig
### Properties
* **backendPort**: int {minValue: 1, maxValue: 65535}: The internal port for the NAT configuration.
* **frontendPortRangeEnd**: int {minValue: 1, maxValue: 65534}: The port range end for the external endpoint.
* **frontendPortRangeStart**: int {minValue: 1, maxValue: 65534}: The port range start for the external endpoint.

## NodeTypeProperties
### Properties
* **additionalDataDisks**: [VmssDataDisk](#vmssdatadisk)[]: Additional managed data disks.
* **additionalNetworkInterfaceConfigurations**: [AdditionalNetworkInterfaceConfiguration](#additionalnetworkinterfaceconfiguration)[]: Specifies the settings for any additional secondary network interfaces to attach to the node type.
* **applicationPorts**: [EndpointRangeDescription](#endpointrangedescription): The range of ports from which cluster assigned port to Service Fabric applications.
* **capacities**: [NodeTypePropertiesCapacities](#nodetypepropertiescapacities): The capacity tags applied to the nodes in the node type, the cluster resource manager uses these tags to understand how much resource a node has.
* **computerNamePrefix**: string: Specifies the computer name prefix. Limited to 9 characters. If specified, allows for a longer name to be specified for the node type name.
* **dataDiskCaching**: 'None' | 'ReadOnly' | 'ReadWrite' | string: Specifies the caching requirements for the primary Service Fabric data disk. Possible values include: None, ReadOnly, ReadWrite.
* **dataDiskIOPSReadWrite**: int: Specifies the Read-Write IOPS for the primary Service Fabric data disk.
* **dataDiskLetter**: string {pattern: "^[a-zA-Z]{1}$"}: Managed data disk letter. It can not use the reserved letter C or D and it can not change after created.
* **dataDiskMBpsReadWrite**: int: Specifies the bandwidth in MB per second for the primary Service Fabric data disk.
* **dataDiskSizeGB**: int: Disk size for the managed disk attached to the vms on the node type in GBs.
* **dataDiskType**: 'PremiumV2_LRS' | 'Premium_LRS' | 'Premium_ZRS' | 'StandardSSD_LRS' | 'StandardSSD_ZRS' | 'Standard_LRS' | string: Managed data disk type. Specifies the storage account type for the managed disk
* **dataDiskWriteAcceleratorEnabled**: bool: Specifies whether write accelerator should be enabled or disabled on the primary Service Fabric data disk.
* **dscpConfigurationId**: string: Specifies the resource id of the DSCP configuration to apply to the node type network interface.
* **enableAcceleratedNetworking**: bool: Specifies whether the network interface is accelerated networking-enabled.
* **enableEncryptionAtHost**: bool: Enable or disable the Host Encryption for the virtual machines on the node type. This will enable the encryption for all the disks including Resource/Temp disk at host itself. Default: The Encryption at host will be disabled unless this property is set to true for the resource.
* **enableNodePublicIP**: bool: Specifies whether each node is allocated its own public IPv4 address. This is only supported on secondary node types with custom Load Balancers.
* **enableNodePublicIPv6**: bool: Specifies whether each node is allocated its own public IPv6 address. This is only supported on secondary node types with custom Load Balancers.
* **enableOverProvisioning**: bool: Specifies whether the node type should be overprovisioned. It is only allowed for stateless node types.
* **enableResilientEphemeralOsDisk**: bool: Specifies whether the node type should use a resilient ephemeral OS disk when using a supported SKU size. A resilient ephemeral OS disk provides improved reliability for ephemeral OS disks by enabling full caching.
* **ephemeralPorts**: [EndpointRangeDescription](#endpointrangedescription): The range of ephemeral ports that nodes in this node type should be configured with.
* **evictionPolicy**: 'Deallocate' | 'Delete' | string: Specifies the eviction policy for virtual machines in a SPOT node type. Default is Delete.
* **frontendConfigurations**: [FrontendConfiguration](#frontendconfiguration)[]: Indicates the node type uses its own frontend configurations instead of the default one for the cluster. This setting can only be specified for non-primary node types and can not be added or removed after the node type is created.
* **hostGroupId**: string: Specifies the full host group resource Id. This property is used for deploying on azure dedicated hosts.
* **isOutboundOnly**: bool: Specifies the node type should be configured for only outbound traffic and not inbound traffic.
* **isPrimary**: bool (Required): Indicates the Service Fabric system services for the cluster will run on this node type. This setting cannot be changed once the node type is created.
* **isSpotVM**: bool: Indicates whether the node type will be Spot Virtual Machines. Azure will allocate the VMs if there is capacity available and the VMs can be evicted at any time.
* **isStateless**: bool: Indicates if the node type can only host Stateless workloads.
* **multiplePlacementGroups**: bool: Indicates if scale set associated with the node type can be composed of multiple placement groups.
* **natConfigurations**: [NodeTypeNatConfig](#nodetypenatconfig)[]: Specifies the NAT configuration on default public Load Balancer for the node type. This is only supported for node types use the default public Load Balancer.
* **natGatewayId**: string: Specifies the resource id of a NAT Gateway to attach to the subnet of this node type. Node type must use custom load balancer.
* **networkSecurityRules**: [NetworkSecurityRule](#networksecurityrule)[]: The Network Security Rules for this node type. This setting can only be specified for node types that are configured with frontend configurations.
* **placementProperties**: [NodeTypePropertiesPlacementProperties](#nodetypepropertiesplacementproperties): The placement tags applied to nodes in the node type, which can be used to indicate where certain services (workload) should run.
* **provisioningState**: 'Canceled' | 'Created' | 'Creating' | 'Deleted' | 'Deleting' | 'Failed' | 'None' | 'Other' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the node type resource.
* **proxyAgentSettings**: [ProxyAgentSettings](#proxyagentsettings): Specifies the settings for the proxy agent on the node type.
* **scaleInPolicy**: [ScaleInPolicy](#scaleinpolicy): Specifies the scale in policy for the node type, which will be used when scale in happens on the cluster. If not specified, the default is Default which means the platform will decide which nodes to remove during scale in.
* **secureBootEnabled**: bool: Specifies whether secure boot should be enabled on the nodeType. Can only be used with TrustedLaunch and ConfidentialVM SecurityType.
* **securityEncryptionType**: 'DiskWithVMGuestState' | 'VMGuestStateOnly' | string: Specifies the EncryptionType of the managed disk. It is set to DiskWithVMGuestState for encryption of the managed disk along with VMGuestState blob and VMGuestStateOnly for encryption of just the VMGuestState blob. Note: It can be set for only Confidential VMs.
* **securityType**: 'ConfidentialVM' | 'Standard' | 'TrustedLaunch' | string: Specifies the security type of the nodeType. Supported values include Standard, TrustedLaunch and ConfidentialVM.
* **serviceArtifactReferenceId**: string: Specifies the service artifact reference id used to set same image version for all virtual machines in the scale set when using 'latest' image version.
* **skuProfile**: [SkuProfile](#skuprofile): Specifies the sku profile for the node type when vmSize is set to Mix. This allows specifying multiple VM sizes and an allocation strategy for Instance Mix scenarios.
* **spotRestoreTimeout**: string: Indicates the time duration after which the platform will not try to restore the VMSS SPOT instances specified as ISO 8601.
* **subnetId**: string: Indicates the resource id of the subnet for the node type.
* **useDefaultPublicLoadBalancer**: bool: Specifies whether the use public load balancer. If not specified and the node type doesn't have its own frontend configuration, it will be attached to the default load balancer. If the node type uses its own Load balancer and useDefaultPublicLoadBalancer is true, then the frontend has to be an Internal Load Balancer. If the node type uses its own Load balancer and useDefaultPublicLoadBalancer is false or not set, then the custom load balancer must include a public load balancer to provide outbound connectivity.
* **useEphemeralOSDisk**: bool: Indicates whether to use ephemeral os disk. The sku selected on the vmSize property needs to support this feature.
* **useTempDataDisk**: bool: Specifies whether to use the temporary disk for the service fabric data root, in which case no managed data disk will be attached and the temporary disk will be used. It is only allowed for stateless node types.
* **vmApplications**: [VmApplication](#vmapplication)[]: Specifies the gallery applications that should be made available to the underlying VMSS.
* **vmExtensions**: [VmssExtension](#vmssextension)[]: Set of extensions that should be installed onto the virtual machines.
* **vmImageOffer**: string: The offer type of the Azure Virtual Machines Marketplace image. For example, UbuntuServer or WindowsServer.
* **vmImagePlan**: [VmImagePlan](#vmimageplan): Specifies information about the marketplace image used to create the virtual machine. This element is only used for marketplace images. Before you can use a marketplace image from an API, you must enable the image for programmatic use. In the Azure portal, find the marketplace image that you want to use and then click Want to deploy programmatically, Get Started ->. Enter any required information and then click Save.
* **vmImagePublisher**: string: The publisher of the Azure Virtual Machines Marketplace image. For example, Canonical or MicrosoftWindowsServer.
* **vmImageResourceId**: string: Indicates the resource id of the vm image. This parameter is used for custom vm image.
* **vmImageSku**: string: The SKU of the Azure Virtual Machines Marketplace image. For example, 14.04.0-LTS or 2012-R2-Datacenter.
* **vmImageVersion**: string: The version of the Azure Virtual Machines Marketplace image. A value of 'latest' can be specified to select the latest version of an image. If omitted, the default is 'latest'.
* **vmInstanceCount**: int {minValue: -1, maxValue: 2147483647} (Required): The number of nodes in the node type. **Values:** -1 - Use when auto scale rules are configured or sku.capacity is defined 0 - Not supported >0 - Use for manual scale.
* **vmManagedIdentity**: [VmManagedIdentity](#vmmanagedidentity): Identities to assign to the virtual machine scale set under the node type.
* **vmSecrets**: [VaultSecretGroup](#vaultsecretgroup)[]: The secrets to install in the virtual machines.
* **vmSetupActions**: ('EnableContainers' | 'EnableHyperV' | string)[]: Specifies the actions to be performed on the vms before bootstrapping the service fabric runtime.
* **vmSharedGalleryImageId**: string: Indicates the resource id of the vm shared galleries image. This parameter is used for custom vm image.
* **vmSize**: string: The size of virtual machines in the pool. All virtual machines in a pool are the same size. For example, Standard_D3.
* **zoneBalance**: bool: Setting this to true allows stateless node types to scale out without equal distribution across zones.
* **zones**: string[]: Specifies the availability zones where the node type would span across. If the cluster is not spanning across availability zones, initiates az migration for the cluster.

## NodeTypePropertiesCapacities
### Properties
### Additional Properties
* **Additional Properties Type**: string

## NodeTypePropertiesPlacementProperties
### Properties
### Additional Properties
* **Additional Properties Type**: string

## NodeTypeSku
### Properties
* **capacity**: int {minValue: 1, maxValue: 2147483647} (Required): The number of nodes in the node type. If present in request it will override properties.vmInstanceCount.
* **name**: string: The sku name. Name is internally generated and is used in auto-scale scenarios. Property does not allow to be changed to other values than generated. To avoid deployment errors please omit the property.
* **tier**: string: Specifies the tier of the node type. Possible Values: **Standard**

## NodeTypeTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## Partition
* **Discriminator**: partitionScheme

### Base Properties

### NamedPartitionScheme
#### Properties
* **names**: string[] (Required): Array for the names of the partitions.
* **partitionScheme**: 'Named' (Required): Enumerates the ways that a service can be partitioned.

### SingletonPartitionScheme
#### Properties
* **partitionScheme**: 'Singleton' (Required): Enumerates the ways that a service can be partitioned.

### UniformInt64RangePartitionScheme
#### Properties
* **count**: int (Required): The number of partitions.
* **highKey**: int (Required): The upper bound of the partition key range that
should be split between the partition ‘Count’
* **lowKey**: int (Required): The lower bound of the partition key range that
should be split between the partition ‘Count’
* **partitionScheme**: 'UniformInt64Range' (Required): Enumerates the ways that a service can be partitioned.


## ProxyAgentSettings
### Properties
* **addProxyAgentExtension**: bool: Specify whether to implicitly install the ProxyAgent Extension. This option is currently applicable only for Linux Os.
* **enabled**: bool: Specifies whether ProxyAgent feature should be enabled on the virtual machine or virtual machine scale set.
* **imds**: [HostEndpointSettings](#hostendpointsettings): Specifies the IMDS endpoint settings while creating the virtual machine or virtual machine scale set.
* **keyIncarnationId**: int: Increasing the value of this property allows users to reset the key used for securing communication channel between guest and host.
* **wireServer**: [HostEndpointSettings](#hostendpointsettings): Specifies the Wire Server endpoint settings while creating the virtual machine or virtual machine scale set.

## PublicIPAddressConfiguration
### Properties
* **ipTags**: [IpTag](#iptag)[]: Specifies the list of IP tags associated with the public IP address.
* **name**: string (Required): Name of the network interface.
* **publicIPAddressVersion**: 'IPv4' | 'IPv6' | string: Specifies whether the IP configuration's public IP is IPv4 or IPv6. Default is IPv4.

## ReimageAllDisksParameters
### Properties
* **force**: bool: Force the action to go through.
* **nodes**: string[] {minLength: 1, maxLength: 1} (Required): The name of the node to reimage.

## ResourceAzStatus
### Properties
* **details**: string (ReadOnly): Zone resiliency status details for the resource.
* **isZoneResilient**: bool (ReadOnly): VM Size name.
* **resourceName**: string (ReadOnly): VM Size properties.
* **resourceType**: string (ReadOnly): VM Size id.

## RestartDeployedCodePackageRequest
### Properties
* **codePackageInstanceId**: string (Required): The instance ID for currently running entry point. For a code package setup entry point (if specified) runs first and after it finishes main entry point is started. Each time entry point executable is run, its instance ID will change. If 0 is passed in as the code package instance ID, the API will restart the code package with whatever instance ID it is currently running. If an instance ID other than 0 is passed in, the API will restart the code package only if the current Instance ID matches the passed in instance ID. Note, passing in the exact instance ID (not 0) in the API is safer, because if ensures at most one restart of the code package.
* **codePackageName**: string (Required): The name of the code package as specified in the service manifest.
* **nodeName**: string (Required): The name of the node where the code package needs to be restarted. Use '*' to restart on all nodes where the code package is running.
* **serviceManifestName**: string (Required): The name of the service manifest as specified in the code package.
* **servicePackageActivationId**: string: The activation id of a deployed service package. If ServicePackageActivationMode specified at the time of creating the service is 'SharedProcess' (or if it is not specified, in which case it defaults to 'SharedProcess'), then value of ServicePackageActivationId is always an empty string.

## RestartReplicaRequest
### Properties
* **forceRestart**: bool: If true, the restart operation will be forced. Use this option with care, as it may cause data loss.
* **partitionId**: string (Required): The ID of the partition.
* **replicaIds**: int[] (Required): The IDs of the replicas to be restarted.
* **restartKind**: 'Simultaneous' | string (Required): The kind of restart to perform.
* **timeout**: int: The server timeout for performing the operation in seconds. This timeout specifies the time duration that the client is willing to wait for the requested operation to complete. The default value for this parameter is 60 seconds.

## RollingUpgradeMonitoringPolicy
### Properties
* **failureAction**: 'Manual' | 'Rollback' | string (Required): The compensating action to perform when a Monitored upgrade encounters monitoring policy or health policy violations. Invalid indicates the failure action is invalid. Rollback specifies that the upgrade will start rolling back automatically. Manual indicates that the upgrade will switch to UnmonitoredManual upgrade mode.
* **healthCheckRetryTimeout**: string (Required): The amount of time to retry health evaluation when the application or cluster is unhealthy before FailureAction is executed. It is interpreted as a string representing an ISO 8601 duration with following format "hh:mm:ss.fff".
* **healthCheckStableDuration**: string (Required): The amount of time that the application or cluster must remain healthy before the upgrade proceeds to the next upgrade domain. It is interpreted as a string representing an ISO 8601 duration with following format "hh:mm:ss.fff".
* **healthCheckWaitDuration**: string (Required): The amount of time to wait after completing an upgrade domain before applying health policies. It is interpreted as a string representing an ISO 8601 duration with following format "hh:mm:ss.fff".
* **upgradeDomainTimeout**: string (Required): The amount of time each upgrade domain has to complete before FailureAction is executed. Cannot be larger than 12 hours. It is interpreted as a string representing an ISO 8601 duration with following format "hh:mm:ss.fff".
* **upgradeTimeout**: string (Required): The amount of time the overall upgrade has to complete before FailureAction is executed. Cannot be larger than 12 hours. It is interpreted as a string representing an ISO 8601 duration with following format "hh:mm:ss.fff".

## RuntimeApplicationHealthPolicy
### Properties
* **considerWarningAsError**: bool (Required): Indicates whether warnings are treated with the same severity as errors.
* **defaultServiceTypeHealthPolicy**: [RuntimeServiceTypeHealthPolicy](#runtimeservicetypehealthpolicy): The health policy used by default to evaluate the health of a service type.
* **maxPercentUnhealthyDeployedApplications**: int (Required): The maximum allowed percentage of unhealthy deployed applications. Allowed values are Byte values from zero to 100.
The percentage represents the maximum tolerated percentage of deployed applications that can be unhealthy before the application is considered in error.
This is calculated by dividing the number of unhealthy deployed applications over the number of nodes where the application is currently deployed on in the cluster.
The computation rounds up to tolerate one failure on small numbers of nodes. Default percentage is zero.
* **serviceTypeHealthPolicyMap**: [RuntimeApplicationHealthPolicyServiceTypeHealthPolicyMap](#runtimeapplicationhealthpolicyservicetypehealthpolicymap): The map with service type health policy per service type name. The map is empty by default.

## RuntimeApplicationHealthPolicyServiceTypeHealthPolicyMap
### Properties
### Additional Properties
* **Additional Properties Type**: [RuntimeServiceTypeHealthPolicy](#runtimeservicetypehealthpolicy)

## RuntimeResumeApplicationUpgradeParameters
### Properties
* **upgradeDomainName**: string: The upgrade domain name. Expected to be the next upgrade domain if the application is upgrading.

## RuntimeRollingUpgradeUpdateMonitoringPolicy
### Properties
* **failureAction**: 'Manual' | 'Rollback' | string: The compensating action to perform when a Monitored upgrade encounters monitoring policy or health policy violations. Invalid indicates the failure action is invalid. Rollback specifies that the upgrade will start rolling back automatically. Manual indicates that the upgrade will switch to UnmonitoredManual upgrade mode
* **forceRestart**: bool: If true, then processes are forcefully restarted during upgrade even when the code version has not changed (the upgrade only changes configuration or data).
* **healthCheckRetryTimeoutInMilliseconds**: string: The amount of time to retry health evaluation when the application or cluster is unhealthy before FailureAction is executed. It is first interpreted as a string representing an ISO 8601 duration. If that fails, then it is interpreted as a number representing the total number of milliseconds.
* **healthCheckStableDurationInMilliseconds**: string: The amount of time that the application or cluster must remain healthy before the upgrade proceeds to the next upgrade domain. It is first interpreted as a string representing an ISO 8601 duration. If that fails, then it is interpreted as a number representing the total number of milliseconds.
* **healthCheckWaitDurationInMilliseconds**: string: The amount of time to wait after completing an upgrade domain before applying health policies. It is first interpreted as a string representing an ISO 8601 duration. If that fails, then it is interpreted as a number representing the total number of milliseconds.
* **instanceCloseDelayDurationInSeconds**: int: Duration in seconds, to wait before a stateless instance is closed, to allow the active requests to drain gracefully. This would be effective when the instance is closing during the application/cluster upgrade, only for those instances which have a non-zero delay duration configured in the service description.
* **replicaSetCheckTimeoutInMilliseconds**: int: The maximum amount of time to block processing of an upgrade domain and prevent loss of availability when there are unexpected issues. When this timeout expires, processing of the upgrade domain will proceed regardless of availability loss issues. The timeout is reset at the start of each upgrade domain. Valid values are between 0 and 42949672925 inclusive. (unsigned 32-bit integer).
* **rollingUpgradeMode**: 'Monitored' | 'UnmonitoredAuto' | 'UnmonitoredManual' | string (Required): The mode used to monitor health during a rolling upgrade.
* **upgradeDomainTimeoutInMilliseconds**: string: The amount of time each upgrade domain has to complete before FailureAction is executed. It is first interpreted as a string representing an ISO 8601 duration. If that fails, then it is interpreted as a number representing the total number of milliseconds.
* **upgradeTimeoutInMilliseconds**: string: The amount of time the overall upgrade has to complete before FailureAction is executed. It is first interpreted as a string representing an ISO 8601 duration. If that fails, then it is interpreted as a number representing the total number of milliseconds.

## RuntimeServiceTypeHealthPolicy
### Properties
* **maxPercentUnhealthyPartitionsPerService**: int {minValue: 0, maxValue: 100} (Required): The maximum allowed percentage of unhealthy partitions per service.

The percentage represents the maximum tolerated percentage of partitions that can be unhealthy before the service is considered in error.
If the percentage is respected but there is at least one unhealthy partition, the health is evaluated as Warning.
The percentage is calculated by dividing the number of unhealthy partitions over the total number of partitions in the service.
The computation rounds up to tolerate one failure on small numbers of partitions.
* **maxPercentUnhealthyReplicasPerPartition**: int {minValue: 0, maxValue: 100} (Required): The maximum allowed percentage of unhealthy replicas per partition.

The percentage represents the maximum tolerated percentage of replicas that can be unhealthy before the partition is considered in error.
If the percentage is respected but there is at least one unhealthy replica, the health is evaluated as Warning.
The percentage is calculated by dividing the number of unhealthy replicas over the total number of replicas in the partition.
The computation rounds up to tolerate one failure on small numbers of replicas.
* **maxPercentUnhealthyServices**: int {minValue: 0, maxValue: 100} (Required): The maximum allowed percentage of unhealthy services.

The percentage represents the maximum tolerated percentage of services that can be unhealthy before the application is considered in error.
If the percentage is respected but there is at least one unhealthy service, the health is evaluated as Warning.
This is calculated by dividing the number of unhealthy services of the specific service type over the total number of services of the specific service type.
The computation rounds up to tolerate one failure on small numbers of services.

## RuntimeUpdateApplicationUpgradeParameters
### Properties
* **applicationHealthPolicy**: [RuntimeApplicationHealthPolicy](#runtimeapplicationhealthpolicy): Defines a health policy used to evaluate the health of an application or one of its children entities.
* **name**: string (Required): The name of the application, including the 'fabric:' URI scheme.
* **updateDescription**: [RuntimeRollingUpgradeUpdateMonitoringPolicy](#runtimerollingupgradeupdatemonitoringpolicy): Describes the parameters for updating a rolling upgrade of application or cluster and a monitoring policy.
* **upgradeKind**: 'Rolling' | string (Required): The kind of the upgrade.

## ScaleInPolicy
### Properties
* **mode**: 'Default' | 'NewestNodeFirst' | 'OldestNodeFirst' | string: The scale in policy mode for a node type.

## ScalingMechanism
* **Discriminator**: kind

### Base Properties

### AddRemoveIncrementalNamedPartitionScalingMechanism
#### Properties
* **kind**: 'AddRemoveIncrementalNamedPartition' (Required): Enumerates the ways that a service can be partitioned.
* **maxPartitionCount**: int (Required): Maximum number of named partitions of the service.
* **minPartitionCount**: int (Required): Minimum number of named partitions of the service.
* **scaleIncrement**: int (Required): The number of instances to add or remove during a scaling operation.

### PartitionInstanceCountScaleMechanism
#### Properties
* **kind**: 'ScalePartitionInstanceCount' (Required): Enumerates the ways that a service can be partitioned.
* **maxInstanceCount**: int (Required): Maximum number of instances of the partition.
* **minInstanceCount**: int (Required): Minimum number of instances of the partition.
* **scaleIncrement**: int (Required): The number of instances to add or remove during a scaling operation.


## ScalingPolicy
### Properties
* **scalingMechanism**: [ScalingMechanism](#scalingmechanism) (Required): Specifies the mechanism associated with this scaling policy
* **scalingTrigger**: [ScalingTrigger](#scalingtrigger) (Required): Specifies the trigger associated with this scaling policy.

## ScalingTrigger
* **Discriminator**: kind

### Base Properties

### AveragePartitionLoadScalingTrigger
#### Properties
* **kind**: 'AveragePartitionLoadTrigger' (Required): Enumerates the ways that a service can be partitioned.
* **lowerLoadThreshold**: int (Required): The lower limit of the load below which a scale in operation should be performed.
* **metricName**: string (Required): The name of the metric for which usage should be tracked.
* **scaleInterval**: string (Required): The period in seconds on which a decision is made whether to scale or not. This property should come in ISO 8601 format "hh:mm:ss".
* **upperLoadThreshold**: int (Required): The upper limit of the load beyond which a scale out operation should be performed.

### AverageServiceLoadScalingTrigger
#### Properties
* **kind**: 'AverageServiceLoadTrigger' (Required): Enumerates the ways that a service can be partitioned.
* **lowerLoadThreshold**: int (Required): The lower limit of the load below which a scale in operation should be performed.
* **metricName**: string (Required): The name of the metric for which usage should be tracked.
* **scaleInterval**: string (Required): The period in seconds on which a decision is made whether to scale or not. This property should come in ISO 8601 format "hh:mm:ss".
* **upperLoadThreshold**: int (Required): The upper limit of the load beyond which a scale out operation should be performed.
* **useOnlyPrimaryLoad**: bool (Required): Flag determines whether only the load of primary replica should be considered for scaling. If set to true, then trigger will only consider the load of primary replicas of stateful service. If set to false, trigger will consider load of all replicas. This parameter cannot be set to true for stateless service.


## ServiceCorrelation
### Properties
* **scheme**: 'AlignedAffinity' | 'NonAlignedAffinity' | string (Required): The ServiceCorrelationScheme which describes the relationship between this service and the service specified via ServiceName.
* **serviceName**: string (Required): The Arm Resource ID of the service that the correlation relationship is established with.

## ServiceEndpoint
### Properties
* **locations**: string[]: A list of locations.
* **networkIdentifier**: string: Specifies the resource id of the service endpoint to be used in the cluster.
* **service**: string (Required): The type of the endpoint service.

## ServiceLoadMetric
### Properties
* **defaultLoad**: int: Used only for Stateless services. The default amount of load, as a number, that this service creates for this metric.
* **name**: string (Required): The name of the metric. If the service chooses to report load during runtime, the load metric name should match the name that is specified in Name exactly. Note that metric names are case sensitive.
* **primaryDefaultLoad**: int: Used only for Stateful services. The default amount of load, as a number, that this service creates for this metric when it is a Primary replica.
* **secondaryDefaultLoad**: int: Used only for Stateful services. The default amount of load, as a number, that this service creates for this metric when it is a Secondary replica.
* **weight**: 'High' | 'Low' | 'Medium' | 'Zero' | string: The service load metric relative weight, compared to other metrics configured for this service, as a number.

## ServicePlacementPolicy
* **Discriminator**: type

### Base Properties

### ServicePlacementInvalidDomainPolicy
#### Properties
* **domainName**: string (Required): The name of the domain that should not be used for placement.
* **type**: 'InvalidDomain' (Required): The type of placement policy for a service fabric service. Following are the possible values.

### ServicePlacementNonPartiallyPlaceServicePolicy
#### Properties
* **type**: 'NonPartiallyPlaceService' (Required): The type of placement policy for a service fabric service. Following are the possible values.

### ServicePlacementPreferPrimaryDomainPolicy
#### Properties
* **domainName**: string (Required): The name of the domain that should used for placement as per this policy.
* **type**: 'PreferredPrimaryDomain' (Required): The type of placement policy for a service fabric service. Following are the possible values.

### ServicePlacementRequiredDomainPolicy
#### Properties
* **domainName**: string (Required): The name of the domain that should used for placement as per this policy.
* **type**: 'RequiredDomain' (Required): The type of placement policy for a service fabric service. Following are the possible values.

### ServicePlacementRequireDomainDistributionPolicy
#### Properties
* **domainName**: string (Required): The name of the domain that should used for placement as per this policy.
* **type**: 'RequiredDomainDistribution' (Required): The type of placement policy for a service fabric service. Following are the possible values.


## ServiceResourceProperties
* **Discriminator**: serviceKind

### Base Properties
* **correlationScheme**: [ServiceCorrelation](#servicecorrelation)[]: A list that describes the correlation of the service with other services.
* **defaultMoveCost**: 'High' | 'Low' | 'Medium' | 'Zero' | string: Specifies the move cost for the service.
* **partitionDescription**: [Partition](#partition) (Required): Describes how the service is partitioned.
* **placementConstraints**: string: The placement constraints as a string. Placement constraints are boolean expressions on node properties and allow for restricting a service to particular nodes based on the service requirements. For example, to place a service on nodes where NodeType is blue specify the following: "NodeColor == blue)".
* **provisioningState**: string (ReadOnly): The current deployment or provisioning state, which only appears in the response
* **scalingPolicies**: [ScalingPolicy](#scalingpolicy)[]: Scaling policies for this service.
* **serviceDnsName**: string: Dns name used for the service. If this is specified, then the DNS name can be used to return the IP addresses of service endpoints for application layer protocols (e.g., HTTP).
When updating serviceDnsName, old name may be temporarily resolvable. However, rely on new name.
When removing serviceDnsName, removed name may temporarily be resolvable. Do not rely on the name being unresolvable.
* **serviceLoadMetrics**: [ServiceLoadMetric](#serviceloadmetric)[]: The service load metrics is given as an array of ServiceLoadMetric objects.
* **servicePackageActivationMode**: 'ExclusiveProcess' | 'SharedProcess' | string: The activation Mode of the service package
* **servicePlacementPolicies**: [ServicePlacementPolicy](#serviceplacementpolicy)[]: A list that describes the correlation of the service with other services.
* **serviceTypeName**: string (Required): The name of the service type

### StatefulServiceProperties
#### Properties
* **hasPersistedState**: bool: A flag indicating whether this is a persistent service which stores states on the local disk. If it is then the value of this property is true, if not it is false.
* **minReplicaSetSize**: int {minValue: 1}: The minimum replica set size as a number.
* **quorumLossWaitDuration**: string: The maximum duration for which a partition is allowed to be in a state of quorum loss, represented in ISO 8601 format "hh:mm:ss".
* **replicaRestartWaitDuration**: string: The duration between when a replica goes down and when a new replica is created, represented in ISO 8601 format "hh:mm:ss".
* **serviceKind**: 'Stateful' (Required): The kind of service (Stateless or Stateful).
* **servicePlacementTimeLimit**: string: The duration for which replicas can stay InBuild before reporting that build is stuck, represented in ISO 8601 format "hh:mm:ss".
* **standByReplicaKeepDuration**: string: The definition on how long StandBy replicas should be maintained before being removed, represented in ISO 8601 format "hh:mm:ss".
* **targetReplicaSetSize**: int {minValue: 1}: The target replica set size as a number.

### StatelessServiceProperties
#### Properties
* **instanceCount**: int {minValue: -1} (Required): The instance count.
* **minInstanceCount**: int: MinInstanceCount is the minimum number of instances that must be up to meet the EnsureAvailability safety check during operations like upgrade or deactivate node. The actual number that is used is max( MinInstanceCount, ceil( MinInstancePercentage/100.0 * InstanceCount) ). Note, if InstanceCount is set to -1, during MinInstanceCount computation -1 is first converted into the number of nodes on which the instances are allowed to be placed according to the placement constraints on the service.
* **minInstancePercentage**: int: MinInstancePercentage is the minimum percentage of InstanceCount that must be up to meet the EnsureAvailability safety check during operations like upgrade or deactivate node. The actual number that is used is max( MinInstanceCount, ceil( MinInstancePercentage/100.0 * InstanceCount) ). Note, if InstanceCount is set to -1, during MinInstancePercentage computation, -1 is first converted into the number of nodes on which the instances are allowed to be placed according to the placement constraints on the service.
* **serviceKind**: 'Stateless' (Required): The kind of service (Stateless or Stateful).


## ServiceResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ServiceTypeHealthPolicy
### Properties
* **maxPercentUnhealthyPartitionsPerService**: int {minValue: 0, maxValue: 100} (Required): The maximum allowed percentage of unhealthy partitions per service.

The percentage represents the maximum tolerated percentage of partitions that can be unhealthy before the service is considered in error.
If the percentage is respected but there is at least one unhealthy partition, the health is evaluated as Warning.
The percentage is calculated by dividing the number of unhealthy partitions over the total number of partitions in the service.
The computation rounds up to tolerate one failure on small numbers of partitions.
* **maxPercentUnhealthyReplicasPerPartition**: int {minValue: 0, maxValue: 100} (Required): The maximum allowed percentage of unhealthy replicas per partition.

The percentage represents the maximum tolerated percentage of replicas that can be unhealthy before the partition is considered in error.
If the percentage is respected but there is at least one unhealthy replica, the health is evaluated as Warning.
The percentage is calculated by dividing the number of unhealthy replicas over the total number of replicas in the partition.
The computation rounds up to tolerate one failure on small numbers of replicas.
* **maxPercentUnhealthyServices**: int {minValue: 0, maxValue: 100} (Required): The maximum allowed percentage of unhealthy services.

The percentage represents the maximum tolerated percentage of services that can be unhealthy before the application is considered in error.
If the percentage is respected but there is at least one unhealthy service, the health is evaluated as Warning.
This is calculated by dividing the number of unhealthy services of the specific service type over the total number of services of the specific service type.
The computation rounds up to tolerate one failure on small numbers of services.

## SettingsParameterDescription
### Properties
* **name**: string (Required): The parameter name of fabric setting.
* **value**: string (Required): The parameter value of fabric setting.

## SettingsSectionDescription
### Properties
* **name**: string (Required): The section name of the fabric settings.
* **parameters**: [SettingsParameterDescription](#settingsparameterdescription)[] (Required): The collection of parameters in the section.

## Sku
### Properties
* **name**: 'Basic' | 'Standard' | string (Required): Sku Name.

## SkuProfile
### Properties
* **allocationStrategy**: 'CapacityOptimized' | 'LowestPrice' | 'Prioritized' | string: Specifies the allocation strategy for the VM sizes in the sku profile.
* **vmSizes**: [SkuProfileVmSize](#skuprofilevmsize)[] {minLength: 1} (Required): Specifies the VM sizes for the node type.

## SkuProfileVmSize
### Properties
* **name**: string (Required): The name of the VM size. For example, Standard_D2s_v3.
* **rank**: int: Specifies the rank or priority of the VM size when allocationStrategy is Prioritized. Lower values indicate higher priority.

## Subnet
### Properties
* **enableIpv6**: bool: Indicates wether to enable Ipv6 or not. If not provided, it will take the same configuration as the cluster.
* **name**: string (Required): Subnet name.
* **networkSecurityGroupId**: string: Full resource id for the network security group.
* **privateEndpointNetworkPolicies**: 'disabled' | 'enabled' | string: Enable or Disable apply network policies on private end point in the subnet.
* **privateLinkServiceNetworkPolicies**: 'disabled' | 'enabled' | string: Enable or Disable apply network policies on private link service in the subnet.

## SubResource
### Properties
* **id**: string: Azure resource identifier.

## SystemData
### Properties
* **createdAt**: string: The timestamp of resource creation (UTC).
* **createdBy**: string: The identity that created the resource.
* **createdByType**: 'Application' | 'Key' | 'ManagedIdentity' | 'User' | string: The type of identity that created the resource.
* **lastModifiedAt**: string: The timestamp of resource last modification (UTC)
* **lastModifiedBy**: string: The identity that last modified the resource.
* **lastModifiedByType**: 'Application' | 'Key' | 'ManagedIdentity' | 'User' | string: The type of identity that last modified the resource.

## TrackedResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## UserAssignedIdentity
### Properties
* **clientId**: string (ReadOnly): The client id of user assigned identity.
* **principalId**: string (ReadOnly): The principal id of user assigned identity.

## VaultCertificate
### Properties
* **certificateStore**: string (Required): For Windows VMs, specifies the certificate store on the Virtual Machine to which the certificate should be added. The specified certificate store is implicitly in the LocalMachine account. For Linux VMs, the certificate file is placed under the /var/lib/waagent directory, with the file name {UppercaseThumbprint}.crt for the X509 certificate file and {UppercaseThumbprint}.prv for private key. Both of these files are .pem formatted.
* **certificateUrl**: string (Required): This is the URL of a certificate that has been uploaded to Key Vault as a secret. For adding a secret to the Key Vault, see [Add a key or secret to the key vault](https://docs.microsoft.com/azure/key-vault/key-vault-get-started/#add).

## VaultSecretGroup
### Properties
* **sourceVault**: [SubResource](#subresource) (Required): The relative URL of the Key Vault containing all of the certificates in VaultCertificates.
* **vaultCertificates**: [VaultCertificate](#vaultcertificate)[] (Required): The list of key vault references in SourceVault which contain certificates.

## VmApplication
### Properties
* **configurationReference**: string: Optional, Specifies the uri to an azure blob that will replace the default configuration for the package if provided.
* **enableAutomaticUpgrade**: bool: If set to true, when a new Gallery Application version is available in PIR/SIG, it will be automatically updated for the underlying VMSS.
* **order**: int: Optional, Specifies the order in which the packages have to be installed.
* **packageReferenceId**: string (Required): Specifies the GalleryApplicationVersion resource id on the form of /subscriptions/{SubscriptionId}/resourceGroups/{ResourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/applications/{application}/versions/{version}.
* **treatFailureAsDeploymentFailure**: bool: Optional, If true, any failure for any operation in the VmApplication will fail the deployment.
* **vmGalleryTags**: string: Optional, Specifies a passthrough value for more generic context. Accepts a JSON-formatted string e.g. '{"Tag1":"Value1","Tag2":"Value2"}'.

## VmImagePlan
### Properties
* **name**: string: The plan ID.
* **product**: string: Specifies the product of the image from the marketplace. This is the same value as Offer under the imageReference element.
* **promotionCode**: string: The promotion code.
* **publisher**: string: The publisher ID.

## VmManagedIdentity
### Properties
* **userAssignedIdentities**: string[]: The list of user identities associated with the virtual machine scale set under the node type. Each entry will be an ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.

## VmssDataDisk
### Properties
* **caching**: 'None' | 'ReadOnly' | 'ReadWrite' | string: Specifies the caching requirements for the managed data disk. Possible values include: None, ReadOnly, ReadWrite.
* **diskIOPSReadWrite**: int: Specifies the Read-Write IOPS for the managed data disk.
* **diskLetter**: string {pattern: "^[a-zA-Z]{1}$"} (Required): Managed data disk letter. It can not use the reserved letter C or D and it can not change after created.
* **diskMBpsReadWrite**: int: Specifies the bandwidth in MB per second for the managed data disk.
* **diskSizeGB**: int (Required): Disk size for each vm in the node type in GBs.
* **diskType**: 'PremiumV2_LRS' | 'Premium_LRS' | 'Premium_ZRS' | 'StandardSSD_LRS' | 'StandardSSD_ZRS' | 'Standard_LRS' | string (Required): Managed data disk type. Specifies the storage account type for the managed disk
* **lun**: int {minValue: 1} (Required): Specifies the logical unit number of the data disk. This value is used to identify data disks within the VM and therefore must be unique for each data disk attached to a VM. Lun 0 is reserved for the service fabric data disk.
* **writeAcceleratorEnabled**: bool: Specifies whether write accelerator should be enabled or disabled on the managed data disk.

## VmssExtension
### Properties
* **name**: string (Required): The name of the extension.
* **properties**: [VmssExtensionProperties](#vmssextensionproperties) (Required): Describes the properties of a Virtual Machine Scale Set Extension.

## VmssExtensionProperties
### Properties
* **autoUpgradeMinorVersion**: bool: Indicates whether the extension should use a newer minor version if one is available at deployment time. Once deployed, however, the extension will not upgrade minor versions unless redeployed, even with this property set to true.
* **enableAutomaticUpgrade**: bool: Indicates whether the extension should be automatically upgraded by the platform if there is a newer version of the extension available.
* **forceUpdateTag**: string: If a value is provided and is different from the previous value, the extension handler will be forced to update even if the extension configuration has not changed.
* **protectedSettings**: any: The extension can contain either protectedSettings or protectedSettingsFromKeyVault or no protected settings at all.
* **provisionAfterExtensions**: string[]: Collection of extension names after which this extension needs to be provisioned.
* **provisioningState**: string (ReadOnly): The provisioning state, which only appears in the response.
* **publisher**: string (Required): The name of the extension handler publisher.
* **settings**: any: Json formatted public settings for the extension.
* **setupOrder**: ('BeforeSFRuntime' | string)[]: Indicates the setup order for the extension.
* **type**: string (Required): Specifies the type of the extension; an example is "CustomScriptExtension".
* **typeHandlerVersion**: string (Required): Specifies the version of the script handler.

