# Microsoft.Peering @ 2025-05-01

## Resource Microsoft.Peering/peerAsns@2025-05-01
* **Readable Scope(s)**: Subscription
* **Writable Scope(s)**: Subscription
### Properties
* **apiVersion**: '2025-05-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "[A-Za-z0-9_.-]{1,63}"} (Required, DeployTimeConstant): The resource name
* **properties**: [PeerAsnProperties](#peerasnproperties): The properties that define a peer's ASN.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.Peering/peerAsns' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Peering/peerings@2025-05-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2025-05-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **kind**: 'Direct' | 'Exchange' | string (Required): The kind of the peering.
* **location**: string (Required): The geo-location where the resource lives
* **name**: string {pattern: "[A-Za-z0-9_.-]{1,63}"} (Required, DeployTimeConstant): The resource name
* **properties**: [PeeringProperties](#peeringproperties): The properties that define a peering.
* **sku**: [PeeringSku](#peeringsku) (Required): The SKU that defines the tier and kind of the peering.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: 'Microsoft.Peering/peerings' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Peering/peerings/registeredAsns@2025-05-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2025-05-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "[A-Za-z0-9_.-]{1,63}"} (Required, DeployTimeConstant): The resource name
* **properties**: [PeeringRegisteredAsnProperties](#peeringregisteredasnproperties): The properties that define a registered ASN.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.Peering/peerings/registeredAsns' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Peering/peerings/registeredPrefixes@2025-05-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2025-05-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "[A-Za-z0-9_.-]{1,63}"} (Required, DeployTimeConstant): The resource name
* **properties**: [PeeringRegisteredPrefixProperties](#peeringregisteredprefixproperties): The properties that define a registered prefix.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.Peering/peerings/registeredPrefixes' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Peering/peeringServices@2025-05-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2025-05-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (Required): The geo-location where the resource lives
* **name**: string {pattern: "[A-Za-z0-9_.-]{1,63}"} (Required, DeployTimeConstant): The resource name
* **properties**: [PeeringServiceProperties](#peeringserviceproperties): The properties that define a peering service.
* **sku**: [PeeringServiceSku](#peeringservicesku): The SKU that defines the type of the peering service.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: 'Microsoft.Peering/peeringServices' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Peering/peeringServices/connectionMonitorTests@2025-05-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2025-05-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "[A-Za-z0-9_.-]{1,63}"} (Required, DeployTimeConstant): The resource name
* **properties**: [ConnectionMonitorTestProperties](#connectionmonitortestproperties): The properties that define a Connection Monitor Test.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.Peering/peeringServices/connectionMonitorTests' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Peering/peeringServices/prefixes@2025-05-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2025-05-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "[A-Za-z0-9_.-]{1,63}"} (Required, DeployTimeConstant): The resource name
* **properties**: [PeeringServicePrefixProperties](#peeringserviceprefixproperties): Gets or sets the peering prefix properties.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.Peering/peeringServices/prefixes' (ReadOnly, DeployTimeConstant): The resource type

## Function checkServiceProviderAvailability (Microsoft.Peering@2025-05-01)
* **Resource**: Microsoft.Peering
* **ApiVersion**: 2025-05-01
* **Input**: [CheckServiceProviderAvailabilityInput](#checkserviceprovideravailabilityinput)
* **Output**: 'Available' | 'Unavailable' | string

## Function initializeConnectionMonitor (Microsoft.Peering@2025-05-01)
* **Resource**: Microsoft.Peering
* **ApiVersion**: 2025-05-01
* **Output**: any

## Function lookingGlass (Microsoft.Peering@2025-05-01)
* **Resource**: Microsoft.Peering
* **ApiVersion**: 2025-05-01
* **Output**: [LookingGlassOutput](#lookingglassoutput)

## Function validate (Microsoft.Peering/peerings/registeredPrefixes@2025-05-01)
* **Resource**: Microsoft.Peering/peerings/registeredPrefixes
* **ApiVersion**: 2025-05-01
* **Output**: [PeeringRegisteredPrefix](#peeringregisteredprefix)

## BgpSession
### Properties
* **maxPrefixesAdvertisedV4**: int: The maximum number of prefixes advertised over the IPv4 session.
* **maxPrefixesAdvertisedV6**: int: The maximum number of prefixes advertised over the IPv6 session.
* **md5AuthenticationKey**: string: The MD5 authentication key of the session.
* **microsoftSessionIPv4Address**: string: The IPv4 session address on Microsoft's end.
* **microsoftSessionIPv6Address**: string: The IPv6 session address on Microsoft's end.
* **peerSessionIPv4Address**: string: The IPv4 session address on peer's end.
* **peerSessionIPv6Address**: string: The IPv6 session address on peer's end.
* **sessionPrefixV4**: string: The IPv4 prefix that contains both ends' IPv4 addresses.
* **sessionPrefixV6**: string: The IPv6 prefix that contains both ends' IPv6 addresses.
* **sessionStateV4**: 'Active' | 'Connect' | 'Established' | 'Idle' | 'None' | 'OpenConfirm' | 'OpenReceived' | 'OpenSent' | 'PendingAdd' | 'PendingRemove' | 'PendingUpdate' | string (ReadOnly): The state of the IPv4 session.
* **sessionStateV6**: 'Active' | 'Connect' | 'Established' | 'Idle' | 'None' | 'OpenConfirm' | 'OpenReceived' | 'OpenSent' | 'PendingAdd' | 'PendingRemove' | 'PendingUpdate' | string (ReadOnly): The state of the IPv6 session.

## CheckServiceProviderAvailabilityInput
### Properties
* **peeringServiceLocation**: string: Gets or sets the peering service location.
* **peeringServiceProvider**: string: Gets or sets the peering service provider.

## ConnectionMonitorTestProperties
### Properties
* **destination**: string: The Connection Monitor test destination
* **destinationPort**: int: The Connection Monitor test destination port
* **isTestSuccessful**: bool (ReadOnly): The flag that indicates if the Connection Monitor test is successful or not.
* **path**: string[] (ReadOnly): The path representing the Connection Monitor test.
* **provisioningState**: 'Canceled' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the resource.
* **sourceAgent**: string: The Connection Monitor test source agent
* **testFrequencyInSec**: int: The Connection Monitor test frequency in seconds

## ConnectivityProbe
### Properties
* **azureRegion**: string: The Azure region where traffic will originate from for the connectivity probe.
* **endpoint**: string: The endpoint IP address where traffic will be sent to from Azure for the connectivity probe.
* **prefixesToAccesslist**: string[] (ReadOnly): Set to contain the prefixes that agents in Azure will send traffic from. For peers to allow into their
network the connectivity probe traffic can reach their endpoint for the connectivity probe.
* **protocol**: 'ICMP' | 'None' | 'TCP' | string: The protocol of the traffic that will be sent for the connectivity probe.

## ContactDetail
### Properties
* **email**: string: The e-mail address of the contact.
* **phone**: string: The phone number of the contact.
* **role**: 'Escalation' | 'Noc' | 'Other' | 'Policy' | 'Service' | 'Technical' | string: The role of the contact.

## DirectConnection
### Properties
* **bandwidthInMbps**: int: The bandwidth of the connection.
* **bgpSession**: [BgpSession](#bgpsession): The BGP session associated with the connection.
* **connectionIdentifier**: string: The unique identifier (GUID) for the connection.
* **connectionState**: 'Active' | 'Approved' | 'ExternalBlocker' | 'None' | 'PendingApproval' | 'ProvisioningCompleted' | 'ProvisioningFailed' | 'ProvisioningStarted' | 'TypeChangeInProgress' | 'TypeChangeRequested' | 'Validating' | string (ReadOnly): The state of the connection.
* **errorMessage**: string (ReadOnly): The error message related to the connection state, if any.
* **microsoftTrackingId**: string (ReadOnly): The ID used within Microsoft's peering provisioning system to track the connection
* **peeringDBFacilityId**: int: The PeeringDB.com ID of the facility at which the connection has to be set up.
* **provisionedBandwidthInMbps**: int (ReadOnly): The bandwidth that is actually provisioned.
* **sessionAddressProvider**: 'Microsoft' | 'Peer' | string: The field indicating if Microsoft provides session ip addresses.
* **useForPeeringService**: bool: The flag that indicates whether or not the connection is used for peering service.

## ExchangeConnection
### Properties
* **bgpSession**: [BgpSession](#bgpsession): The BGP session associated with the connection.
* **connectionIdentifier**: string: The unique identifier (GUID) for the connection.
* **connectionState**: 'Active' | 'Approved' | 'ExternalBlocker' | 'None' | 'PendingApproval' | 'ProvisioningCompleted' | 'ProvisioningFailed' | 'ProvisioningStarted' | 'TypeChangeInProgress' | 'TypeChangeRequested' | 'Validating' | string (ReadOnly): The state of the connection.
* **errorMessage**: string (ReadOnly): The error message related to the connection state, if any.
* **peeringDBFacilityId**: int: The PeeringDB.com ID of the facility at which the connection has to be set up.

## LogAnalyticsWorkspaceProperties
### Properties
* **connectedAgents**: string[] (ReadOnly): The list of connected agents.
* **key**: string (ReadOnly): The Workspace Key.
* **workspaceID**: string (ReadOnly): The Workspace ID.

## LookingGlassOutput
### Properties
* **command**: 'BgpRoute' | 'Ping' | 'Traceroute' | string: Invoked command
* **output**: string: Output of the command

## PeerAsnProperties
### Properties
* **errorMessage**: string (ReadOnly): The error message for the validation state
* **peerAsn**: int: The Autonomous System Number (ASN) of the peer.
* **peerContactDetail**: [ContactDetail](#contactdetail)[]: The contact details of the peer.
* **peerName**: string: The name of the peer.
* **validationState**: 'Approved' | 'Failed' | 'None' | 'Pending' | string (ReadOnly): The validation state of the ASN associated with the peer.

## PeeringProperties
### Properties
* **connectivityProbes**: [ConnectivityProbe](#connectivityprobe)[]: The connectivity probes associated with the peering.
* **direct**: [PeeringPropertiesDirect](#peeringpropertiesdirect): The properties that define a direct peering.
* **exchange**: [PeeringPropertiesExchange](#peeringpropertiesexchange): The properties that define an exchange peering.
* **peeringLocation**: string: The location of the peering.
* **provisioningState**: 'Canceled' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the resource.

## PeeringPropertiesDirect
### Properties
* **connections**: [DirectConnection](#directconnection)[]: The set of connections that constitute a direct peering.
* **directPeeringType**: 'Cdn' | 'Edge' | 'EdgeZoneForOperators' | 'Internal' | 'Ix' | 'IxRs' | 'PeerProp' | 'Transit' | 'Voice' | string: The type of direct peering.
* **peerAsn**: [SubResource](#subresource): The reference of the peer ASN.
* **useForPeeringService**: bool (ReadOnly): The flag that indicates whether or not the peering is used for peering service.

## PeeringPropertiesExchange
### Properties
* **connections**: [ExchangeConnection](#exchangeconnection)[]: The set of connections that constitute an exchange peering.
* **peerAsn**: [SubResource](#subresource): The reference of the peer ASN.

## PeeringRegisteredAsnProperties
### Properties
* **asn**: int: The customer's ASN from which traffic originates.
* **peeringServicePrefixKey**: string (ReadOnly): The peering service prefix key that is to be shared with the customer.
* **provisioningState**: 'Canceled' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the resource.

## PeeringRegisteredPrefix
### Properties
* **id**: string (ReadOnly): Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}
* **name**: string {pattern: "[A-Za-z0-9_.-]{1,63}"} (Required, ReadOnly): The name of the registered prefix.
* **properties**: [PeeringRegisteredPrefixProperties](#peeringregisteredprefixproperties): The properties that define a registered prefix.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: string (ReadOnly): The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"

## PeeringRegisteredPrefixProperties
### Properties
* **errorMessage**: string (ReadOnly): The error message associated with the validation state, if any.
* **peeringServicePrefixKey**: string (ReadOnly): The peering service prefix key that is to be shared with the customer.
* **prefix**: string: The customer's prefix from which traffic originates.
* **prefixValidationState**: 'Failed' | 'Invalid' | 'None' | 'Pending' | 'Unknown' | 'Verified' | 'Warning' | string (ReadOnly): The prefix validation state.
* **provisioningState**: 'Canceled' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the resource.

## PeeringServicePrefixEvent
### Properties
* **eventDescription**: string (ReadOnly): The description of the event associated with a prefix.
* **eventLevel**: string (ReadOnly): The level of the event associated with a prefix.
* **eventSummary**: string (ReadOnly): The summary of the event associated with a prefix.
* **eventTimestamp**: string (ReadOnly): The timestamp of the event associated with a prefix.
* **eventType**: string (ReadOnly): The type of the event associated with a prefix.

## PeeringServicePrefixProperties
### Properties
* **errorMessage**: string (ReadOnly): The error message for validation state
* **events**: [PeeringServicePrefixEvent](#peeringserviceprefixevent)[] (ReadOnly): The list of events for peering service prefix
* **learnedType**: 'None' | 'ViaServiceProvider' | 'ViaSession' | string (ReadOnly): The prefix learned type
* **peeringServicePrefixKey**: string: The peering service prefix key
* **prefix**: string: The prefix from which your traffic originates.
* **prefixValidationState**: 'Failed' | 'Invalid' | 'None' | 'Pending' | 'Unknown' | 'Verified' | 'Warning' | string (ReadOnly): The prefix validation state
* **provisioningState**: 'Canceled' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the resource.

## PeeringServiceProperties
### Properties
* **logAnalyticsWorkspaceProperties**: [LogAnalyticsWorkspaceProperties](#loganalyticsworkspaceproperties): The Log Analytics Workspace Properties
* **peeringServiceLocation**: string: The location (state/province) of the customer.
* **peeringServiceProvider**: string: The name of the service provider.
* **providerBackupPeeringLocation**: string: The backup peering (Microsoft/service provider) location to be used for customer traffic.
* **providerPrimaryPeeringLocation**: string: The primary peering (Microsoft/service provider) location to be used for customer traffic.
* **provisioningState**: 'Canceled' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the resource.

## PeeringServiceSku
### Properties
* **name**: string: The name of the peering service SKU.

## PeeringSku
### Properties
* **family**: 'Direct' | 'Exchange' | string (ReadOnly): The family of the peering SKU.
* **name**: string: The name of the peering SKU.
* **size**: 'Free' | 'Metered' | 'Unlimited' | string (ReadOnly): The size of the peering SKU.
* **tier**: 'Basic' | 'Premium' | string (ReadOnly): The tier of the peering SKU.

## Record
### Properties
### Additional Properties
* **Additional Properties Type**: string

## SubResource
### Properties
* **id**: string: The identifier of the referenced resource.

## SystemData
### Properties
* **createdAt**: string: The timestamp of resource creation (UTC).
* **createdBy**: string: The identity that created the resource.
* **createdByType**: 'Application' | 'Key' | 'ManagedIdentity' | 'User' | string: The type of identity that created the resource.
* **lastModifiedAt**: string: The timestamp of resource last modification (UTC)
* **lastModifiedBy**: string: The identity that last modified the resource.
* **lastModifiedByType**: 'Application' | 'Key' | 'ManagedIdentity' | 'User' | string: The type of identity that last modified the resource.

