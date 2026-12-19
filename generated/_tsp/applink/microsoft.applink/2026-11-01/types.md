# Microsoft.AppLink @ 2026-11-01

## Resource Microsoft.AppLink/appLinks@2026-11-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-11-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **identity**: [ManagedServiceIdentity](#managedserviceidentity): The managed service identities assigned to this resource.
* **location**: string (Required): The geo-location where the resource lives
* **name**: string {pattern: "^[a-zA-Z0-9-]{3,24}$"} (Required, DeployTimeConstant): The resource name
* **properties**: [AppLinkProperties](#applinkproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: 'Microsoft.AppLink/appLinks' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.AppLink/appLinks/appLinkMembers@2026-11-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-11-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (Required): The geo-location where the resource lives
* **name**: string {pattern: "^[a-zA-Z0-9-]{3,24}$"} (Required, DeployTimeConstant): The resource name
* **properties**: [AppLinkMemberProperties](#applinkmemberproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: 'Microsoft.AppLink/appLinks/appLinkMembers' (ReadOnly, DeployTimeConstant): The resource type

## AppLinkMemberProperties
### Properties
* **clusterType**: 'AKS' | string: Cluster type
* **connectivityProfile**: [ConnectivityProfile](#connectivityprofile): Connectivity profile.
* **metadata**: [Metadata](#metadata) (Required): AppLink Member Metadata
* **observabilityProfile**: [ObservabilityProfile](#observabilityprofile): Observability profile
* **provisioningState**: 'Accepted' | 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'Provisioning' | 'Updating' (ReadOnly): Provisioning state
* **upgradeProfile**: [UpgradeProfile](#upgradeprofile): Upgrade profile.

## AppLinkProperties
### Properties
* **provisioningState**: 'Accepted' | 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'Provisioning' | 'Updating' (ReadOnly): Provisioning state

## ConnectivityProfile
### Properties
* **controlPlaneFqdn**: string (ReadOnly): Fully qualified hostname of the member's managed control plane. Available after its DNS record is assigned; doesn't include a scheme, port, or path.
* **eastWestGateway**: [EastWestGatewayProfile](#eastwestgatewayprofile): East-West gateway profile.
* **network**: string: The network name for an Azure Kubernetes Application Network member.
* **privateConnect**: [PrivateConnectProfile](#privateconnectprofile): Private connect profile.

## EastWestGatewayProfile
### Properties
* **visibility**: 'External' | 'Internal' | string (Required): East-West gateway visibility.

## FullyManagedUpgradeProfile
### Properties
* **releaseChannel**: 'Rapid' | 'Stable' | string (Required): Release channel

## ManagedServiceIdentity
### Properties
* **principalId**: string {minLength: 36, maxLength: 36, pattern: "^[0-9a-fA-F]{8}-([0-9a-fA-F]{4}-){3}[0-9a-fA-F]{12}$"} (ReadOnly): The service principal ID of the system assigned identity. This property will only be provided for a system assigned identity.
* **tenantId**: string {minLength: 36, maxLength: 36, pattern: "^[0-9a-fA-F]{8}-([0-9a-fA-F]{4}-){3}[0-9a-fA-F]{12}$"} (ReadOnly): The tenant ID of the system assigned identity. This property will only be provided for a system assigned identity.
* **type**: 'None' | 'SystemAssigned' | 'SystemAssigned,UserAssigned' | 'UserAssigned' | string (Required): The type of managed identity assigned to this resource.
* **userAssignedIdentities**: [TypeSpec.Record](#typespecrecord): The identities assigned to this resource by the user.

## Metadata
### Properties
* **resourceId**: string (Required): Resource ID

## MetricsProfile
### Properties
* **metricsEndpoint**: string (ReadOnly): Metrics endpoint URL

## ObservabilityProfile
### Properties
* **metrics**: [MetricsProfile](#metricsprofile): Metrics configuration

## PrivateConnectProfile
### Properties
* **subnetResourceId**: string (Required): Delegated Subnet to AppLink.

## Record
### Properties
### Additional Properties
* **Additional Properties Type**: string

## SelfManagedUpgradeProfile
### Properties
* **version**: string (Required): Istio version

## SystemData
### Properties
* **createdAt**: string: The timestamp of resource creation (UTC).
* **createdBy**: string: The identity that created the resource.
* **createdByType**: 'Application' | 'Key' | 'ManagedIdentity' | 'User' | string: The type of identity that created the resource.
* **lastModifiedAt**: string: The timestamp of resource last modification (UTC)
* **lastModifiedBy**: string: The identity that last modified the resource.
* **lastModifiedByType**: 'Application' | 'Key' | 'ManagedIdentity' | 'User' | string: The type of identity that last modified the resource.

## TypeSpec.Record
### Properties
### Additional Properties
* **Additional Properties Type**: [UserAssignedIdentity](#userassignedidentity) | null

## UpgradeProfile
### Properties
* **fullyManagedUpgradeProfile**: [FullyManagedUpgradeProfile](#fullymanagedupgradeprofile): Fully managed upgrade profile.
* **mode**: 'FullyManaged' | 'SelfManaged' | string (Required): Upgrade mode.
* **selfManagedUpgradeProfile**: [SelfManagedUpgradeProfile](#selfmanagedupgradeprofile): Self managed upgrade profile.

