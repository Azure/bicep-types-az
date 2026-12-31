# Microsoft.Mission @ 2026-11-01-preview

## Resource Microsoft.Mission/approvals@2026-11-01-preview
* **Readable Scope(s)**: Tenant, ManagementGroup, Subscription, ResourceGroup, Extension
* **Writable Scope(s)**: Tenant, ManagementGroup, Subscription, ResourceGroup, Extension
### Properties
* **apiVersion**: '2026-11-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^[a-zA-Z][a-zA-Z0-9-]*[a-zA-Z0-9]$"} (Required, DeployTimeConstant): The resource name
* **properties**: [ApprovalProperties](#approvalproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.Mission/approvals' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Mission/catalogServices@2026-11-01-preview
* **Readable Scope(s)**: Subscription
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-11-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^[a-zA-Z][a-zA-Z0-9-]*[a-zA-Z0-9]$"} (Required, DeployTimeConstant): The resource name
* **properties**: [CatalogServiceProperties](#catalogserviceproperties) (ReadOnly): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.Mission/catalogServices' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Mission/communities@2026-11-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-11-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **identity**: [ManagedServiceIdentity](#managedserviceidentity): The managed service identities assigned to this resource.
* **location**: string (Required): The geo-location where the resource lives
* **name**: string {pattern: "^[a-zA-Z][a-zA-Z0-9-]*[a-zA-Z0-9]$"} (Required, DeployTimeConstant): The resource name
* **properties**: [CommunityProperties](#communityproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: 'Microsoft.Mission/communities' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Mission/communities/communityEndpoints@2026-11-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-11-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (Required): The geo-location where the resource lives
* **name**: string {pattern: "^[a-zA-Z][a-zA-Z0-9-_]*[a-zA-Z0-9]$"} (Required, DeployTimeConstant): The resource name
* **properties**: [CommunityEndpointProperties](#communityendpointproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: 'Microsoft.Mission/communities/communityEndpoints' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Mission/communities/dedicatedHubs@2026-11-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-11-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (Required): The geo-location where the resource lives
* **name**: string {pattern: "^[a-zA-Z][a-zA-Z0-9-_]*[a-zA-Z0-9]$"} (Required, DeployTimeConstant): The resource name
* **properties**: [DedicatedHubProperties](#dedicatedhubproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: 'Microsoft.Mission/communities/dedicatedHubs' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Mission/communities/transitHubs@2026-11-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-11-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (Required): The geo-location where the resource lives
* **name**: string {pattern: "^[a-zA-Z][a-zA-Z0-9-_]*[a-zA-Z0-9]$"} (Required, DeployTimeConstant): The resource name
* **properties**: [TransitHubProperties](#transithubproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: 'Microsoft.Mission/communities/transitHubs' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Mission/enclaveConnections@2026-11-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-11-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (Required): The geo-location where the resource lives
* **name**: string {pattern: "^[a-zA-Z][a-zA-Z0-9-_]*[a-zA-Z0-9]$"} (Required, DeployTimeConstant): The resource name
* **properties**: [EnclaveConnectionProperties](#enclaveconnectionproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: 'Microsoft.Mission/enclaveConnections' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Mission/serviceCatalogs@2026-11-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-11-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (Required): The geo-location where the resource lives
* **name**: string {pattern: "^[a-zA-Z][a-zA-Z0-9-]*[a-zA-Z0-9]$"} (Required, DeployTimeConstant): The resource name
* **properties**: [ServiceCatalogProperties](#servicecatalogproperties) (Required): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: 'Microsoft.Mission/serviceCatalogs' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Mission/virtualEnclaves@2026-11-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-11-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **identity**: [ManagedServiceIdentity](#managedserviceidentity): The managed service identities assigned to this resource.
* **location**: string (Required): The geo-location where the resource lives
* **name**: string {pattern: "^[a-zA-Z][a-zA-Z0-9-]*[a-zA-Z0-9]$"} (Required, DeployTimeConstant): The resource name
* **properties**: [VirtualEnclaveProperties](#virtualenclaveproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: 'Microsoft.Mission/virtualEnclaves' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Mission/virtualEnclaves/enclaveEndpoints@2026-11-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-11-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (Required): The geo-location where the resource lives
* **name**: string {pattern: "^[a-zA-Z][a-zA-Z0-9-_]*[a-zA-Z0-9]$"} (Required, DeployTimeConstant): The resource name
* **properties**: [EnclaveEndpointProperties](#enclaveendpointproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: 'Microsoft.Mission/virtualEnclaves/enclaveEndpoints' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Mission/virtualEnclaves/workloads@2026-11-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-11-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (Required): The geo-location where the resource lives
* **name**: string {pattern: "^[a-zA-Z][a-zA-Z0-9-]*[a-zA-Z0-9]$"} (Required, DeployTimeConstant): The resource name
* **properties**: [WorkloadProperties](#workloadproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: 'Microsoft.Mission/virtualEnclaves/workloads' (ReadOnly, DeployTimeConstant): The resource type

## Function checkAddressSpaceAvailability (Microsoft.Mission/communities@2026-11-01-preview)
* **Resource**: Microsoft.Mission/communities
* **ApiVersion**: 2026-11-01-preview
* **Input**: [CheckAddressSpaceAvailabilityRequest](#checkaddressspaceavailabilityrequest)
* **Output**: [CheckAddressSpaceAvailabilityResponse](#checkaddressspaceavailabilityresponse)

## Function handleApprovalCreation (Microsoft.Mission/virtualEnclaves@2026-11-01-preview)
* **Resource**: Microsoft.Mission/virtualEnclaves
* **ApiVersion**: 2026-11-01-preview
* **Input**: [ApprovalCallbackRequest](#approvalcallbackrequest)
* **Output**: [ApprovalActionResponse](#approvalactionresponse)

## Function handleApprovalCreation (Microsoft.Mission/enclaveConnections@2026-11-01-preview)
* **Resource**: Microsoft.Mission/enclaveConnections
* **ApiVersion**: 2026-11-01-preview
* **Input**: [ApprovalCallbackRequest](#approvalcallbackrequest)
* **Output**: [ApprovalActionResponse](#approvalactionresponse)

## Function handleApprovalCreation (Microsoft.Mission/virtualEnclaves/enclaveEndpoints@2026-11-01-preview)
* **Resource**: Microsoft.Mission/virtualEnclaves/enclaveEndpoints
* **ApiVersion**: 2026-11-01-preview
* **Input**: [ApprovalCallbackRequest](#approvalcallbackrequest)
* **Output**: [ApprovalActionResponse](#approvalactionresponse)

## Function handleApprovalCreation (Microsoft.Mission/communities/communityEndpoints@2026-11-01-preview)
* **Resource**: Microsoft.Mission/communities/communityEndpoints
* **ApiVersion**: 2026-11-01-preview
* **Input**: [ApprovalCallbackRequest](#approvalcallbackrequest)
* **Output**: [ApprovalActionResponse](#approvalactionresponse)

## Function handleApprovalDeletion (Microsoft.Mission/virtualEnclaves@2026-11-01-preview)
* **Resource**: Microsoft.Mission/virtualEnclaves
* **ApiVersion**: 2026-11-01-preview
* **Input**: [ApprovalDeletionCallbackRequest](#approvaldeletioncallbackrequest)
* **Output**: [ApprovalActionResponse](#approvalactionresponse)

## Function handleApprovalDeletion (Microsoft.Mission/enclaveConnections@2026-11-01-preview)
* **Resource**: Microsoft.Mission/enclaveConnections
* **ApiVersion**: 2026-11-01-preview
* **Input**: [ApprovalDeletionCallbackRequest](#approvaldeletioncallbackrequest)
* **Output**: [ApprovalActionResponse](#approvalactionresponse)

## Function handleApprovalDeletion (Microsoft.Mission/virtualEnclaves/enclaveEndpoints@2026-11-01-preview)
* **Resource**: Microsoft.Mission/virtualEnclaves/enclaveEndpoints
* **ApiVersion**: 2026-11-01-preview
* **Input**: [ApprovalDeletionCallbackRequest](#approvaldeletioncallbackrequest)
* **Output**: [ApprovalActionResponse](#approvalactionresponse)

## Function handleApprovalDeletion (Microsoft.Mission/communities/communityEndpoints@2026-11-01-preview)
* **Resource**: Microsoft.Mission/communities/communityEndpoints
* **ApiVersion**: 2026-11-01-preview
* **Input**: [ApprovalDeletionCallbackRequest](#approvaldeletioncallbackrequest)
* **Output**: [ApprovalActionResponse](#approvalactionresponse)

## Function notifyInitiator (Microsoft.Mission/approvals@2026-11-01-preview)
* **Resource**: Microsoft.Mission/approvals
* **ApiVersion**: 2026-11-01-preview
* **Input**: [ApprovalActionRequest](#approvalactionrequest)
* **Output**: [ApprovalActionResponse](#approvalactionresponse)

## Function sync (Microsoft.Mission/communities/communityEndpoints@2026-11-01-preview)
* **Resource**: Microsoft.Mission/communities/communityEndpoints
* **ApiVersion**: 2026-11-01-preview
* **Output**: [CommunityEndpointResource](#communityendpointresource)

## AddressSpaceEntry
### Properties
* **addressSpace**: string: CIDR notation address space (e.g., '10.0.0.0/23'). Optional — if omitted, RP allocates based on prefixLength. If provided, used as-is (custom address space).
* **prefixLength**: int {minValue: 8, maxValue: 26}: CIDR prefix length (e.g., 22, 23, 24). Determines the size of the address space.

## ApprovalActionRequest
### Properties
* **approvalStatus**: 'Approved' | 'Rejected' | string (Required): Approval status indicating 'Approved' or 'Rejected'

## ApprovalActionResponse
### Properties
* **message**: string (Required): Confirmation message indicating the result of the operation.

## ApprovalCallbackRequest
### Properties
* **approvalCallbackPayload**: string: Payload requested by client upon approval action
* **approvalStatus**: 'Approved' | 'Rejected' | string (Required): Approval status indicating 'Approved' or 'Rejected'
* **resourceRequestAction**: 'Create' | 'Delete' | 'Reset' | 'Update' | string (Required): Resource request action indicating action which needed to be performed upon calling approval-callback post action

## ApprovalDeletionCallbackRequest
### Properties
* **resourceRequestAction**: 'Create' | 'Delete' | 'Update' | string (Required): Resource request action indicating action which needed to be performed upon calling approval-deletion-callback post action

## ApprovalProperties
### Properties
* **approvedByEntraIds**: string[] (ReadOnly): Array of Entra IDs of approvers who have approved the approval request
* **approvers**: [Approver](#approver)[]: List of approvers for the approval request
* **approversApprovedCount**: int (ReadOnly): Current count of minimum approvers required
* **createdAt**: string: Approval request creation time
* **grandparentResourceId**: string: Parameter for optimizing query results
* **mandatoryApprovers**: [MandatoryApprover](#mandatoryapprover)[] (ReadOnly): List of mandatory approvers for the approval request
* **mandatoryApproversApprovedCount**: int (ReadOnly): Current count of mandatory approvers that have approved
* **minimumApproversRequired**: int (ReadOnly): Minimum number of approvers required for the approval request
* **parentResourceId**: string: Parameter for optimizing query results
* **provisioningState**: 'Accepted' | 'Canceled' | 'Failed' | 'Succeeded' | string | 'Creating' | 'Deleting' | 'NotSpecified' | 'Running' | 'Updating' (ReadOnly): Provisioning State.
* **requestMetadata**: [RequestMetadata](#requestmetadata) (Required): Request metadata for the approval request.
* **stateChangedAt**: string: Approval request state change time, time at which approval request state changed from pending to approved or rejected.
* **ticketId**: string: Ticket ID for the approval request

## ApprovalSettingConfiguration
### Properties
* **approvalPolicy**: 'NotRequired' | 'Required' | string: Approval policy (Required or NotRequired).
* **mandatoryApprovers**: [MandatoryApprover](#mandatoryapprover)[]: List of mandatory approvers for this approval setting.
* **minimumApproversRequired**: int {minValue: 0}: Minimum number of approvers required for this approval setting.

## ApprovalSettings
### Properties
* **communityEndpointUpdate**: [ApprovalSettingConfiguration](#approvalsettingconfiguration): Approval configuration for community endpoint updates.
* **communityMaintenanceMode**: [ApprovalSettingConfiguration](#approvalsettingconfiguration): Approval configuration for community maintenance mode.
* **connectionCreation**: [ApprovalSettingConfiguration](#approvalsettingconfiguration): Approval configuration for connection creation.
* **connectionUpdate**: [ApprovalSettingConfiguration](#approvalsettingconfiguration): Approval configuration for connection updates.
* **enclaveCreation**: [ApprovalSettingConfiguration](#approvalsettingconfiguration): Approval configuration for enclave creation.
* **enclaveEndpointUpdate**: [ApprovalSettingConfiguration](#approvalsettingconfiguration): Approval configuration for enclave endpoint updates.
* **enclaveMaintenanceMode**: [ApprovalSettingConfiguration](#approvalsettingconfiguration): Approval configuration for enclave maintenance mode.

## Approver
### Properties
* **actionPerformed**: 'Approved' | 'Rejected' | string: Action Performed by approver
* **approverEntraId**: string (Required): Entra ObjectID of the approver
* **lastUpdatedAt**: string (Required): approval request last updated at
* **mandatoryApprovalGroupMembershipIds**: string[] (ReadOnly): Indicates if this approver is part of a mandatory approver group with list of Entra IDs

## CatalogServiceProperties
### Properties
* **displayName**: string (Required, ReadOnly): Display name of the service.
* **group**: string (ReadOnly): Manifest group the service belongs to, e.g. common.
* **versions**: string[] (Required, ReadOnly): Active versions of the service, ordered newest first. Any of these can be used as services[].version.

## CheckAddressSpaceAvailabilityRequest
### Properties
* **addressSpace**: string: Specific CIDR address space to check availability for. If omitted, RP checks for any available space of the given prefixLength.
* **communityResourceId**: string (Required): Resource Id of the Community
* **prefixLength**: int {minValue: 8, maxValue: 26}: CIDR prefix length (e.g., 22, 23, 24). Determines the size of the address space to check.

## CheckAddressSpaceAvailabilityResponse
### Properties
* **value**: bool (Required): Boolean representing whether the address space is available.

## CommunityEndpointDestinationRule
### Properties
* **destination**: string: Destination address. Can include multiple CIDR/IP Addresses or fqdn tags or fqdns (for community endpoint) separated by commas.
* **destinationType**: 'FQDN' | 'FQDNTag' | 'IPAddress' | 'PrivateNetwork' | 'ServiceTag' | string: Destination Type.
* **direction**: 'Inbound' | 'Outbound' | string: The direction of traffic for this rule. Defaults to Outbound if not specified.
* **endpointRuleName**: string: Endpoint Rule Name.
* **ports**: string: Port. Can include multiple ports separated by commas or a range indicated by a hyphen.
* **protocols**: ('AH' | 'ANY' | 'ESP' | 'HTTP' | 'HTTPS' | 'ICMP' | 'TCP' | 'UDP' | string)[]: Protocols. Options specified by Endpoint Protocol Enum.
* **transitHubResourceId**: string: Transit Hub Resource Id.

## CommunityEndpointProperties
### Properties
* **provisioningState**: 'Accepted' | 'Canceled' | 'Failed' | 'Succeeded' | string | 'Creating' | 'Deleting' | 'NotSpecified' | 'Running' | 'Updating' (ReadOnly): Provisioning State.
* **resourceCollection**: string[] (ReadOnly): List of resource ids created by community endpoint.
* **ruleCollection**: [CommunityEndpointDestinationRule](#communityendpointdestinationrule)[] (Required): Community Endpoint Rule Collection.
* **syncDestinationStatuses**: [SyncDestinationStatus](#syncdestinationstatus)[] (ReadOnly): Per-destination synchronization status. Only populated on source CEPs that have syncTo configured.
* **syncFrom**: string (ReadOnly): ARM resource ID of the source Community Endpoint that manages this endpoint's rules via synchronization. This property is read-only and set by the RP on destination CEPs created by the sync process.
* **syncPerformedBy**: [SyncPerformedBy](#syncperformedby) (ReadOnly): Information about the principal who last configured or modified syncTo. Set by the RP and surfaced for audit transparency.
* **syncStatus**: 'Failed' | 'InProgress' | 'NotConfigured' | 'PartiallySucceeded' | 'Succeeded' | string (ReadOnly): The synchronization status of this Community Endpoint. Tracks sync state independently of provisioningState.
* **syncTo**: string[] {maxLength: 100}: Array of ARM resource IDs of destination communities to synchronize this endpoint's rules to. The RP creates and manages the destination CEPs automatically within each community. Maximum 100 destinations per source endpoint.
* **updateMode**: 'Automatic' | 'Manual' | string: Whether update mode is automatic or manual.

## CommunityEndpointResource
### Properties
* **id**: string (ReadOnly): Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}
* **location**: string (Required): The geo-location where the resource lives
* **name**: string (ReadOnly): The name of the resource
* **properties**: [CommunityEndpointProperties](#communityendpointproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: string (ReadOnly): The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"

## CommunityProperties
### Properties
* **addressSpace**: string: Address Space.
* **addressSpaces**: string[]: Address spaces list
* **approvalSettings**: [ApprovalSettings](#approvalsettings): Granular approval requirements for various actions on the community's resources.
* **communityRoleAssignments**: [RoleAssignmentItem](#roleassignmentitem)[]: Community role assignments
* **dedicatedHubList**: [DedicatedHubResource](#dedicatedhubresource)[] (ReadOnly): DedicatedHub List.
* **dnsServers**: string[]: DNS Servers.
* **firewallSku**: 'Basic' | 'Premium' | 'Standard' | string: SKU of the community's Azure Firewall (Basic, Standard, Premium). Standard is the default
* **governedServiceList**: [GovernedServiceItem](#governedserviceitem)[]: List of services governed by a community.
* **maintenanceModeConfiguration**: [MaintenanceModeConfigurationModel](#maintenancemodeconfigurationmodel): Maintenance Mode configuration.
* **managedOnBehalfOfConfiguration**: [ManagedOnBehalfOfConfiguration](#managedonbehalfofconfiguration) (ReadOnly): Managed On Behalf Of Configuration.
* **managedResourceGroupName**: string (ReadOnly): Managed resource group name.
* **monitoringSettings**: [MonitoringSettingsModel](#monitoringsettingsmodel): Community Monitoring Settings for diagnostic and virtual network flow logs
* **policyOverride**: 'Enclave' | 'None' | string: Policy override setting for the community. Specifies whether to apply enclave-specific policies or disable policy enforcement.
* **provisioningState**: 'Accepted' | 'Canceled' | 'Failed' | 'Succeeded' | string | 'Creating' | 'Deleting' | 'NotSpecified' | 'Running' | 'Updating' (ReadOnly): Provisioning State.
* **resourceCollection**: string[] (ReadOnly): List of resource ids created by communities.
* **subnetJoinPolicyMode**: 'Audit' | 'Deny' | string: Desired enforcement mode for the subscription-scoped subnet join deny policy. Defaults to 'Deny' on api-version 2026-10-01-preview and later.

## ComputedAddressSpaceEntry
### Properties
* **addressSpace**: string: CIDR notation address space allocated to the enclave (e.g., '10.0.0.0/23').
* **ownership**: 'CustomerManaged' | 'ProductManaged' | string: Indicates whether this address space is customer-managed or product-managed.
* **prefixLength**: int: CIDR prefix length of the address space.

## DedicatedHubProperties
### Properties
* **designation**: 'Pooled' | 'Reserved' | string: Designation of hub resource allocation (Pooled or Reserved)
* **firewallPolicyResourceId**: string (ReadOnly): Firewall Policy Resource ID
* **firewallResourceId**: string (ReadOnly): Firewall Resource ID
* **provisioningState**: 'Accepted' | 'Canceled' | 'Failed' | 'Succeeded' | string | 'Creating' | 'Deleting' | 'NotSpecified' | 'Running' | 'Updating' (ReadOnly): The status of the last operation.
* **vHubResourceId**: string (ReadOnly): Virtual Hub Resource ID

## DedicatedHubResource
### Properties
* **id**: string (ReadOnly): Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}
* **location**: string (Required): The geo-location where the resource lives
* **name**: string (ReadOnly): The name of the resource
* **properties**: [DedicatedHubProperties](#dedicatedhubproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: string (ReadOnly): The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"

## EnclaveConnectionProperties
### Properties
* **communityResourceId**: string (Required): Community Resource Id.
* **destinationEndpointId**: string (Required): Destination Endpoint Resource Id.
* **provisioningState**: 'Accepted' | 'Canceled' | 'Failed' | 'Succeeded' | string | 'Creating' | 'Deleting' | 'NotSpecified' | 'Running' | 'Updating' (ReadOnly): Provisioning State.
* **resourceCollection**: string[] (ReadOnly): List of resource ids modified by enclave Connections.
* **sourceCidr**: string: Source CIDR.
* **sourceResourceId**: string (Required): Source Resource Id.
* **state**: 'Active' | 'Approved' | 'Connected' | 'Degraded' | 'Disconnected' | 'Failed' | 'PendingApproval' | 'PendingUpdate' | 'Reconciling' | string (ReadOnly): The state of the enclaveConnection.
* **updateMode**: 'Automatic' | 'Manual' | string (ReadOnly): Destination Endpoint supports automatic or manual updates.

## EnclaveDefaultSettingsModel
### Properties
* **diagnosticDestination**: 'Both' | 'CommunityOnly' | 'EnclaveOnly' | 'Unspecified' | string: Diagnostic Destination.
* **keyVaultResourceId**: string (ReadOnly): Key Vault Resource Id.
* **logAnalyticsResourceIdCollection**: string[] (ReadOnly): Log Analytics Resource Ids.
* **storageAccountResourceId**: string (ReadOnly): Storage Account Resource Id.

## EnclaveEndpointDestinationRule
### Properties
* **destination**: string: Destination address. Can include multiple CIDR/IP Addresses or fqdn tags or fqdns (for community endpoint) separated by commas.
* **endpointRuleName**: string: Endpoint Rule Name.
* **ports**: string: Port. Can include multiple ports separated by commas or a range indicated by a hyphen.
* **protocols**: ('AH' | 'ANY' | 'ESP' | 'ICMP' | 'TCP' | 'UDP' | string)[]: Protocols. Options specified by Endpoint Protocol Enum.

## EnclaveEndpointProperties
### Properties
* **provisioningState**: 'Accepted' | 'Canceled' | 'Failed' | 'Succeeded' | string | 'Creating' | 'Deleting' | 'NotSpecified' | 'Running' | 'Updating' (ReadOnly): Provisioning State.
* **resourceCollection**: string[] (ReadOnly): List of resource ids created by community endpoint.
* **ruleCollection**: [EnclaveEndpointDestinationRule](#enclaveendpointdestinationrule)[] (Required): Enclave Endpoint Rule Collection.
* **updateMode**: 'Automatic' | 'Manual' | string: Whether update mode is automatic or manual.

## GovernedServiceItem
### Properties
* **enforcement**: 'Disabled' | 'Enabled' | string: Initiative enforcement (Enabled or Disabled).
* **initiatives**: string[] (ReadOnly): Initiatives associated with this service.
* **option**: 'Allow' | 'Deny' | 'ExceptionOnly' | 'NotApplicable' | string: Governance option for this service (Allow, Deny, ExceptionOnly, or NotApplicable).
* **policyAction**: 'AuditOnly' | 'Enforce' | 'None' | string: Enforcement mode for policy. AuditOnly, Enforce, or None.
* **serviceId**: 'AKS' | 'AppService' | 'AzureFirewalls' | 'AzureLocal' | 'ContainerRegistry' | 'CosmosDB' | 'DataConnectors' | 'Insights' | 'KeyVault' | 'Logic' | 'MicrosoftSQL' | 'Monitoring' | 'PostgreSQL' | 'PrivateDNSZones' | 'ServiceBus' | 'Storage' | string (Required): Service ID
* **serviceName**: string (ReadOnly): Service name.

## MaintenanceModeConfigurationModel
### Properties
* **justification**: 'Governance' | 'Networking' | 'Off' | string: Justification for entering or exiting Maintenance Mode
* **mode**: 'Advanced' | 'CanNotDelete' | 'General' | 'Off' | 'On' | string (Required): Current mode of Maintenance Mode Configuration
* **principals**: [Principal](#principal)[]: The user, group or service principal object affected by Maintenance Mode

## ManagedOnBehalfOfConfiguration
### Properties
* **moboBrokerResources**: [MoboBrokerResource](#mobobrokerresource)[] (ReadOnly): Managed-On-Behalf-Of broker resources

## ManagedServiceIdentity
### Properties
* **principalId**: string {minLength: 36, maxLength: 36, pattern: "^[0-9a-fA-F]{8}-([0-9a-fA-F]{4}-){3}[0-9a-fA-F]{12}$"} (ReadOnly): The service principal ID of the system assigned identity. This property will only be provided for a system assigned identity.
* **tenantId**: string {minLength: 36, maxLength: 36, pattern: "^[0-9a-fA-F]{8}-([0-9a-fA-F]{4}-){3}[0-9a-fA-F]{12}$"} (ReadOnly): The tenant ID of the system assigned identity. This property will only be provided for a system assigned identity.
* **type**: 'None' | 'SystemAssigned' | 'SystemAssigned,UserAssigned' | 'UserAssigned' | string (Required): The type of managed identity assigned to this resource.
* **userAssignedIdentities**: [TypeSpec.Record](#typespecrecord): The identities assigned to this resource by the user.

## MandatoryApprover
### Properties
* **approverEntraId**: string (Required): EntraId of the approver

## MoboBrokerResource
### Properties
* **id**: string: Resource identifier of a Managed-On-Behalf-Of broker resource

## MonitoringDestination
### Properties
* **customWorkspaceResourceId**: string: Log analytics workspace resource ID for custom workspace
* **destinationType**: 'CommunityWorkspace' | 'CustomWorkspace' | 'EnclaveWorkspace' | string (Required): The type of monitoring workspace destination
* **diagnosticSettingsName**: string: Custom name for diagnostic settings

## MonitoringSettingsModel
### Properties
* **diagnosticDestinations**: [MonitoringDestination](#monitoringdestination)[]: Log Analytics workspace destinations where diagnostic logs will be stored.
* **flowLogDestination**: [MonitoringDestination](#monitoringdestination): Log Analytics workspace destination where virtual network flow logs will be stored.

## Principal
### Properties
* **id**: string (Required): The object id associated with the principal
* **type**: 'Group' | 'ServicePrincipal' | 'User' | string (Required): The type of the object id. We currently allow users, groups, and service principals

## Record
### Properties
### Additional Properties
* **Additional Properties Type**: string

## RequestMetadata
### Properties
* **approvalCallbackPayload**: string: Payload to be sent upon any action on approval request
* **approvalCallbackRoute**: string: Route name for the approval callback
* **approvalStatus**: 'Approved' | 'Deleted' | 'Expired' | 'Pending' | 'Rejected' | string: Status of the approval. Uses ApprovalStatus enum.
* **resourceAction**: string (Required): Resource Action of the item being approved or declined.

## RoleAssignmentItem
### Properties
* **condition**: string: Condition under which the principal can be granted permission
* **principals**: [Principal](#principal)[]: List of principal IDs to which to assign this role definition
* **roleDefinitionId**: string (Required): Role definition identifier

## ServiceCatalogItem
### Properties
* **availableVersions**: string[] (ReadOnly): Active versions of this service, newest first. Any of these can be set as version. If version is not the first entry, an update is available; if version is not in the list, the installed version is retired.
* **serviceName**: string (Required): Service name.
* **templateSpecId**: string (ReadOnly): Template spec resource ID.
* **version**: string: Version of the service. If omitted, the newest active version is used, which upgrades an installed service. To keep an installed service unchanged, specify its installed version.

## ServiceCatalogProperties
### Properties
* **managedOnBehalfOfConfiguration**: [ManagedOnBehalfOfConfiguration](#managedonbehalfofconfiguration) (ReadOnly): Managed On Behalf Of Configuration.
* **managedResourceGroupName**: string (ReadOnly): Managed resource group name.
* **provisioningState**: 'Accepted' | 'Canceled' | 'Failed' | 'Succeeded' | string | 'Creating' | 'Deleting' | 'NotSpecified' | 'Running' | 'Updating' (ReadOnly): The status of the last operation.
* **services**: [ServiceCatalogItem](#servicecatalogitem)[] (Required): The complete set of services in the service catalog. Each serviceName (case-insensitive) may appear at most once; an empty list means an empty catalog. On create or update, listed services are installed or updated, and installed services not in the list are removed. To keep an installed service unchanged, list it with its installed version; this is accepted even if that version is no longer offered.

## SubnetConfiguration
### Properties
* **addressPrefix**: string (ReadOnly): Address prefix.
* **networkPrefixSize**: int (Required): Network prefix size.
* **networkSecurityGroupResourceId**: string (ReadOnly): Network security group ID.
* **subnetDelegation**: string: Subnet delegation.
* **subnetName**: string (Required): Subnet name.
* **subnetPurpose**: 'AKS' | 'AKSApiServer' | 'General' | string: The purpose of the subnet, used to determine automatic configuration behavior.
* **subnetResourceId**: string (ReadOnly): Subnet Resource ID.

## SyncDestinationStatus
### Properties
* **destinationId**: string (Required, ReadOnly): ARM resource ID of the destination Community Endpoint.
* **errorMessage**: string (ReadOnly): Error message if the sync to this destination failed.
* **lastSyncTime**: string (ReadOnly): Timestamp of the last successful sync to this destination.
* **status**: 'Failed' | 'InProgress' | 'NotConfigured' | 'PartiallySucceeded' | 'Succeeded' | string (Required, ReadOnly): The synchronization status for this destination.

## SyncPerformedBy
### Properties
* **correlationId**: string (Required, ReadOnly): ARM correlation ID from the source PUT that set up syncTo.
* **performedAt**: string (Required, ReadOnly): Timestamp when the syncTo was configured or last modified.
* **principalId**: string (Required, ReadOnly): Object ID of the user principal who configured syncTo.
* **principalType**: string (Required, ReadOnly): The type of principal (e.g., User, ServicePrincipal).
* **tenantId**: string (Required, ReadOnly): Tenant ID of the principal.

## SystemData
### Properties
* **createdAt**: string: The timestamp of resource creation (UTC).
* **createdBy**: string: The identity that created the resource.
* **createdByType**: 'Application' | 'Key' | 'ManagedIdentity' | 'User' | string: The type of identity that created the resource.
* **lastModifiedAt**: string: The timestamp of resource last modification (UTC)
* **lastModifiedBy**: string: The identity that last modified the resource.
* **lastModifiedByType**: 'Application' | 'Key' | 'ManagedIdentity' | 'User' | string: The type of identity that last modified the resource.

## TransitHubProperties
### Properties
* **provisioningState**: 'Accepted' | 'Canceled' | 'Failed' | 'Succeeded' | string | 'Creating' | 'Deleting' | 'NotSpecified' | 'Running' | 'Updating' (ReadOnly): The status of the last operation.
* **resourceCollection**: string[] (ReadOnly): List of resource ids modified by transitHubs.
* **securityProvider**: 'AzureFirewall' | 'None' | string: Specifies the security provider for the transit hub.
* **state**: 'Active' | 'Approved' | 'Failed' | 'PendingApproval' | 'PendingUpdate' | string: The state of the transitHub.
* **transitOption**: [TransitOption](#transitoption): The TransitOption of the transitHub.

## TransitOption
### Properties
* **params**: [TransitOptionParams](#transitoptionparams): Transit Option Params
* **type**: 'ExpressRoute' | 'Gateway' | 'Peering' | string: Transit Option Type.

## TransitOptionParams
### Properties
* **remoteVirtualNetworkId**: string: Transit Option Params remoteVirtualNetworkId.
* **scaleUnits**: int: Transit Option Params scaleUnits.

## TypeSpec.Record
### Properties
### Additional Properties
* **Additional Properties Type**: [UserAssignedIdentity](#userassignedidentity) | null

## VirtualEnclaveApprovalSettings
### Properties
* **connectionCreation**: [ApprovalSettingConfiguration](#approvalsettingconfiguration): Approval configuration for connection creation.
* **connectionUpdate**: [ApprovalSettingConfiguration](#approvalsettingconfiguration): Approval configuration for connection updates.
* **enclaveEndpointUpdate**: [ApprovalSettingConfiguration](#approvalsettingconfiguration): Approval configuration for enclave endpoint updates.
* **enclaveMaintenanceMode**: [ApprovalSettingConfiguration](#approvalsettingconfiguration): Approval configuration for enclave maintenance mode.

## VirtualEnclaveProperties
### Properties
* **addressSpaces**: [AddressSpaceEntry](#addressspaceentry)[]: Customer-requested address spaces for the enclave. Supports multiple entries. Each entry specifies a prefixLength for the RP to allocate, or a custom addressSpace CIDR. The RP returns these entries exactly as provided; allocated values are reported in computedAddressSpaces.
* **allowSubnetCommunication**: bool: Whether subnets within the enclave can communicate with each other.
* **approvalSettings**: [VirtualEnclaveApprovalSettings](#virtualenclaveapprovalsettings): Approval requirements for various actions on the enclave's resources.
* **bastionEnabled**: bool: Deploy Bastion service (True or False).
* **communityResourceId**: string (Required): Community Resource Id.
* **computedAddressSpaces**: [ComputedAddressSpaceEntry](#computedaddressspaceentry)[] (ReadOnly): Address spaces computed by the RP for the enclave. Contains an entry for each customer-requested address space with its allocated CIDR, followed by the product-managed address space.
* **dedicatedHubResourceId**: string: DedicatedHub Resource ID.
* **dnsServers**: (string {pattern: "^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$"})[] {maxLength: 20}: Ordered list of up to 20 unique IPv4 DNS server addresses. An empty list, or omitting the property on PUT, uses Azure-provided DNS. On PATCH, omitting the property leaves the current setting unchanged.
* **enclaveDefaultSettings**: [EnclaveDefaultSettingsModel](#enclavedefaultsettingsmodel): Enclave default settings.
* **enclaveRoleAssignments**: [RoleAssignmentItem](#roleassignmentitem)[]: Enclave role assignments
* **governedServiceList**: [GovernedServiceItem](#governedserviceitem)[]: Enclave specific policies
* **maintenanceModeConfiguration**: [MaintenanceModeConfigurationModel](#maintenancemodeconfigurationmodel): Maintenance Mode configuration.
* **managedOnBehalfOfConfiguration**: [ManagedOnBehalfOfConfiguration](#managedonbehalfofconfiguration) (ReadOnly): Managed On Behalf Of Configuration.
* **managedResourceGroupName**: string (ReadOnly): Managed resource group name.
* **monitoringSettings**: [MonitoringSettingsModel](#monitoringsettingsmodel): Virtual Enclave Monitoring Settings for diagnostic and virtual network flow logs
* **networkName**: string (ReadOnly): The name of the enclave's virtual network.
* **provisioningState**: 'Accepted' | 'Canceled' | 'Failed' | 'Succeeded' | string | 'Creating' | 'Deleting' | 'NotSpecified' | 'Running' | 'Updating' (ReadOnly): Provisioning State.
* **rbacInheritance**: 'Disabled' | 'Enabled' | string: Controls whether standard Azure RBAC role inheritance applies to the workload resource group(s)
* **resourceCollection**: string[] (ReadOnly): List of resource ids created by Virtual Enclave.
* **subnetConfigurations**: [SubnetConfiguration](#subnetconfiguration)[]: Subnet configurations for the enclave network.
* **workloadResourceVisibility**: 'Disabled' | 'Enabled' | string: Specifies whether resources in the workload resource group(s) are visible through standard RBAC
* **workloadRoleAssignments**: [RoleAssignmentItem](#roleassignmentitem)[]: Workload role assignments

## WorkloadProperties
### Properties
* **managedOnBehalfOfConfiguration**: [ManagedOnBehalfOfConfiguration](#managedonbehalfofconfiguration) (ReadOnly): Managed On Behalf Of Configuration.
* **provisioningState**: 'Accepted' | 'Canceled' | 'Failed' | 'Succeeded' | string | 'Creating' | 'Deleting' | 'NotSpecified' | 'Running' | 'Updating' (ReadOnly): Provisioning State.
* **resourceGroupCollection**: string[]: List of resource group ids.

