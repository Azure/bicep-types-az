# Microsoft.Network @ 2026-07-01

## Resource Microsoft.Network/applicationGatewayAvailableSslOptions@2026-07-01
* **Readable Scope(s)**: Subscription
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (ReadOnly): Resource location.
* **name**: 'default' (Required, DeployTimeConstant): The resource name
* **properties**: [ApplicationGatewayAvailableSslOptionsPropertiesFormat](#applicationgatewayavailablessloptionspropertiesformat) (ReadOnly): Properties of the application gateway available SSL options.
* **tags**: [ResourceTags](#resourcetags) (ReadOnly): Resource tags.
* **type**: 'Microsoft.Network/applicationGatewayAvailableSslOptions' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/applicationGateways@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **identity**: [ManagedServiceIdentity](#managedserviceidentity): The identity of the application gateway, if configured.
* **location**: string: Resource location.
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [ApplicationGatewayPropertiesFormat](#applicationgatewaypropertiesformat): Properties of the application gateway.
* **tags**: [ResourceTags](#resourcetags): Resource tags.
* **type**: 'Microsoft.Network/applicationGateways' (ReadOnly, DeployTimeConstant): The resource type
* **zones**: string[]: A list of availability zones denoting where the resource needs to come from.

## Resource Microsoft.Network/applicationGateways/privateEndpointConnections@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [ApplicationGatewayPrivateEndpointConnectionProperties](#applicationgatewayprivateendpointconnectionproperties): Properties of the application gateway private endpoint connection.
* **type**: 'Microsoft.Network/applicationGateways/privateEndpointConnections' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/ApplicationGatewayWebApplicationFirewallPolicies@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string: Resource location.
* **name**: string {maxLength: 128} (Required, DeployTimeConstant): The resource name
* **properties**: [WebApplicationFirewallPolicyPropertiesFormat](#webapplicationfirewallpolicypropertiesformat): Properties of the web application firewall policy.
* **tags**: [ResourceTags](#resourcetags): Resource tags.
* **type**: 'Microsoft.Network/ApplicationGatewayWebApplicationFirewallPolicies' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/applicationSecurityGroups@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string: Resource location.
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [ApplicationSecurityGroupPropertiesFormat](#applicationsecuritygrouppropertiesformat): Properties of the application security group.
* **tags**: [ResourceTags](#resourcetags): Resource tags.
* **type**: 'Microsoft.Network/applicationSecurityGroups' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/applicationSecurityGroups/addressPrefixSets@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^[a-zA-Z0-9]([a-zA-Z0-9_.-]{0,78}[a-zA-Z0-9_])?$"} (Required, DeployTimeConstant): The resource name
* **properties**: [AddressPrefixSetPropertiesFormat](#addressprefixsetpropertiesformat): Properties of the address prefix set.
* **type**: 'Microsoft.Network/applicationSecurityGroups/addressPrefixSets' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/authenticationPolicies@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **identity**: [ManagedServiceIdentity](#managedserviceidentity): The user-assigned identity used by a user sign-in policy to access its Key Vault client secret.
* **location**: string: Resource location.
* **name**: string {maxLength: 80, pattern: "^[A-Za-z0-9_-]{1,80}$"} (Required, DeployTimeConstant): The resource name
* **properties**: [AuthenticationPolicyPropertiesFormat](#authenticationpolicypropertiesformat): Properties of the authentication policy.
* **systemData**: [SystemData](#systemdata) (ReadOnly): The system metadata related to this resource.
* **tags**: [ResourceTags](#resourcetags): Resource tags.
* **type**: 'Microsoft.Network/authenticationPolicies' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/azureFirewalls@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **extendedLocation**: [ExtendedLocation](#extendedlocation): The extended location of type local virtual network gateway.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string: Resource location.
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [AzureFirewallPropertiesFormat](#azurefirewallpropertiesformat): Properties of the azure firewall.
* **tags**: [ResourceTags](#resourcetags): Resource tags.
* **type**: 'Microsoft.Network/azureFirewalls' (ReadOnly, DeployTimeConstant): The resource type
* **zones**: string[]: A list of availability zones denoting where the resource needs to come from.

## Resource Microsoft.Network/azureWebCategories@2026-07-01
* **Readable Scope(s)**: Subscription
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [AzureWebCategoryPropertiesFormat](#azurewebcategorypropertiesformat) (ReadOnly): Properties of the Azure Web Category.
* **type**: 'Microsoft.Network/azureWebCategories' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/bastionHosts@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **identity**: [ManagedServiceIdentity](#managedserviceidentity): The identity assigned to the Bastion Host resource
* **location**: string: Resource location.
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [BastionHostPropertiesFormat](#bastionhostpropertiesformat): Represents the bastion host resource.
* **sku**: [Sku](#sku): The sku of this Bastion Host.
* **tags**: [ResourceTags](#resourcetags): Resource tags.
* **type**: 'Microsoft.Network/bastionHosts' (ReadOnly, DeployTimeConstant): The resource type
* **zones**: string[]: A list of availability zones denoting where the resource needs to come from.

## Resource Microsoft.Network/cloudServiceSlots@2026-07-01
* **Readable Scope(s)**: Extension
* **Writable Scope(s)**: Extension
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: 'swap' (Required, DeployTimeConstant): The resource name
* **properties**: [SwapResourceProperties](#swapresourceproperties): Swap resource properties
* **type**: 'Microsoft.Network/cloudServiceSlots' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/connections@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string: Resource location.
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [VirtualNetworkGatewayConnectionPropertiesFormat](#virtualnetworkgatewayconnectionpropertiesformat) (Required): Properties of the virtual network gateway connection.
* **tags**: [ResourceTags](#resourcetags): Resource tags.
* **type**: 'Microsoft.Network/connections' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/customIpPrefixes@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **extendedLocation**: [ExtendedLocation](#extendedlocation): The extended location of the custom IP prefix.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string: Resource location.
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [CustomIpPrefixPropertiesFormat](#customipprefixpropertiesformat): Custom IP prefix properties.
* **tags**: [ResourceTags](#resourcetags): Resource tags.
* **type**: 'Microsoft.Network/customIpPrefixes' (ReadOnly, DeployTimeConstant): The resource type
* **zones**: string[]: A list of availability zones denoting where the resource needs to come from.

## Resource Microsoft.Network/ddosCustomPolicies@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string: Resource location.
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [DdosCustomPolicyPropertiesFormat](#ddoscustompolicypropertiesformat): Properties of the DDoS custom policy.
* **tags**: [ResourceTags](#resourcetags): Resource tags.
* **type**: 'Microsoft.Network/ddosCustomPolicies' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/ddosProtectionPlans@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string: Resource location.
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [DdosProtectionPlanPropertiesFormat](#ddosprotectionplanpropertiesformat): Properties of the DDoS protection plan.
* **tags**: [TrackedResourceWithOptionalLocationTags](#trackedresourcewithoptionallocationtags): Resource tags.
* **type**: 'Microsoft.Network/ddosProtectionPlans' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/dscpConfigurations@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string: Resource location.
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [DscpConfigurationPropertiesFormat](#dscpconfigurationpropertiesformat): Properties of the network interface.
* **tags**: [ResourceTags](#resourcetags): Resource tags.
* **type**: 'Microsoft.Network/dscpConfigurations' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/expressRouteCircuits@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string: Resource location.
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [ExpressRouteCircuitPropertiesFormat](#expressroutecircuitpropertiesformat): Properties of the express route circuit.
* **sku**: [ExpressRouteCircuitSku](#expressroutecircuitsku): The SKU.
* **tags**: [ResourceTags](#resourcetags): Resource tags.
* **type**: 'Microsoft.Network/expressRouteCircuits' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/expressRouteCircuits/authorizations@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [AuthorizationPropertiesFormat](#authorizationpropertiesformat): Properties of the express route circuit authorization.
* **type**: 'Microsoft.Network/expressRouteCircuits/authorizations' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/expressRouteCircuits/peerings@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [ExpressRouteCircuitPeeringPropertiesFormat](#expressroutecircuitpeeringpropertiesformat): Properties of the express route circuit peering.
* **type**: 'Microsoft.Network/expressRouteCircuits/peerings' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/expressRouteCircuits/peerings/connections@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [ExpressRouteCircuitConnectionPropertiesFormat](#expressroutecircuitconnectionpropertiesformat): Properties of the express route circuit connection.
* **type**: 'Microsoft.Network/expressRouteCircuits/peerings/connections' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/expressRouteCircuits/peerings/peerConnections@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [PeerExpressRouteCircuitConnectionPropertiesFormat](#peerexpressroutecircuitconnectionpropertiesformat) (ReadOnly): Properties of the peer express route circuit connection.
* **type**: 'Microsoft.Network/expressRouteCircuits/peerings/peerConnections' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/expressRouteCrossConnections@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string: Resource location.
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [ExpressRouteCrossConnectionProperties](#expressroutecrossconnectionproperties): Properties of the express route cross connection.
* **tags**: [ResourceTags](#resourcetags): Resource tags.
* **type**: 'Microsoft.Network/expressRouteCrossConnections' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/expressRouteCrossConnections/peerings@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [ExpressRouteCrossConnectionPeeringProperties](#expressroutecrossconnectionpeeringproperties): Properties of the express route cross connection peering.
* **type**: 'Microsoft.Network/expressRouteCrossConnections/peerings' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/expressRouteGateways@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string: Resource location.
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [ExpressRouteGatewayProperties](#expressroutegatewayproperties): Properties of the express route gateway.
* **tags**: [ResourceTags](#resourcetags): Resource tags.
* **type**: 'Microsoft.Network/expressRouteGateways' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/expressRouteGateways/expressRouteConnections@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [ExpressRouteConnectionProperties](#expressrouteconnectionproperties): Properties of the express route connection.
* **type**: 'Microsoft.Network/expressRouteGateways/expressRouteConnections' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/expressRouteLags@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **identity**: [ManagedServiceIdentity](#managedserviceidentity): The identity of ExpressRouteLag, if configured.
* **location**: string: Resource location.
* **name**: string {minLength: 1, maxLength: 80, pattern: "^[a-zA-Z0-9][a-zA-Z0-9._-]*$"} (Required, DeployTimeConstant): The resource name
* **properties**: [ExpressRouteLagPropertiesFormat](#expressroutelagpropertiesformat): ExpressRouteLag properties.
* **tags**: [ResourceTags](#resourcetags): Resource tags.
* **type**: 'Microsoft.Network/expressRouteLags' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/expressRouteLags/authorizations@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {minLength: 1, maxLength: 80, pattern: "^[a-zA-Z0-9][a-zA-Z0-9._-]*$"} (Required, DeployTimeConstant): The resource name
* **properties**: [ExpressRouteLagAuthorizationPropertiesFormat](#expressroutelagauthorizationpropertiesformat): ExpressRouteLag authorization properties.
* **type**: 'Microsoft.Network/expressRouteLags/authorizations' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/ExpressRoutePorts@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **identity**: [ManagedServiceIdentity](#managedserviceidentity): The identity of ExpressRoutePort, if configured.
* **location**: string: Resource location.
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [ExpressRoutePortPropertiesFormat](#expressrouteportpropertiesformat): ExpressRoutePort properties.
* **tags**: [ResourceTags](#resourcetags): Resource tags.
* **type**: 'Microsoft.Network/ExpressRoutePorts' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/expressRoutePorts/authorizations@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [ExpressRoutePortAuthorizationPropertiesFormat](#expressrouteportauthorizationpropertiesformat): ExpressRoutePort properties.
* **type**: 'Microsoft.Network/expressRoutePorts/authorizations' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/ExpressRoutePortsLocations@2026-07-01
* **Readable Scope(s)**: Subscription
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (ReadOnly): Resource location.
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [ExpressRoutePortsLocationPropertiesFormat](#expressrouteportslocationpropertiesformat) (ReadOnly): ExpressRoutePort peering location properties.
* **tags**: [ResourceTags](#resourcetags) (ReadOnly): Resource tags.
* **type**: 'Microsoft.Network/ExpressRoutePortsLocations' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/expressRouteProviderPorts@2026-07-01
* **Readable Scope(s)**: Subscription
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (ReadOnly): Resource location.
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [ExpressRouteProviderPortProperties](#expressrouteproviderportproperties) (ReadOnly): Properties of the express route Service Provider Port.
* **tags**: [TrackedResourceWithOptionalLocationTags](#trackedresourcewithoptionallocationtags) (ReadOnly): Resource tags.
* **type**: 'Microsoft.Network/expressRouteProviderPorts' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/firewallPolicies@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **identity**: [ManagedServiceIdentity](#managedserviceidentity): The identity of the firewall policy.
* **location**: string: Resource location.
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [FirewallPolicyPropertiesFormat](#firewallpolicypropertiesformat): Properties of the firewall policy.
* **tags**: [ResourceTags](#resourcetags): Resource tags.
* **type**: 'Microsoft.Network/firewallPolicies' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/firewallPolicies/firewallPolicyDrafts@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string: Resource location.
* **name**: 'default' (Required, DeployTimeConstant): The resource name
* **properties**: [FirewallPolicyDraftProperties](#firewallpolicydraftproperties): Properties of the firewall policy.
* **tags**: [ResourceTags](#resourcetags): Resource tags.
* **type**: 'Microsoft.Network/firewallPolicies/firewallPolicyDrafts' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/firewallPolicies/kubeSelectorGroups@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^[a-zA-Z0-9]([a-zA-Z0-9-._]{0,78}[a-zA-Z0-9_])?$"} (Required, DeployTimeConstant): The resource name
* **properties**: [FirewallPolicyKubeSelectorGroupProperties](#firewallpolicykubeselectorgroupproperties): The properties of the firewall policy Kubernetes selector group.
* **type**: 'Microsoft.Network/firewallPolicies/kubeSelectorGroups' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/firewallPolicies/ruleCollectionGroups@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [FirewallPolicyRuleCollectionGroupProperties](#firewallpolicyrulecollectiongroupproperties): The properties of the firewall policy rule collection group.
* **type**: 'Microsoft.Network/firewallPolicies/ruleCollectionGroups' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/firewallPolicies/ruleCollectionGroups/ruleCollectionGroupDrafts@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: 'default' (Required, DeployTimeConstant): The resource name
* **properties**: [FirewallPolicyRuleCollectionGroupDraftProperties](#firewallpolicyrulecollectiongroupdraftproperties): The properties of the firewall policy rule collection group.
* **type**: 'Microsoft.Network/firewallPolicies/ruleCollectionGroups/ruleCollectionGroupDrafts' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/firewallPolicies/signatureOverrides@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: 'default' (Required, DeployTimeConstant): The resource name
* **properties**: [SignaturesOverridesProperties](#signaturesoverridesproperties): Will contain the properties of the resource (the actual signature overrides)
* **type**: 'Microsoft.Network/firewallPolicies/signatureOverrides' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/firstPartyServiceTags@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string: Resource location.
* **name**: string {maxLength: 80, pattern: "^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,79}$"} (Required, DeployTimeConstant): The resource name
* **properties**: [FirstPartyServiceTagPropertiesFormat](#firstpartyservicetagpropertiesformat): Properties of the first party service tag.
* **tags**: [ResourceTags](#resourcetags): Resource tags.
* **type**: 'Microsoft.Network/firstPartyServiceTags' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/interconnectGroups@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string: Resource location.
* **name**: string {pattern: "^[^_\W][\w-._]{0,79}(?<![-.])$"} (Required, DeployTimeConstant): The resource name
* **properties**: [InterconnectGroupPropertiesFormat](#interconnectgrouppropertiesformat): Properties of the interconnect group.
* **tags**: [ResourceTags](#resourcetags): Resource tags.
* **type**: 'Microsoft.Network/interconnectGroups' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/interconnectGroups/subgroups@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [SubgroupProperties](#subgroupproperties) (ReadOnly): Properties of the subgroup.
* **type**: 'Microsoft.Network/interconnectGroups/subgroups' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/IpAllocations@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string: Resource location.
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [IpAllocationPropertiesFormat](#ipallocationpropertiesformat): Properties of the IpAllocation.
* **tags**: [ResourceTags](#resourcetags): Resource tags.
* **type**: 'Microsoft.Network/IpAllocations' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/ipGroups@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string: Resource location.
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [IpGroupPropertiesFormat](#ipgrouppropertiesformat): Properties of the IpGroups.
* **tags**: [ResourceTags](#resourcetags): Resource tags.
* **type**: 'Microsoft.Network/ipGroups' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/loadBalancers@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **extendedLocation**: [ExtendedLocation](#extendedlocation): The extended location of the load balancer.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string: Resource location.
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [LoadBalancerPropertiesFormat](#loadbalancerpropertiesformat): Properties of load balancer.
* **sku**: [LoadBalancerSku](#loadbalancersku): The load balancer SKU.
* **tags**: [ResourceTags](#resourcetags): Resource tags.
* **type**: 'Microsoft.Network/loadBalancers' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/loadBalancers/backendAddressPools@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [BackendAddressPoolPropertiesFormat](#backendaddresspoolpropertiesformat): Properties of load balancer backend address pool.
* **type**: 'Microsoft.Network/loadBalancers/backendAddressPools' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/loadBalancers/frontendIPConfigurations@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [FrontendIPConfigurationPropertiesFormat](#frontendipconfigurationpropertiesformat) (ReadOnly): Properties of the load balancer probe.
* **type**: 'Microsoft.Network/loadBalancers/frontendIPConfigurations' (ReadOnly, DeployTimeConstant): The resource type
* **zones**: string[] (ReadOnly): A list of availability zones denoting the IP allocated for the resource needs to come from.

## Resource Microsoft.Network/loadBalancers/inboundNatRules@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [InboundNatRulePropertiesFormat](#inboundnatrulepropertiesformat): Properties of load balancer inbound NAT rule.
* **type**: 'Microsoft.Network/loadBalancers/inboundNatRules' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/loadBalancers/loadBalancingRules@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [LoadBalancingRulePropertiesFormat](#loadbalancingrulepropertiesformat) (ReadOnly): Properties of load balancer load balancing rule.
* **type**: 'Microsoft.Network/loadBalancers/loadBalancingRules' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/loadBalancers/outboundRules@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [OutboundRulePropertiesFormat](#outboundrulepropertiesformat) (ReadOnly): Properties of load balancer outbound rule.
* **type**: 'Microsoft.Network/loadBalancers/outboundRules' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/loadBalancers/probes@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [ProbePropertiesFormat](#probepropertiesformat) (ReadOnly): Properties of load balancer probe.
* **type**: 'Microsoft.Network/loadBalancers/probes' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/localNetworkGateways@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string: Resource location.
* **name**: string {minLength: 1} (Required, DeployTimeConstant): The resource name
* **properties**: [LocalNetworkGatewayPropertiesFormat](#localnetworkgatewaypropertiesformat) (Required): Properties of the local network gateway.
* **tags**: [ResourceTags](#resourcetags): Resource tags.
* **type**: 'Microsoft.Network/localNetworkGateways' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/locations/applicationGatewayWafDynamicManifests@2026-07-01
* **Readable Scope(s)**: Subscription
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: 'dafault' (Required, DeployTimeConstant): The resource name
* **properties**: [ApplicationGatewayWafDynamicManifestPropertiesResult](#applicationgatewaywafdynamicmanifestpropertiesresult) (ReadOnly): Properties of the ApplicationGatewayWafDynamicManifest .
* **type**: 'Microsoft.Network/locations/applicationGatewayWafDynamicManifests' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/natGateways@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string: Resource location.
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [NatGatewayPropertiesFormat](#natgatewaypropertiesformat): Nat Gateway properties.
* **sku**: [NatGatewaySku](#natgatewaysku): The nat gateway SKU.
* **tags**: [ResourceTags](#resourcetags): Resource tags.
* **type**: 'Microsoft.Network/natGateways' (ReadOnly, DeployTimeConstant): The resource type
* **zones**: string[]: A list of availability zones denoting the zone in which Nat Gateway should be deployed.

## Resource Microsoft.Network/networkInterfaces@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **extendedLocation**: [ExtendedLocation](#extendedlocation): The extended location of the network interface.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string: Resource location.
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [NetworkInterfacePropertiesFormat](#networkinterfacepropertiesformat): Properties of the network interface.
* **tags**: [ResourceTags](#resourcetags): Resource tags.
* **type**: 'Microsoft.Network/networkInterfaces' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/networkInterfaces/ipConfigurations@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [NetworkInterfaceIPConfigurationPropertiesFormat](#networkinterfaceipconfigurationpropertiesformat) (ReadOnly): Network interface IP configuration properties.
* **type**: 'Microsoft.Network/networkInterfaces/ipConfigurations' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/networkInterfaces/tapConfigurations@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [NetworkInterfaceTapConfigurationPropertiesFormat](#networkinterfacetapconfigurationpropertiesformat): Properties of the Virtual Network Tap configuration.
* **type**: 'Microsoft.Network/networkInterfaces/tapConfigurations' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/networkManagerConnections@2026-07-01
* **Readable Scope(s)**: ManagementGroup, Subscription
* **Writable Scope(s)**: ManagementGroup, Subscription
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [NetworkManagerConnectionProperties](#networkmanagerconnectionproperties): The scope connection properties
* **systemData**: [SystemData](#systemdata) (ReadOnly): The system metadata related to this resource.
* **type**: 'Microsoft.Network/networkManagerConnections' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/networkManagers@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string: Resource location.
* **name**: string {pattern: "^[0-9a-zA-Z]([0-9a-zA-Z_.-]{0,62}[0-9a-zA-Z_])?$"} (Required, DeployTimeConstant): The resource name
* **properties**: [NetworkManagerProperties](#networkmanagerproperties): The network manager properties
* **systemData**: [SystemData](#systemdata) (ReadOnly): The system metadata related to this resource.
* **tags**: [ResourceTags](#resourcetags): Resource tags.
* **type**: 'Microsoft.Network/networkManagers' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/networkManagers/commits@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^(?![.-])[a-zA-Z0-9_.-]{1,128}$"} (Required, DeployTimeConstant): The resource name
* **properties**: [CommitProperties](#commitproperties): The Commit properties
* **systemData**: [SystemData](#systemdata) (ReadOnly): The system metadata related to this resource.
* **type**: 'Microsoft.Network/networkManagers/commits' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/networkManagers/connectivityConfigurations@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [ConnectivityConfigurationProperties](#connectivityconfigurationproperties): Properties of a network manager connectivity configuration
* **systemData**: [SystemData](#systemdata) (ReadOnly): The system metadata related to this resource.
* **type**: 'Microsoft.Network/networkManagers/connectivityConfigurations' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/networkManagers/ipamPools@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (Required): The geo-location where the resource lives
* **name**: string {pattern: "^[0-9a-zA-Z]([0-9a-zA-Z_.-]{0,62}[0-9a-zA-Z_])?$"} (Required, DeployTimeConstant): The resource name
* **properties**: [IpamPoolProperties](#ipampoolproperties) (Required): Properties of IpamPool resource properties which are specific to the Pool resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [CommonTrackedResourceTags](#commontrackedresourcetags): Resource tags.
* **type**: 'Microsoft.Network/networkManagers/ipamPools' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/networkManagers/ipamPools/staticCidrs@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^[0-9a-zA-Z]([0-9a-zA-Z_.-]{0,62}[0-9a-zA-Z_])?$"} (Required, DeployTimeConstant): The resource name
* **properties**: [StaticCidrProperties](#staticcidrproperties): Properties of static CIDR resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.Network/networkManagers/ipamPools/staticCidrs' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/networkManagers/networkGroups@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [NetworkGroupProperties](#networkgroupproperties): The Network Group properties
* **systemData**: [SystemData](#systemdata) (ReadOnly): The system metadata related to this resource.
* **type**: 'Microsoft.Network/networkManagers/networkGroups' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/networkManagers/networkGroups/staticMembers@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [StaticMemberProperties](#staticmemberproperties): The Static Member properties
* **systemData**: [SystemData](#systemdata) (ReadOnly): The system metadata related to this resource.
* **type**: 'Microsoft.Network/networkManagers/networkGroups/staticMembers' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/networkManagers/routingConfigurations@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^[a-zA-Z0-9_.-]*$"} (Required, DeployTimeConstant): The resource name
* **properties**: [NetworkManagerRoutingConfigurationPropertiesFormat](#networkmanagerroutingconfigurationpropertiesformat): Indicates the properties for the network manager routing configuration.
* **systemData**: [SystemData](#systemdata) (ReadOnly): The system metadata related to this resource.
* **type**: 'Microsoft.Network/networkManagers/routingConfigurations' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/networkManagers/routingConfigurations/ruleCollections@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^[a-zA-Z0-9_.-]*$"} (Required, DeployTimeConstant): The resource name
* **properties**: [RoutingRuleCollectionPropertiesFormat](#routingrulecollectionpropertiesformat): Indicates the properties for the network manager routing rule collection.
* **systemData**: [SystemData](#systemdata) (ReadOnly): The system metadata related to this resource.
* **type**: 'Microsoft.Network/networkManagers/routingConfigurations/ruleCollections' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/networkManagers/routingConfigurations/ruleCollections/rules@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^[a-zA-Z0-9_.-]*$"} (Required, DeployTimeConstant): The resource name
* **properties**: [RoutingRulePropertiesFormat](#routingrulepropertiesformat): Indicates the properties of the routing rule
* **systemData**: [SystemData](#systemdata) (ReadOnly): The system metadata related to this resource.
* **type**: 'Microsoft.Network/networkManagers/routingConfigurations/ruleCollections/rules' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/networkManagers/scopeConnections@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [ScopeConnectionProperties](#scopeconnectionproperties): The scope connection properties
* **systemData**: [SystemData](#systemdata) (ReadOnly): The system metadata related to this resource.
* **type**: 'Microsoft.Network/networkManagers/scopeConnections' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/networkManagers/securityAdminConfigurations@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [SecurityAdminConfigurationPropertiesFormat](#securityadminconfigurationpropertiesformat): Indicates the properties for the network manager security admin configuration.
* **systemData**: [SystemData](#systemdata) (ReadOnly): The system metadata related to this resource.
* **type**: 'Microsoft.Network/networkManagers/securityAdminConfigurations' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/networkManagers/securityAdminConfigurations/ruleCollections@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [AdminRuleCollectionPropertiesFormat](#adminrulecollectionpropertiesformat): Indicates the properties for the network manager admin rule collection.
* **systemData**: [SystemData](#systemdata) (ReadOnly): The system metadata related to this resource.
* **type**: 'Microsoft.Network/networkManagers/securityAdminConfigurations/ruleCollections' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/networkManagers/securityAdminConfigurations/ruleCollections/rules@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
* **Discriminator**: kind

### Base Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **systemData**: [SystemData](#systemdata) (ReadOnly): The system metadata related to this resource.
* **type**: 'Microsoft.Network/networkManagers/securityAdminConfigurations/ruleCollections/rules' (ReadOnly, DeployTimeConstant): The resource type

### AdminRule
#### Properties
* **kind**: 'Custom' (Required): Whether the rule is custom or default.
* **properties**: [AdminPropertiesFormat](#adminpropertiesformat): Indicates the properties of the security admin rule

### DefaultAdminRule
#### Properties
* **kind**: 'Default' (Required): Whether the rule is custom or default.
* **properties**: [DefaultAdminPropertiesFormat](#defaultadminpropertiesformat): Indicates the properties of the security admin rule


## Resource Microsoft.Network/networkManagers/securityUserConfigurations@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^[a-zA-Z0-9_.-]*$"} (Required, DeployTimeConstant): The resource name
* **properties**: [SecurityUserConfigurationPropertiesFormat](#securityuserconfigurationpropertiesformat): Indicates the properties for the network manager security user configuration.
* **systemData**: [SystemData](#systemdata) (ReadOnly): The system metadata related to this resource.
* **type**: 'Microsoft.Network/networkManagers/securityUserConfigurations' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/networkManagers/securityUserConfigurations/ruleCollections@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^[a-zA-Z0-9_.-]*$"} (Required, DeployTimeConstant): The resource name
* **properties**: [SecurityUserRuleCollectionPropertiesFormat](#securityuserrulecollectionpropertiesformat): Indicates the properties for the network manager security user rule collection.
* **systemData**: [SystemData](#systemdata) (ReadOnly): The system metadata related to this resource.
* **type**: 'Microsoft.Network/networkManagers/securityUserConfigurations/ruleCollections' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/networkManagers/securityUserConfigurations/ruleCollections/rules@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^[a-zA-Z0-9_.-]*$"} (Required, DeployTimeConstant): The resource name
* **properties**: [SecurityUserRulePropertiesFormat](#securityuserrulepropertiesformat): Indicates the properties of the security user rule
* **systemData**: [SystemData](#systemdata) (ReadOnly): The system metadata related to this resource.
* **type**: 'Microsoft.Network/networkManagers/securityUserConfigurations/ruleCollections/rules' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/networkManagers/verifierWorkspaces@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): String representing unique etag for the resource document.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (Required): The geo-location where the resource lives
* **name**: string {pattern: "^[0-9a-zA-Z]([0-9a-zA-Z_.-]{0,62}[0-9a-zA-Z_])?$"} (Required, DeployTimeConstant): The resource name
* **properties**: [VerifierWorkspaceProperties](#verifierworkspaceproperties): Properties of Verifier Workspace resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [CommonTrackedResourceTags](#commontrackedresourcetags): Resource tags.
* **type**: 'Microsoft.Network/networkManagers/verifierWorkspaces' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/networkManagers/verifierWorkspaces/reachabilityAnalysisIntents@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^[0-9a-zA-Z]([0-9a-zA-Z_.-]{0,62}[0-9a-zA-Z_])?$"} (Required, DeployTimeConstant): The resource name
* **properties**: [ReachabilityAnalysisIntentProperties](#reachabilityanalysisintentproperties) (Required): Represents the Reachability Analysis Intent properties.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.Network/networkManagers/verifierWorkspaces/reachabilityAnalysisIntents' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/networkManagers/verifierWorkspaces/reachabilityAnalysisRuns@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^[0-9a-zA-Z]([0-9a-zA-Z_.-]{0,62}[0-9a-zA-Z_])?$"} (Required, DeployTimeConstant): The resource name
* **properties**: [ReachabilityAnalysisRunProperties](#reachabilityanalysisrunproperties) (Required): Represents the Reachability Analysis Run properties.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.Network/networkManagers/verifierWorkspaces/reachabilityAnalysisRuns' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/networkProfiles@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string: Resource location.
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [NetworkProfilePropertiesFormat](#networkprofilepropertiesformat): Network profile properties.
* **tags**: [ResourceTags](#resourcetags): Resource tags.
* **type**: 'Microsoft.Network/networkProfiles' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/networkSecurityGroups@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string: Resource location.
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [NetworkSecurityGroupPropertiesFormat](#networksecuritygrouppropertiesformat): Properties of the network security group.
* **tags**: [ResourceTags](#resourcetags): Resource tags.
* **type**: 'Microsoft.Network/networkSecurityGroups' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/networkSecurityGroups/defaultSecurityRules@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [SecurityRulePropertiesFormat](#securityrulepropertiesformat) (ReadOnly): Properties of the security rule.
* **type**: 'Microsoft.Network/networkSecurityGroups/defaultSecurityRules' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/networkSecurityGroups/securityRules@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [SecurityRulePropertiesFormat](#securityrulepropertiesformat): Properties of the security rule.
* **type**: 'Microsoft.Network/networkSecurityGroups/securityRules' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/networkSecurityPerimeters@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (Required): The geo-location where the resource lives
* **name**: string {maxLength: 80, pattern: "(^[a-zA-Z0-9]+[a-zA-Z0-9_.-]*[a-zA-Z0-9_]+$)|(^[a-zA-Z0-9]$)"} (Required, DeployTimeConstant): The resource name
* **properties**: [NetworkSecurityPerimeterProperties](#networksecurityperimeterproperties): The network security perimeter properties
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [SecurityPerimeterTrackedResourceTags](#securityperimetertrackedresourcetags): Resource tags.
* **type**: 'Microsoft.Network/networkSecurityPerimeters' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/networkSecurityPerimeters/linkReferences@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {maxLength: 80, pattern: "(^[a-zA-Z0-9]+[a-zA-Z0-9_.-]*[a-zA-Z0-9_]+$)|(^[a-zA-Z0-9]$)"} (Required, DeployTimeConstant): The resource name
* **properties**: [NspLinkReferenceProperties](#nsplinkreferenceproperties) (ReadOnly): Properties of the network security perimeter linkReference resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.Network/networkSecurityPerimeters/linkReferences' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/networkSecurityPerimeters/links@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {maxLength: 80, pattern: "(^[a-zA-Z0-9]+[a-zA-Z0-9_.-]*[a-zA-Z0-9_]+$)|(^[a-zA-Z0-9]$)"} (Required, DeployTimeConstant): The resource name
* **properties**: [NspLinkProperties](#nsplinkproperties): Properties of the network security perimeter link resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.Network/networkSecurityPerimeters/links' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/networkSecurityPerimeters/loggingConfigurations@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {maxLength: 80, pattern: "(^[a-zA-Z0-9]+[a-zA-Z0-9_.-]*[a-zA-Z0-9_]+$)|(^[a-zA-Z0-9]$)"} (Required, DeployTimeConstant): The resource name
* **properties**: [NspLoggingConfigurationProperties](#nsploggingconfigurationproperties): Properties of the NSP logging configuration.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.Network/networkSecurityPerimeters/loggingConfigurations' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/networkSecurityPerimeters/profiles@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {maxLength: 80, pattern: "(^[a-zA-Z0-9]+[a-zA-Z0-9_.-]*[a-zA-Z0-9_]+$)|(^[a-zA-Z0-9]$)"} (Required, DeployTimeConstant): The resource name
* **properties**: [NspProfileProperties](#nspprofileproperties): Properties of the network security perimeter profile
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.Network/networkSecurityPerimeters/profiles' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/networkSecurityPerimeters/profiles/accessRules@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {maxLength: 80, pattern: "(^[a-zA-Z0-9]+[a-zA-Z0-9_.-]*[a-zA-Z0-9_]+$)|(^[a-zA-Z0-9]$)"} (Required, DeployTimeConstant): The resource name
* **properties**: [NspAccessRuleProperties](#nspaccessruleproperties): Properties of the NSP access rule.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.Network/networkSecurityPerimeters/profiles/accessRules' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/networkSecurityPerimeters/resourceAssociations@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {maxLength: 80, pattern: "(^[a-zA-Z0-9]+[a-zA-Z0-9_.-]*[a-zA-Z0-9_]+$)|(^[a-zA-Z0-9]$)"} (Required, DeployTimeConstant): The resource name
* **properties**: [NspAssociationProperties](#nspassociationproperties): Properties of the NSP resource association.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.Network/networkSecurityPerimeters/resourceAssociations' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/networkVirtualAppliances@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **identity**: [ManagedServiceIdentity](#managedserviceidentity): The service principal that has read access to cloud-init and config blob.
* **location**: string: Resource location.
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [NetworkVirtualAppliancePropertiesFormat](#networkvirtualappliancepropertiesformat): Properties of the Network Virtual Appliance.
* **tags**: [ResourceTags](#resourcetags): Resource tags.
* **type**: 'Microsoft.Network/networkVirtualAppliances' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/networkVirtualAppliances/inboundSecurityRules@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [InboundSecurityRuleProperties](#inboundsecurityruleproperties): The properties of the Inbound Security Rules.
* **type**: 'Microsoft.Network/networkVirtualAppliances/inboundSecurityRules' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/networkVirtualAppliances/networkVirtualApplianceConnections@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [NetworkVirtualApplianceConnectionProperties](#networkvirtualapplianceconnectionproperties): Properties of the express route connection.
* **type**: 'Microsoft.Network/networkVirtualAppliances/networkVirtualApplianceConnections' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/networkVirtualAppliances/virtualApplianceSites@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [VirtualApplianceSiteProperties](#virtualappliancesiteproperties): The properties of the Virtual Appliance Sites.
* **type**: 'Microsoft.Network/networkVirtualAppliances/virtualApplianceSites' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/networkVirtualApplianceSkus@2026-07-01
* **Readable Scope(s)**: Subscription
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (ReadOnly): Resource location.
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [NetworkVirtualApplianceSkuPropertiesFormat](#networkvirtualapplianceskupropertiesformat) (ReadOnly): NetworkVirtualApplianceSku properties.
* **tags**: [ResourceTags](#resourcetags) (ReadOnly): Resource tags.
* **type**: 'Microsoft.Network/networkVirtualApplianceSkus' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/networkWatchers@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string: Resource location.
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [NetworkWatcherPropertiesFormat](#networkwatcherpropertiesformat): Properties of the network watcher.
* **tags**: [ResourceTags](#resourcetags): Resource tags.
* **type**: 'Microsoft.Network/networkWatchers' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/networkWatchers/connectionAnalyzers@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (Required): Resource location.
* **name**: string {pattern: "^[0-9a-zA-Z]([0-9a-zA-Z_.-]{0,62}[0-9a-zA-Z_])?$"} (Required, DeployTimeConstant): The resource name
* **properties**: [ConnectionAnalyzerProperties](#connectionanalyzerproperties) (Required): Properties of the connection analyzer.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [ConnectionAnalyzerTags](#connectionanalyzertags): Resource tags.
* **type**: 'Microsoft.Network/networkWatchers/connectionAnalyzers' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/networkWatchers/connectionMonitors@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string: Connection monitor location.
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [ConnectionMonitorParametersOrConnectionMonitorResultProperties](#connectionmonitorparametersorconnectionmonitorresultproperties) (Required): Properties of the connection monitor.
* **tags**: [ConnectionMonitorTags](#connectionmonitortags): Connection monitor tags.
* **type**: 'Microsoft.Network/networkWatchers/connectionMonitors' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/networkWatchers/flowLogs@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **identity**: [ManagedServiceIdentity](#managedserviceidentity): FlowLog resource Managed Identity
* **location**: string: Resource location.
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [FlowLogPropertiesFormat](#flowlogpropertiesformat): Properties of the flow log.
* **tags**: [ResourceTags](#resourcetags): Resource tags.
* **type**: 'Microsoft.Network/networkWatchers/flowLogs' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/networkWatchers/packetCaptures@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [PacketCaptureParametersOrPacketCaptureResultProperties](#packetcaptureparametersorpacketcaptureresultproperties) (Required): Properties of the packet capture.
* **type**: 'Microsoft.Network/networkWatchers/packetCaptures' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/p2svpnGateways@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string: Resource location.
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [P2SVpnGatewayProperties](#p2svpngatewayproperties): Properties of the P2SVpnGateway.
* **tags**: [TrackedResourceWithSettableIdOptionalLocationTags](#trackedresourcewithsettableidoptionallocationtags): Resource tags.
* **type**: 'Microsoft.Network/p2svpnGateways' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/privateEndpoints@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **extendedLocation**: [ExtendedLocation](#extendedlocation): The extended location of the load balancer.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string: Resource location.
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [PrivateEndpointProperties](#privateendpointproperties): Properties of the private endpoint.
* **tags**: [ResourceTags](#resourcetags): Resource tags.
* **type**: 'Microsoft.Network/privateEndpoints' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/privateEndpoints/privateDnsZoneGroups@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [PrivateDnsZoneGroupPropertiesFormat](#privatednszonegrouppropertiesformat): Properties of the private dns zone group.
* **type**: 'Microsoft.Network/privateEndpoints/privateDnsZoneGroups' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/privateLinkServices@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **extendedLocation**: [ExtendedLocation](#extendedlocation): The extended location of the load balancer.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string: Resource location.
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [PrivateLinkServiceProperties](#privatelinkserviceproperties): Properties of the private link service.
* **tags**: [ResourceTags](#resourcetags): Resource tags.
* **type**: 'Microsoft.Network/privateLinkServices' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/privateLinkServices/privateEndpointConnections@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [PrivateEndpointConnectionProperties](#privateendpointconnectionproperties): Properties of the private end point connection.
* **type**: 'Microsoft.Network/privateLinkServices/privateEndpointConnections' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/publicIPAddresses@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **extendedLocation**: [ExtendedLocation](#extendedlocation): The extended location of the public ip address.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string: Resource location.
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [PublicIPAddressPropertiesFormat](#publicipaddresspropertiesformat): Public IP address properties.
* **sku**: [PublicIPAddressSku](#publicipaddresssku): The public IP address SKU.
* **tags**: [ResourceTags](#resourcetags): Resource tags.
* **type**: 'Microsoft.Network/publicIPAddresses' (ReadOnly, DeployTimeConstant): The resource type
* **zones**: string[]: A list of availability zones denoting the IP allocated for the resource needs to come from.

## Resource Microsoft.Network/publicIPPrefixes@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **extendedLocation**: [ExtendedLocation](#extendedlocation): The extended location of the public ip address.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string: Resource location.
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [PublicIPPrefixPropertiesFormat](#publicipprefixpropertiesformat): Public IP prefix properties.
* **sku**: [PublicIPPrefixSku](#publicipprefixsku): The public IP prefix SKU.
* **tags**: [ResourceTags](#resourcetags): Resource tags.
* **type**: 'Microsoft.Network/publicIPPrefixes' (ReadOnly, DeployTimeConstant): The resource type
* **zones**: string[]: A list of availability zones denoting the IP allocated for the resource needs to come from.

## Resource Microsoft.Network/routeFilters@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string: Resource location.
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [RouteFilterPropertiesFormat](#routefilterpropertiesformat): Properties of the route filter.
* **tags**: [TrackedResourceWithSettableIdOptionalLocationTags](#trackedresourcewithsettableidoptionallocationtags): Resource tags.
* **type**: 'Microsoft.Network/routeFilters' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/routeFilters/routeFilterRules@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string: Resource location.
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [RouteFilterRulePropertiesFormat](#routefilterrulepropertiesformat): Properties of the route filter rule.
* **type**: 'Microsoft.Network/routeFilters/routeFilterRules' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/routeTables@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string: Resource location.
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [RouteTablePropertiesFormat](#routetablepropertiesformat): Properties of the route table.
* **tags**: [ResourceTags](#resourcetags): Resource tags.
* **type**: 'Microsoft.Network/routeTables' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/routeTables/routes@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [RoutePropertiesFormat](#routepropertiesformat): Properties of the route.
* **type**: 'Microsoft.Network/routeTables/routes' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/securityPartnerProviders@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string: Resource location.
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [SecurityPartnerProviderPropertiesFormat](#securitypartnerproviderpropertiesformat): Properties of the Security Partner Provider.
* **tags**: [ResourceTags](#resourcetags): Resource tags.
* **type**: 'Microsoft.Network/securityPartnerProviders' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/serviceEndpointPolicies@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **kind**: string (ReadOnly): Kind of service endpoint policy. This is metadata used for the Azure portal experience.
* **location**: string: Resource location.
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [ServiceEndpointPolicyPropertiesFormat](#serviceendpointpolicypropertiesformat): Properties of the service end point policy.
* **tags**: [ResourceTags](#resourcetags): Resource tags.
* **type**: 'Microsoft.Network/serviceEndpointPolicies' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/serviceEndpointPolicies/serviceEndpointPolicyDefinitions@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [ServiceEndpointPolicyDefinitionPropertiesFormat](#serviceendpointpolicydefinitionpropertiesformat): Properties of the service endpoint policy definition.
* **type**: 'Microsoft.Network/serviceEndpointPolicies/serviceEndpointPolicyDefinitions' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/serviceGateways@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (Required): The geo-location where the resource lives
* **name**: string {pattern: "^[a-zA-Z0-9-]*$"} (Required, DeployTimeConstant): The resource name
* **properties**: [ServiceGatewayPropertiesFormat](#servicegatewaypropertiesformat): Properties of service gateway.
* **sku**: [ServiceGatewaySku](#servicegatewaysku): The service gateway SKU.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [SecurityPerimeterTrackedResourceTags](#securityperimetertrackedresourcetags): Resource tags.
* **type**: 'Microsoft.Network/serviceGateways' (ReadOnly, DeployTimeConstant): The resource type
* **zones**: string[]: A list of availability zones denoting the zone in which service gateway should be deployed.

- The zone values must be provided as strings representing numeric identifiers like "1", "2", "3" etc.

## Resource Microsoft.Network/virtualHubs@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **kind**: string (ReadOnly): Kind of service virtual hub. This is metadata used for the Azure portal experience for Route Server.
* **location**: string: Resource location.
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [VirtualHubProperties](#virtualhubproperties): Properties of the virtual hub.
* **tags**: [TrackedResourceWithSettableIdOptionalLocationTags](#trackedresourcewithsettableidoptionallocationtags): Resource tags.
* **type**: 'Microsoft.Network/virtualHubs' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/virtualHubs/bgpConnections@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [BgpConnectionProperties](#bgpconnectionproperties): The properties of the Bgp connections.
* **type**: 'Microsoft.Network/virtualHubs/bgpConnections' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/virtualHubs/connectionPolicies@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^(?![.-])[a-zA-Z0-9_.-]{1,128}$"} (Required, DeployTimeConstant): The resource name
* **properties**: [ConnectionPolicyProperties](#connectionpolicyproperties): Properties of the ConnectionPolicy resource.
* **type**: 'Microsoft.Network/virtualHubs/connectionPolicies' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/virtualHubs/hubRouteTables@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [HubRouteTableProperties](#hubroutetableproperties): Properties of the RouteTable resource.
* **type**: 'Microsoft.Network/virtualHubs/hubRouteTables' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/virtualHubs/hubVirtualNetworkConnections@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [HubVirtualNetworkConnectionProperties](#hubvirtualnetworkconnectionproperties): Properties of the hub virtual network connection.
* **type**: 'Microsoft.Network/virtualHubs/hubVirtualNetworkConnections' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/virtualHubs/ipConfigurations@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [HubIPConfigurationPropertiesFormat](#hubipconfigurationpropertiesformat): The properties of the Virtual Hub IPConfigurations.
* **type**: 'Microsoft.Network/virtualHubs/ipConfigurations' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/virtualHubs/routeMaps@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [RouteMapProperties](#routemapproperties): Properties of the RouteMap resource.
* **type**: 'Microsoft.Network/virtualHubs/routeMaps' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/virtualHubs/routeTables@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [VirtualHubRouteTableV2Properties](#virtualhubroutetablev2properties): Properties of the virtual hub route table v2.
* **type**: 'Microsoft.Network/virtualHubs/routeTables' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/virtualHubs/routingIntent@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [RoutingIntentProperties](#routingintentproperties): Properties of the RoutingIntent resource.
* **type**: 'Microsoft.Network/virtualHubs/routingIntent' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/virtualNetworkAppliances@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string: Resource location.
* **name**: string {pattern: "^[0-9a-zA-Z]([0-9a-zA-Z_.-]{0,62}[0-9a-zA-Z_])?$"} (Required, DeployTimeConstant): The resource name
* **properties**: [VirtualNetworkAppliancePropertiesFormat](#virtualnetworkappliancepropertiesformat): Properties of the virtual network appliance.
* **tags**: [ResourceTags](#resourcetags): Resource tags.
* **type**: 'Microsoft.Network/virtualNetworkAppliances' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/virtualNetworkAppliances/capabilities@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
* **Discriminator**: kind

### Base Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^[0-9a-zA-Z]([0-9a-zA-Z_.-]{0,62}[0-9a-zA-Z_])?$"} (Required, DeployTimeConstant): The resource name
* **properties**: [VirtualNetworkApplianceCapabilityProperties](#virtualnetworkappliancecapabilityproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.Network/virtualNetworkAppliances/capabilities' (ReadOnly, DeployTimeConstant): The resource type

### Nat64Capability
#### Properties
* **kind**: 'NAT64' (Required): The kind of capability (the top-level discriminator).

### PLGatewayCapability
#### Properties
* **kind**: 'PLGateway' (Required): The kind of capability (the top-level discriminator).

### PLGatewayFastpathCapability
#### Properties
* **kind**: 'PLGatewayFastpath' (Required): The kind of capability (the top-level discriminator).

### PlipForwardersCapability
#### Properties
* **kind**: 'PLIPForwarders' (Required): The kind of capability (the top-level discriminator).


## Resource Microsoft.Network/virtualNetworkGateways@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **extendedLocation**: [ExtendedLocation](#extendedlocation): The extended location of type local virtual network gateway.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **identity**: [ManagedServiceIdentity](#managedserviceidentity): The identity of the virtual network gateway, if configured.
* **location**: string: Resource location.
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [VirtualNetworkGatewayPropertiesFormat](#virtualnetworkgatewaypropertiesformat) (Required): Properties of the virtual network gateway.
* **tags**: [ResourceTags](#resourcetags): Resource tags.
* **type**: 'Microsoft.Network/virtualNetworkGateways' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/virtualNetworkGateways/natRules@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [VirtualNetworkGatewayNatRuleProperties](#virtualnetworkgatewaynatruleproperties): Properties of the Virtual Network Gateway NAT rule.
* **type**: 'Microsoft.Network/virtualNetworkGateways/natRules' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/virtualNetworks@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **extendedLocation**: [ExtendedLocation](#extendedlocation): The extended location of the virtual network.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string: Resource location.
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [VirtualNetworkPropertiesFormat](#virtualnetworkpropertiesformat): Properties of the virtual network.
* **tags**: [ResourceTags](#resourcetags): Resource tags.
* **type**: 'Microsoft.Network/virtualNetworks' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/virtualNetworks/subnets@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [SubnetPropertiesFormat](#subnetpropertiesformat): Properties of the subnet.
* **type**: 'Microsoft.Network/virtualNetworks/subnets' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/virtualNetworks/virtualNetworkPeerings@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [VirtualNetworkPeeringPropertiesFormat](#virtualnetworkpeeringpropertiesformat): Properties of the virtual network peering.
* **type**: 'Microsoft.Network/virtualNetworks/virtualNetworkPeerings' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/virtualNetworkTaps@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string: Resource location.
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [VirtualNetworkTapPropertiesFormat](#virtualnetworktappropertiesformat): Virtual Network Tap Properties.
* **tags**: [ResourceTags](#resourcetags): Resource tags.
* **type**: 'Microsoft.Network/virtualNetworkTaps' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/virtualRouters@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string: Resource location.
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [VirtualRouterPropertiesFormat](#virtualrouterpropertiesformat): Properties of the Virtual Router.
* **tags**: [ResourceTags](#resourcetags): Resource tags.
* **type**: 'Microsoft.Network/virtualRouters' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/virtualRouters/peerings@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [VirtualRouterPeeringProperties](#virtualrouterpeeringproperties): The properties of the Virtual Router Peering.
* **type**: 'Microsoft.Network/virtualRouters/peerings' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/virtualWans@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string: Resource location.
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [VirtualWanProperties](#virtualwanproperties): Properties of the virtual WAN.
* **tags**: [TrackedResourceWithSettableIdOptionalLocationTags](#trackedresourcewithsettableidoptionallocationtags): Resource tags.
* **type**: 'Microsoft.Network/virtualWans' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/vpnGateways@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string: Resource location.
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [VpnGatewayProperties](#vpngatewayproperties): Properties of the VPN gateway.
* **tags**: [TrackedResourceWithSettableIdOptionalLocationTags](#trackedresourcewithsettableidoptionallocationtags): Resource tags.
* **type**: 'Microsoft.Network/vpnGateways' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/vpnGateways/natRules@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [VpnGatewayNatRuleProperties](#vpngatewaynatruleproperties): Properties of the VpnGateway NAT rule.
* **type**: 'Microsoft.Network/vpnGateways/natRules' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/vpnGateways/vpnConnections@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [VpnConnectionProperties](#vpnconnectionproperties): Properties of the VPN connection.
* **type**: 'Microsoft.Network/vpnGateways/vpnConnections' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/vpnGateways/vpnConnections/vpnLinkConnections@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [VpnSiteLinkConnectionProperties](#vpnsitelinkconnectionproperties) (ReadOnly): Properties of the VPN site link connection.
* **type**: 'Microsoft.Network/vpnGateways/vpnConnections/vpnLinkConnections' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/vpnGateways/vpnConnections/vpnLinkConnections/sharedKeys@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: 'default' (Required, DeployTimeConstant): The resource name
* **properties**: [SharedKeyProperties](#sharedkeyproperties): Properties of the shared key.
* **type**: 'Microsoft.Network/vpnGateways/vpnConnections/vpnLinkConnections/sharedKeys' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/vpnServerConfigurations@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string: Resource location.
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [VpnServerConfigurationProperties](#vpnserverconfigurationproperties): Properties of the P2SVpnServer configuration.
* **tags**: [TrackedResourceWithSettableNameTags](#trackedresourcewithsettablenametags): Resource tags.
* **type**: 'Microsoft.Network/vpnServerConfigurations' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/vpnServerConfigurations/configurationPolicyGroups@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [VpnServerConfigurationPolicyGroupProperties](#vpnserverconfigurationpolicygroupproperties): Properties of the VpnServerConfigurationPolicyGroup.
* **type**: 'Microsoft.Network/vpnServerConfigurations/configurationPolicyGroups' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/vpnSites@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string: Resource location.
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [VpnSiteProperties](#vpnsiteproperties): Properties of the VPN site.
* **tags**: [TrackedResourceWithSettableIdOptionalLocationTags](#trackedresourcewithsettableidoptionallocationtags): Resource tags.
* **type**: 'Microsoft.Network/vpnSites' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/vpnSites/vpnSiteLinks@2026-07-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-07-01' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [VpnSiteLinkProperties](#vpnsitelinkproperties) (ReadOnly): Properties of the VPN site link.
* **type**: 'Microsoft.Network/vpnSites/vpnSiteLinks' (ReadOnly, DeployTimeConstant): The resource type

## Function abortMigration (Microsoft.Network/virtualNetworkGateways@2026-07-01)
* **Resource**: Microsoft.Network/virtualNetworkGateways
* **ApiVersion**: 2026-07-01
* **Output**: any

## Function abortMigration (Microsoft.Network/networkVirtualAppliances@2026-07-01)
* **Resource**: Microsoft.Network/networkVirtualAppliances
* **ApiVersion**: 2026-07-01
* **Output**: any

## Function advertisedRoutes (Microsoft.Network/virtualHubs/bgpConnections@2026-07-01)
* **Resource**: Microsoft.Network/virtualHubs/bgpConnections
* **ApiVersion**: 2026-07-01
* **Output**: [DictionaryOfpathsRcfkxgSubscriptionsSubscriptionidResourcegroupsResourcegroupnameProvidersMicrosoftNetworkVirtualhubsHubnameBgpconnectionsConnectionnameAdvertisedroutesPostResponses200ContentApplicationJsonSchemaAdditionalproperties](#dictionaryofpathsrcfkxgsubscriptionssubscriptionidresourcegroupsresourcegroupnameprovidersmicrosoftnetworkvirtualhubshubnamebgpconnectionsconnectionnameadvertisedroutespostresponses200contentapplicationjsonschemaadditionalproperties)

## Function availableProvidersList (Microsoft.Network/networkWatchers@2026-07-01)
* **Resource**: Microsoft.Network/networkWatchers
* **ApiVersion**: 2026-07-01
* **Input**: [AvailableProvidersListParameters](#availableproviderslistparameters)
* **Output**: [AvailableProvidersList](#availableproviderslist)

## Function azureReachabilityReport (Microsoft.Network/networkWatchers@2026-07-01)
* **Resource**: Microsoft.Network/networkWatchers
* **ApiVersion**: 2026-07-01
* **Input**: [AzureReachabilityReportParameters](#azurereachabilityreportparameters)
* **Output**: [AzureReachabilityReport](#azurereachabilityreport)

## Function backendhealth (Microsoft.Network/applicationGateways@2026-07-01)
* **Resource**: Microsoft.Network/applicationGateways
* **ApiVersion**: 2026-07-01
* **Output**: [ApplicationGatewayBackendHealth](#applicationgatewaybackendhealth)

## Function checkPrivateLinkServiceVisibility (Microsoft.Network/locations@2026-07-01)
* **Resource**: Microsoft.Network/locations
* **ApiVersion**: 2026-07-01
* **Input**: [CheckPrivateLinkServiceVisibilityRequest](#checkprivatelinkservicevisibilityrequest)
* **Output**: [PrivateLinkServiceVisibility](#privatelinkservicevisibility)

## Function commit (Microsoft.Network/networkManagers@2026-07-01)
* **Resource**: Microsoft.Network/networkManagers
* **ApiVersion**: 2026-07-01
* **Input**: [NetworkManagerCommit](#networkmanagercommit)
* **Output**: [NetworkManagerCommit](#networkmanagercommit)

## Function commitCircuitMigration (Microsoft.Network/expressRouteCrossConnections@2026-07-01)
* **Resource**: Microsoft.Network/expressRouteCrossConnections
* **ApiVersion**: 2026-07-01
* **Input**: [MigrateExpressRouteCircuitRequest](#migrateexpressroutecircuitrequest)
* **Output**: [MigrateExpressRouteCircuitHealthCheckResponse](#migrateexpressroutecircuithealthcheckresponse)

## Function commitMigration (Microsoft.Network/virtualNetworkGateways@2026-07-01)
* **Resource**: Microsoft.Network/virtualNetworkGateways
* **ApiVersion**: 2026-07-01
* **Output**: any

## Function commitMigration (Microsoft.Network/networkVirtualAppliances@2026-07-01)
* **Resource**: Microsoft.Network/networkVirtualAppliances
* **ApiVersion**: 2026-07-01
* **Input**: [NetworkVirtualApplianceCommitMigrationRequest](#networkvirtualappliancecommitmigrationrequest)
* **Output**: any

## Function configureFlowLog (Microsoft.Network/networkWatchers@2026-07-01)
* **Resource**: Microsoft.Network/networkWatchers
* **ApiVersion**: 2026-07-01
* **Input**: [FlowLogInformation](#flowloginformation)
* **Output**: [FlowLogInformation](#flowloginformation)

## Function connectivityCheck (Microsoft.Network/networkWatchers@2026-07-01)
* **Resource**: Microsoft.Network/networkWatchers
* **ApiVersion**: 2026-07-01
* **Input**: [ConnectivityParameters](#connectivityparameters)
* **Output**: [ConnectivityInformation](#connectivityinformation)

## Function createShareableLinks (Microsoft.Network/bastionHosts@2026-07-01)
* **Resource**: Microsoft.Network/bastionHosts
* **ApiVersion**: 2026-07-01
* **Input**: [BastionShareableLinkListRequest](#bastionshareablelinklistrequest)
* **Output**: [BastionShareableLinkListResult](#bastionshareablelinklistresult)

## Function ddosProtectionStatus (Microsoft.Network/virtualNetworks@2026-07-01)
* **Resource**: Microsoft.Network/virtualNetworks
* **ApiVersion**: 2026-07-01
* **Output**: [VirtualNetworkDdosProtectionStatusResult](#virtualnetworkddosprotectionstatusresult)

## Function ddosProtectionStatus (Microsoft.Network/publicIPAddresses@2026-07-01)
* **Resource**: Microsoft.Network/publicIPAddresses
* **ApiVersion**: 2026-07-01
* **Output**: [PublicIpDdosProtectionStatusResult](#publicipddosprotectionstatusresult)

## Function deleteShareableLinks (Microsoft.Network/bastionHosts@2026-07-01)
* **Resource**: Microsoft.Network/bastionHosts
* **ApiVersion**: 2026-07-01
* **Input**: [BastionShareableLinkListRequest](#bastionshareablelinklistrequest)
* **Output**: any

## Function deleteShareableLinksByToken (Microsoft.Network/bastionHosts@2026-07-01)
* **Resource**: Microsoft.Network/bastionHosts
* **ApiVersion**: 2026-07-01
* **Input**: [BastionShareableLinkTokenListRequest](#bastionshareablelinktokenlistrequest)
* **Output**: any

## Function deploy (Microsoft.Network/firewallPolicies@2026-07-01)
* **Resource**: Microsoft.Network/firewallPolicies
* **ApiVersion**: 2026-07-01
* **Output**: any

## Function disassociateCloudServiceReservedPublicIp (Microsoft.Network/publicIPAddresses@2026-07-01)
* **Resource**: Microsoft.Network/publicIPAddresses
* **ApiVersion**: 2026-07-01
* **Input**: [DisassociateCloudServicePublicIpRequest](#disassociatecloudservicepubliciprequest)
* **Output**: [PublicIPAddress](#publicipaddress)

## Function disconnectActiveSessions (Microsoft.Network/bastionHosts@2026-07-01)
* **Resource**: Microsoft.Network/bastionHosts
* **ApiVersion**: 2026-07-01
* **Input**: [SessionIds](#sessionids)
* **Output**: [BastionSessionDeleteResult](#bastionsessiondeleteresult)

## Function disconnectP2sVpnConnections (Microsoft.Network/p2svpnGateways@2026-07-01)
* **Resource**: Microsoft.Network/p2svpnGateways
* **ApiVersion**: 2026-07-01
* **Input**: [P2SVpnConnectionRequest](#p2svpnconnectionrequest)
* **Output**: any

## Function disconnectVirtualNetworkGatewayVpnConnections (Microsoft.Network/virtualNetworkGateways@2026-07-01)
* **Resource**: Microsoft.Network/virtualNetworkGateways
* **ApiVersion**: 2026-07-01
* **Input**: [P2SVpnConnectionRequest](#p2svpnconnectionrequest)
* **Output**: any

## Function effectiveNetworkSecurityGroups (Microsoft.Network/networkInterfaces@2026-07-01)
* **Resource**: Microsoft.Network/networkInterfaces
* **ApiVersion**: 2026-07-01
* **Output**: [EffectiveNetworkSecurityGroupListResult](#effectivenetworksecuritygrouplistresult)

## Function effectiveRoutes (Microsoft.Network/virtualHubs@2026-07-01)
* **Resource**: Microsoft.Network/virtualHubs
* **ApiVersion**: 2026-07-01
* **Input**: [EffectiveRoutesParameters](#effectiveroutesparameters)
* **Output**: [VirtualHubEffectiveRouteList](#virtualhubeffectiveroutelist)

## Function effectiveRouteTable (Microsoft.Network/networkInterfaces@2026-07-01)
* **Resource**: Microsoft.Network/networkInterfaces
* **ApiVersion**: 2026-07-01
* **Output**: [EffectiveRouteListResult](#effectiveroutelistresult)

## Function executeMigration (Microsoft.Network/virtualNetworkGateways@2026-07-01)
* **Resource**: Microsoft.Network/virtualNetworkGateways
* **ApiVersion**: 2026-07-01
* **Output**: any

## Function executeMigration (Microsoft.Network/networkVirtualAppliances@2026-07-01)
* **Resource**: Microsoft.Network/networkVirtualAppliances
* **ApiVersion**: 2026-07-01
* **Input**: [NetworkVirtualApplianceExecuteMigrationRequest](#networkvirtualapplianceexecutemigrationrequest)
* **Output**: any

## Function generateLoa (Microsoft.Network/ExpressRoutePorts@2026-07-01)
* **Resource**: Microsoft.Network/ExpressRoutePorts
* **ApiVersion**: 2026-07-01
* **Input**: [GenerateExpressRoutePortsLOARequest](#generateexpressrouteportsloarequest)
* **Output**: [GenerateExpressRoutePortsLOAResult](#generateexpressrouteportsloaresult)

## Function generateLoa (Microsoft.Network/expressRouteLags@2026-07-01)
* **Resource**: Microsoft.Network/expressRouteLags
* **ApiVersion**: 2026-07-01
* **Input**: [GenerateExpressRouteLagsLOARequest](#generateexpressroutelagsloarequest)
* **Output**: [GenerateExpressRouteLagsLOAResult](#generateexpressroutelagsloaresult)

## Function generatevpnclientpackage (Microsoft.Network/virtualNetworkGateways@2026-07-01)
* **Resource**: Microsoft.Network/virtualNetworkGateways
* **ApiVersion**: 2026-07-01
* **Input**: [VpnClientParameters](#vpnclientparameters)
* **Output**: string

## Function generateVpnProfile (Microsoft.Network/virtualWans@2026-07-01)
* **Resource**: Microsoft.Network/virtualWans
* **ApiVersion**: 2026-07-01
* **Input**: [VirtualWanVpnProfileParameters](#virtualwanvpnprofileparameters)
* **Output**: [VpnProfileResponse](#vpnprofileresponse)

## Function generatevpnprofile (Microsoft.Network/virtualNetworkGateways@2026-07-01)
* **Resource**: Microsoft.Network/virtualNetworkGateways
* **ApiVersion**: 2026-07-01
* **Input**: [VpnClientParameters](#vpnclientparameters)
* **Output**: string

## Function generatevpnprofile (Microsoft.Network/p2svpnGateways@2026-07-01)
* **Resource**: Microsoft.Network/p2svpnGateways
* **ApiVersion**: 2026-07-01
* **Input**: [P2SVpnProfileParameters](#p2svpnprofileparameters)
* **Output**: [VpnProfileResponse](#vpnprofileresponse)

## Function getActiveSessions (Microsoft.Network/bastionHosts@2026-07-01)
* **Resource**: Microsoft.Network/bastionHosts
* **ApiVersion**: 2026-07-01
* **Output**: [BastionActiveSessionListResult](#bastionactivesessionlistresult)

## Function getBackendHealthOnDemand (Microsoft.Network/applicationGateways@2026-07-01)
* **Resource**: Microsoft.Network/applicationGateways
* **ApiVersion**: 2026-07-01
* **Input**: [ApplicationGatewayOnDemandProbe](#applicationgatewayondemandprobe)
* **Output**: [ApplicationGatewayBackendHealthOnDemand](#applicationgatewaybackendhealthondemand)

## Function getBgpPeerStatus (Microsoft.Network/virtualNetworkGateways@2026-07-01)
* **Resource**: Microsoft.Network/virtualNetworkGateways
* **ApiVersion**: 2026-07-01
* **Output**: [BgpPeerStatusListResult](#bgppeerstatuslistresult)

## Function getBootDiagnosticLogs (Microsoft.Network/networkVirtualAppliances@2026-07-01)
* **Resource**: Microsoft.Network/networkVirtualAppliances
* **ApiVersion**: 2026-07-01
* **Input**: [NetworkVirtualApplianceBootDiagnosticParameters](#networkvirtualappliancebootdiagnosticparameters)
* **Output**: [NetworkVirtualApplianceInstanceId](#networkvirtualapplianceinstanceid)

## Function getCircuitLinkFailoverAllTestsDetails (Microsoft.Network/expressRouteCircuits@2026-07-01)
* **Resource**: Microsoft.Network/expressRouteCircuits
* **ApiVersion**: 2026-07-01
* **Output**: [ExpressRouteLinkFailoverAllTestsDetails](#expressroutelinkfailoveralltestsdetails)[]

## Function getCircuitMigrationInfo (Microsoft.Network/expressRouteCrossConnections@2026-07-01)
* **Resource**: Microsoft.Network/expressRouteCrossConnections
* **ApiVersion**: 2026-07-01
* **Input**: [MigrateExpressRouteCircuitValidateAndHealthCheckRequest](#migrateexpressroutecircuitvalidateandhealthcheckrequest)
* **Output**: [MigrateExpressRouteCircuitHealthCheckResponse](#migrateexpressroutecircuithealthcheckresponse)

## Function getEffectiveRoutes (Microsoft.Network/virtualNetworkGateways@2026-07-01)
* **Resource**: Microsoft.Network/virtualNetworkGateways
* **ApiVersion**: 2026-07-01
* **Output**: [GatewayEffectiveRouteListResult](#gatewayeffectiveroutelistresult)

## Function getFailoverAllTestsDetails (Microsoft.Network/expressRouteGateways@2026-07-01)
* **Resource**: Microsoft.Network/expressRouteGateways
* **ApiVersion**: 2026-07-01
* **Output**: [ExpressRouteFailoverTestDetails](#expressroutefailovertestdetails)[]

## Function getikesas (Microsoft.Network/connections@2026-07-01)
* **Resource**: Microsoft.Network/connections
* **ApiVersion**: 2026-07-01
* **Output**: string

## Function getikesas (Microsoft.Network/vpnGateways/vpnConnections/vpnLinkConnections@2026-07-01)
* **Resource**: Microsoft.Network/vpnGateways/vpnConnections/vpnLinkConnections
* **ApiVersion**: 2026-07-01
* **Output**: string

## Function getLearnedRoutes (Microsoft.Network/virtualNetworkGateways@2026-07-01)
* **Resource**: Microsoft.Network/virtualNetworkGateways
* **ApiVersion**: 2026-07-01
* **Output**: [GatewayRouteListResult](#gatewayroutelistresult)

## Function getP2sVpnConnectionHealth (Microsoft.Network/p2svpnGateways@2026-07-01)
* **Resource**: Microsoft.Network/p2svpnGateways
* **ApiVersion**: 2026-07-01
* **Output**: [P2SVpnGateway](#p2svpngateway)

## Function getP2sVpnConnectionHealthDetailed (Microsoft.Network/p2svpnGateways@2026-07-01)
* **Resource**: Microsoft.Network/p2svpnGateways
* **ApiVersion**: 2026-07-01
* **Input**: [P2SVpnConnectionHealthRequest](#p2svpnconnectionhealthrequest)
* **Output**: [P2SVpnConnectionHealth](#p2svpnconnectionhealth)

## Function getPoolUsage (Microsoft.Network/networkManagers/ipamPools@2026-07-01)
* **Resource**: Microsoft.Network/networkManagers/ipamPools
* **ApiVersion**: 2026-07-01
* **Output**: [PoolUsage](#poolusage)

## Function getResiliencyInformation (Microsoft.Network/virtualNetworkGateways@2026-07-01)
* **Resource**: Microsoft.Network/virtualNetworkGateways
* **ApiVersion**: 2026-07-01
* **Output**: [GatewayResiliencyInformation](#gatewayresiliencyinformation)

## Function getResiliencyInformation (Microsoft.Network/expressRouteGateways@2026-07-01)
* **Resource**: Microsoft.Network/expressRouteGateways
* **ApiVersion**: 2026-07-01
* **Output**: [GatewayResiliencyInformation](#gatewayresiliencyinformation)

## Function getRoutesInformation (Microsoft.Network/virtualNetworkGateways@2026-07-01)
* **Resource**: Microsoft.Network/virtualNetworkGateways
* **ApiVersion**: 2026-07-01
* **Output**: [GatewayRouteSetsInformation](#gatewayroutesetsinformation)

## Function getRoutesInformation (Microsoft.Network/expressRouteGateways@2026-07-01)
* **Resource**: Microsoft.Network/expressRouteGateways
* **ApiVersion**: 2026-07-01
* **Output**: [GatewayRouteSetsInformation](#gatewayroutesetsinformation)

## Function getShareableLinks (Microsoft.Network/bastionHosts@2026-07-01)
* **Resource**: Microsoft.Network/bastionHosts
* **ApiVersion**: 2026-07-01
* **Input**: [BastionShareableLinkListRequest](#bastionshareablelinklistrequest)
* **Output**: [BastionShareableLinkListResult](#bastionshareablelinklistresult)

## Function getVpnClientConnectionHealth (Microsoft.Network/virtualNetworkGateways@2026-07-01)
* **Resource**: Microsoft.Network/virtualNetworkGateways
* **ApiVersion**: 2026-07-01
* **Output**: [VpnClientConnectionHealthDetailListResult](#vpnclientconnectionhealthdetaillistresult)

## Function getvpnclientipsecparameters (Microsoft.Network/virtualNetworkGateways@2026-07-01)
* **Resource**: Microsoft.Network/virtualNetworkGateways
* **ApiVersion**: 2026-07-01
* **Output**: [VpnClientIPsecParameters](#vpnclientipsecparameters)

## Function getvpnprofilepackageurl (Microsoft.Network/virtualNetworkGateways@2026-07-01)
* **Resource**: Microsoft.Network/virtualNetworkGateways
* **ApiVersion**: 2026-07-01
* **Output**: string

## Function health (Microsoft.Network/loadBalancers/loadBalancingRules@2026-07-01)
* **Resource**: Microsoft.Network/loadBalancers/loadBalancingRules
* **ApiVersion**: 2026-07-01
* **Output**: [LoadBalancerHealthPerRule](#loadbalancerhealthperrule)

## Function inboundRoutes (Microsoft.Network/virtualHubs@2026-07-01)
* **Resource**: Microsoft.Network/virtualHubs
* **ApiVersion**: 2026-07-01
* **Input**: [GetInboundRoutesParameters](#getinboundroutesparameters)
* **Output**: [EffectiveRouteMapRouteList](#effectiveroutemaproutelist)

## Function ipFlowVerify (Microsoft.Network/networkWatchers@2026-07-01)
* **Resource**: Microsoft.Network/networkWatchers
* **ApiVersion**: 2026-07-01
* **Input**: [VerificationIPFlowParameters](#verificationipflowparameters)
* **Output**: [VerificationIPFlowResult](#verificationipflowresult)

## Function learnedIPPrefixes (Microsoft.Network/azureFirewalls@2026-07-01)
* **Resource**: Microsoft.Network/azureFirewalls
* **ApiVersion**: 2026-07-01
* **Output**: [IPPrefixesList](#ipprefixeslist)

## Function learnedRoutes (Microsoft.Network/virtualHubs/bgpConnections@2026-07-01)
* **Resource**: Microsoft.Network/virtualHubs/bgpConnections
* **ApiVersion**: 2026-07-01
* **Output**: [DictionaryOfpathsKashtsSubscriptionsSubscriptionidResourcegroupsResourcegroupnameProvidersMicrosoftNetworkVirtualhubsHubnameBgpconnectionsConnectionnameLearnedroutesPostResponses200ContentApplicationJsonSchemaAdditionalproperties](#dictionaryofpathskashtssubscriptionssubscriptionidresourcegroupsresourcegroupnameprovidersmicrosoftnetworkvirtualhubshubnamebgpconnectionsconnectionnamelearnedroutespostresponses200contentapplicationjsonschemaadditionalproperties)

## Function listActiveConnectivityConfigurations (Microsoft.Network/networkManagers@2026-07-01)
* **Resource**: Microsoft.Network/networkManagers
* **ApiVersion**: 2026-07-01
* **Input**: [ActiveConfigurationParameter](#activeconfigurationparameter)
* **Output**: [ActiveConnectivityConfigurationsListResult](#activeconnectivityconfigurationslistresult)

## Function listActiveSecurityAdminRules (Microsoft.Network/networkManagers@2026-07-01)
* **Resource**: Microsoft.Network/networkManagers
* **ApiVersion**: 2026-07-01
* **Input**: [ActiveConfigurationParameter](#activeconfigurationparameter)
* **Output**: [ActiveSecurityAdminRulesListResult](#activesecurityadminruleslistresult)

## Function listAssociatedResources (Microsoft.Network/networkManagers/ipamPools@2026-07-01)
* **Resource**: Microsoft.Network/networkManagers/ipamPools
* **ApiVersion**: 2026-07-01
* **Output**: [PoolAssociationList](#poolassociationlist)

## Function listDeploymentStatus (Microsoft.Network/networkManagers@2026-07-01)
* **Resource**: Microsoft.Network/networkManagers
* **ApiVersion**: 2026-07-01
* **Input**: [NetworkManagerDeploymentStatusParameter](#networkmanagerdeploymentstatusparameter)
* **Output**: [NetworkManagerDeploymentStatusListResult](#networkmanagerdeploymentstatuslistresult)

## Function listIdpsFilterOptions (Microsoft.Network/firewallPolicies@2026-07-01)
* **Resource**: Microsoft.Network/firewallPolicies
* **ApiVersion**: 2026-07-01
* **Input**: [SignatureOverridesFilterValuesQuery](#signatureoverridesfiltervaluesquery)
* **Output**: [SignatureOverridesFilterValuesResponse](#signatureoverridesfiltervaluesresponse)

## Function listIdpsSignatures (Microsoft.Network/firewallPolicies@2026-07-01)
* **Resource**: Microsoft.Network/firewallPolicies
* **ApiVersion**: 2026-07-01
* **Input**: [IdpsQueryObject](#idpsqueryobject)
* **Output**: [QueryResults](#queryresults)

## Function listKeys (Microsoft.Network/expressRouteCircuits/authorizations@2026-07-01)
* **Resource**: Microsoft.Network/expressRouteCircuits/authorizations
* **ApiVersion**: 2026-07-01
* **Output**: [ExpressRouteAuthorizationKey](#expressrouteauthorizationkey)

## Function listKeys (Microsoft.Network/expressRouteLags/authorizations@2026-07-01)
* **Resource**: Microsoft.Network/expressRouteLags/authorizations
* **ApiVersion**: 2026-07-01
* **Output**: [ExpressRouteAuthorizationKey](#expressrouteauthorizationkey)

## Function listKeys (Microsoft.Network/expressRoutePorts/authorizations@2026-07-01)
* **Resource**: Microsoft.Network/expressRoutePorts/authorizations
* **ApiVersion**: 2026-07-01
* **Output**: [ExpressRouteAuthorizationKey](#expressrouteauthorizationkey)

## Function listNetworkManagerEffectiveConnectivityConfigurations (Microsoft.Network/virtualNetworks@2026-07-01)
* **Resource**: Microsoft.Network/virtualNetworks
* **ApiVersion**: 2026-07-01
* **Input**: [QueryRequestOptions](#queryrequestoptions)
* **Output**: [NetworkManagerEffectiveConnectivityConfigurationListResult](#networkmanagereffectiveconnectivityconfigurationlistresult)

## Function listNetworkManagerEffectiveSecurityAdminRules (Microsoft.Network/virtualNetworks@2026-07-01)
* **Resource**: Microsoft.Network/virtualNetworks
* **ApiVersion**: 2026-07-01
* **Input**: [QueryRequestOptions](#queryrequestoptions)
* **Output**: [NetworkManagerEffectiveSecurityAdminRulesListResult](#networkmanagereffectivesecurityadminruleslistresult)

## Function listRadiusSecrets (Microsoft.Network/virtualNetworkGateways@2026-07-01)
* **Resource**: Microsoft.Network/virtualNetworkGateways
* **ApiVersion**: 2026-07-01
* **Output**: [RadiusAuthServerListResult](#radiusauthserverlistresult)

## Function listRadiusSecrets (Microsoft.Network/vpnServerConfigurations@2026-07-01)
* **Resource**: Microsoft.Network/vpnServerConfigurations
* **ApiVersion**: 2026-07-01
* **Output**: [RadiusAuthServerListResult](#radiusauthserverlistresult)

## Function listSharedKey (Microsoft.Network/vpnGateways/vpnConnections/vpnLinkConnections/sharedKeys@2026-07-01)
* **Resource**: Microsoft.Network/vpnGateways/vpnConnections/vpnLinkConnections/sharedKeys
* **ApiVersion**: 2026-07-01
* **Output**: [ConnectionSharedKeyResult](#connectionsharedkeyresult)

## Function migrateCircuit (Microsoft.Network/expressRouteCrossConnections@2026-07-01)
* **Resource**: Microsoft.Network/expressRouteCrossConnections
* **ApiVersion**: 2026-07-01
* **Input**: [MigrateExpressRouteCircuitRequest](#migrateexpressroutecircuitrequest)
* **Output**: [MigrateExpressRouteCircuitHealthCheckResponse](#migrateexpressroutecircuithealthcheckresponse)

## Function migrateToIpBased (Microsoft.Network/loadBalancers@2026-07-01)
* **Resource**: Microsoft.Network/loadBalancers
* **ApiVersion**: 2026-07-01
* **Input**: [MigrateLoadBalancerToIpBasedRequest](#migrateloadbalancertoipbasedrequest)
* **Output**: [MigratedPools](#migratedpools)

## Function moveIpConfigurations (Microsoft.Network/virtualNetworks@2026-07-01)
* **Resource**: Microsoft.Network/virtualNetworks
* **ApiVersion**: 2026-07-01
* **Input**: [MoveIpConfigurationsRequest](#moveipconfigurationsrequest)
* **Output**: any

## Function networkConfigurationDiagnostic (Microsoft.Network/networkWatchers@2026-07-01)
* **Resource**: Microsoft.Network/networkWatchers
* **ApiVersion**: 2026-07-01
* **Input**: [NetworkConfigurationDiagnosticParameters](#networkconfigurationdiagnosticparameters)
* **Output**: [NetworkConfigurationDiagnosticResponse](#networkconfigurationdiagnosticresponse)

## Function nextHop (Microsoft.Network/networkWatchers@2026-07-01)
* **Resource**: Microsoft.Network/networkWatchers
* **ApiVersion**: 2026-07-01
* **Input**: [NextHopParameters](#nexthopparameters)
* **Output**: [NextHopResult](#nexthopresult)

## Function nodeAvailability (Microsoft.Network/interconnectGroups@2026-07-01)
* **Resource**: Microsoft.Network/interconnectGroups
* **ApiVersion**: 2026-07-01
* **Output**: [InterconnectGroupNodeAvailability](#interconnectgroupnodeavailability)

## Function outboundRoutes (Microsoft.Network/virtualHubs@2026-07-01)
* **Resource**: Microsoft.Network/virtualHubs
* **ApiVersion**: 2026-07-01
* **Input**: [GetOutboundRoutesParameters](#getoutboundroutesparameters)
* **Output**: [EffectiveRouteMapRouteList](#effectiveroutemaproutelist)

## Function packetCapture (Microsoft.Network/azureFirewalls@2026-07-01)
* **Resource**: Microsoft.Network/azureFirewalls
* **ApiVersion**: 2026-07-01
* **Input**: [FirewallPacketCaptureParameters](#firewallpacketcaptureparameters)
* **Output**: any

## Function packetCaptureOperation (Microsoft.Network/azureFirewalls@2026-07-01)
* **Resource**: Microsoft.Network/azureFirewalls
* **ApiVersion**: 2026-07-01
* **Input**: [FirewallPacketCaptureParameters](#firewallpacketcaptureparameters)
* **Output**: [AzureFirewallPacketCaptureResponse](#azurefirewallpacketcaptureresponse)

## Function prepareCircuitMigration (Microsoft.Network/expressRouteCrossConnections@2026-07-01)
* **Resource**: Microsoft.Network/expressRouteCrossConnections
* **ApiVersion**: 2026-07-01
* **Input**: [MigrateExpressRouteCircuitRequest](#migrateexpressroutecircuitrequest)
* **Output**: [MigrateExpressRouteCircuitHealthCheckResponse](#migrateexpressroutecircuithealthcheckresponse)

## Function prepareMigration (Microsoft.Network/virtualNetworkGateways@2026-07-01)
* **Resource**: Microsoft.Network/virtualNetworkGateways
* **ApiVersion**: 2026-07-01
* **Input**: [VirtualNetworkGatewayMigrationParameters](#virtualnetworkgatewaymigrationparameters)
* **Output**: any

## Function prepareMigration (Microsoft.Network/networkVirtualAppliances@2026-07-01)
* **Resource**: Microsoft.Network/networkVirtualAppliances
* **ApiVersion**: 2026-07-01
* **Input**: [NetworkVirtualAppliancePrepareMigrationRequest](#networkvirtualappliancepreparemigrationrequest)
* **Output**: any

## Function prepareNetworkPolicies (Microsoft.Network/virtualNetworks/subnets@2026-07-01)
* **Resource**: Microsoft.Network/virtualNetworks/subnets
* **ApiVersion**: 2026-07-01
* **Input**: [PrepareNetworkPoliciesRequest](#preparenetworkpoliciesrequest)
* **Output**: any

## Function query (Microsoft.Network/networkWatchers/connectionAnalyzers@2026-07-01)
* **Resource**: Microsoft.Network/networkWatchers/connectionAnalyzers
* **ApiVersion**: 2026-07-01
* **Output**: [ConnectionAnalyzerQueryStatusResult](#connectionanalyzerquerystatusresult)

## Function queryFlowLogStatus (Microsoft.Network/networkWatchers@2026-07-01)
* **Resource**: Microsoft.Network/networkWatchers
* **ApiVersion**: 2026-07-01
* **Input**: [FlowLogStatusParameters](#flowlogstatusparameters)
* **Output**: [FlowLogInformation](#flowloginformation)

## Function queryInboundNatRulePortMapping (Microsoft.Network/loadBalancers/backendAddressPools@2026-07-01)
* **Resource**: Microsoft.Network/loadBalancers/backendAddressPools
* **ApiVersion**: 2026-07-01
* **Input**: [QueryInboundNatRulePortMappingRequest](#queryinboundnatruleportmappingrequest)
* **Output**: [BackendAddressInboundNatRulePortMappings](#backendaddressinboundnatruleportmappings)

## Function queryStatus (Microsoft.Network/networkWatchers/packetCaptures@2026-07-01)
* **Resource**: Microsoft.Network/networkWatchers/packetCaptures
* **ApiVersion**: 2026-07-01
* **Output**: [PacketCaptureQueryStatusResult](#packetcapturequerystatusresult)

## Function queryTroubleshootResult (Microsoft.Network/networkWatchers@2026-07-01)
* **Resource**: Microsoft.Network/networkWatchers
* **ApiVersion**: 2026-07-01
* **Input**: [QueryTroubleshootingParameters](#querytroubleshootingparameters)
* **Output**: [TroubleshootingResult](#troubleshootingresult)

## Function reconcile (Microsoft.Network/networkSecurityPerimeters/profiles/accessRules@2026-07-01)
* **Resource**: Microsoft.Network/networkSecurityPerimeters/profiles/accessRules
* **ApiVersion**: 2026-07-01
* **Input**: any
* **Output**: any

## Function reconcile (Microsoft.Network/networkSecurityPerimeters/resourceAssociations@2026-07-01)
* **Resource**: Microsoft.Network/networkSecurityPerimeters/resourceAssociations
* **ApiVersion**: 2026-07-01
* **Input**: any
* **Output**: any

## Function reimage (Microsoft.Network/networkVirtualAppliances@2026-07-01)
* **Resource**: Microsoft.Network/networkVirtualAppliances
* **ApiVersion**: 2026-07-01
* **Input**: [NetworkVirtualApplianceInstanceIds](#networkvirtualapplianceinstanceids)
* **Output**: [NetworkVirtualApplianceInstanceIds](#networkvirtualapplianceinstanceids)

## Function reserveCloudServicePublicIpAddress (Microsoft.Network/publicIPAddresses@2026-07-01)
* **Resource**: Microsoft.Network/publicIPAddresses
* **ApiVersion**: 2026-07-01
* **Input**: [ReserveCloudServicePublicIpAddressRequest](#reservecloudservicepublicipaddressrequest)
* **Output**: [PublicIPAddress](#publicipaddress)

## Function reset (Microsoft.Network/virtualNetworkGateways@2026-07-01)
* **Resource**: Microsoft.Network/virtualNetworkGateways
* **ApiVersion**: 2026-07-01
* **Output**: [VirtualNetworkGateway](#virtualnetworkgateway)

## Function reset (Microsoft.Network/p2svpnGateways@2026-07-01)
* **Resource**: Microsoft.Network/p2svpnGateways
* **ApiVersion**: 2026-07-01
* **Output**: [P2SVpnGateway](#p2svpngateway)

## Function reset (Microsoft.Network/vpnGateways@2026-07-01)
* **Resource**: Microsoft.Network/vpnGateways
* **ApiVersion**: 2026-07-01
* **Output**: [VpnGateway](#vpngateway)

## Function resetconnection (Microsoft.Network/connections@2026-07-01)
* **Resource**: Microsoft.Network/connections
* **ApiVersion**: 2026-07-01
* **Output**: any

## Function resetconnection (Microsoft.Network/vpnGateways/vpnConnections/vpnLinkConnections@2026-07-01)
* **Resource**: Microsoft.Network/vpnGateways/vpnConnections/vpnLinkConnections
* **ApiVersion**: 2026-07-01
* **Output**: any

## Function resetvpnclientsharedkey (Microsoft.Network/virtualNetworkGateways@2026-07-01)
* **Resource**: Microsoft.Network/virtualNetworkGateways
* **ApiVersion**: 2026-07-01
* **Output**: any

## Function restart (Microsoft.Network/networkVirtualAppliances@2026-07-01)
* **Resource**: Microsoft.Network/networkVirtualAppliances
* **ApiVersion**: 2026-07-01
* **Input**: [NetworkVirtualApplianceInstanceIds](#networkvirtualapplianceinstanceids)
* **Output**: [NetworkVirtualApplianceInstanceIds](#networkvirtualapplianceinstanceids)

## Function restoreBgpForCircuitMigration (Microsoft.Network/expressRouteCrossConnections@2026-07-01)
* **Resource**: Microsoft.Network/expressRouteCrossConnections
* **ApiVersion**: 2026-07-01
* **Input**: [MigrateExpressRouteCircuitRequest](#migrateexpressroutecircuitrequest)
* **Output**: [MigrateExpressRouteCircuitHealthCheckResponse](#migrateexpressroutecircuithealthcheckresponse)

## Function rollbackCircuitMigration (Microsoft.Network/expressRouteCrossConnections@2026-07-01)
* **Resource**: Microsoft.Network/expressRouteCrossConnections
* **ApiVersion**: 2026-07-01
* **Input**: [MigrateExpressRouteCircuitRequest](#migrateexpressroutecircuitrequest)
* **Output**: [MigrateExpressRouteCircuitHealthCheckResponse](#migrateexpressroutecircuithealthcheckresponse)

## Function securityGroupView (Microsoft.Network/networkWatchers@2026-07-01)
* **Resource**: Microsoft.Network/networkWatchers
* **ApiVersion**: 2026-07-01
* **Input**: [SecurityGroupViewParameters](#securitygroupviewparameters)
* **Output**: [SecurityGroupViewResult](#securitygroupviewresult)

## Function setLoadBalancerFrontendPublicIpAddresses (Microsoft.Network/locations@2026-07-01)
* **Resource**: Microsoft.Network/locations
* **ApiVersion**: 2026-07-01
* **Input**: [LoadBalancerVipSwapRequest](#loadbalancervipswaprequest)
* **Output**: any

## Function setvpnclientipsecparameters (Microsoft.Network/virtualNetworkGateways@2026-07-01)
* **Resource**: Microsoft.Network/virtualNetworkGateways
* **ApiVersion**: 2026-07-01
* **Input**: [VpnClientIPsecParameters](#vpnclientipsecparameters)
* **Output**: [VpnClientIPsecParameters](#vpnclientipsecparameters)

## Function shutDownBgpForCircuitMigration (Microsoft.Network/expressRouteCrossConnections@2026-07-01)
* **Resource**: Microsoft.Network/expressRouteCrossConnections
* **ApiVersion**: 2026-07-01
* **Input**: [MigrateExpressRouteCircuitRequest](#migrateexpressroutecircuitrequest)
* **Output**: [MigrateExpressRouteCircuitHealthCheckResponse](#migrateexpressroutecircuithealthcheckresponse)

## Function start (Microsoft.Network/applicationGateways@2026-07-01)
* **Resource**: Microsoft.Network/applicationGateways
* **ApiVersion**: 2026-07-01
* **Output**: any

## Function startPacketCapture (Microsoft.Network/connections@2026-07-01)
* **Resource**: Microsoft.Network/connections
* **ApiVersion**: 2026-07-01
* **Input**: [VpnPacketCaptureStartParameters](#vpnpacketcapturestartparameters)
* **Output**: string

## Function startPacketCapture (Microsoft.Network/virtualNetworkGateways@2026-07-01)
* **Resource**: Microsoft.Network/virtualNetworkGateways
* **ApiVersion**: 2026-07-01
* **Input**: [VpnPacketCaptureStartParameters](#vpnpacketcapturestartparameters)
* **Output**: string

## Function startpacketcapture (Microsoft.Network/vpnGateways@2026-07-01)
* **Resource**: Microsoft.Network/vpnGateways
* **ApiVersion**: 2026-07-01
* **Input**: [VpnGatewayPacketCaptureStartParameters](#vpngatewaypacketcapturestartparameters)
* **Output**: string

## Function startpacketcapture (Microsoft.Network/vpnGateways/vpnConnections@2026-07-01)
* **Resource**: Microsoft.Network/vpnGateways/vpnConnections
* **ApiVersion**: 2026-07-01
* **Input**: [VpnConnectionPacketCaptureStartParameters](#vpnconnectionpacketcapturestartparameters)
* **Output**: string

## Function stop (Microsoft.Network/applicationGateways@2026-07-01)
* **Resource**: Microsoft.Network/applicationGateways
* **ApiVersion**: 2026-07-01
* **Output**: any

## Function stop (Microsoft.Network/networkWatchers/connectionMonitors@2026-07-01)
* **Resource**: Microsoft.Network/networkWatchers/connectionMonitors
* **ApiVersion**: 2026-07-01
* **Output**: any

## Function stop (Microsoft.Network/networkWatchers/packetCaptures@2026-07-01)
* **Resource**: Microsoft.Network/networkWatchers/packetCaptures
* **ApiVersion**: 2026-07-01
* **Output**: any

## Function stopCircuitLinkFailoverTest (Microsoft.Network/expressRouteCircuits@2026-07-01)
* **Resource**: Microsoft.Network/expressRouteCircuits
* **ApiVersion**: 2026-07-01
* **Input**: [ExpressRouteLinkFailoverStopApiParameters](#expressroutelinkfailoverstopapiparameters)
* **Output**: string

## Function stopPacketCapture (Microsoft.Network/connections@2026-07-01)
* **Resource**: Microsoft.Network/connections
* **ApiVersion**: 2026-07-01
* **Input**: [VpnPacketCaptureStopParameters](#vpnpacketcapturestopparameters)
* **Output**: string

## Function stopPacketCapture (Microsoft.Network/virtualNetworkGateways@2026-07-01)
* **Resource**: Microsoft.Network/virtualNetworkGateways
* **ApiVersion**: 2026-07-01
* **Input**: [VpnPacketCaptureStopParameters](#vpnpacketcapturestopparameters)
* **Output**: string

## Function stoppacketcapture (Microsoft.Network/vpnGateways@2026-07-01)
* **Resource**: Microsoft.Network/vpnGateways
* **ApiVersion**: 2026-07-01
* **Input**: [VpnGatewayPacketCaptureStopParameters](#vpngatewaypacketcapturestopparameters)
* **Output**: string

## Function stoppacketcapture (Microsoft.Network/vpnGateways/vpnConnections@2026-07-01)
* **Resource**: Microsoft.Network/vpnGateways/vpnConnections
* **ApiVersion**: 2026-07-01
* **Input**: [VpnConnectionPacketCaptureStopParameters](#vpnconnectionpacketcapturestopparameters)
* **Output**: string

## Function stopSiteFailoverTest (Microsoft.Network/virtualNetworkGateways@2026-07-01)
* **Resource**: Microsoft.Network/virtualNetworkGateways
* **ApiVersion**: 2026-07-01
* **Input**: [ExpressRouteFailoverStopApiParameters](#expressroutefailoverstopapiparameters)
* **Output**: string

## Function stopSiteFailoverTest (Microsoft.Network/expressRouteGateways@2026-07-01)
* **Resource**: Microsoft.Network/expressRouteGateways
* **ApiVersion**: 2026-07-01
* **Input**: [ExpressRouteFailoverStopApiParameters](#expressroutefailoverstopapiparameters)
* **Output**: string

## Function supportedvpndevices (Microsoft.Network/virtualNetworkGateways@2026-07-01)
* **Resource**: Microsoft.Network/virtualNetworkGateways
* **ApiVersion**: 2026-07-01
* **Output**: string

## Function topology (Microsoft.Network/networkWatchers@2026-07-01)
* **Resource**: Microsoft.Network/networkWatchers
* **ApiVersion**: 2026-07-01
* **Input**: [TopologyParameters](#topologyparameters)
* **Output**: [Topology](#topology)

## Function troubleshoot (Microsoft.Network/networkWatchers@2026-07-01)
* **Resource**: Microsoft.Network/networkWatchers
* **ApiVersion**: 2026-07-01
* **Input**: [TroubleshootingParameters](#troubleshootingparameters)
* **Output**: [TroubleshootingResult](#troubleshootingresult)

## Function unprepareNetworkPolicies (Microsoft.Network/virtualNetworks/subnets@2026-07-01)
* **Resource**: Microsoft.Network/virtualNetworks/subnets
* **ApiVersion**: 2026-07-01
* **Input**: [UnprepareNetworkPoliciesRequest](#unpreparenetworkpoliciesrequest)
* **Output**: any

## Function updateAddressLocations (Microsoft.Network/serviceGateways@2026-07-01)
* **Resource**: Microsoft.Network/serviceGateways
* **ApiVersion**: 2026-07-01
* **Input**: [ServiceGatewayUpdateAddressLocationsRequest](#servicegatewayupdateaddresslocationsrequest)
* **Output**: [ServiceGatewayActionOkResponseBody](#servicegatewayactionokresponsebody)

## Function updateServices (Microsoft.Network/serviceGateways@2026-07-01)
* **Resource**: Microsoft.Network/serviceGateways
* **ApiVersion**: 2026-07-01
* **Input**: [ServiceGatewayUpdateServicesRequest](#servicegatewayupdateservicesrequest)
* **Output**: [ServiceGatewayActionOkResponseBody](#servicegatewayactionokresponsebody)

## Function validateCircuitMigration (Microsoft.Network/expressRouteCrossConnections@2026-07-01)
* **Resource**: Microsoft.Network/expressRouteCrossConnections
* **ApiVersion**: 2026-07-01
* **Input**: [MigrateExpressRouteCircuitValidateAndHealthCheckRequest](#migrateexpressroutecircuitvalidateandhealthcheckrequest)
* **Output**: [MigrateExpressRouteCircuitValidateResponse](#migrateexpressroutecircuitvalidateresponse)

## Function vpnConfiguration (Microsoft.Network/virtualWans@2026-07-01)
* **Resource**: Microsoft.Network/virtualWans
* **ApiVersion**: 2026-07-01
* **Input**: [GetVpnSitesConfigurationRequest](#getvpnsitesconfigurationrequest)
* **Output**: any

## Function vpndeviceconfigurationscript (Microsoft.Network/connections@2026-07-01)
* **Resource**: Microsoft.Network/connections
* **ApiVersion**: 2026-07-01
* **Input**: [VpnDeviceScriptParameters](#vpndevicescriptparameters)
* **Output**: string

## Function vpnServerConfigurations (Microsoft.Network/virtualWans@2026-07-01)
* **Resource**: Microsoft.Network/virtualWans
* **ApiVersion**: 2026-07-01
* **Output**: [VpnServerConfigurationsResponse](#vpnserverconfigurationsresponse)

## AadAuthenticationParameters
### Properties
* **aadAudience**: string: AAD Vpn authentication parameter AAD audience.
* **aadIssuer**: string: AAD Vpn authentication parameter AAD issuer.
* **aadTenant**: string: AAD Vpn authentication parameter AAD tenant.

## Action
### Properties
* **parameters**: [Parameter](#parameter)[]: List of parameters relevant to the action.For instance if type is drop then parameters has list of prefixes to be dropped.If type is add, parameters would have list of ASN numbers to be added
* **type**: 'Add' | 'Drop' | 'Remove' | 'Replace' | 'Unknown' | string: Type of action to be taken. Supported types are 'Remove', 'Add', 'Replace', and 'Drop.'

## ActiveBaseSecurityAdminRule
* **Discriminator**: kind

### Base Properties
* **commitTime**: string: Deployment time string.
* **configurationDescription**: string: A description of the security admin configuration.
* **id**: string: Resource ID.
* **region**: string: Deployment region.
* **ruleCollectionAppliesToGroups**: [NetworkManagerSecurityGroupItem](#networkmanagersecuritygroupitem)[]: Groups for rule collection
* **ruleCollectionDescription**: string: A description of the rule collection.
* **ruleGroups**: [ConfigurationGroup](#configurationgroup)[]: Effective configuration groups.

### ActiveSecurityAdminRule
#### Properties
* **kind**: 'Custom' (Required): Whether the rule is custom or default.
* **properties**: [AdminPropertiesFormat](#adminpropertiesformat): Indicates the properties of the security admin rule

### ActiveDefaultSecurityAdminRule
#### Properties
* **kind**: 'Default' (Required): Whether the rule is custom or default.
* **properties**: [DefaultAdminPropertiesFormat](#defaultadminpropertiesformat): Indicates the properties of the default security admin rule


## ActiveConfigurationParameter
### Properties
* **regions**: string[]: List of regions.
* **skipToken**: string: When present, the value can be passed to a subsequent query call (together with the same query and scopes used in the current request) to retrieve the next page of data.

## ActiveConnectivityConfiguration
### Properties
* **commitTime**: string: Deployment time string.
* **configurationGroups**: [ConfigurationGroup](#configurationgroup)[]: Effective configuration groups.
* **id**: string: Connectivity configuration ID.
* **properties**: [ConnectivityConfigurationProperties](#connectivityconfigurationproperties): Properties of a network manager connectivity configuration
* **region**: string: Deployment region.

## ActiveConnectivityConfigurationsListResult
### Properties
* **skipToken**: string: When present, the value can be passed to a subsequent query call (together with the same query and scopes used in the current request) to retrieve the next page of data.
* **value**: [ActiveConnectivityConfiguration](#activeconnectivityconfiguration)[]: Gets a page of active connectivity configurations.

## ActiveSecurityAdminRulesListResult
### Properties
* **skipToken**: string: When present, the value can be passed to a subsequent query call (together with the same query and scopes used in the current request) to retrieve the next page of data.
* **value**: [ActiveBaseSecurityAdminRule](#activebasesecurityadminrule)[]: Gets a page of active security admin rules.

## AddressPrefixItem
### Properties
* **addressPrefix**: string: Address prefix.
* **addressPrefixType**: 'IPPrefix' | 'NetworkGroup' | 'ServiceTag' | string: Address prefix type.

## AddressPrefixSetPropertiesFormat
### Properties
* **addressPrefixes**: string[] {minLength: 1} (Required): The list of address prefixes in CIDR notation. Supports both IPv4 and IPv6 CIDR notation (e.g. '10.0.0.0/16', '2001:db8::/32').
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the address prefix set resource.

## AddressSpace
### Properties
* **addressPrefixes**: string[]: A list of address blocks reserved for this virtual network in CIDR notation.
* **ipamPoolPrefixAllocations**: [IpamPoolPrefixAllocation](#ipampoolprefixallocation)[]: A list of IPAM Pools allocating IP address prefixes.

## AdminPropertiesFormat
### Properties
* **access**: 'Allow' | 'AlwaysAllow' | 'Deny' | string (Required): Indicates the access allowed for this particular rule
* **description**: string: A description for this rule. Restricted to 140 chars.
* **destinationPortRanges**: string[]: The destination port ranges.
* **destinations**: [AddressPrefixItem](#addressprefixitem)[]: The destination address prefixes. CIDR or destination IP ranges.
* **direction**: 'Inbound' | 'Outbound' | string (Required): Indicates if the traffic matched against the rule in inbound or outbound.
* **priority**: int {minValue: 1, maxValue: 4096} (Required): The priority of the rule. The value can be between 1 and 4096. The priority number must be unique for each rule in the collection. The lower the priority number, the higher the priority of the rule.
* **protocol**: 'Ah' | 'Any' | 'Esp' | 'Icmp' | 'Tcp' | 'Udp' | string (Required): Network protocol this rule applies to.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the resource.
* **resourceGuid**: string (ReadOnly): Unique identifier for this resource.
* **sourcePortRanges**: string[]: The source port ranges.
* **sources**: [AddressPrefixItem](#addressprefixitem)[]: The CIDR or source IP ranges.

## AdminRuleCollectionPropertiesFormat
### Properties
* **appliesToGroups**: [NetworkManagerSecurityGroupItem](#networkmanagersecuritygroupitem)[] (Required): Groups for configuration
* **description**: string: A description of the admin rule collection.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the resource.
* **resourceGuid**: string (ReadOnly): Unique identifier for this resource.

## AdvertisedPublicPrefixProperties
### Properties
* **prefix**: string: Advertised Public Prefix.
* **signature**: string: Signed string generated by encrypting validationId with a private key.
* **validationId**: string: Validation string that contains circuit peering info.
* **validationState**: 'AsnValidationFailed' | 'CertificateMissingInRoutingRegistry' | 'Configured' | 'Configuring' | 'InvalidSignatureEncoding' | 'ManualValidationNeeded' | 'NotConfigured' | 'SignatureVerificationFailed' | 'ValidationFailed' | 'ValidationNeeded' | string (ReadOnly): Advertised Public Prefix State that denotes if the prefix is validated or not.

## AfcConfiguration
### Properties
* **serviceEndpoint**: string (ReadOnly): The endpoint URL of the AFC control plane associated with this Azure Firewall.

## ApplicationGateway
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **identity**: [ManagedServiceIdentity](#managedserviceidentity): The identity of the application gateway, if configured.
* **location**: string: Resource location.
* **name**: string (ReadOnly): Resource name.
* **properties**: [ApplicationGatewayPropertiesFormat](#applicationgatewaypropertiesformat): Properties of the application gateway.
* **tags**: [ResourceTags](#resourcetags): Resource tags.
* **type**: string (ReadOnly): Resource type.
* **zones**: string[]: A list of availability zones denoting where the resource needs to come from.

## ApplicationGatewayAdvancedRoutingCondition
### Properties
* **conditionType**: 'ClientIP' | 'Header' | 'Method' | 'Path' | 'QueryString' | string (Required): The type of request property the condition is evaluated against.
* **propertyName**: string: Name of the request property the condition is evaluated against. Required when conditionType is Header or QueryString, and not applicable when conditionType is Path, ClientIP or Method.
* **propertyValueMatcher**: [ApplicationGatewayAdvancedRoutingPropertyValueMatcher](#applicationgatewayadvancedroutingpropertyvaluematcher): Pattern the request property is matched against. Exactly one of propertyValues or propertyValueMatcher must be specified. Not applicable when conditionType is ClientIP or Method.
* **propertyValues**: string[]: Values the request property is matched against. Exactly one of propertyValues or propertyValueMatcher must be specified.

## ApplicationGatewayAdvancedRoutingConditionSet
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: Name of the advanced routing condition set that is unique within an Application Gateway.
* **properties**: [ApplicationGatewayAdvancedRoutingConditionSetPropertiesFormat](#applicationgatewayadvancedroutingconditionsetpropertiesformat): Properties of the application gateway advanced routing condition set.
* **type**: string (ReadOnly): Type of the resource.

## ApplicationGatewayAdvancedRoutingConditionSetPropertiesFormat
### Properties
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the advanced routing condition set resource.
* **routingConditions**: [ApplicationGatewayAdvancedRoutingCondition](#applicationgatewayadvancedroutingcondition)[] (Required): Routing conditions of the condition set. All conditions must be satisfied for the referencing advanced routing rule to match.

## ApplicationGatewayAdvancedRoutingMap
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: Name of the advanced routing map that is unique within an Application Gateway.
* **properties**: [ApplicationGatewayAdvancedRoutingMapPropertiesFormat](#applicationgatewayadvancedroutingmappropertiesformat): Properties of the application gateway advanced routing map.
* **type**: string (ReadOnly): Type of the resource.

## ApplicationGatewayAdvancedRoutingMapPropertiesFormat
### Properties
* **advancedRoutingRules**: [ApplicationGatewayAdvancedRoutingRule](#applicationgatewayadvancedroutingrule)[] (Required): Advanced routing rules of the advanced routing map. Each rule must specify a priority that is unique within the map.
* **defaultAuthConfigs**: [ApplicationGatewayAuthConfig](#applicationgatewayauthconfig)[] {maxLength: 1}: Default authentication configuration bindings of the advanced routing map. Only one authentication configuration is supported. Authentication configuration names must be unique across the Application Gateway, and an Application Gateway can reference at most 100 distinct authentication policies. Authentication policies can only be bound to Application Gateways using the Standard_v2 or WAF_v2 SKU.
* **defaultBackendAddressPool**: [SubResource](#subresource): Default backend address pool resource of the advanced routing map. Required unless defaultRedirectConfiguration is specified.
* **defaultBackendHttpSettings**: [SubResource](#subresource): Default backend http settings resource of the advanced routing map. Required unless defaultRedirectConfiguration is specified.
* **defaultRedirectConfiguration**: [SubResource](#subresource): Default redirect configuration resource of the advanced routing map. Cannot be combined with defaultBackendAddressPool or defaultBackendHttpSettings.
* **defaultRewriteRuleSet**: [SubResource](#subresource): Default rewrite rule set resource of the advanced routing map.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the advanced routing map resource.

## ApplicationGatewayAdvancedRoutingPropertyValueMatcher
### Properties
* **ignoreCase**: bool: Setting this parameter to truth value with force the pattern to do a case in-sensitive comparison.
* **negate**: bool: Setting this value as truth will force to check the negation of the condition given by the user in the pattern field.
* **pattern**: string (Required): The pattern, either fixed string or regular expression, that the request property value is evaluated against.

## ApplicationGatewayAdvancedRoutingRule
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: Name of the advanced routing rule that is unique within an advanced routing map.
* **properties**: [ApplicationGatewayAdvancedRoutingRulePropertiesFormat](#applicationgatewayadvancedroutingrulepropertiesformat): Properties of the application gateway advanced routing rule.
* **type**: string (ReadOnly): Type of the resource.

## ApplicationGatewayAdvancedRoutingRulePropertiesFormat
### Properties
* **advancedRoutingConditionSet**: [SubResource](#subresource): Advanced routing condition set resource evaluated by this rule.
* **authConfigs**: [ApplicationGatewayAuthConfig](#applicationgatewayauthconfig)[] {maxLength: 1}: Authentication configuration bindings of the advanced routing rule. Only one authentication configuration is supported. Authentication configuration names must be unique across the Application Gateway, and an Application Gateway can reference at most 100 distinct authentication policies. Authentication policies can only be bound to Application Gateways using the Standard_v2 or WAF_v2 SKU.
* **backendAddressPool**: [SubResource](#subresource): Backend address pool resource of the advanced routing rule. Required unless redirectConfiguration is specified.
* **backendHttpSettings**: [SubResource](#subresource): Backend http settings resource of the advanced routing rule. Required unless redirectConfiguration is specified.
* **priority**: int {minValue: 1, maxValue: 1000} (Required): Priority of the advanced routing rule. Must be unique within the containing advanced routing map. Rules are evaluated in ascending priority order.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the advanced routing rule resource.
* **redirectConfiguration**: [SubResource](#subresource): Redirect configuration resource of the advanced routing rule. Cannot be combined with backendAddressPool or backendHttpSettings.
* **rewriteRuleSet**: [SubResource](#subresource): Rewrite rule set resource of the advanced routing rule.

## ApplicationGatewayAuthConfig
### Properties
* **authenticationPolicy**: [SubResource](#subresource) (Required): Reference to the authentication policy (Microsoft.Network/authenticationPolicies) resource.
* **name**: string (Required): The name of the auth configuration.

## ApplicationGatewayAuthenticationCertificate
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: Name of the authentication certificate that is unique within an Application Gateway.
* **properties**: [ApplicationGatewayAuthenticationCertificatePropertiesFormat](#applicationgatewayauthenticationcertificatepropertiesformat): Properties of the application gateway authentication certificate.
* **type**: string (ReadOnly): Type of the resource.

## ApplicationGatewayAuthenticationCertificatePropertiesFormat
### Properties
* **data**: string: Certificate public data.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the authentication certificate resource.

## ApplicationGatewayAutoscaleConfiguration
### Properties
* **maxCapacity**: int {minValue: 2}: Upper bound on number of Application Gateway capacity.
* **minCapacity**: int {minValue: 0} (Required): Lower bound on number of Application Gateway capacity.

## ApplicationGatewayAvailableSslOptionsPropertiesFormat
### Properties
* **availableCipherSuites**: ('TLS_DHE_DSS_WITH_3DES_EDE_CBC_SHA' | 'TLS_DHE_DSS_WITH_AES_128_CBC_SHA' | 'TLS_DHE_DSS_WITH_AES_128_CBC_SHA256' | 'TLS_DHE_DSS_WITH_AES_256_CBC_SHA' | 'TLS_DHE_DSS_WITH_AES_256_CBC_SHA256' | 'TLS_DHE_RSA_WITH_AES_128_CBC_SHA' | 'TLS_DHE_RSA_WITH_AES_128_GCM_SHA256' | 'TLS_DHE_RSA_WITH_AES_256_CBC_SHA' | 'TLS_DHE_RSA_WITH_AES_256_GCM_SHA384' | 'TLS_ECDHE_ECDSA_WITH_AES_128_CBC_SHA' | 'TLS_ECDHE_ECDSA_WITH_AES_128_CBC_SHA256' | 'TLS_ECDHE_ECDSA_WITH_AES_128_GCM_SHA256' | 'TLS_ECDHE_ECDSA_WITH_AES_256_CBC_SHA' | 'TLS_ECDHE_ECDSA_WITH_AES_256_CBC_SHA384' | 'TLS_ECDHE_ECDSA_WITH_AES_256_GCM_SHA384' | 'TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA' | 'TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA256' | 'TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256' | 'TLS_ECDHE_RSA_WITH_AES_256_CBC_SHA' | 'TLS_ECDHE_RSA_WITH_AES_256_CBC_SHA384' | 'TLS_ECDHE_RSA_WITH_AES_256_GCM_SHA384' | 'TLS_RSA_WITH_3DES_EDE_CBC_SHA' | 'TLS_RSA_WITH_AES_128_CBC_SHA' | 'TLS_RSA_WITH_AES_128_CBC_SHA256' | 'TLS_RSA_WITH_AES_128_GCM_SHA256' | 'TLS_RSA_WITH_AES_256_CBC_SHA' | 'TLS_RSA_WITH_AES_256_CBC_SHA256' | 'TLS_RSA_WITH_AES_256_GCM_SHA384' | string)[]: List of available Ssl cipher suites.
* **availableProtocols**: ('TLSv1_0' | 'TLSv1_1' | 'TLSv1_2' | 'TLSv1_3' | string)[]: List of available Ssl protocols.
* **defaultPolicy**: 'AppGwSslPolicy20150501' | 'AppGwSslPolicy20170401' | 'AppGwSslPolicy20170401S' | 'AppGwSslPolicy20220101' | 'AppGwSslPolicy20220101S' | string: Name of the Ssl predefined policy applied by default to application gateway.
* **predefinedPolicies**: [SubResource](#subresource)[]: List of available Ssl predefined policy.

## ApplicationGatewayBackendAddress
### Properties
* **fqdn**: string: Fully qualified domain name (FQDN).
* **ipAddress**: string: IP address.

## ApplicationGatewayBackendAddressPool
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: Name of the backend address pool that is unique within an Application Gateway.
* **properties**: [ApplicationGatewayBackendAddressPoolPropertiesFormat](#applicationgatewaybackendaddresspoolpropertiesformat): Properties of the application gateway backend address pool.
* **type**: string (ReadOnly): Type of the resource.

## ApplicationGatewayBackendAddressPoolPropertiesFormat
### Properties
* **backendAddresses**: [ApplicationGatewayBackendAddress](#applicationgatewaybackendaddress)[]: Backend addresses.
* **backendIPConfigurations**: [NetworkInterfaceIPConfiguration](#networkinterfaceipconfiguration)[] (ReadOnly): Collection of references to IPs defined in network interfaces.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the backend address pool resource.

## ApplicationGatewayBackendHealth
### Properties
* **backendAddressPools**: [ApplicationGatewayBackendHealthPool](#applicationgatewaybackendhealthpool)[]: A list of ApplicationGatewayBackendHealthPool resources.

## ApplicationGatewayBackendHealthHttpSettings
### Properties
* **backendHttpSettings**: [ApplicationGatewayBackendHttpSettings](#applicationgatewaybackendhttpsettings): Reference to an ApplicationGatewayBackendHttpSettings resource.
* **servers**: [ApplicationGatewayBackendHealthServer](#applicationgatewaybackendhealthserver)[]: List of ApplicationGatewayBackendHealthServer resources.

## ApplicationGatewayBackendHealthOnDemand
### Properties
* **backendAddressPool**: [ApplicationGatewayBackendAddressPool](#applicationgatewaybackendaddresspool): Reference to an ApplicationGatewayBackendAddressPool resource.
* **backendHealthHttpSettings**: [ApplicationGatewayBackendHealthHttpSettings](#applicationgatewaybackendhealthhttpsettings): Application gateway BackendHealthHttp settings.

## ApplicationGatewayBackendHealthPool
### Properties
* **backendAddressPool**: [ApplicationGatewayBackendAddressPool](#applicationgatewaybackendaddresspool): Reference to an ApplicationGatewayBackendAddressPool resource.
* **backendHttpSettingsCollection**: [ApplicationGatewayBackendHealthHttpSettings](#applicationgatewaybackendhealthhttpsettings)[]: List of ApplicationGatewayBackendHealthHttpSettings resources.

## ApplicationGatewayBackendHealthServer
### Properties
* **address**: string: IP address or FQDN of backend server.
* **health**: 'Down' | 'Draining' | 'Partial' | 'Unknown' | 'Up' | string: Health of backend server.
* **healthProbeLog**: string: Health Probe Log.
* **ipConfiguration**: [NetworkInterfaceIPConfiguration](#networkinterfaceipconfiguration): Reference to IP configuration of backend server.

## ApplicationGatewayBackendHttpSettings
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: Name of the backend http settings that is unique within an Application Gateway.
* **properties**: [ApplicationGatewayBackendHttpSettingsPropertiesFormat](#applicationgatewaybackendhttpsettingspropertiesformat): Properties of the application gateway backend HTTP settings.
* **type**: string (ReadOnly): Type of the resource.

## ApplicationGatewayBackendHttpSettingsPropertiesFormat
### Properties
* **affinityCookieName**: string: Cookie name to use for the affinity cookie.
* **authenticationCertificates**: [SubResource](#subresource)[]: Array of references to application gateway authentication certificates.
* **connectionDraining**: [ApplicationGatewayConnectionDraining](#applicationgatewayconnectiondraining): Connection draining of the backend http settings resource.
* **cookieBasedAffinity**: 'Disabled' | 'Enabled' | string: Cookie based affinity.
* **dedicatedBackendConnection**: bool: Enable or disable dedicated connection per backend server. Default is set to false.
* **hostName**: string: Host header to be sent to the backend servers.
* **path**: string: Path which should be used as a prefix for all HTTP requests. Null means no path will be prefixed. Default value is null.
* **pickHostNameFromBackendAddress**: bool: Whether to pick host header should be picked from the host name of the backend server. Default value is false.
* **port**: int: The destination port on the backend.
* **probe**: [SubResource](#subresource): Probe resource of an application gateway.
* **probeEnabled**: bool: Whether the probe is enabled. Default value is false.
* **protocol**: 'Http' | 'Https' | 'Tcp' | 'Tls' | string: The protocol used to communicate with the backend.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the backend HTTP settings resource.
* **requestTimeout**: int: Request timeout in seconds. Application Gateway will fail the request if response is not received within RequestTimeout. Acceptable values are from 1 second to 86400 seconds.
* **sniName**: string: Specify an SNI value to match the common name of the certificate on the backend. By default, the application gateway uses the incoming request’s host header as the SNI. Default value is null.
* **trustedRootCertificates**: [SubResource](#subresource)[]: Array of references to application gateway trusted root certificates.
* **validateCertChainAndExpiry**: bool: Verify or skip both chain and expiry validations of the certificate on the backend server. Default is set to true.
* **validateSNI**: bool: When enabled, verifies if the Common Name of the certificate provided by the backend server matches the Server Name Indication (SNI) value. Default value is true.

## ApplicationGatewayBackendSettings
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: Name of the backend settings that is unique within an Application Gateway.
* **properties**: [ApplicationGatewayBackendSettingsPropertiesFormat](#applicationgatewaybackendsettingspropertiesformat): Properties of the application gateway backend settings.
* **type**: string (ReadOnly): Type of the resource.

## ApplicationGatewayBackendSettingsPropertiesFormat
### Properties
* **enableL4ClientIpPreservation**: bool: Whether to send Proxy Protocol header to backend servers over TCP or TLS protocols. Default value is false.
* **hostName**: string: Server name indication to be sent to the backend servers for Tls protocol.
* **pickHostNameFromBackendAddress**: bool: Whether to pick server name indication from the host name of the backend server for Tls protocol. Default value is false.
* **pickServerNameIndicationFromBackendAddress**: bool: Whether to pick server name indication from the backend server name for Tls protocol. Default value is false.
* **port**: int: The destination port on the backend.
* **probe**: [SubResource](#subresource): Probe resource of an application gateway.
* **protocol**: 'Http' | 'Https' | 'Tcp' | 'Tls' | string: The protocol used to communicate with the backend.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the backend HTTP settings resource.
* **timeout**: int: Connection timeout in seconds. Application Gateway will fail the request if response is not received within ConnectionTimeout. Acceptable values are from 1 second to 86400 seconds.
* **trustedRootCertificates**: [SubResource](#subresource)[]: Array of references to application gateway trusted root certificates.
* **validateCertChainAndExpiry**: bool: Verify or skip both chain and expiry validations of the certificate on the backend server. Default is set to true.
* **validateSNI**: bool: When enabled, verifies if the Common Name of the certificate provided by the backend server matches the Server Name Indication (SNI) value. Default value is true.

## ApplicationGatewayClientAuthConfiguration
### Properties
* **verifyClientAuthMode**: 'Passthrough' | 'Strict' | string: Verify client Authentication mode.
* **verifyClientCertIssuerDN**: bool: Verify client certificate issuer name on the application gateway.
* **verifyClientRevocation**: 'None' | 'OCSP' | string: Verify client certificate revocation status.

## ApplicationGatewayConnectionDraining
### Properties
* **drainTimeoutInSec**: int {minValue: 1, maxValue: 3600} (Required): The number of seconds connection draining is active. Acceptable values are from 1 second to 3600 seconds.
* **enabled**: bool (Required): Whether connection draining is enabled or not.

## ApplicationGatewayCustomError
### Properties
* **customErrorPageUrl**: string: Error page URL of the application gateway custom error.
* **statusCode**: 'HttpStatus400' | 'HttpStatus403' | 'HttpStatus404' | 'HttpStatus405' | 'HttpStatus408' | 'HttpStatus500' | 'HttpStatus502' | 'HttpStatus503' | 'HttpStatus504' | string: Status code of the application gateway custom error.

## ApplicationGatewayEntraJWTValidationConfig
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: Name of the entra jwt validation configuration that is unique within an application gateway.
* **properties**: [ApplicationGatewayEntraJWTValidationConfigPropertiesFormat](#applicationgatewayentrajwtvalidationconfigpropertiesformat): Properties of the application gateway entra jwt validation configuration.

## ApplicationGatewayEntraJWTValidationConfigPropertiesFormat
### Properties
* **audiences**: string[]: List of acceptable audience claims that can be present in the token (aud claim). A maximum of 5 audiences are permitted.
* **clientId**: string: The Client ID of the Microsoft Entra ID application.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the entra jwt validation configuration resource.
* **tenantId**: string: The Tenant ID of the Microsoft Entra ID application.
* **unAuthorizedRequestAction**: 'Allow' | 'Deny' | string: Unauthorized request action.

## ApplicationGatewayFirewallDisabledRuleGroup
### Properties
* **ruleGroupName**: string (Required): The name of the rule group that will be disabled.
* **rules**: int[]: The list of rules that will be disabled. If null, all rules of the rule group will be disabled.

## ApplicationGatewayFirewallExclusion
### Properties
* **matchVariable**: string (Required): The variable to be excluded.
* **selector**: string (Required): When matchVariable is a collection, operator used to specify which elements in the collection this exclusion applies to.
* **selectorMatchOperator**: string (Required): When matchVariable is a collection, operate on the selector to specify which elements in the collection this exclusion applies to.

## ApplicationGatewayFirewallManifestRuleSet
### Properties
* **displayName**: string: Human-readable display name for the managed rule set version (e.g., 'Default Ruleset 2.2 (Latest, Recommended)').
* **ruleGroups**: [ApplicationGatewayFirewallRuleGroup](#applicationgatewayfirewallrulegroup)[] (Required): The rule groups of the web application firewall rule set.
* **ruleSetType**: string (Required): The type of the web application firewall rule set.
* **ruleSetVersion**: string (Required): The version of the web application firewall rule set type.
* **status**: 'Deprecated' | 'GA' | 'Preview' | 'Supported' | string: The rule set status
* **tiers**: ('Standard' | 'Standard_v2' | 'WAF' | 'WAF_v2' | string)[]: Tier of an application gateway that support the rule set.

## ApplicationGatewayFirewallRule
### Properties
* **action**: 'Allow' | 'AnomalyScoring' | 'Block' | 'Log' | 'None' | string: The string representation of the web application firewall rule action.
* **description**: string: The description of the web application firewall rule.
* **paranoiaLevel**: 'PL1' | 'PL2' | 'PL3' | 'PL4' | string: OWASP CRS paranoia level of a managed rule. Applicable only for DRS and OWASP rules.
* **ruleId**: int (Required): The identifier of the web application firewall rule.
* **ruleIdString**: string: The string representation of the web application firewall rule identifier.
* **sensitivity**: 'High' | 'Low' | 'Medium' | string: The string representation of the web application firewall rule sensitivity.
* **state**: 'Disabled' | 'Enabled' | string: The string representation of the web application firewall rule state.

## ApplicationGatewayFirewallRuleGroup
### Properties
* **description**: string: The description of the web application firewall rule group.
* **ruleGroupName**: string (Required): The name of the web application firewall rule group.
* **rules**: [ApplicationGatewayFirewallRule](#applicationgatewayfirewallrule)[] (Required): The rules of the web application firewall rule group.

## ApplicationGatewayForContainersReferenceDefinition
### Properties
* **id**: string (Required): Resource Id of the application gateway for containers.

## ApplicationGatewayFrontendIPConfiguration
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: Name of the frontend IP configuration that is unique within an Application Gateway.
* **properties**: [ApplicationGatewayFrontendIPConfigurationPropertiesFormat](#applicationgatewayfrontendipconfigurationpropertiesformat): Properties of the application gateway frontend IP configuration.
* **type**: string (ReadOnly): Type of the resource.

## ApplicationGatewayFrontendIPConfigurationPropertiesFormat
### Properties
* **privateIPAddress**: string: PrivateIPAddress of the network interface IP Configuration.
* **privateIPAllocationMethod**: 'Dynamic' | 'Static' | string: The private IP address allocation method.
* **privateLinkConfiguration**: [SubResource](#subresource): Reference to the application gateway private link configuration.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the frontend IP configuration resource.
* **publicIPAddress**: [SubResource](#subresource): Reference to the PublicIP resource.
* **subnet**: [SubResource](#subresource): Reference to the subnet resource.

## ApplicationGatewayFrontendPort
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: Name of the frontend port that is unique within an Application Gateway.
* **properties**: [ApplicationGatewayFrontendPortPropertiesFormat](#applicationgatewayfrontendportpropertiesformat): Properties of the application gateway frontend port.
* **type**: string (ReadOnly): Type of the resource.

## ApplicationGatewayFrontendPortPropertiesFormat
### Properties
* **port**: int: Frontend port.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the frontend port resource.

## ApplicationGatewayGlobalConfiguration
### Properties
* **disableDefaultServerHeaderInResponse**: bool: Disable default server header in response.
* **enableRequestBuffering**: bool: Enable request buffering.
* **enableResponseBuffering**: bool: Enable response buffering.

## ApplicationGatewayHeaderConfiguration
### Properties
* **headerName**: string: Header name of the header configuration.
* **headerValue**: string: Header value of the header configuration.
* **headerValueMatcher**: [HeaderValueMatcher](#headervaluematcher): An optional field under "Rewrite Action". It lets you capture and modify the value(s) of a specific header when multiple headers with the same name exist. Currently supported for Set-Cookie Response header only. For more details, visit https://aka.ms/appgwheadercrud

## ApplicationGatewayHttpListener
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: Name of the HTTP listener that is unique within an Application Gateway.
* **properties**: [ApplicationGatewayHttpListenerPropertiesFormat](#applicationgatewayhttplistenerpropertiesformat): Properties of the application gateway HTTP listener.
* **type**: string (ReadOnly): Type of the resource.

## ApplicationGatewayHttpListenerPropertiesFormat
### Properties
* **customErrorConfigurations**: [ApplicationGatewayCustomError](#applicationgatewaycustomerror)[]: Custom error configurations of the HTTP listener.
* **firewallPolicy**: [SubResource](#subresource): Reference to the FirewallPolicy resource.
* **frontendIPConfiguration**: [SubResource](#subresource): Frontend IP configuration resource of an application gateway.
* **frontendPort**: [SubResource](#subresource): Frontend port resource of an application gateway.
* **hostName**: string: Host name of HTTP listener.
* **hostNames**: string[]: List of Host names for HTTP Listener that allows special wildcard characters as well.
* **protocol**: 'Http' | 'Https' | 'Tcp' | 'Tls' | string: Protocol of the HTTP listener.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the HTTP listener resource.
* **requireServerNameIndication**: bool: Applicable only if protocol is https. Enables SNI for multi-hosting.
* **sslCertificate**: [SubResource](#subresource): SSL certificate resource of an application gateway.
* **sslProfile**: [SubResource](#subresource): SSL profile resource of the application gateway.

## ApplicationGatewayIPConfiguration
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: Name of the IP configuration that is unique within an Application Gateway.
* **properties**: [ApplicationGatewayIPConfigurationPropertiesFormat](#applicationgatewayipconfigurationpropertiesformat): Properties of the application gateway IP configuration.
* **type**: string (ReadOnly): Type of the resource.

## ApplicationGatewayIPConfigurationPropertiesFormat
### Properties
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the application gateway IP configuration resource.
* **subnet**: [SubResource](#subresource): Reference to the subnet resource. A subnet from where application gateway gets its private address.

## ApplicationGatewayListener
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: Name of the listener that is unique within an Application Gateway.
* **properties**: [ApplicationGatewayListenerPropertiesFormat](#applicationgatewaylistenerpropertiesformat): Properties of the application gateway listener.
* **type**: string (ReadOnly): Type of the resource.

## ApplicationGatewayListenerPropertiesFormat
### Properties
* **frontendIPConfiguration**: [SubResource](#subresource): Frontend IP configuration resource of an application gateway.
* **frontendPort**: [SubResource](#subresource): Frontend port resource of an application gateway.
* **hostNames**: string[]: List of Server Name Indications(SNI) for TLS Multi-site Listener that allows special wildcard characters as well.
* **protocol**: 'Http' | 'Https' | 'Tcp' | 'Tls' | string: Protocol of the listener.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the listener resource.
* **sslCertificate**: [SubResource](#subresource): SSL certificate resource of an application gateway.
* **sslProfile**: [SubResource](#subresource): SSL profile resource of the application gateway.

## ApplicationGatewayLoadDistributionPolicy
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: Name of the load distribution policy that is unique within an Application Gateway.
* **properties**: [ApplicationGatewayLoadDistributionPolicyPropertiesFormat](#applicationgatewayloaddistributionpolicypropertiesformat): Properties of the application gateway load distribution policy.
* **type**: string (ReadOnly): Type of the resource.

## ApplicationGatewayLoadDistributionPolicyPropertiesFormat
### Properties
* **loadDistributionAlgorithm**: 'IpHash' | 'LeastConnections' | 'RoundRobin' | string: Load Distribution Targets resource of an application gateway.
* **loadDistributionTargets**: [ApplicationGatewayLoadDistributionTarget](#applicationgatewayloaddistributiontarget)[]: Load Distribution Targets resource of an application gateway.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the Load Distribution Policy resource.

## ApplicationGatewayLoadDistributionTarget
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: Name of the load distribution policy that is unique within an Application Gateway.
* **properties**: [ApplicationGatewayLoadDistributionTargetPropertiesFormat](#applicationgatewayloaddistributiontargetpropertiesformat): Properties of the application gateway load distribution target.
* **type**: string (ReadOnly): Type of the resource.

## ApplicationGatewayLoadDistributionTargetPropertiesFormat
### Properties
* **backendAddressPool**: [SubResource](#subresource): Backend address pool resource of the application gateway.
* **weightPerServer**: int {minValue: 1, maxValue: 100}: Weight per server. Range between 1 and 100.

## ApplicationGatewayManagedHsm
### Properties
* **keyId**: string: Key identifier of a key stored in Managed HSM.
* **publicCertData**: string: Base-64 encoded value of a base-64 public certificate.

## ApplicationGatewayOnDemandProbe
### Properties
* **backendAddressPool**: [SubResource](#subresource): Reference to backend pool of application gateway to which probe request will be sent.
* **backendHttpSettings**: [SubResource](#subresource): Reference to backend http setting of application gateway to be used for test probe.
* **enableProbeProxyProtocolHeader**: bool: Whether to send Proxy Protocol header along with the Health Probe over TCP or TLS protocol. Default value is false.
* **host**: string: Host name to send the probe to.
* **match**: [ApplicationGatewayProbeHealthResponseMatch](#applicationgatewayprobehealthresponsematch): Criterion for classifying a healthy probe response.
* **path**: string: Relative path of probe. Valid path starts from '/'. Probe is sent to <Protocol>://<host>:<port><path>.
* **pickHostNameFromBackendHttpSettings**: bool: Whether the host header should be picked from the backend http settings. Default value is false.
* **pickServerNameIndicationFromBackendSettings**: bool: Whether to pick server name indication from the backend settings for Tls protocol. Default value is true.
* **protocol**: 'Http' | 'Https' | 'Tcp' | 'Tls' | string: The protocol used for the probe.
* **serverNameIndication**: string: Server name indication for TLS protocol probe.
* **timeout**: int: The probe timeout in seconds. Probe marked as failed if valid response is not received with this timeout period. Acceptable values are from 1 second to 86400 seconds.

## ApplicationGatewayPathRule
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: Name of the path rule that is unique within an Application Gateway.
* **properties**: [ApplicationGatewayPathRulePropertiesFormat](#applicationgatewaypathrulepropertiesformat): Properties of the application gateway path rule.
* **type**: string (ReadOnly): Type of the resource.

## ApplicationGatewayPathRulePropertiesFormat
### Properties
* **backendAddressPool**: [SubResource](#subresource): Backend address pool resource of URL path map path rule.
* **backendHttpSettings**: [SubResource](#subresource): Backend http settings resource of URL path map path rule.
* **firewallPolicy**: [SubResource](#subresource): Reference to the FirewallPolicy resource.
* **loadDistributionPolicy**: [SubResource](#subresource): Load Distribution Policy resource of URL path map path rule.
* **paths**: string[]: Path rules of URL path map.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the path rule resource.
* **redirectConfiguration**: [SubResource](#subresource): Redirect configuration resource of URL path map path rule.
* **rewriteRuleSet**: [SubResource](#subresource): Rewrite rule set resource of URL path map path rule.

## ApplicationGatewayPrivateEndpointConnection
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: Name of the resource.
* **properties**: [ApplicationGatewayPrivateEndpointConnectionProperties](#applicationgatewayprivateendpointconnectionproperties): Properties of the application gateway private endpoint connection.
* **type**: string (ReadOnly): Resource type.

## ApplicationGatewayPrivateEndpointConnectionProperties
### Properties
* **linkIdentifier**: string (ReadOnly): The consumer link id.
* **privateEndpoint**: [PrivateEndpoint](#privateendpoint) (ReadOnly): The resource of private end point.
* **privateLinkServiceConnectionState**: [PrivateLinkServiceConnectionState](#privatelinkserviceconnectionstate): A collection of information about the state of the connection between service consumer and provider.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the application gateway private endpoint connection resource.

## ApplicationGatewayPrivateLinkConfiguration
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: Name of the private link configuration that is unique within an Application Gateway.
* **properties**: [ApplicationGatewayPrivateLinkConfigurationProperties](#applicationgatewayprivatelinkconfigurationproperties): Properties of the application gateway private link configuration.
* **type**: string (ReadOnly): Type of the resource.

## ApplicationGatewayPrivateLinkConfigurationProperties
### Properties
* **ipConfigurations**: [ApplicationGatewayPrivateLinkIpConfiguration](#applicationgatewayprivatelinkipconfiguration)[]: An array of application gateway private link ip configurations.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the application gateway private link configuration.

## ApplicationGatewayPrivateLinkIpConfiguration
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: The name of application gateway private link ip configuration.
* **properties**: [ApplicationGatewayPrivateLinkIpConfigurationProperties](#applicationgatewayprivatelinkipconfigurationproperties): Properties of an application gateway private link ip configuration.
* **type**: string (ReadOnly): The resource type.

## ApplicationGatewayPrivateLinkIpConfigurationProperties
### Properties
* **primary**: bool: Whether the ip configuration is primary or not.
* **privateIPAddress**: string: The private IP address of the IP configuration.
* **privateIPAllocationMethod**: 'Dynamic' | 'Static' | string: The private IP address allocation method.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the application gateway private link IP configuration.
* **subnet**: [SubResource](#subresource): Reference to the subnet resource.

## ApplicationGatewayProbe
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: Name of the probe that is unique within an Application Gateway.
* **properties**: [ApplicationGatewayProbePropertiesFormat](#applicationgatewayprobepropertiesformat): Properties of the application gateway probe.
* **type**: string (ReadOnly): Type of the resource.

## ApplicationGatewayProbeHealthResponseMatch
### Properties
* **body**: string: Body that must be contained in the health response. Default value is empty.
* **statusCodes**: string[]: Allowed ranges of healthy status codes. Default range of healthy status codes is 200-399.

## ApplicationGatewayProbePropertiesFormat
### Properties
* **enableProbeProxyProtocolHeader**: bool: Whether to send Proxy Protocol header along with the Health Probe over TCP or TLS protocol. Default value is false.
* **host**: string: Host name to send the probe to.
* **interval**: int: The probing interval in seconds. This is the time interval between two consecutive probes. Acceptable values are from 1 second to 86400 seconds.
* **match**: [ApplicationGatewayProbeHealthResponseMatch](#applicationgatewayprobehealthresponsematch): Criterion for classifying a healthy probe response.
* **minServers**: int: Minimum number of servers that are always marked healthy. Default value is 0.
* **path**: string: Relative path of probe. Valid path starts from '/'. Probe is sent to <Protocol>://<host>:<port><path>.
* **pickHostNameFromBackendHttpSettings**: bool: Whether the host header should be picked from the backend http settings. Default value is false.
* **pickHostNameFromBackendSettings**: bool: Whether the server name indication should be picked from the backend settings for Tls protocol. Default value is false.
* **pickServerNameIndicationFromBackendSettings**: bool: Whether to pick server name indication from the backend settings for Tls protocol. Default value is true.
* **port**: int {minValue: 1, maxValue: 65535}: Custom port which will be used for probing the backend servers. The valid value ranges from 1 to 65535. In case not set, port from http settings will be used. This property is valid for Basic, Standard_v2 and WAF_v2 only.
* **protocol**: 'Http' | 'Https' | 'Tcp' | 'Tls' | string: The protocol used for the probe.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the probe resource.
* **serverNameIndication**: string: Server name indication for TLS protocol probe.
* **timeout**: int: The probe timeout in seconds. Probe marked as failed if valid response is not received with this timeout period. Acceptable values are from 1 second to 86400 seconds.
* **unhealthyThreshold**: int: The probe retry count. Backend server is marked down after consecutive probe failure count reaches UnhealthyThreshold. Acceptable values are from 1 second to 20.

## ApplicationGatewayPropertiesFormat
### Properties
* **advancedRoutingConditionSets**: [ApplicationGatewayAdvancedRoutingConditionSet](#applicationgatewayadvancedroutingconditionset)[]: Advanced routing condition sets of the application gateway resource. For default limits, see [Application Gateway limits](https://docs.microsoft.com/azure/azure-subscription-service-limits#application-gateway-limits).
* **advancedRoutingMaps**: [ApplicationGatewayAdvancedRoutingMap](#applicationgatewayadvancedroutingmap)[]: Advanced routing maps of the application gateway resource. For default limits, see [Application Gateway limits](https://docs.microsoft.com/azure/azure-subscription-service-limits#application-gateway-limits).
* **authenticationCertificates**: [ApplicationGatewayAuthenticationCertificate](#applicationgatewayauthenticationcertificate)[]: Authentication certificates of the application gateway resource. For default limits, see [Application Gateway limits](https://docs.microsoft.com/azure/azure-subscription-service-limits#application-gateway-limits).
* **autoscaleConfiguration**: [ApplicationGatewayAutoscaleConfiguration](#applicationgatewayautoscaleconfiguration): Autoscale Configuration.
* **backendAddressPools**: [ApplicationGatewayBackendAddressPool](#applicationgatewaybackendaddresspool)[]: Backend address pool of the application gateway resource. For default limits, see [Application Gateway limits](https://docs.microsoft.com/azure/azure-subscription-service-limits#application-gateway-limits).
* **backendHttpSettingsCollection**: [ApplicationGatewayBackendHttpSettings](#applicationgatewaybackendhttpsettings)[]: Backend http settings of the application gateway resource. For default limits, see [Application Gateway limits](https://docs.microsoft.com/azure/azure-subscription-service-limits#application-gateway-limits).
* **backendSettingsCollection**: [ApplicationGatewayBackendSettings](#applicationgatewaybackendsettings)[]: Backend settings of the application gateway resource. For default limits, see [Application Gateway limits](https://docs.microsoft.com/azure/azure-subscription-service-limits#application-gateway-limits).
* **customErrorConfigurations**: [ApplicationGatewayCustomError](#applicationgatewaycustomerror)[]: Custom error configurations of the application gateway resource.
* **defaultPredefinedSslPolicy**: 'AppGwSslPolicy20150501' | 'AppGwSslPolicy20170401' | 'AppGwSslPolicy20170401S' | 'AppGwSslPolicy20220101' | 'AppGwSslPolicy20220101S' | string (ReadOnly): The default predefined SSL Policy applied on the application gateway resource.
* **deploymentTier**: 'Accelerated' | 'Elastic' | 'NetworkIsolated' | 'Standard' | string: Deployment tier of the application gateway resource. Only valid on Standard_v2 and WAF_v2 SKUs.
* **enableConfidentialCompute**: bool: Whether Confidential Compute is enabled on the application gateway resource.
* **enableFips**: bool: Whether FIPS is enabled on the application gateway resource.
* **enableHttp2**: bool: Whether HTTP2 is enabled on the application gateway resource.
* **entraJWTValidationConfigs**: [ApplicationGatewayEntraJWTValidationConfig](#applicationgatewayentrajwtvalidationconfig)[]: Entra JWT validation configurations for the application gateway resource. For default limits, see [Application Gateway limits](https://docs.microsoft.com/azure/azure-subscription-service-limits#application-gateway-limits).
* **firewallPolicy**: [SubResource](#subresource): Reference to the FirewallPolicy resource.
* **forceFirewallPolicyAssociation**: bool: If true, associates a firewall policy with an application gateway regardless whether the policy differs from the WAF Config.
* **frontendIPConfigurations**: [ApplicationGatewayFrontendIPConfiguration](#applicationgatewayfrontendipconfiguration)[]: Frontend IP addresses of the application gateway resource. For default limits, see [Application Gateway limits](https://docs.microsoft.com/azure/azure-subscription-service-limits#application-gateway-limits).
* **frontendPorts**: [ApplicationGatewayFrontendPort](#applicationgatewayfrontendport)[]: Frontend ports of the application gateway resource. For default limits, see [Application Gateway limits](https://docs.microsoft.com/azure/azure-subscription-service-limits#application-gateway-limits).
* **gatewayIPConfigurations**: [ApplicationGatewayIPConfiguration](#applicationgatewayipconfiguration)[]: Subnets of the application gateway resource. For default limits, see [Application Gateway limits](https://docs.microsoft.com/azure/azure-subscription-service-limits#application-gateway-limits).
* **globalConfiguration**: [ApplicationGatewayGlobalConfiguration](#applicationgatewayglobalconfiguration): Global Configuration.
* **httpListeners**: [ApplicationGatewayHttpListener](#applicationgatewayhttplistener)[]: Http listeners of the application gateway resource. For default limits, see [Application Gateway limits](https://docs.microsoft.com/azure/azure-subscription-service-limits#application-gateway-limits).
* **listeners**: [ApplicationGatewayListener](#applicationgatewaylistener)[]: Listeners of the application gateway resource. For default limits, see [Application Gateway limits](https://docs.microsoft.com/azure/azure-subscription-service-limits#application-gateway-limits).
* **loadDistributionPolicies**: [ApplicationGatewayLoadDistributionPolicy](#applicationgatewayloaddistributionpolicy)[]: Load distribution policies of the application gateway resource.
* **operationalState**: 'Running' | 'Starting' | 'Stopped' | 'Stopping' | string (ReadOnly): Operational state of the application gateway resource.
* **privateEndpointConnections**: [ApplicationGatewayPrivateEndpointConnection](#applicationgatewayprivateendpointconnection)[] (ReadOnly): Private Endpoint connections on application gateway.
* **privateLinkConfigurations**: [ApplicationGatewayPrivateLinkConfiguration](#applicationgatewayprivatelinkconfiguration)[]: PrivateLink configurations on application gateway.
* **probes**: [ApplicationGatewayProbe](#applicationgatewayprobe)[]: Probes of the application gateway resource.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the application gateway resource.
* **redirectConfigurations**: [ApplicationGatewayRedirectConfiguration](#applicationgatewayredirectconfiguration)[]: Redirect configurations of the application gateway resource. For default limits, see [Application Gateway limits](https://docs.microsoft.com/azure/azure-subscription-service-limits#application-gateway-limits).
* **requestRoutingRules**: [ApplicationGatewayRequestRoutingRule](#applicationgatewayrequestroutingrule)[]: Request routing rules of the application gateway resource.
* **reservedCapacity**: int: The reserved capacity of the application gateway resource. Applicable to the Basic_v2 and Basic_WAF_v2 SKU tiers.
* **resourceGuid**: string (ReadOnly): The resource GUID property of the application gateway resource.
* **rewriteRuleSets**: [ApplicationGatewayRewriteRuleSet](#applicationgatewayrewriteruleset)[]: Rewrite rules for the application gateway resource.
* **routingRules**: [ApplicationGatewayRoutingRule](#applicationgatewayroutingrule)[]: Routing rules of the application gateway resource.
* **sku**: [ApplicationGatewaySku](#applicationgatewaysku): SKU of the application gateway resource.
* **sslCertificates**: [ApplicationGatewaySslCertificate](#applicationgatewaysslcertificate)[]: SSL certificates of the application gateway resource. For default limits, see [Application Gateway limits](https://docs.microsoft.com/azure/azure-subscription-service-limits#application-gateway-limits).
* **sslPolicy**: [ApplicationGatewaySslPolicy](#applicationgatewaysslpolicy): SSL policy of the application gateway resource.
* **sslProfiles**: [ApplicationGatewaySslProfile](#applicationgatewaysslprofile)[]: SSL profiles of the application gateway resource. For default limits, see [Application Gateway limits](https://docs.microsoft.com/azure/azure-subscription-service-limits#application-gateway-limits).
* **trustedClientCertificates**: [ApplicationGatewayTrustedClientCertificate](#applicationgatewaytrustedclientcertificate)[]: Trusted client certificates of the application gateway resource. For default limits, see [Application Gateway limits](https://docs.microsoft.com/azure/azure-subscription-service-limits#application-gateway-limits).
* **trustedRootCertificates**: [ApplicationGatewayTrustedRootCertificate](#applicationgatewaytrustedrootcertificate)[]: Trusted Root certificates of the application gateway resource. For default limits, see [Application Gateway limits](https://docs.microsoft.com/azure/azure-subscription-service-limits#application-gateway-limits).
* **urlPathMaps**: [ApplicationGatewayUrlPathMap](#applicationgatewayurlpathmap)[]: URL path map of the application gateway resource. For default limits, see [Application Gateway limits](https://docs.microsoft.com/azure/azure-subscription-service-limits#application-gateway-limits).
* **webApplicationFirewallConfiguration**: [ApplicationGatewayWebApplicationFirewallConfiguration](#applicationgatewaywebapplicationfirewallconfiguration): Web application firewall configuration.

## ApplicationGatewayRedirectConfiguration
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: Name of the redirect configuration that is unique within an Application Gateway.
* **properties**: [ApplicationGatewayRedirectConfigurationPropertiesFormat](#applicationgatewayredirectconfigurationpropertiesformat): Properties of the application gateway redirect configuration.
* **type**: string (ReadOnly): Type of the resource.

## ApplicationGatewayRedirectConfigurationPropertiesFormat
### Properties
* **includePath**: bool: Include path in the redirected url.
* **includeQueryString**: bool: Include query string in the redirected url.
* **pathRules**: [SubResource](#subresource)[]: Path rules specifying redirect configuration.
* **redirectType**: 'Found' | 'Permanent' | 'SeeOther' | 'Temporary' | string: HTTP redirection type.
* **requestRoutingRules**: [SubResource](#subresource)[]: Request routing specifying redirect configuration.
* **targetListener**: [SubResource](#subresource): Reference to a listener to redirect the request to.
* **targetUrl**: string: Url to redirect the request to.
* **urlPathMaps**: [SubResource](#subresource)[]: Url path maps specifying default redirect configuration.

## ApplicationGatewayRequestRoutingRule
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: Name of the request routing rule that is unique within an Application Gateway.
* **properties**: [ApplicationGatewayRequestRoutingRulePropertiesFormat](#applicationgatewayrequestroutingrulepropertiesformat): Properties of the application gateway request routing rule.
* **type**: string (ReadOnly): Type of the resource.

## ApplicationGatewayRequestRoutingRulePropertiesFormat
### Properties
* **advancedRoutingMap**: [SubResource](#subresource): Advanced routing map resource of the application gateway.
* **authConfigs**: [ApplicationGatewayAuthConfig](#applicationgatewayauthconfig)[] {maxLength: 1}: Authentication configuration bindings of the request routing rule. Only one authentication configuration is supported. Authentication configuration names must be unique across the Application Gateway, and an Application Gateway can reference at most 100 distinct authentication policies. Authentication policies can only be bound to Application Gateways using the Standard_v2 or WAF_v2 SKU.
* **backendAddressPool**: [SubResource](#subresource): Backend address pool resource of the application gateway.
* **backendHttpSettings**: [SubResource](#subresource): Backend http settings resource of the application gateway.
* **entraJWTValidationConfig**: [SubResource](#subresource): Entra JWT validation configuration resource of the application gateway.
* **httpListener**: [SubResource](#subresource): Http listener resource of the application gateway.
* **loadDistributionPolicy**: [SubResource](#subresource): Load Distribution Policy resource of the application gateway.
* **priority**: int {minValue: 1, maxValue: 20000}: Priority of the request routing rule.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the request routing rule resource.
* **redirectConfiguration**: [SubResource](#subresource): Redirect configuration resource of the application gateway.
* **rewriteRuleSet**: [SubResource](#subresource): Rewrite Rule Set resource in Basic rule of the application gateway.
* **ruleType**: 'AdvancedRouting' | 'Basic' | 'PathBasedRouting' | string: Rule type.
* **urlPathMap**: [SubResource](#subresource): URL path map resource of the application gateway.

## ApplicationGatewayRewriteRule
### Properties
* **actionSet**: [ApplicationGatewayRewriteRuleActionSet](#applicationgatewayrewriteruleactionset): Set of actions to be done as part of the rewrite Rule.
* **conditions**: [ApplicationGatewayRewriteRuleCondition](#applicationgatewayrewriterulecondition)[]: Conditions based on which the action set execution will be evaluated.
* **name**: string: Name of the rewrite rule that is unique within an Application Gateway.
* **ruleSequence**: int: Rule Sequence of the rewrite rule that determines the order of execution of a particular rule in a RewriteRuleSet.

## ApplicationGatewayRewriteRuleActionSet
### Properties
* **requestHeaderConfigurations**: [ApplicationGatewayHeaderConfiguration](#applicationgatewayheaderconfiguration)[]: Request Header Actions in the Action Set.
* **responseHeaderConfigurations**: [ApplicationGatewayHeaderConfiguration](#applicationgatewayheaderconfiguration)[]: Response Header Actions in the Action Set.
* **urlConfiguration**: [ApplicationGatewayUrlConfiguration](#applicationgatewayurlconfiguration): Url Configuration Action in the Action Set.

## ApplicationGatewayRewriteRuleCondition
### Properties
* **ignoreCase**: bool: Setting this parameter to truth value with force the pattern to do a case in-sensitive comparison.
* **negate**: bool: Setting this value as truth will force to check the negation of the condition given by the user.
* **pattern**: string: The pattern, either fixed string or regular expression, that evaluates the truthfulness of the condition.
* **variable**: string: The condition parameter of the RewriteRuleCondition.

## ApplicationGatewayRewriteRuleSet
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: Name of the rewrite rule set that is unique within an Application Gateway.
* **properties**: [ApplicationGatewayRewriteRuleSetPropertiesFormat](#applicationgatewayrewriterulesetpropertiesformat): Properties of the application gateway rewrite rule set.

## ApplicationGatewayRewriteRuleSetPropertiesFormat
### Properties
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the rewrite rule set resource.
* **rewriteRules**: [ApplicationGatewayRewriteRule](#applicationgatewayrewriterule)[]: Rewrite rules in the rewrite rule set.

## ApplicationGatewayRoutingRule
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: Name of the routing rule that is unique within an Application Gateway.
* **properties**: [ApplicationGatewayRoutingRulePropertiesFormat](#applicationgatewayroutingrulepropertiesformat): Properties of the application gateway routing rule.
* **type**: string (ReadOnly): Type of the resource.

## ApplicationGatewayRoutingRulePropertiesFormat
### Properties
* **backendAddressPool**: [SubResource](#subresource): Backend address pool resource of the application gateway.
* **backendSettings**: [SubResource](#subresource): Backend settings resource of the application gateway.
* **listener**: [SubResource](#subresource): Listener resource of the application gateway.
* **priority**: int {minValue: 1, maxValue: 20000} (Required): Priority of the routing rule.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the request routing rule resource.
* **ruleType**: 'AdvancedRouting' | 'Basic' | 'PathBasedRouting' | string: Rule type.

## ApplicationGatewaySku
### Properties
* **capacity**: int: Capacity (instance count) of an application gateway.
* **family**: 'Generation_1' | 'Generation_2' | string: Family of an application gateway SKU.
* **name**: 'Basic' | 'Basic_WAF_v2' | 'Basic_v2' | 'Standard_Large' | 'Standard_Medium' | 'Standard_Small' | 'Standard_v2' | 'WAF_Large' | 'WAF_Medium' | 'WAF_v2' | string: Name of an application gateway SKU.
* **tier**: 'Basic' | 'Basic_WAF_v2' | 'Basic_v2' | 'Standard' | 'Standard_v2' | 'WAF' | 'WAF_v2' | string: Tier of an application gateway.

## ApplicationGatewaySslCertificate
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: Name of the SSL certificate that is unique within an Application Gateway.
* **properties**: [ApplicationGatewaySslCertificatePropertiesFormat](#applicationgatewaysslcertificatepropertiesformat): Properties of the application gateway SSL certificate.
* **type**: string (ReadOnly): Type of the resource.

## ApplicationGatewaySslCertificatePropertiesFormat
### Properties
* **data**: string: Base-64 encoded pfx certificate. Only applicable in PUT Request.
* **hsm**: [ApplicationGatewayManagedHsm](#applicationgatewaymanagedhsm): Managed HSM properties of the Application Gateway resource.
* **keyVaultSecretId**: string: Secret Id of (base-64 encoded unencrypted pfx) 'Secret' or 'Certificate' object stored in KeyVault.
* **password**: string: Password for the pfx file specified in data. Only applicable in PUT request.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the SSL certificate resource.
* **publicCertData**: string (ReadOnly): Base-64 encoded Public cert data corresponding to pfx specified in data. Only applicable in GET request.

## ApplicationGatewaySslPolicy
### Properties
* **cipherSuites**: ('TLS_DHE_DSS_WITH_3DES_EDE_CBC_SHA' | 'TLS_DHE_DSS_WITH_AES_128_CBC_SHA' | 'TLS_DHE_DSS_WITH_AES_128_CBC_SHA256' | 'TLS_DHE_DSS_WITH_AES_256_CBC_SHA' | 'TLS_DHE_DSS_WITH_AES_256_CBC_SHA256' | 'TLS_DHE_RSA_WITH_AES_128_CBC_SHA' | 'TLS_DHE_RSA_WITH_AES_128_GCM_SHA256' | 'TLS_DHE_RSA_WITH_AES_256_CBC_SHA' | 'TLS_DHE_RSA_WITH_AES_256_GCM_SHA384' | 'TLS_ECDHE_ECDSA_WITH_AES_128_CBC_SHA' | 'TLS_ECDHE_ECDSA_WITH_AES_128_CBC_SHA256' | 'TLS_ECDHE_ECDSA_WITH_AES_128_GCM_SHA256' | 'TLS_ECDHE_ECDSA_WITH_AES_256_CBC_SHA' | 'TLS_ECDHE_ECDSA_WITH_AES_256_CBC_SHA384' | 'TLS_ECDHE_ECDSA_WITH_AES_256_GCM_SHA384' | 'TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA' | 'TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA256' | 'TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256' | 'TLS_ECDHE_RSA_WITH_AES_256_CBC_SHA' | 'TLS_ECDHE_RSA_WITH_AES_256_CBC_SHA384' | 'TLS_ECDHE_RSA_WITH_AES_256_GCM_SHA384' | 'TLS_RSA_WITH_3DES_EDE_CBC_SHA' | 'TLS_RSA_WITH_AES_128_CBC_SHA' | 'TLS_RSA_WITH_AES_128_CBC_SHA256' | 'TLS_RSA_WITH_AES_128_GCM_SHA256' | 'TLS_RSA_WITH_AES_256_CBC_SHA' | 'TLS_RSA_WITH_AES_256_CBC_SHA256' | 'TLS_RSA_WITH_AES_256_GCM_SHA384' | string)[]: Ssl cipher suites to be enabled in the specified order to application gateway.
* **disabledSslProtocols**: ('TLSv1_0' | 'TLSv1_1' | 'TLSv1_2' | 'TLSv1_3' | string)[]: Ssl protocols to be disabled on application gateway.
* **minProtocolVersion**: 'TLSv1_0' | 'TLSv1_1' | 'TLSv1_2' | 'TLSv1_3' | string: Minimum version of Ssl protocol to be supported on application gateway.
* **policyName**: 'AppGwSslPolicy20150501' | 'AppGwSslPolicy20170401' | 'AppGwSslPolicy20170401S' | 'AppGwSslPolicy20220101' | 'AppGwSslPolicy20220101S' | string: Name of Ssl predefined policy.
* **policyType**: 'Custom' | 'CustomV2' | 'Predefined' | string: Type of Ssl Policy.

## ApplicationGatewaySslProfile
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: Name of the SSL profile that is unique within an Application Gateway.
* **properties**: [ApplicationGatewaySslProfilePropertiesFormat](#applicationgatewaysslprofilepropertiesformat): Properties of the application gateway SSL profile.
* **type**: string (ReadOnly): Type of the resource.

## ApplicationGatewaySslProfilePropertiesFormat
### Properties
* **clientAuthConfiguration**: [ApplicationGatewayClientAuthConfiguration](#applicationgatewayclientauthconfiguration): Client authentication configuration of the application gateway resource.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the HTTP listener resource.
* **sslPolicy**: [ApplicationGatewaySslPolicy](#applicationgatewaysslpolicy): SSL policy of the application gateway resource.
* **trustedClientCertificates**: [SubResource](#subresource)[]: Array of references to application gateway trusted client certificates.

## ApplicationGatewayTrustedClientCertificate
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: Name of the trusted client certificate that is unique within an Application Gateway.
* **properties**: [ApplicationGatewayTrustedClientCertificatePropertiesFormat](#applicationgatewaytrustedclientcertificatepropertiesformat): Properties of the application gateway trusted client certificate.
* **type**: string (ReadOnly): Type of the resource.

## ApplicationGatewayTrustedClientCertificatePropertiesFormat
### Properties
* **clientCertIssuerDN**: string (ReadOnly): Distinguished name of client certificate issuer.
* **data**: string: Certificate public data.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the trusted client certificate resource.
* **validatedCertData**: string (ReadOnly): Validated certificate data.

## ApplicationGatewayTrustedRootCertificate
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: Name of the trusted root certificate that is unique within an Application Gateway.
* **properties**: [ApplicationGatewayTrustedRootCertificatePropertiesFormat](#applicationgatewaytrustedrootcertificatepropertiesformat): Properties of the application gateway trusted root certificate.
* **type**: string (ReadOnly): Type of the resource.

## ApplicationGatewayTrustedRootCertificatePropertiesFormat
### Properties
* **data**: string: Certificate public data.
* **keyVaultSecretId**: string: Secret Id of (base-64 encoded unencrypted pfx) 'Secret' or 'Certificate' object stored in KeyVault.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the trusted root certificate resource.

## ApplicationGatewayUrlConfiguration
### Properties
* **modifiedPath**: string: Url path which user has provided for url rewrite. Null means no path will be updated. Default value is null.
* **modifiedQueryString**: string: Query string which user has provided for url rewrite. Null means no query string will be updated. Default value is null.
* **reroute**: bool: If set as true, it will re-evaluate the url path map provided in path based request routing rules using modified path. Default value is false.

## ApplicationGatewayUrlPathMap
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: Name of the URL path map that is unique within an Application Gateway.
* **properties**: [ApplicationGatewayUrlPathMapPropertiesFormat](#applicationgatewayurlpathmappropertiesformat): Properties of the application gateway URL path map.
* **type**: string (ReadOnly): Type of the resource.

## ApplicationGatewayUrlPathMapPropertiesFormat
### Properties
* **defaultBackendAddressPool**: [SubResource](#subresource): Default backend address pool resource of URL path map.
* **defaultBackendHttpSettings**: [SubResource](#subresource): Default backend http settings resource of URL path map.
* **defaultLoadDistributionPolicy**: [SubResource](#subresource): Default Load Distribution Policy resource of URL path map.
* **defaultRedirectConfiguration**: [SubResource](#subresource): Default redirect configuration resource of URL path map.
* **defaultRewriteRuleSet**: [SubResource](#subresource): Default Rewrite rule set resource of URL path map.
* **pathRules**: [ApplicationGatewayPathRule](#applicationgatewaypathrule)[]: Path rule of URL path map resource.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the URL path map resource.

## ApplicationGatewayWafDynamicManifestPropertiesResult
### Properties
* **availableRuleSets**: [ApplicationGatewayFirewallManifestRuleSet](#applicationgatewayfirewallmanifestruleset)[]: The available rulesets.
* **defaultRuleSet**: [DefaultRuleSetPropertyFormat](#defaultrulesetpropertyformat): The default ruleset.

## ApplicationGatewayWebApplicationFirewallConfiguration
### Properties
* **disabledRuleGroups**: [ApplicationGatewayFirewallDisabledRuleGroup](#applicationgatewayfirewalldisabledrulegroup)[]: The disabled rule groups.
* **enabled**: bool (Required): Whether the web application firewall is enabled or not.
* **exclusions**: [ApplicationGatewayFirewallExclusion](#applicationgatewayfirewallexclusion)[]: The exclusion list.
* **fileUploadLimitInMb**: int {minValue: 0}: Maximum file upload size in Mb for WAF.
* **firewallMode**: 'Detection' | 'Prevention' | string (Required): Web application firewall mode.
* **maxRequestBodySize**: int {minValue: 8, maxValue: 128}: Maximum request body size for WAF.
* **maxRequestBodySizeInKb**: int {minValue: 8, maxValue: 128}: Maximum request body size in Kb for WAF.
* **requestBodyCheck**: bool: Whether allow WAF to check request Body.
* **ruleSetType**: string (Required): The type of the web application firewall rule set. Possible values are: 'OWASP'.
* **ruleSetVersion**: string (Required): The version of the rule set type.

## ApplicationSecurityGroup
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **location**: string: Resource location.
* **name**: string (ReadOnly): Resource name.
* **properties**: [ApplicationSecurityGroupPropertiesFormat](#applicationsecuritygrouppropertiesformat): Properties of the application security group.
* **tags**: [ResourceTags](#resourcetags): Resource tags.
* **type**: string (ReadOnly): Resource type.

## ApplicationSecurityGroupPropertiesFormat
### Properties
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the application security group resource.
* **resourceGuid**: string (ReadOnly): The resource GUID property of the application security group resource. It uniquely identifies a resource, even if the user changes its name or migrate the resource across subscriptions or resource groups.

## ApprovalReference
### Properties
* **privateEndpointId**: string: The ARM resource id of an existing approved private endpoint whose approval state is inherited by this connection.

## AuthenticationPolicyPropertiesFormat
### Properties
* **associatedResources**: string[] (ReadOnly): A collection of resource IDs that reference this authentication policy.
* **authenticationProperties**: [AuthenticationProviderProperties](#authenticationproviderproperties) (Required): The authentication provider configuration for the policy.
* **onUnauthenticatedRequest**: 'allow' | 'authenticate' | 'deny' | string: The action to take when a request is unauthenticated. When omitted, user sign-in policies default to `authenticate` and JWT validation policies default to `deny`.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the authentication policy resource.
* **resourceGuid**: string (ReadOnly): The resource GUID property of the authentication policy resource.
* **userTrustProviderType**: 'entra' | string (Required): The type of the user trust provider. Only Microsoft Entra is supported, using the serialized value `entra`.

## AuthenticationProviderProperties
### Properties
* **audience**: string {maxLength: 2048}: The intended audience for the JWT. Only a single audience value is supported in this API version. Example: https://audience.com/{application-id}
* **clientId**: string {pattern: "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$"} (Required): The Application (client) ID for the related application registered in Microsoft Entra ID, formatted as a GUID.
* **clientSecret**: string {pattern: "^[Hh][Tt][Tt][Pp][Ss]://"}: The absolute HTTPS Key Vault secret URL identifying the client secret used for authentication. This property is required for user sign-in policies. It holds only the Key Vault reference; the secret value itself is never accepted or returned by this API and is read from Key Vault at runtime using the resource's user-assigned identity. The secret value stored in Key Vault can contain up to 4096 characters. Example: https://myvault.vault.azure.net/secrets/mysecret
* **issuer**: string {maxLength: 2048, pattern: "^[Hh][Tt][Tt][Pp][Ss]://"} (Required): The absolute HTTPS URL of the Secure Token Service. Include a trailing slash at the end of the value. Example: https://login.microsoftonline.com/{Microsoft Entra Tenant ID}/
* **jwksUri**: string {maxLength: 2048, pattern: "^[Hh][Tt][Tt][Pp][Ss]://"}: The JSON Web Key Set (JWKS) URI used to retrieve the public keys for JWT validation. Example: https://login.microsoftonline.com/{Microsoft Entra Tenant ID}/discovery/v2.0/keys
* **scope**: (string {minLength: 1, maxLength: 128, pattern: "^[A-Za-z0-9_.:/-]+$"})[] {maxLength: 10}: The scopes used by an application during authentication to authorize access to a user's details. A maximum of 10 scopes is supported, each scope can contain up to 128 characters, and all scopes can contain up to 256 characters combined.
* **sessionCookieName**: string {maxLength: 256, pattern: "^[A-Za-z0-9_-]+$"}: The name of the session cookie used for user authentication. Applicable to the Application Gateway post-OIDC workflow.
* **sessionTimeout**: string {maxLength: 6, pattern: "^[1-9][0-9]{0,5}$"}: The timeout of the session cookie used for user authentication. The service accepts and returns this value as a string containing a base-10 unsigned integer number of seconds with no sign, decimal point, unit suffix, or whitespace (for example `86400`). The supported range is 1 to 604800 seconds, and the default is 86400 seconds. Applicable to the Application Gateway post-OIDC workflow.

## AuthorizationPropertiesFormat
### Properties
* **authorizationKey**: string: The authorization key.
* **authorizationUseStatus**: 'Available' | 'InUse' | string: The authorization use status.
* **connectionResourceUri**: string (ReadOnly): The reference to the ExpressRoute connection resource using the authorization.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the authorization resource.

## AvailableProvidersList
### Properties
* **countries**: [AvailableProvidersListCountry](#availableproviderslistcountry)[] (Required): List of available countries.

## AvailableProvidersListCity
### Properties
* **cityName**: string: The city or town name.
* **providers**: string[]: A list of Internet service providers.

## AvailableProvidersListCountry
### Properties
* **countryName**: string: The country name.
* **providers**: string[]: A list of Internet service providers.
* **states**: [AvailableProvidersListState](#availableprovidersliststate)[]: List of available states in the country.

## AvailableProvidersListParameters
### Properties
* **azureLocations**: string[]: A list of Azure regions.
* **city**: string: The city or town for available providers list.
* **country**: string: The country for available providers list.
* **state**: string: The state for available providers list.

## AvailableProvidersListState
### Properties
* **cities**: [AvailableProvidersListCity](#availableproviderslistcity)[]: List of available cities or towns in the state.
* **providers**: string[]: A list of Internet service providers.
* **stateName**: string: The state name.

## AzureFirewallApplicationRule
### Properties
* **description**: string: Description of the rule.
* **fqdnTags**: string[]: List of FQDN Tags for this rule.
* **name**: string: Name of the application rule.
* **protocols**: [AzureFirewallApplicationRuleProtocol](#azurefirewallapplicationruleprotocol)[]: Array of ApplicationRuleProtocols.
* **sourceAddresses**: string[]: List of source IP addresses for this rule.
* **sourceIpGroups**: string[]: List of source IpGroups for this rule.
* **targetFqdns**: string[]: List of FQDNs for this rule.

## AzureFirewallApplicationRuleCollection
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: The name of the resource that is unique within the Azure firewall. This name can be used to access the resource.
* **properties**: [AzureFirewallApplicationRuleCollectionPropertiesFormat](#azurefirewallapplicationrulecollectionpropertiesformat): Properties of the azure firewall application rule collection.

## AzureFirewallApplicationRuleCollectionPropertiesFormat
### Properties
* **action**: [AzureFirewallRCAction](#azurefirewallrcaction): The action type of a rule collection.
* **priority**: int {minValue: 100, maxValue: 65000}: Priority of the application rule collection resource.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the application rule collection resource.
* **rules**: [AzureFirewallApplicationRule](#azurefirewallapplicationrule)[]: Collection of rules used by a application rule collection.

## AzureFirewallApplicationRuleProtocol
### Properties
* **port**: int {minValue: 0, maxValue: 64000}: Port number for the protocol, cannot be greater than 64000. This field is optional.
* **protocolType**: 'Http' | 'Https' | 'Mssql' | string: Protocol type.

## AzureFirewallAutoscaleConfiguration
### Properties
* **maxCapacity**: int {minValue: 2}: The maximum number of capacity units for this azure firewall. Use null to reset the value to the service default.
* **minCapacity**: int {minValue: 2}: The minimum number of capacity units for this azure firewall. Use null to reset the value to the service default.

## AzureFirewallIPConfiguration
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: Name of the resource that is unique within a resource group. This name can be used to access the resource.
* **properties**: [AzureFirewallIPConfigurationPropertiesFormat](#azurefirewallipconfigurationpropertiesformat): Properties of the azure firewall IP configuration.
* **type**: string (ReadOnly): Type of the resource.

## AzureFirewallIPConfigurationPropertiesFormat
### Properties
* **privateIPAddress**: string (ReadOnly): The Firewall Internal Load Balancer IP to be used as the next hop in User Defined Routes.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the Azure firewall IP configuration resource.
* **publicIPAddress**: [SubResource](#subresource): Reference to the PublicIP resource. This field is a mandatory input if subnet is not null.
* **subnet**: [SubResource](#subresource): Reference to the subnet resource. This resource must be named 'AzureFirewallSubnet' or 'AzureFirewallManagementSubnet'.

## AzureFirewallIpGroups
### Properties
* **changeNumber**: string (ReadOnly): The iteration number.
* **id**: string (ReadOnly): Resource ID.

## AzureFirewallNatRCAction
### Properties
* **type**: 'Dnat' | 'Snat' | string: The type of action.

## AzureFirewallNatRule
### Properties
* **description**: string: Description of the rule.
* **destinationAddresses**: string[]: List of destination IP addresses for this rule. Supports IP ranges, prefixes, and service tags.
* **destinationPorts**: string[]: List of destination ports.
* **name**: string: Name of the NAT rule.
* **protocols**: ('Any' | 'ICMP' | 'TCP' | 'UDP' | string)[]: Array of AzureFirewallNetworkRuleProtocols applicable to this NAT rule.
* **sourceAddresses**: string[]: List of source IP addresses for this rule.
* **sourceIpGroups**: string[]: List of source IpGroups for this rule.
* **translatedAddress**: string: The translated address for this NAT rule.
* **translatedFqdn**: string: The translated FQDN for this NAT rule.
* **translatedPort**: string: The translated port for this NAT rule.

## AzureFirewallNatRuleCollection
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: The name of the resource that is unique within the Azure firewall. This name can be used to access the resource.
* **properties**: [AzureFirewallNatRuleCollectionProperties](#azurefirewallnatrulecollectionproperties): Properties of the azure firewall NAT rule collection.

## AzureFirewallNatRuleCollectionProperties
### Properties
* **action**: [AzureFirewallNatRCAction](#azurefirewallnatrcaction): The action type of a NAT rule collection.
* **priority**: int {minValue: 100, maxValue: 65000}: Priority of the NAT rule collection resource.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the NAT rule collection resource.
* **rules**: [AzureFirewallNatRule](#azurefirewallnatrule)[]: Collection of rules used by a NAT rule collection.

## AzureFirewallNetworkRule
### Properties
* **description**: string: Description of the rule.
* **destinationAddresses**: string[]: List of destination IP addresses.
* **destinationFqdns**: string[]: List of destination FQDNs.
* **destinationIpGroups**: string[]: List of destination IpGroups for this rule.
* **destinationPorts**: string[]: List of destination ports.
* **name**: string: Name of the network rule.
* **protocols**: ('Any' | 'ICMP' | 'TCP' | 'UDP' | string)[]: Array of AzureFirewallNetworkRuleProtocols.
* **sourceAddresses**: string[]: List of source IP addresses for this rule.
* **sourceIpGroups**: string[]: List of source IpGroups for this rule.

## AzureFirewallNetworkRuleCollection
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: The name of the resource that is unique within the Azure firewall. This name can be used to access the resource.
* **properties**: [AzureFirewallNetworkRuleCollectionPropertiesFormat](#azurefirewallnetworkrulecollectionpropertiesformat): Properties of the azure firewall network rule collection.

## AzureFirewallNetworkRuleCollectionPropertiesFormat
### Properties
* **action**: [AzureFirewallRCAction](#azurefirewallrcaction): The action type of a rule collection.
* **priority**: int {minValue: 100, maxValue: 65000}: Priority of the network rule collection resource.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the network rule collection resource.
* **rules**: [AzureFirewallNetworkRule](#azurefirewallnetworkrule)[]: Collection of rules used by a network rule collection.

## AzureFirewallPacketCaptureFlags
### Properties
* **type**: 'ack' | 'fin' | 'push' | 'rst' | 'syn' | 'urg' | string: Flags to capture

## AzureFirewallPacketCaptureResponse
### Properties
* **message**: string: Localized Message String of The Result Of The Azure Firewall Packet Capture Operation
* **statusCode**: 'AzureFirewallPacketCaptureCompleted' | 'AzureFirewallPacketCaptureFailed' | 'AzureFirewallPacketCaptureInProgress' | 'AzureFirewallPacketCaptureNotInProgress' | 'AzureFirewallPacketCaptureStartFailed' | 'AzureFirewallPacketCaptureStartFailedToUpload' | 'AzureFirewallPacketCaptureStartFailure' | 'AzureFirewallPacketCaptureStartSucceeded' | 'AzureFirewallPacketCaptureStopSucceeded' | 'NotImplemented' | string: The response code of the performed packet capture operation

## AzureFirewallPacketCaptureRule
### Properties
* **destinationPorts**: string[]: List of ports to be captured.
* **destinations**: string[]: List of destination IP addresses/subnets to be captured.
* **sources**: string[]: List of source IP addresses/subnets to be captured.

## AzureFirewallPropertiesFormat
### Properties
* **additionalProperties**: [AzureFirewallPropertiesFormatAdditionalProperties](#azurefirewallpropertiesformatadditionalproperties): The additional properties used to further config this azure firewall.
* **afcConfiguration**: [AfcConfiguration](#afcconfiguration) (ReadOnly): AFC configuration for the Azure Firewall.
* **aiSecurityAddOn**: bool: Indicates whether the AI security add-on is enabled for the Azure Firewall.
* **applicationRuleCollections**: [AzureFirewallApplicationRuleCollection](#azurefirewallapplicationrulecollection)[]: Collection of application rule collections used by Azure Firewall.
* **autoscaleConfiguration**: [AzureFirewallAutoscaleConfiguration](#azurefirewallautoscaleconfiguration): Properties to provide a custom autoscale configuration to this azure firewall.
* **firewallPolicy**: [SubResource](#subresource): The firewallPolicy associated with this azure firewall.
* **hubIPAddresses**: [HubIPAddresses](#hubipaddresses): IP addresses associated with AzureFirewall.
* **ipConfigurations**: [AzureFirewallIPConfiguration](#azurefirewallipconfiguration)[]: IP configuration of the Azure Firewall resource.
* **ipGroups**: [AzureFirewallIpGroups](#azurefirewallipgroups)[] (ReadOnly): IpGroups associated with AzureFirewall.
* **managementIpConfiguration**: [AzureFirewallIPConfiguration](#azurefirewallipconfiguration): IP configuration of the Azure Firewall used for management traffic.
* **natRuleCollections**: [AzureFirewallNatRuleCollection](#azurefirewallnatrulecollection)[]: Collection of NAT rule collections used by Azure Firewall.
* **networkRuleCollections**: [AzureFirewallNetworkRuleCollection](#azurefirewallnetworkrulecollection)[]: Collection of network rule collections used by Azure Firewall.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the Azure firewall resource.
* **sku**: [AzureFirewallSku](#azurefirewallsku): The Azure Firewall Resource SKU.
* **tcpIdleTimeoutInMinutes**: int {minValue: 4, maxValue: 64}: The TCP idle timeout for the Azure Firewall, in minutes. Valid values range from 4 to 64, inclusive.
* **threatIntelMode**: 'Alert' | 'Deny' | 'Off' | string: The operation mode for Threat Intelligence.
* **virtualHub**: [SubResource](#subresource): The virtualHub to which the firewall belongs.

## AzureFirewallPropertiesFormatAdditionalProperties
### Properties
### Additional Properties
* **Additional Properties Type**: string

## AzureFirewallPublicIPAddress
### Properties
* **address**: string: Public IP Address value.

## AzureFirewallRCAction
### Properties
* **type**: 'Allow' | 'Deny' | string: The type of action.

## AzureFirewallSku
### Properties
* **name**: 'AZFW_Hub' | 'AZFW_VNet' | string: Name of an Azure Firewall SKU.
* **tier**: 'Basic' | 'Premium' | 'Standard' | string: Tier of an Azure Firewall.

## AzureReachabilityReport
### Properties
* **aggregationLevel**: string (Required): The aggregation level of Azure reachability report. Can be Country, State or City.
* **providerLocation**: [AzureReachabilityReportLocation](#azurereachabilityreportlocation) (Required): Parameters that define a geographic location.
* **reachabilityReport**: [AzureReachabilityReportItem](#azurereachabilityreportitem)[] (Required): List of Azure reachability report items.

## AzureReachabilityReportItem
### Properties
* **azureLocation**: string: The Azure region.
* **latencies**: [AzureReachabilityReportLatencyInfo](#azurereachabilityreportlatencyinfo)[]: List of latency details for each of the time series.
* **provider**: string: The Internet service provider.

## AzureReachabilityReportLatencyInfo
### Properties
* **score**: int {minValue: 1, maxValue: 100}: The relative latency score between 1 and 100, higher values indicating a faster connection.
* **timeStamp**: string: The time stamp.

## AzureReachabilityReportLocation
### Properties
* **city**: string: The name of the city or town.
* **country**: string (Required): The name of the country.
* **state**: string: The name of the state.

## AzureReachabilityReportParameters
### Properties
* **azureLocations**: string[]: Optional Azure regions to scope the query to.
* **endTime**: string (Required): The end time for the Azure reachability report.
* **providerLocation**: [AzureReachabilityReportLocation](#azurereachabilityreportlocation) (Required): Parameters that define a geographic location.
* **providers**: string[]: List of Internet service providers.
* **startTime**: string (Required): The start time for the Azure reachability report.

## AzureWebCategoryPropertiesFormat
### Properties
* **group**: string (ReadOnly): The name of the group that the category belongs to.

## BackendAddressInboundNatRulePortMappings
### Properties
* **inboundNatRulePortMappings**: [InboundNatRulePortMapping](#inboundnatruleportmapping)[]: Collection of inbound NAT rule port mappings.

## BackendAddressPool
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: Name of the resource.
* **properties**: [BackendAddressPoolPropertiesFormat](#backendaddresspoolpropertiesformat): Properties of load balancer backend address pool.
* **type**: string (ReadOnly): Resource type.

## BackendAddressPoolPropertiesFormat
### Properties
* **backendIPConfigurations**: [NetworkInterfaceIPConfiguration](#networkinterfaceipconfiguration)[] (ReadOnly): An array of references to IP addresses defined in network interfaces.
* **drainPeriodInSeconds**: int: Amount of seconds Load Balancer waits for before sending RESET to client and backend address.
* **inboundNatRules**: [SubResource](#subresource)[] (ReadOnly): An array of references to inbound NAT rules that use this backend address pool.
* **loadBalancerBackendAddresses**: [LoadBalancerBackendAddress](#loadbalancerbackendaddress)[]: An array of backend addresses.
* **loadBalancingRules**: [SubResource](#subresource)[] (ReadOnly): An array of references to load balancing rules that use this backend address pool.
* **location**: string: The location of the backend address pool.
* **outboundRule**: [SubResource](#subresource) (ReadOnly): A reference to an outbound rule that uses this backend address pool.
* **outboundRules**: [SubResource](#subresource)[] (ReadOnly): An array of references to outbound rules that use this backend address pool.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the backend address pool resource.
* **syncMode**: 'Automatic' | 'Manual' | string: Backend address synchronous mode for the backend pool
* **tunnelInterfaces**: [GatewayLoadBalancerTunnelInterface](#gatewayloadbalancertunnelinterface)[]: An array of gateway load balancer tunnel interfaces.
* **virtualNetwork**: [SubResource](#subresource): A reference to a virtual network.

## BastionActiveSession
### Properties
* **protocol**: 'RDP' | 'SSH' | string (ReadOnly): The protocol used to connect to the target.
* **resourceType**: string (ReadOnly): The type of the resource.
* **sessionDurationInMins**: int (ReadOnly): Duration in mins the session has been active.
* **sessionId**: string (ReadOnly): A unique id for the session.
* **startTime**: any (ReadOnly): The time when the session started.
* **targetHostName**: string (ReadOnly): The host name of the target.
* **targetIpAddress**: string (ReadOnly): The IP Address of the target.
* **targetResourceGroup**: string (ReadOnly): The resource group of the target.
* **targetResourceId**: string (ReadOnly): The resource id of the target.
* **targetSubscriptionId**: string (ReadOnly): The subscription id for the target virtual machine.
* **userName**: string (ReadOnly): The user name who is active on this session.

## BastionActiveSessionListResult
### Properties
* **nextLink**: string: The link to the next page of items
* **value**: [BastionActiveSession](#bastionactivesession)[] (Required): The BastionActiveSession items on this page

## BastionHostIPConfiguration
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: Name of the resource that is unique within a resource group. This name can be used to access the resource.
* **properties**: [BastionHostIPConfigurationPropertiesFormat](#bastionhostipconfigurationpropertiesformat): Represents the ip configuration associated with the resource.
* **type**: string (ReadOnly): Ip configuration type.

## BastionHostIPConfigurationPropertiesFormat
### Properties
* **privateIPAllocationMethod**: 'Dynamic' | 'Static' | string: Private IP allocation method.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the bastion host IP configuration resource.
* **publicIPAddress**: [SubResource](#subresource): Reference of the PublicIP resource. Null for private only bastion
* **subnet**: [SubResource](#subresource) (Required): Reference of the subnet resource.

## BastionHostPropertiesFormat
### Properties
* **disableCopyPaste**: bool: Enable/Disable Copy/Paste feature of the Bastion Host resource.
* **dnsName**: string: FQDN for the endpoint on which bastion host is accessible.
* **enableFileCopy**: bool: Enable/Disable File Copy feature of the Bastion Host resource.
* **enableIpConnect**: bool: Enable/Disable IP Connect feature of the Bastion Host resource.
* **enableKerberos**: bool: Enable/Disable Kerberos feature of the Bastion Host resource.
* **enablePrivateOnlyBastion**: bool: Enable/Disable Private Only feature of the Bastion Host resource.
* **enableSessionRecording**: bool: Enable/Disable Session Recording feature of the Bastion Host resource.
* **enableShareableLink**: bool: Enable/Disable Shareable Link of the Bastion Host resource.
* **enableTunneling**: bool: Enable/Disable Tunneling feature of the Bastion Host resource.
* **ipConfigurations**: [BastionHostIPConfiguration](#bastionhostipconfiguration)[]: IP configuration of the Bastion Host resource.
* **networkAcls**: [BastionHostPropertiesFormatNetworkAcls](#bastionhostpropertiesformatnetworkacls)
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the bastion host resource.
* **scaleUnits**: int {minValue: 2, maxValue: 50}: The scale units for the Bastion Host resource.
* **sessionRecordingConfiguration**: [BastionSessionRecordingConfiguration](#bastionsessionrecordingconfiguration): The storage account and identity to use for session recording
* **virtualNetwork**: [SubResource](#subresource): Reference to an existing virtual network required for Developer Bastion Host only.

## BastionHostPropertiesFormatNetworkAcls
### Properties
* **ipRules**: [IPRule](#iprule)[]: Sets the IP ACL rules for Developer Bastion Host.

## BastionSessionDeleteResult
### Properties
* **nextLink**: string: The link to the next page of items
* **value**: [BastionSessionState](#bastionsessionstate)[] (Required): The BastionSessionState items on this page

## BastionSessionRecordingConfiguration
### Properties
* **blobContainerUri**: string (Required): The blob container to store the recordings. Ex: https://contosostorage.blob.core.windows.net/contosorecordings.
* **identity**: [SessionRecordingIdentity](#sessionrecordingidentity) (Required): The identity to use for accessing the blob container where recordings will be stored

## BastionSessionState
### Properties
* **message**: string (ReadOnly): Used for extra information.
* **sessionId**: string (ReadOnly): A unique id for the session.
* **state**: string (ReadOnly): The state of the session. Disconnected/Failed/NotFound.

## BastionShareableLink
### Properties
* **bsl**: string (ReadOnly): The unique Bastion Shareable Link to the virtual machine.
* **createdAt**: string (ReadOnly): The time when the link was created.
* **message**: string (ReadOnly): Optional field indicating the warning or error message related to the vm in case of partial failure.
* **vm**: [VM](#vm) (Required): Reference of the virtual machine resource.

## BastionShareableLinkListRequest
### Properties
* **vms**: [BastionShareableLink](#bastionshareablelink)[]: List of VM references.

## BastionShareableLinkListResult
### Properties
* **nextLink**: string: The link to the next page of items
* **value**: [BastionShareableLink](#bastionshareablelink)[] (Required): The BastionShareableLink items on this page

## BastionShareableLinkTokenListRequest
### Properties
* **tokens**: string[]: List of Bastion Shareable Link Token.

## BgpConnectionProperties
### Properties
* **connectionState**: 'Connected' | 'Connecting' | 'NotConnected' | 'Unknown' | string (ReadOnly): The current state of the VirtualHub to Peer.
* **hubVirtualNetworkConnection**: [SubResource](#subresource): The reference to the HubVirtualNetworkConnection resource.
* **peerAsn**: int {minValue: 0, maxValue: 4294967295}: Peer ASN.
* **peerIp**: string: Peer IP.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the resource.
* **routingConfiguration**: [RoutingConfiguration](#routingconfiguration): The routing configuration indicating the associated and propagated route tables for this connection.

## BgpPeerStatus
### Properties
* **asn**: int {minValue: 0, maxValue: 4294967295} (ReadOnly): The autonomous system number of the remote BGP peer.
* **connectedDuration**: string (ReadOnly): For how long the peering has been up.
* **localAddress**: string (ReadOnly): The virtual network gateway's local address.
* **messagesReceived**: int (ReadOnly): The number of BGP messages received.
* **messagesSent**: int (ReadOnly): The number of BGP messages sent.
* **neighbor**: string (ReadOnly): The remote BGP peer.
* **routesReceived**: int (ReadOnly): The number of routes learned from this peer.
* **state**: 'Connected' | 'Connecting' | 'Idle' | 'Stopped' | 'Unknown' | string (ReadOnly): The BGP peer state.

## BgpPeerStatusListResult
### Properties
* **value**: [BgpPeerStatus](#bgppeerstatus)[]: List of BGP peers.

## BgpSettings
### Properties
* **asn**: int {minValue: 0, maxValue: 4294967295}: The BGP speaker's ASN.
* **bgpPeeringAddress**: string: The BGP peering address and BGP identifier of this BGP speaker.
* **bgpPeeringAddresses**: [IPConfigurationBgpPeeringAddress](#ipconfigurationbgppeeringaddress)[]: BGP peering address with IP configuration ID for virtual network gateway.
* **peerWeight**: int: The weight added to routes learned from this BGP speaker.

## BreakOutCategoryPolicies
### Properties
* **allow**: bool: Flag to control breakout of o365 allow category.
* **default**: bool: Flag to control breakout of o365 default category.
* **optimize**: bool: Flag to control breakout of o365 optimize category.

## CertificateAuthentication
### Properties
* **inboundAuthCertificateChain**: string[]: Inbound authentication certificate public keys.
* **inboundAuthCertificateSubjectName**: string: Inbound authentication certificate subject name.
* **outboundAuthCertificate**: string: Keyvault secret ID for outbound authentication certificate.

## CheckPrivateLinkServiceVisibilityRequest
### Properties
* **privateLinkServiceAlias**: string: The alias of the private link service.

## CircuitMetadataMap
### Properties
* **link**: string: Link to the Express Route circuit
* **location**: string: Peering location of the Express Route Circuit
* **name**: string: Express Route Circuit Name

## CommitProperties
### Properties
* **activeLocations**: string[] (ReadOnly): List of active locations.
* **commitType**: 'Connectivity' | 'Routing' | 'SecurityAdmin' | 'SecurityUser' | string (Required): Commit Type.
* **configurationIds**: string[]: List of configuration IDs.
* **description**: string: A description of the commit.
* **forceUpdateTag**: string: A value that, when changed, forces the commit to be re-evaluated and redeployed.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the resource.
* **resourceGuid**: string (ReadOnly): Unique identifier for this resource.
* **targetLocations**: string[] (Required): List of target locations.

## CommonTrackedResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## CommonTrackedResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ConfigurationGroup
### Properties
* **id**: string: Network group ID.
* **properties**: [NetworkGroupProperties](#networkgroupproperties): The network configuration group properties

## ConnectionAnalyzerEndpoint
### Properties
* **address**: string: IP address or FQDN of the endpoint. Required when `type` is
`ExternalAddress`. Not used for the resource-typed endpoint kinds (`VM`,
`VMSS`, `BastionHost`, `ApplicationGateway`).
* **port**: int {minValue: 0, maxValue: 65535}: Port to use for the endpoint (0-65535).
* **resourceId**: string: ARM resource ID of the endpoint resource. Required when `type` is `VM`,
`VMSS`, `BastionHost`, or `ApplicationGateway`. Not used when `type` is
`ExternalAddress`.
* **type**: 'ApplicationGateway' | 'BastionHost' | 'ExternalAddress' | 'VM' | 'VMSS' | string (Required): The type of the endpoint. Determines which of `resourceId` and `address`
are required; see the model-level documentation for the per-type contract.

## ConnectionAnalyzerProperties
### Properties
* **destination**: [ConnectionAnalyzerEndpoint](#connectionanalyzerendpoint) (Required): Destination endpoint of the connection analyzer.
* **diagnosticOperations**: ('ConnectivityCheck' | 'ExpressRouteDiagnostic' | 'NSG' | 'NextHop' | 'PortScan' | string)[] {minLength: 1} (Required): List of diagnostic operations to run.
* **diagnosticOperationsSettings**: [DiagnosticOperationsSettings](#diagnosticoperationssettings): Per-operation diagnostic settings.
* **expiryInDays**: int {minValue: 1}: Time-to-live (days) before the analyzer expires.
* **outputSettings**: [OutputSettings](#outputsettings): Output settings (e.g. storage account).
* **protocolSettings**: [ProtocolSettings](#protocolsettings): Protocol-level settings.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the connection analyzer resource.
* **requestTime**: string (ReadOnly): UTC time when the connection analyzer request was received.
* **source**: [ConnectionAnalyzerEndpoint](#connectionanalyzerendpoint) (Required): Source endpoint of the connection analyzer.
* **status**: 'Failed' | 'NotStarted' | 'Running' | 'Succeeded' | string (ReadOnly): Current execution status of the connection analyzer.

## ConnectionAnalyzerQueryStatusResult
### Properties
* **connectionAnalyzerStatus**: 'Failed' | 'NotStarted' | 'Running' | 'Succeeded' | string: Current execution status of the connection analyzer.
* **diagnosticOperationResults**: [DiagnosticOperationResult](#diagnosticoperationresult)[]: Results of the individual diagnostic operations.
* **error**: string: Error message if the connection analyzer operation failed.
* **expiryInUtc**: string: UTC time when the connection analyzer expires.
* **id**: string (ReadOnly): Resource ID of the connection analyzer.
* **outputStoragePath**: string: Storage path where the connection analyzer output is written.

## ConnectionAnalyzerTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ConnectionMonitorDestination
### Properties
* **address**: string: Address of the connection monitor destination (IP or domain name).
* **port**: int {minValue: 0, maxValue: 65535}: The destination port used by connection monitor.
* **resourceId**: string: The ID of the resource used as the destination by connection monitor.

## ConnectionMonitorEndpoint
### Properties
* **address**: string: Address of the connection monitor endpoint. Supported for AzureVM, ExternalAddress, ArcMachine, MMAWorkspaceMachine endpoint type.
* **coverageLevel**: 'AboveAverage' | 'Average' | 'BelowAverage' | 'Default' | 'Full' | 'Low' | string: Test coverage for the endpoint.
* **filter**: [ConnectionMonitorEndpointFilter](#connectionmonitorendpointfilter): Filter field is getting deprecated and should not be used. Instead use Include/Exclude scope fields for it.
* **locationDetails**: [ConnectionMonitorEndpointLocationDetails](#connectionmonitorendpointlocationdetails): Location details is optional and only being used for 'AzureArcNetwork' type endpoints, which contains region details.
* **name**: string (Required): The name of the connection monitor endpoint.
* **resourceId**: string: Resource ID of the connection monitor endpoint are supported for AzureVM, AzureVMSS, AzureVNet, AzureSubnet, MMAWorkspaceMachine, MMAWorkspaceNetwork, AzureArcVM endpoint type.
* **scope**: [ConnectionMonitorEndpointScope](#connectionmonitorendpointscope): Endpoint scope defines which target resource to monitor in case of compound resource endpoints like VMSS, AzureSubnet, AzureVNet, MMAWorkspaceNetwork, AzureArcNetwork.
* **subscriptionId**: string: Subscription ID for connection monitor endpoint. It's an optional parameter which is being used for 'AzureArcNetwork' type endpoint.
* **type**: 'AzureArcNetwork' | 'AzureArcVM' | 'AzureSubnet' | 'AzureVM' | 'AzureVMSS' | 'AzureVNet' | 'ExternalAddress' | 'MMAWorkspaceMachine' | 'MMAWorkspaceNetwork' | string: The endpoint type.

## ConnectionMonitorEndpointFilter
### Properties
* **items**: [ConnectionMonitorEndpointFilterItem](#connectionmonitorendpointfilteritem)[]: List of items in the filter.
* **type**: 'Include' | string: The behavior of the endpoint filter. Currently only 'Include' is supported.

## ConnectionMonitorEndpointFilterItem
### Properties
* **address**: string: The address of the filter item.
* **type**: 'AgentAddress' | string: The type of item included in the filter. Currently only 'AgentAddress' is supported.

## ConnectionMonitorEndpointLocationDetails
### Properties
* **region**: string: Region for connection monitor endpoint.

## ConnectionMonitorEndpointScope
### Properties
* **exclude**: [ConnectionMonitorEndpointScopeItem](#connectionmonitorendpointscopeitem)[]: List of items which needs to be excluded from the endpoint scope.
* **include**: [ConnectionMonitorEndpointScopeItem](#connectionmonitorendpointscopeitem)[]: List of items which needs to be included to the endpoint scope.

## ConnectionMonitorEndpointScopeItem
### Properties
* **address**: string: The address of the endpoint item. Supported types are IPv4/IPv6 subnet mask or IPv4/IPv6 IP address.

## ConnectionMonitorHttpConfiguration
### Properties
* **method**: 'Get' | 'Post' | string: The HTTP method to use.
* **path**: string: The path component of the URI. For instance, "/dir1/dir2".
* **port**: int {minValue: 0, maxValue: 65535}: The port to connect to.
* **preferHTTPS**: bool: Value indicating whether HTTPS is preferred over HTTP in cases where the choice is not explicit.
* **requestHeaders**: [HttpHeader](#httpheader)[]: The HTTP headers to transmit with the request.
* **validStatusCodeRanges**: string[]: HTTP status codes to consider successful. For instance, "2xx,301-304,418".

## ConnectionMonitorIcmpConfiguration
### Properties
* **disableTraceRoute**: bool: Value indicating whether path evaluation with trace route should be disabled.

## ConnectionMonitorOutput
### Properties
* **type**: 'Workspace' | string: Connection monitor output destination type. Currently, only "Workspace" is supported.
* **workspaceSettings**: [ConnectionMonitorWorkspaceSettings](#connectionmonitorworkspacesettings): Describes the settings for producing output into a log analytics workspace.

## ConnectionMonitorParametersOrConnectionMonitorResultProperties
### Properties
* **autoStart**: bool: Determines if the connection monitor will start automatically once created.
* **connectionMonitorType**: 'MultiEndpoint' | 'SingleSourceDestination' | string (ReadOnly): Type of connection monitor.
* **destination**: [ConnectionMonitorDestination](#connectionmonitordestination): Describes the destination of connection monitor.
* **endpoints**: [ConnectionMonitorEndpoint](#connectionmonitorendpoint)[]: List of connection monitor endpoints.
* **monitoringIntervalInSeconds**: int {minValue: 30, maxValue: 1800}: Monitoring interval in seconds.
* **monitoringStatus**: string (ReadOnly): The monitoring status of the connection monitor.
* **notes**: string: Optional notes to be associated with the connection monitor.
* **outputs**: [ConnectionMonitorOutput](#connectionmonitoroutput)[]: List of connection monitor outputs.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the connection monitor.
* **source**: [ConnectionMonitorSource](#connectionmonitorsource): Describes the source of connection monitor.
* **startTime**: string (ReadOnly): The date and time when the connection monitor was started.
* **testConfigurations**: [ConnectionMonitorTestConfiguration](#connectionmonitortestconfiguration)[]: List of connection monitor test configurations.
* **testGroups**: [ConnectionMonitorTestGroup](#connectionmonitortestgroup)[]: List of connection monitor test groups.

## ConnectionMonitorSource
### Properties
* **port**: int {minValue: 0, maxValue: 65535}: The source port used by connection monitor.
* **resourceId**: string (Required): The ID of the resource used as the source by connection monitor.

## ConnectionMonitorSuccessThreshold
### Properties
* **checksFailedPercent**: int: The maximum percentage of failed checks permitted for a test to evaluate as successful.
* **roundTripTimeMs**: int: The maximum round-trip time in milliseconds permitted for a test to evaluate as successful.

## ConnectionMonitorTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ConnectionMonitorTcpConfiguration
### Properties
* **destinationPortBehavior**: 'ListenIfAvailable' | 'None' | string: Destination port behavior.
* **disableTraceRoute**: bool: Value indicating whether path evaluation with trace route should be disabled.
* **port**: int {minValue: 0, maxValue: 65535}: The port to connect to.

## ConnectionMonitorTestConfiguration
### Properties
* **httpConfiguration**: [ConnectionMonitorHttpConfiguration](#connectionmonitorhttpconfiguration): The parameters used to perform test evaluation over HTTP.
* **icmpConfiguration**: [ConnectionMonitorIcmpConfiguration](#connectionmonitoricmpconfiguration): The parameters used to perform test evaluation over ICMP.
* **name**: string (Required): The name of the connection monitor test configuration.
* **preferredIPVersion**: 'IPv4' | 'IPv6' | string: The preferred IP version to use in test evaluation. The connection monitor may choose to use a different version depending on other parameters.
* **protocol**: 'Http' | 'Icmp' | 'Tcp' | string (Required): The protocol to use in test evaluation.
* **successThreshold**: [ConnectionMonitorSuccessThreshold](#connectionmonitorsuccessthreshold): The threshold for declaring a test successful.
* **tcpConfiguration**: [ConnectionMonitorTcpConfiguration](#connectionmonitortcpconfiguration): The parameters used to perform test evaluation over TCP.
* **testFrequencySec**: int: The frequency of test evaluation, in seconds.

## ConnectionMonitorTestGroup
### Properties
* **destinations**: string[] (Required): List of destination endpoint names.
* **disable**: bool: Value indicating whether test group is disabled.
* **name**: string (Required): The name of the connection monitor test group.
* **sources**: string[] (Required): List of source endpoint names.
* **testConfigurations**: string[] (Required): List of test configuration names.

## ConnectionMonitorWorkspaceSettings
### Properties
* **workspaceResourceId**: string: Log analytics workspace resource ID.

## ConnectionPolicyProperties
### Properties
* **associatedConnections**: string[] (ReadOnly): List of connection names (e.g. VpnConnection, HubVirtualNetworkConnection) associated with this ConnectionPolicy. These are resource names, not Azure resource IDs, consistent with the established VirtualWAN pattern used by HubRouteTable.associatedConnections.
* **enableInternetSecurity**: bool: Enable internet security.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the ConnectionPolicy resource.
* **routingConfiguration**: [RoutingConfiguration](#routingconfiguration): The Routing Configuration indicating the associated and propagated route tables on this connection.

## ConnectionSharedKeyResult
### Properties
* **id**: string: Resource ID.
* **name**: string: Name of the resource.
* **properties**: [SharedKeyProperties](#sharedkeyproperties): Properties of the shared key.
* **type**: string (ReadOnly): Resource type.

## ConnectivityCheckSettings
### Properties
* **generatePath**: bool: Whether to generate a hop-by-hop path during the connectivity check. Default value is true.
* **preferredIPVersion**: 'IPv4' | 'IPv6' | string: Preferred IP version for the connectivity check.

## ConnectivityConfigurationProperties
### Properties
* **appliesToGroups**: [ConnectivityGroupItem](#connectivitygroupitem)[] (Required): Groups for configuration
* **connectivityCapabilities**: [ConnectivityConfigurationPropertiesConnectivityCapabilities](#connectivityconfigurationpropertiesconnectivitycapabilities): Collection of additional settings to enhance specific topology behaviors of the connectivity configuration resource.
* **connectivityTopology**: 'HubAndSpoke' | 'Mesh' | string (Required): Connectivity topology type.
* **deleteExistingPeering**: 'False' | 'True' | string: Flag if need to remove current existing peerings.
* **description**: string: A description of the connectivity configuration.
* **hubs**: [Hub](#hub)[]: List of hubItems
* **isGlobal**: 'False' | 'True' | string: Flag if global mesh is supported.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the connectivity configuration resource.
* **resourceGuid**: string (ReadOnly): Unique identifier for this resource.

## ConnectivityConfigurationPropertiesConnectivityCapabilities
### Properties
* **connectedGroupAddressOverlap**: 'Allowed' | 'Disallowed' | string (Required): Behavior to handle overlapped IP address space among members of the connected group of the connectivity configuration.
* **connectedGroupPrivateEndpointsScale**: 'HighScale' | 'Standard' | string (Required): Option indicating the scale of private endpoints allowed in the connected group of the connectivity configuration.
* **peeringEnforcement**: 'Enforced' | 'Unenforced' | string (Required): Option indicating enforcement of peerings created by the connectivity configuration.

## ConnectivityDestination
### Properties
* **address**: string: The IP address or URI the resource to which a connection attempt will be made.
* **port**: int {minValue: 0, maxValue: 65535}: Port on which check connectivity will be performed.
* **resourceId**: string: The ID of the resource to which a connection attempt will be made.

## ConnectivityGroupItem
### Properties
* **groupConnectivity**: 'DirectlyConnected' | 'None' | string (Required): Group connectivity type.
* **isGlobal**: 'False' | 'True' | string: Flag if global is supported.
* **networkGroupId**: string (Required): Network group Id.
* **useHubGateway**: 'False' | 'True' | string: Flag if need to use hub gateway.

## ConnectivityHop
### Properties
* **address**: string (ReadOnly): The IP address of the hop.
* **id**: string (ReadOnly): The ID of the hop.
* **issues**: [ConnectivityIssue](#connectivityissue)[] (ReadOnly): List of issues.
* **links**: [HopLink](#hoplink)[] (ReadOnly): List of hop links.
* **nextHopIds**: string[] (ReadOnly): List of next hop identifiers.
* **previousHopIds**: string[] (ReadOnly): List of previous hop identifiers.
* **previousLinks**: [HopLink](#hoplink)[] (ReadOnly): List of previous hop links.
* **resourceId**: string (ReadOnly): The ID of the resource corresponding to this hop.
* **type**: string (ReadOnly): The type of the hop.

## ConnectivityInformation
### Properties
* **avgLatencyInMs**: int (ReadOnly): Average latency in milliseconds.
* **connectionStatus**: 'Connected' | 'Degraded' | 'Disconnected' | 'Unknown' | string (ReadOnly): The connection status.
* **hops**: [ConnectivityHop](#connectivityhop)[] (ReadOnly): List of hops between the source and the destination.
* **maxLatencyInMs**: int (ReadOnly): Maximum latency in milliseconds.
* **minLatencyInMs**: int (ReadOnly): Minimum latency in milliseconds.
* **probesFailed**: int (ReadOnly): Number of failed probes.
* **probesSent**: int (ReadOnly): Total number of probes sent.

## ConnectivityIssue
### Properties
* **context**: [ConnectivityIssueContextItem](#connectivityissuecontextitem)[] (ReadOnly): Provides additional context on the issue.
* **origin**: 'Inbound' | 'Local' | 'Outbound' | string (ReadOnly): The origin of the issue.
* **severity**: 'Error' | 'Warning' | string (ReadOnly): The severity of the issue.
* **type**: 'AgentStopped' | 'DnsResolution' | 'GuestFirewall' | 'NetworkSecurityRule' | 'Platform' | 'PortThrottled' | 'SocketBind' | 'Unknown' | 'UserDefinedRoute' | string (ReadOnly): The type of issue.

## ConnectivityIssueContextItem
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ConnectivityParameters
### Properties
* **destination**: [ConnectivityDestination](#connectivitydestination) (Required): The destination of connection.
* **preferredIPVersion**: 'IPv4' | 'IPv6' | string: Preferred IP version of the connection.
* **protocol**: 'Http' | 'Https' | 'Icmp' | 'Tcp' | string: Network protocol.
* **protocolConfiguration**: [ProtocolConfiguration](#protocolconfiguration): Configuration of the protocol.
* **source**: [ConnectivitySource](#connectivitysource) (Required): The source of the connection.

## ConnectivitySource
### Properties
* **port**: int {minValue: 0, maxValue: 65535}: The source port from which a connectivity check will be performed.
* **resourceId**: string (Required): The ID of the resource from which a connectivity check will be initiated.

## Container
### Properties
* **id**: string: Resource ID.

## ContainerNetworkInterface
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: The name of the resource. This name can be used to access the resource.
* **properties**: [ContainerNetworkInterfacePropertiesFormat](#containernetworkinterfacepropertiesformat): Container network interface properties.
* **type**: string (ReadOnly): Sub Resource type.

## ContainerNetworkInterfaceConfiguration
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: The name of the resource. This name can be used to access the resource.
* **properties**: [ContainerNetworkInterfaceConfigurationPropertiesFormat](#containernetworkinterfaceconfigurationpropertiesformat): Container network interface configuration properties.
* **type**: string (ReadOnly): Sub Resource type.

## ContainerNetworkInterfaceConfigurationPropertiesFormat
### Properties
* **containerNetworkInterfaces**: [SubResource](#subresource)[]: A list of container network interfaces created from this container network interface configuration.
* **ipConfigurations**: [IPConfigurationProfile](#ipconfigurationprofile)[]: A list of ip configurations of the container network interface configuration.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the container network interface configuration resource.

## ContainerNetworkInterfaceIpConfiguration
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **name**: string: The name of the resource. This name can be used to access the resource.
* **properties**: [ContainerNetworkInterfaceIpConfigurationPropertiesFormat](#containernetworkinterfaceipconfigurationpropertiesformat): Properties of the container network interface IP configuration.
* **type**: string (ReadOnly): Sub Resource type.

## ContainerNetworkInterfaceIpConfigurationPropertiesFormat
### Properties
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the container network interface IP configuration resource.

## ContainerNetworkInterfacePropertiesFormat
### Properties
* **container**: [Container](#container): Reference to the container to which this container network interface is attached.
* **containerNetworkInterfaceConfiguration**: [ContainerNetworkInterfaceConfiguration](#containernetworkinterfaceconfiguration) (ReadOnly): Container network interface configuration from which this container network interface is created.
* **ipConfigurations**: [ContainerNetworkInterfaceIpConfiguration](#containernetworkinterfaceipconfiguration)[] (ReadOnly): Reference to the ip configuration on this container nic.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the container network interface resource.

## Criterion
### Properties
* **asPath**: string[]: List of AS paths which this criteria matches.
* **community**: string[]: List of BGP communities which this criteria matches.
* **matchCondition**: 'Contains' | 'Equals' | 'NotContains' | 'NotEquals' | 'Unknown' | string: Match condition to apply RouteMap rules.
* **routePrefix**: string[]: List of route prefixes which this criteria matches.

## CrossTenantScopes
### Properties
* **managementGroups**: string[] (ReadOnly): List of management groups.
* **subscriptions**: string[] (ReadOnly): List of subscriptions.
* **tenantId**: string (ReadOnly): Tenant ID.

## CustomDnsConfigPropertiesFormat
### Properties
* **fqdn**: string: Fqdn that resolves to private endpoint ip address.
* **ipAddresses**: string[]: A list of private ip addresses of the private endpoint.

## CustomIpPrefixPropertiesFormat
### Properties
* **asn**: string: The ASN for CIDR advertising. Should be an integer as string.
* **authorizationMessage**: string: Authorization message for WAN validation.
* **childCustomIpPrefixes**: [SubResource](#subresource)[] (ReadOnly): The list of all Children for IPv6 /48 CustomIpPrefix.
* **cidr**: string: The prefix range in CIDR notation. Should include the start address and the prefix length.
* **commissionedState**: 'Commissioned' | 'CommissionedNoInternetAdvertise' | 'Commissioning' | 'Decommissioning' | 'Deprovisioned' | 'Deprovisioning' | 'Provisioned' | 'Provisioning' | string: The commissioned state of the Custom IP Prefix.
* **customIpPrefixParent**: [SubResource](#subresource): The Parent CustomIpPrefix for IPv6 /64 CustomIpPrefix.
* **expressRouteAdvertise**: bool: Whether to do express route advertise.
* **failedReason**: string (ReadOnly): The reason why resource is in failed state.
* **geo**: 'AFRI' | 'APAC' | 'AQ' | 'EURO' | 'GLOBAL' | 'LATAM' | 'ME' | 'NAM' | 'OCEANIA' | string: The Geo for CIDR advertising. Should be an Geo code.
* **noInternetAdvertise**: bool: Whether to Advertise the range to Internet.
* **prefixType**: 'Child' | 'Parent' | 'Singular' | string: Type of custom IP prefix. Should be Singular, Parent, or Child.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the custom IP prefix resource.
* **publicIpPrefixes**: [SubResource](#subresource)[] (ReadOnly): The list of all referenced PublicIpPrefixes.
* **resourceGuid**: string (ReadOnly): The resource GUID property of the custom IP prefix resource.
* **signedMessage**: string: Signed message for WAN validation.

## DdosCustomPolicyPropertiesFormat
### Properties
* **detectionRules**: [DdosDetectionRule](#ddosdetectionrule)[]: The list of DDoS detection rules associated with the custom policy.
* **frontEndIpConfiguration**: [SubResource](#subresource)[]: The list of frontend IP configurations associated with the custom policy.
* **mitigationRules**: [DdosMitigationRule](#ddosmitigationrule)[]: The list of DDoS mitigation rules associated with the custom policy.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the DDoS custom policy resource.
* **publicIPAddresses**: [SubResource](#subresource)[] (ReadOnly): The list of public IP addresses associated with the custom policy. This list is read-only.
* **resourceGuid**: string (ReadOnly): The resource GUID property of the DDoS custom policy resource. It uniquely identifies the resource, even if the user changes its name or migrate the resource across subscriptions or resource groups.

## DdosDetectionRule
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: The name of the DDoS detection rule.
* **properties**: [DdosDetectionRulePropertiesFormat](#ddosdetectionrulepropertiesformat): Properties of the DDoS detection rule.
* **type**: string (ReadOnly): The resource type.

## DdosDetectionRulePropertiesFormat
### Properties
* **detectionMode**: 'TrafficThreshold' | string: The detection mode for the DDoS detection rule.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the DDoS detection rule.
* **trafficDetectionRule**: [TrafficDetectionRule](#trafficdetectionrule): The traffic detection rule details.

## DdosFrontendIpConfigurationSettings
### Properties
* **ddosCustomPolicy**: [SubResource](#subresource): The reference to the DDoS Custom Policy resource.

## DdosGeoMatch
### Properties
* **continent**: 'Africa' | 'Antarctica' | 'Asia' | 'Europe' | 'NorthAmerica' | 'Oceania' | 'SouthAmerica' | string: The continent to match. Country membership follows the service-defined mapping documented on DdosGeoMatch.
* **countryCode**: string {pattern: "^[A-Z]{2}$"}: The uppercase two-letter ISO 3166-1 alpha-2 code for the country or territory to match.

## DdosMitigationRule
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string (Required): The name of the DDoS mitigation rule.
* **properties**: [DdosMitigationRulePropertiesFormat](#ddosmitigationrulepropertiesformat) (Required): Properties of the DDoS mitigation rule.
* **type**: string (ReadOnly): The resource type.

## DdosMitigationRulePropertiesFormat
### Properties
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the DDoS mitigation rule.
* **sourcePolicyOverrides**: [DdosSourcePolicyOverride](#ddossourcepolicyoverride)[]: Source-specific actions that override the default mitigations. A rule supports at most one Deny override and one Permit override.
* **tcpDefaultMitigations**: [DdosTcpDefaultMitigations](#ddostcpdefaultmitigations): The default TCP mitigations. This property is valid only when trafficScope is Tcp.
* **trafficScope**: 'Tcp' | 'Udp' | string (Required): The traffic protocol to which the mitigation rule applies.
* **udpDefaultMitigations**: [DdosUdpDefaultMitigations](#ddosudpdefaultmitigations): The default UDP mitigations. This property is valid only when trafficScope is Udp.

## DdosProtectionPlanPropertiesFormat
### Properties
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the DDoS protection plan resource.
* **publicIPAddresses**: [SubResource](#subresource)[] (ReadOnly): The list of public IPs associated with the DDoS protection plan resource. This list is read-only.
* **resourceGuid**: string (ReadOnly): The resource GUID property of the DDoS protection plan resource. It uniquely identifies the resource, even if the user changes its name or migrate the resource across subscriptions or resource groups.
* **virtualNetworks**: [SubResource](#subresource)[] (ReadOnly): The list of virtual networks associated with the DDoS protection plan resource. This list is read-only.

## DdosSettings
### Properties
* **ddosCustomPolicy**: [SubResource](#subresource): The DDoS custom policy associated with the public IP.
* **ddosProtectionPlan**: [SubResource](#subresource): The DDoS protection plan associated with the public IP. Can only be set if ProtectionMode is Enabled
* **protectionMode**: 'Disabled' | 'Enabled' | 'VirtualNetworkInherited' | string: The DDoS protection mode of the public IP

## DdosSourceMatchConditions
### Properties
* **geoMatches**: [DdosGeoMatch](#ddosgeomatch)[]: The geographic matches. Entries are evaluated with OR semantics.
* **ipPrefixes**: string[]: The IPv4 or IPv6 CIDR prefixes in `<address>/<prefix-length>` format. Entries are evaluated with OR semantics.

## DdosSourcePolicyAction
### Properties
* **actionType**: 'Deny' | 'Permit' | string (Required): The source policy action type.

## DdosSourcePolicyOverride
### Properties
* **conditions**: [DdosSourceMatchConditions](#ddossourcematchconditions) (Required): The source conditions that select traffic for the action.
* **policyAction**: [DdosSourcePolicyAction](#ddossourcepolicyaction) (Required): The action to apply to matching traffic.

## DdosTcpDefaultMitigations
### Properties
* **perSourceConnectionRateLimiting**: [DdosTcpPerSourceConnectionRateLimitPolicy](#ddostcppersourceconnectionratelimitpolicy): The per-source rate limit for new TCP connection establishments.
* **perSourceRateLimiting**: [DdosTcpPerSourceRateLimitPolicy](#ddostcppersourceratelimitpolicy): The per-source TCP packet rate limit.

## DdosTcpPerSourceConnectionRateLimitPolicy
### Properties
* **connectionsPerSecond**: int (Required): The maximum number of new TCP connections established per second from a source IP.

## DdosTcpPerSourceRateLimitPolicy
### Properties
* **packetsPerSecond**: int (Required): The maximum number of TCP packets allowed per second from a source IP.

## DdosUdpDefaultMitigations
### Properties
* **perSourceRateLimiting**: [DdosUdpPerSourceRateLimitPolicy](#ddosudppersourceratelimitpolicy): The per-source UDP packet rate limit.

## DdosUdpPerSourceRateLimitPolicy
### Properties
* **packetsPerSecond**: int (Required): The maximum number of UDP packets allowed per second from a source IP.

## DefaultAdminPropertiesFormat
### Properties
* **access**: 'Allow' | 'AlwaysAllow' | 'Deny' | string (ReadOnly): Indicates the access allowed for this particular rule
* **description**: string (ReadOnly): A description for this rule. Restricted to 140 chars.
* **destinationPortRanges**: string[] (ReadOnly): The destination port ranges.
* **destinations**: [AddressPrefixItem](#addressprefixitem)[] (ReadOnly): The destination address prefixes. CIDR or destination IP ranges.
* **direction**: 'Inbound' | 'Outbound' | string (ReadOnly): Indicates if the traffic matched against the rule in inbound or outbound.
* **flag**: string: Default rule flag.
* **priority**: int (ReadOnly): The priority of the rule. The value can be between 1 and 4096. The priority number must be unique for each rule in the collection. The lower the priority number, the higher the priority of the rule.
* **protocol**: 'Ah' | 'Any' | 'Esp' | 'Icmp' | 'Tcp' | 'Udp' | string (ReadOnly): Network protocol this rule applies to.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the resource.
* **resourceGuid**: string (ReadOnly): Unique identifier for this resource.
* **sourcePortRanges**: string[] (ReadOnly): The source port ranges.
* **sources**: [AddressPrefixItem](#addressprefixitem)[] (ReadOnly): The CIDR or source IP ranges.

## DefaultRuleSetPropertyFormat
### Properties
* **displayName**: string: Human-readable display name for the managed rule set version (e.g., 'Default Ruleset 2.2 (Latest, Recommended)').
* **ruleSetType**: string: The type of the web application firewall rule set.
* **ruleSetVersion**: string: The version of the web application firewall rule set type.

## Delegation
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: The name of the resource that is unique within a subnet. This name can be used to access the resource.
* **properties**: [ServiceDelegationPropertiesFormat](#servicedelegationpropertiesformat): Properties of the subnet.
* **type**: string: Resource type.

## DelegationProperties
### Properties
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): Provisioning states of a resource.
* **serviceName**: string: The service name to which the NVA is delegated.

## DeviceProperties
### Properties
* **deviceModel**: string: Model of the device.
* **deviceVendor**: string: Name of the device Vendor.
* **linkSpeedInMbps**: int: Link speed.

## DhcpOptions
### Properties
* **dnsServers**: string[]: The list of DNS servers IP addresses.

## DiagnosticOperationResult
### Properties
* **diagnosticOperation**: 'ConnectivityCheck' | 'ExpressRouteDiagnostic' | 'NSG' | 'NextHop' | 'PortScan' | string (Required): The diagnostic operation that was run.
* **error**: string: Error encountered while running the diagnostic operation, if any.
* **result**: string: The result of the diagnostic operation, serialized as a JSON string.

The payload shape varies by `diagnosticOperation`. For example, a
`ConnectivityCheck` operation returns a JSON object such as
`{ "ConnectivityStatus": "Reachable" }`. Consumers should parse this
string as JSON according to the corresponding diagnostic operation.

## DiagnosticOperationsSettings
### Properties
* **connectivityCheckSettings**: [ConnectivityCheckSettings](#connectivitychecksettings): Settings for the ConnectivityCheck diagnostic operation.
* **expressRouteDiagnosticsSettings**: [ExpressRouteDiagnosticsSettings](#expressroutediagnosticssettings): Settings for the ExpressRouteDiagnostic diagnostic operation.

## DictionaryOfpathsKashtsSubscriptionsSubscriptionidResourcegroupsResourcegroupnameProvidersMicrosoftNetworkVirtualhubsHubnameBgpconnectionsConnectionnameLearnedroutesPostResponses200ContentApplicationJsonSchemaAdditionalproperties
### Properties
### Additional Properties
* **Additional Properties Type**: [PeerRoute](#peerroute)[]

## DictionaryOfpathsRcfkxgSubscriptionsSubscriptionidResourcegroupsResourcegroupnameProvidersMicrosoftNetworkVirtualhubsHubnameBgpconnectionsConnectionnameAdvertisedroutesPostResponses200ContentApplicationJsonSchemaAdditionalproperties
### Properties
### Additional Properties
* **Additional Properties Type**: [PeerRoute](#peerroute)[]

## DisassociateCloudServicePublicIpRequest
### Properties
* **publicIpArmId**: string (Required): ARM ID of the Standalone Public IP to associate. This is of the form : /subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Network/publicIPAddresses/{publicIpAddressName}

## DnsSettings
### Properties
* **enableProxy**: bool: Enable DNS Proxy on Firewalls attached to the Firewall Policy.
* **requireProxyForNetworkRules**: bool: FQDNs in Network Rules are supported when set to true.
* **servers**: string[]: List of Custom DNS Servers.

## DscpConfigurationPropertiesFormat
### Properties
* **associatedNetworkInterfaces**: [NetworkInterface](#networkinterface)[] (ReadOnly): Associated Network Interfaces to the DSCP Configuration.
* **destinationIpRanges**: [QosIpRange](#qosiprange)[]: Destination IP ranges.
* **destinationPortRanges**: [QosPortRange](#qosportrange)[]: Destination port ranges.
* **markings**: int[]: List of markings to be used in the configuration.
* **protocol**: 'Ah' | 'All' | 'DoNotUse' | 'Esp' | 'Gre' | 'Icmp' | 'Tcp' | 'Udp' | 'Vxlan' | string: RNM supported protocol types.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the DSCP Configuration resource.
* **qosCollectionId**: string (ReadOnly): Qos Collection ID generated by RNM.
* **qosDefinitionCollection**: [QosDefinition](#qosdefinition)[]: QoS object definitions
* **resourceGuid**: string (ReadOnly): The resource GUID property of the DSCP Configuration resource.
* **sourceIpRanges**: [QosIpRange](#qosiprange)[]: Source IP ranges.
* **sourcePortRanges**: [QosPortRange](#qosportrange)[]: Sources port ranges.

## EffectiveBaseSecurityAdminRule
* **Discriminator**: kind

### Base Properties
* **configurationDescription**: string: A description of the security admin configuration.
* **id**: string: Resource ID.
* **ruleCollectionAppliesToGroups**: [NetworkManagerSecurityGroupItem](#networkmanagersecuritygroupitem)[]: Groups for rule collection
* **ruleCollectionDescription**: string: A description of the rule collection.
* **ruleGroups**: [ConfigurationGroup](#configurationgroup)[]: Effective configuration groups.

### EffectiveSecurityAdminRule
#### Properties
* **kind**: 'Custom' (Required): Whether the rule is custom or default.
* **properties**: [AdminPropertiesFormat](#adminpropertiesformat): Indicates the properties of the security admin rule

### EffectiveDefaultSecurityAdminRule
#### Properties
* **kind**: 'Default' (Required): Whether the rule is custom or default.
* **properties**: [DefaultAdminPropertiesFormat](#defaultadminpropertiesformat): Indicates the properties of the default security admin rule


## EffectiveConnectivityConfiguration
### Properties
* **configurationGroups**: [ConfigurationGroup](#configurationgroup)[]: Effective configuration groups.
* **id**: string: Connectivity configuration ID.
* **properties**: [ConnectivityConfigurationProperties](#connectivityconfigurationproperties): Properties of a network manager connectivity configuration

## EffectiveNetworkSecurityGroup
### Properties
* **association**: [EffectiveNetworkSecurityGroupAssociation](#effectivenetworksecuritygroupassociation): Associated resources.
* **effectiveSecurityRules**: [EffectiveNetworkSecurityRule](#effectivenetworksecurityrule)[]: A collection of effective security rules.
* **networkSecurityGroup**: [SubResource](#subresource): The ID of network security group that is applied.
* **tagMap**: [EffectiveNetworkSecurityGroupTagMap](#effectivenetworksecuritygrouptagmap): Mapping of tags to list of IP Addresses included within the tag.

## EffectiveNetworkSecurityGroupAssociation
### Properties
* **networkInterface**: [SubResource](#subresource): The ID of the network interface if assigned.
* **networkManager**: [SubResource](#subresource): The ID of the Azure network manager if assigned.
* **subnet**: [SubResource](#subresource): The ID of the subnet if assigned.

## EffectiveNetworkSecurityGroupListResult
### Properties
* **nextLink**: string (ReadOnly): The link to the next page of items
* **value**: [EffectiveNetworkSecurityGroup](#effectivenetworksecuritygroup)[] (Required): The EffectiveNetworkSecurityGroup items on this page

## EffectiveNetworkSecurityGroupTagMap
### Properties
### Additional Properties
* **Additional Properties Type**: string[]

## EffectiveNetworkSecurityRule
### Properties
* **access**: 'Allow' | 'Deny' | string: Whether network traffic is allowed or denied.
* **destinationAddressPrefix**: string: The destination address prefix.
* **destinationAddressPrefixes**: string[]: The destination address prefixes. Expected values include CIDR IP ranges, Default Tags (VirtualNetwork, AzureLoadBalancer, Internet), System Tags, and the asterisk (*).
* **destinationPortRange**: string: The destination port or range.
* **destinationPortRanges**: string[]: The destination port ranges. Expected values include a single integer between 0 and 65535, a range using '-' as separator (e.g. 100-400), or an asterisk (*).
* **direction**: 'Inbound' | 'Outbound' | string: The direction of the rule.
* **expandedDestinationAddressPrefix**: string[]: Expanded destination address prefix.
* **expandedSourceAddressPrefix**: string[]: The expanded source address prefix.
* **name**: string: The name of the security rule specified by the user (if created by the user).
* **priority**: int: The priority of the rule.
* **protocol**: 'All' | 'Tcp' | 'Udp' | string: The network protocol this rule applies to.
* **sourceAddressPrefix**: string: The source address prefix.
* **sourceAddressPrefixes**: string[]: The source address prefixes. Expected values include CIDR IP ranges, Default Tags (VirtualNetwork, AzureLoadBalancer, Internet), System Tags, and the asterisk (*).
* **sourcePortRange**: string: The source port or range.
* **sourcePortRanges**: string[]: The source port ranges. Expected values include a single integer between 0 and 65535, a range using '-' as separator (e.g. 100-400), or an asterisk (*).

## EffectiveRoute
### Properties
* **addressPrefix**: string[]: The address prefixes of the effective routes in CIDR notation.
* **disableBgpRoutePropagation**: bool: If true, on-premises routes are not propagated to the network interfaces in the subnet.
* **name**: string: The name of the user defined route. This is optional.
* **nextHopIpAddress**: string[]: The IP address of the next hop of the effective route.
* **nextHopType**: 'Internet' | 'None' | 'VirtualAppliance' | 'VirtualApplianceEcmp' | 'VirtualNetworkGateway' | 'VnetLocal' | string: The type of Azure hop the packet should be sent to.
* **source**: 'Default' | 'Unknown' | 'User' | 'VirtualNetworkGateway' | string: Who created the route.
* **state**: 'Active' | 'Invalid' | string: The value of effective route.

## EffectiveRouteListResult
### Properties
* **nextLink**: string (ReadOnly): The link to the next page of items
* **value**: [EffectiveRoute](#effectiveroute)[] (Required): The EffectiveRoute items on this page

## EffectiveRouteMapRoute
### Properties
* **asPath**: string: The ASPath of this route.
* **bgpCommunities**: string: BGP communities of the route.
* **prefix**: string: The address prefix of the route.

## EffectiveRouteMapRouteList
### Properties
* **value**: [EffectiveRouteMapRoute](#effectiveroutemaproute)[]: The list of Effective RouteMap Routes configured on the connection resource.

## EffectiveRoutesParameters
### Properties
* **resourceId**: string: The resource whose effective routes are being requested.
* **virtualWanResourceType**: string: The type of the specified resource like RouteTable, ExpressRouteConnection, HubVirtualNetworkConnection, VpnConnection and P2SConnection.

## EvaluatedNetworkSecurityGroup
### Properties
* **appliedTo**: string: Resource ID of nic or subnet to which network security group is applied.
* **matchedRule**: [MatchedRule](#matchedrule): Matched network security rule.
* **networkSecurityGroupId**: string: Network security group ID.
* **rulesEvaluationResult**: [NetworkSecurityRulesEvaluationResult](#networksecurityrulesevaluationresult)[] (ReadOnly): List of network security rules evaluation results.

## ExceptionEntry
### Properties
* **exceptionManagedRuleSets**: [ExclusionManagedRuleSet](#exclusionmanagedruleset)[]: The managed rule sets that are associated with the exception.
* **matchVariable**: 'RemoteAddr' | 'RequestHeader' | 'RequestURI' | string (Required): The variable on which we evaluate the exception condition
* **selector**: string: When the matchVariable points to a key-value pair (e.g, RequestHeader), this identifies the key.
* **selectorMatchOperator**: 'Contains' | 'EndsWith' | 'Equals' | 'StartsWith' | string: When the matchVariable points to a key-value pair (e.g, RequestHeader), this operates on the selector
* **valueMatchOperator**: 'Contains' | 'EndsWith' | 'Equals' | 'IPMatch' | 'StartsWith' | string (Required): Operates on the allowed values for the matchVariable
* **values**: string[]: Allowed values for the matchVariable

## ExclusionManagedRule
### Properties
* **ruleId**: string (Required): Identifier for the managed rule.

## ExclusionManagedRuleGroup
### Properties
* **ruleGroupName**: string (Required): The managed rule group for exclusion.
* **rules**: [ExclusionManagedRule](#exclusionmanagedrule)[]: List of rules that will be excluded. If none specified, all rules in the group will be excluded.

## ExclusionManagedRuleSet
### Properties
* **ruleGroups**: [ExclusionManagedRuleGroup](#exclusionmanagedrulegroup)[]: Defines the rule groups to apply to the rule set.
* **ruleSetType**: string (Required): Defines the rule set type to use.
* **ruleSetVersion**: string (Required): Defines the version of the rule set to use.

## ExplicitProxy
### Properties
* **enableExplicitProxy**: bool: When set to true, explicit proxy mode is enabled.
* **enablePacFile**: bool: When set to true, pac file port and url needs to be provided.
* **httpPort**: int {minValue: 0, maxValue: 64000}: Port number for explicit proxy http protocol, cannot be greater than 64000.
* **httpsPort**: int {minValue: 0, maxValue: 64000}: Port number for explicit proxy https protocol, cannot be greater than 64000.
* **pacFile**: string: SAS URL for PAC file.
* **pacFilePort**: int {minValue: 0, maxValue: 64000}: Port number for firewall to serve PAC file.

## ExpressRouteAuthorizationKey
### Properties
* **authorizationKey**: string {sensitive}: The authorization key used to establish connection between resources in different subscriptions.

## ExpressRouteCircuitAuthorization
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: Name of the resource.
* **properties**: [AuthorizationPropertiesFormat](#authorizationpropertiesformat): Properties of the express route circuit authorization.
* **type**: string (ReadOnly): Resource type.

## ExpressRouteCircuitConnection
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: Name of the resource.
* **properties**: [ExpressRouteCircuitConnectionPropertiesFormat](#expressroutecircuitconnectionpropertiesformat): Properties of the express route circuit connection.
* **type**: string (ReadOnly): Resource type.

## ExpressRouteCircuitConnectionPropertiesFormat
### Properties
* **addressPrefix**: string: /29 IP address space to carve out Customer addresses for tunnels.
* **authorizationKey**: string: The authorization key.
* **circuitConnectionStatus**: 'Connected' | 'Connecting' | 'Disconnected' | string (ReadOnly): Express Route Circuit connection state.
* **expressRouteCircuitPeering**: [SubResource](#subresource): Reference to Express Route Circuit Private Peering Resource of the circuit initiating connection.
* **ipv6CircuitConnectionConfig**: [Ipv6CircuitConnectionConfig](#ipv6circuitconnectionconfig): IPv6 Address PrefixProperties of the express route circuit connection.
* **peerExpressRouteCircuitPeering**: [SubResource](#subresource): Reference to Express Route Circuit Private Peering Resource of the peered circuit.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the express route circuit connection resource.

## ExpressRouteCircuitPeering
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: Name of the resource.
* **properties**: [ExpressRouteCircuitPeeringPropertiesFormat](#expressroutecircuitpeeringpropertiesformat): Properties of the express route circuit peering.
* **type**: string (ReadOnly): Resource type.

## ExpressRouteCircuitPeeringConfig
### Properties
* **advertisedCommunities**: string[]: The communities of bgp peering. Specified for microsoft peering.
* **advertisedPublicPrefixes**: string[]: The reference to AdvertisedPublicPrefixes.
* **advertisedPublicPrefixesState**: 'Configured' | 'Configuring' | 'NotConfigured' | 'ValidationNeeded' | string (ReadOnly): The advertised public prefix state of the Peering resource.
* **advertisedPublicPrefixInfo**: [AdvertisedPublicPrefixProperties](#advertisedpublicprefixproperties)[]: List of Prefix information required to perform validation.
* **customerASN**: int: The CustomerASN of the peering.
* **legacyMode**: int: The legacy mode of the peering.
* **routingRegistryName**: string: The RoutingRegistryName of the configuration.

## ExpressRouteCircuitPeeringId
### Properties
* **id**: string: The ID of the ExpressRoute circuit peering.

## ExpressRouteCircuitPeeringPropertiesFormat
### Properties
* **azureASN**: int: The Azure ASN.
* **connections**: [ExpressRouteCircuitConnection](#expressroutecircuitconnection)[]: The list of circuit connections associated with Azure Private Peering for this circuit.
* **expressRouteConnection**: [ExpressRouteConnectionId](#expressrouteconnectionid): The ExpressRoute connection.
* **gatewayManagerEtag**: string: The GatewayManager Etag.
* **ipv6PeeringConfig**: [Ipv6ExpressRouteCircuitPeeringConfig](#ipv6expressroutecircuitpeeringconfig): The IPv6 peering configuration.
* **lastModifiedBy**: string (ReadOnly): Who was the last to modify the peering.
* **microsoftPeeringConfig**: [ExpressRouteCircuitPeeringConfig](#expressroutecircuitpeeringconfig): The Microsoft peering configuration.
* **peerASN**: int {minValue: 1, maxValue: 4294967295}: The peer ASN.
* **peeredConnections**: [PeerExpressRouteCircuitConnection](#peerexpressroutecircuitconnection)[] (ReadOnly): The list of peered circuit connections associated with Azure Private Peering for this circuit.
* **peeringType**: 'AzurePrivatePeering' | 'AzurePublicPeering' | 'MicrosoftPeering' | string: The peering type.
* **primaryAzurePort**: string: The primary port.
* **primaryPeerAddressPrefix**: string: The primary address prefix.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the express route circuit peering resource.
* **routeFilter**: [SubResource](#subresource): The reference to the RouteFilter resource.
* **secondaryAzurePort**: string: The secondary port.
* **secondaryPeerAddressPrefix**: string: The secondary address prefix.
* **sharedKey**: string: The shared key.
* **state**: 'Disabled' | 'Enabled' | string: The peering state.
* **stats**: [ExpressRouteCircuitStats](#expressroutecircuitstats): The peering stats of express route circuit.
* **vlanId**: int: The VLAN ID.

## ExpressRouteCircuitPropertiesFormat
### Properties
* **activationKey**: string: Activation Key from partner cloud provider.
* **allowClassicOperations**: bool: Allow classic operations.
* **authorizationKey**: string: The authorizationKey.
* **authorizations**: [ExpressRouteCircuitAuthorization](#expressroutecircuitauthorization)[]: The list of authorizations.
* **authorizationStatus**: string (ReadOnly): The authorization status of the Circuit.
* **bandwidthInGbps**: int: The bandwidth of the circuit when the circuit is provisioned on an ExpressRoutePort resource.
* **circuitProvisioningState**: string: The CircuitProvisioningState state of the resource.
* **enableDirectPortRateLimit**: bool: Flag denoting rate-limiting status of the ExpressRoute direct-port circuit.
* **expressRouteLag**: [SubResource](#subresource): The reference to the ExpressRouteLag resource when the circuit is provisioned on an ExpressRouteLag resource.
* **expressRoutePort**: [SubResource](#subresource): The reference to the ExpressRoutePort resource when the circuit is provisioned on an ExpressRoutePort resource.
* **gatewayManagerEtag**: string: The GatewayManager Etag.
* **globalReachEnabled**: bool: Flag denoting global reach status.
* **partnerAccountId**: string: Account ID of customer account on partner cloud provider.
* **peerings**: [ExpressRouteCircuitPeering](#expressroutecircuitpeering)[]: The list of peerings.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the express route circuit resource.
* **resiliencyLevel**: 'High' | 'Maximum' | 'Standard' | string (ReadOnly): The resiliency level of the ExpressRoute circuit.
* **serviceKey**: string: The ServiceKey.
* **serviceProviderNotes**: string: The ServiceProviderNotes.
* **serviceProviderProperties**: [ExpressRouteCircuitServiceProviderProperties](#expressroutecircuitserviceproviderproperties): The ServiceProviderProperties.
* **serviceProviderProvisioningState**: 'DeProvisioned' | 'Deprovisioning' | 'NotProvisioned' | 'Provisioned' | 'Provisioning' | string: The ServiceProviderProvisioningState state of the resource.
* **stag**: int (ReadOnly): The identifier of the circuit traffic. Outer tag for QinQ encapsulation.

## ExpressRouteCircuitReference
### Properties
* **id**: string: Corresponding Express Route Circuit Id.

## ExpressRouteCircuitServiceProviderProperties
### Properties
* **bandwidthInMbps**: int: The BandwidthInMbps.
* **peeringLocation**: string: The peering location.
* **serviceProviderName**: string: The serviceProviderName.

## ExpressRouteCircuitSku
### Properties
* **family**: 'MeteredData' | 'UnlimitedData' | string: The family of the SKU.
* **name**: string: The name of the SKU.
* **tier**: 'Basic' | 'Local' | 'MultiCloud' | 'Premium' | 'Standard' | string: The tier of the SKU.

## ExpressRouteCircuitStats
### Properties
* **primarybytesIn**: int: The Primary BytesIn of the peering.
* **primarybytesOut**: int: The primary BytesOut of the peering.
* **secondarybytesIn**: int: The secondary BytesIn of the peering.
* **secondarybytesOut**: int: The secondary BytesOut of the peering.

## ExpressRouteConnection
### Properties
* **id**: string: Resource ID.
* **name**: string (Required): The name of the resource.
* **properties**: [ExpressRouteConnectionProperties](#expressrouteconnectionproperties): Properties of the express route connection.

## ExpressRouteConnectionId
### Properties
* **id**: string (ReadOnly): The ID of the ExpressRouteConnection.

## ExpressRouteConnectionProperties
### Properties
* **authorizationKey**: string: Authorization key to establish the connection.
* **enableInternetSecurity**: bool: Enable internet security.
* **enablePrivateLinkFastPath**: bool: Bypass the ExpressRoute gateway when accessing private-links. ExpressRoute FastPath (expressRouteGatewayBypass) must be enabled.
* **expressRouteCircuitPeering**: [ExpressRouteCircuitPeeringId](#expressroutecircuitpeeringid) (Required): The ExpressRoute circuit peering.
* **expressRouteGatewayBypass**: bool: Enable FastPath to vWan Firewall hub.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the express route connection resource.
* **routingConfiguration**: [RoutingConfiguration](#routingconfiguration): The Routing Configuration indicating the associated and propagated route tables on this connection.
* **routingWeight**: int: The routing weight associated to the connection.

## ExpressRouteCrossConnectionPeering
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: The name of the resource that is unique within a resource group. This name can be used to access the resource.
* **properties**: [ExpressRouteCrossConnectionPeeringProperties](#expressroutecrossconnectionpeeringproperties): Properties of the express route cross connection peering.

## ExpressRouteCrossConnectionPeeringProperties
### Properties
* **azureASN**: int (ReadOnly): The Azure ASN.
* **gatewayManagerEtag**: string: The GatewayManager Etag.
* **ipv6PeeringConfig**: [Ipv6ExpressRouteCircuitPeeringConfig](#ipv6expressroutecircuitpeeringconfig): The IPv6 peering configuration.
* **lastModifiedBy**: string (ReadOnly): Who was the last to modify the peering.
* **microsoftPeeringConfig**: [ExpressRouteCircuitPeeringConfig](#expressroutecircuitpeeringconfig): The Microsoft peering configuration.
* **peerASN**: int {minValue: 1, maxValue: 4294967295}: The peer ASN.
* **peeringType**: 'AzurePrivatePeering' | 'AzurePublicPeering' | 'MicrosoftPeering' | string: The peering type.
* **primaryAzurePort**: string (ReadOnly): The primary port.
* **primaryPeerAddressPrefix**: string: The primary address prefix.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the express route cross connection peering resource.
* **secondaryAzurePort**: string (ReadOnly): The secondary port.
* **secondaryPeerAddressPrefix**: string: The secondary address prefix.
* **sharedKey**: string: The shared key.
* **state**: 'Disabled' | 'Enabled' | string: The peering state.
* **vlanId**: int: The VLAN ID.

## ExpressRouteCrossConnectionProperties
### Properties
* **bandwidthInMbps**: int (ReadOnly): The circuit bandwidth In Mbps.
* **expressRouteCircuit**: [ExpressRouteCircuitReference](#expressroutecircuitreference): The ExpressRouteCircuit.
* **peeringLocation**: string (ReadOnly): The peering location of the ExpressRoute circuit.
* **peerings**: [ExpressRouteCrossConnectionPeering](#expressroutecrossconnectionpeering)[]: The list of peerings.
* **primaryAzurePort**: string (ReadOnly): The name of the primary port.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the express route cross connection resource.
* **secondaryAzurePort**: string (ReadOnly): The name of the secondary port.
* **serviceProviderNotes**: string: Additional read only notes set by the connectivity provider.
* **serviceProviderProvisioningState**: 'DeProvisioned' | 'Deprovisioning' | 'NotProvisioned' | 'Provisioned' | 'Provisioning' | string: The provisioning state of the circuit in the connectivity provider system.
* **sTag**: int (ReadOnly): The identifier of the circuit traffic.

## ExpressRouteDiagnosticsSettings
### Properties
* **bandwidth**: int: Bandwidth (in Mbps) to use for the Express Route diagnostic.
* **erCircuitResourceId**: string: Resource ID of the Express Route circuit.

## ExpressRouteFailoverCircuitResourceDetails
### Properties
* **connectionName**: string: Connection name associated with the circuit
* **name**: string: Circuit Name
* **nrpResourceUri**: string: NRP Resource URI of the circuit

## ExpressRouteFailoverConnectionResourceDetails
### Properties
* **lastUpdatedTime**: string: Time when the connection was last updated
* **name**: string: Connection Name
* **nrpResourceUri**: string: NRP Resource URI of the connection
* **status**: 'Connected' | 'Disconnected' | string: The current status of the connection

## ExpressRouteFailoverStopApiParameters
### Properties
* **details**: [FailoverConnectionDetails](#failoverconnectiondetails)[]: List of all the failover connections for this peering location
* **peeringLocation**: string: Peering location of the test
* **wasSimulationSuccessful**: bool: Whether the failover simulation was successful or not

## ExpressRouteFailoverTestDetails
### Properties
* **circuits**: [ExpressRouteFailoverCircuitResourceDetails](#expressroutefailovercircuitresourcedetails)[]: All circuits in the peering location
* **connections**: [ExpressRouteFailoverConnectionResourceDetails](#expressroutefailoverconnectionresourcedetails)[]: All connections to the circuits in the peering location
* **endTime**: string: Time when the test was completed
* **issues**: string[]: A list of all issues with the test
* **peeringLocation**: string: Peering location of the test
* **startTime**: string: Time when the test was started
* **status**: 'Completed' | 'Expired' | 'Invalid' | 'NotStarted' | 'Running' | 'StartFailed' | 'Starting' | 'StopFailed' | 'Stopping' | string: The current status of the test
* **testGuid**: string: The unique GUID associated with the test
* **testType**: 'All' | 'MultiSiteFailover' | 'SingleSiteFailover' | string: The type of failover test

## ExpressRouteGatewayProperties
### Properties
* **allowNonVirtualWanTraffic**: bool: Configures this gateway to accept traffic from non Virtual WAN networks.
* **autoScaleConfiguration**: [ExpressRouteGatewayPropertiesAutoScaleConfiguration](#expressroutegatewaypropertiesautoscaleconfiguration): Configuration for auto scaling.
* **expressRouteConnections**: [ExpressRouteConnection](#expressrouteconnection)[]: List of ExpressRoute connections to the ExpressRoute gateway.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the express route gateway resource.
* **virtualHub**: [VirtualHubId](#virtualhubid) (Required): The Virtual Hub where the ExpressRoute gateway is or will be deployed.

## ExpressRouteGatewayPropertiesAutoScaleConfiguration
### Properties
* **bounds**: [ExpressRouteGatewayPropertiesAutoScaleConfigurationBounds](#expressroutegatewaypropertiesautoscaleconfigurationbounds): Minimum and maximum number of scale units to deploy.

## ExpressRouteGatewayPropertiesAutoScaleConfigurationBounds
### Properties
* **max**: int: Maximum number of scale units deployed for ExpressRoute gateway.
* **min**: int: Minimum number of scale units deployed for ExpressRoute gateway.

## ExpressRouteLagAuthorization
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string (ReadOnly): Resource ID.
* **name**: string (ReadOnly): Resource name.
* **properties**: [ExpressRouteLagAuthorizationPropertiesFormat](#expressroutelagauthorizationpropertiesformat): ExpressRouteLag authorization properties.
* **type**: string (ReadOnly): Resource type.

## ExpressRouteLagAuthorizationPropertiesFormat
### Properties
* **authorizationUseStatus**: 'Available' | 'InUse' | string (ReadOnly): The authorization use status.
* **circuitResourceUri**: string (ReadOnly): The reference to the ExpressRoute circuit resource using the authorization.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the authorization resource.

## ExpressRouteLagLink
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string (Required, ReadOnly): Name of child link resource that is unique among child link resources of the parent.
* **properties**: [ExpressRouteLagLinkPropertiesFormat](#expressroutelaglinkpropertiesformat): ExpressRouteLagLink properties.
* **type**: string (Required, ReadOnly): The type of the resource.

## ExpressRouteLagLinkPropertiesFormat
### Properties
* **adminState**: 'Disabled' | 'Enabled' | string: Administrative state of the link.
* **interfaceName**: string (ReadOnly): Name of Azure router interface.
* **macSecConfig**: [ExpressRouteLinkMacSecConfig](#expressroutelinkmacsecconfig): MacSec configuration.
* **members**: [ExpressRouteLagMember](#expressroutelagmember)[]: The set of members of the ExpressRouteLagLink resource.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the express route LAG link resource.
* **routerName**: string (ReadOnly): Name of Azure router associated with link.

## ExpressRouteLagMember
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string (Required, ReadOnly): Name of child member resource that is unique among child member resources of the parent.
* **properties**: [ExpressRouteLagMemberPropertiesFormat](#expressroutelagmemberpropertiesformat): ExpressRouteLagMember properties.
* **type**: string (Required, ReadOnly): The type of the resource.

## ExpressRouteLagMemberPropertiesFormat
### Properties
* **adminState**: 'Disabled' | 'Enabled' | string: Administrative state of the member port.
* **coloLocation**: string (ReadOnly): Cololocation for ExpressRoute member.
* **connectorType**: 'LC' | 'SC' | string (ReadOnly): Physical fiber port type.
* **interfaceName**: string (ReadOnly): Name of Azure router interface.
* **patchPanelId**: string (ReadOnly): Mapping between physical port to patch panel port.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the express route LAG member resource.
* **rackId**: string (ReadOnly): Mapping of physical patch panel to rack.

## ExpressRouteLagPropertiesFormat
### Properties
* **allocationDate**: string (ReadOnly): The date and time when the ExpressRouteLag was allocated.
* **authorizations**: [ExpressRouteLagAuthorization](#expressroutelagauthorization)[]: The set of authorizations of the ExpressRouteLag resource.
* **bandwidthInGbps**: int: Bandwidth of procured LAG in Gbps.
* **billingType**: 'MeteredData' | 'UnlimitedData' | string: The billing type of the ExpressRouteLag resource.
* **circuits**: [SubResource](#subresource)[] (ReadOnly): Reference the ExpressRoute circuit(s) that are provisioned on this ExpressRouteLag resource.
* **encapsulation**: 'Dot1Q' | 'QinQ' | string: Encapsulation method on LAG.
* **etherType**: string (ReadOnly): Ether type of the LAG.
* **lacpTimer**: 'Fast' | 'Slow' | string: LACP timer configuration.
* **links**: [ExpressRouteLagLink](#expressroutelaglink)[]: The set of links of the ExpressRouteLag resource.
* **minimumActivePortsRequired**: int {minValue: 1}: Minimum number of active ports required for LAG.
* **mtu**: string (ReadOnly): Maximum transmission unit of the LAG.
* **numberOfPorts**: int {minValue: 1}: Number of ports in the LAG.
* **peeringLocation**: string: The name of the peering location that the ExpressRouteLag is mapped to physically.
* **provisionedBandwidthInGbps**: int (ReadOnly): Aggregate Gbps of associated circuit bandwidths.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the express route LAG resource.
* **resourceGuid**: string (ReadOnly): The resource GUID property of the express route LAG resource.

## ExpressRouteLink
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: Name of child port resource that is unique among child port resources of the parent.
* **properties**: [ExpressRouteLinkPropertiesFormat](#expressroutelinkpropertiesformat): ExpressRouteLink properties.

## ExpressRouteLinkFailoverAllTestsDetails
### Properties
* **bgpStatus**: [ExpressRouteLinkFailoverTestBgpStatus](#expressroutelinkfailovertestbgpstatus)[]: The BGP status details.
* **circuitTestCategory**: 'ASPathPrepend' | 'BgpDisconnect' | string: The maintenance test category.
* **endTime**: string: Time when the test was completed.
* **issues**: string[]: A list of all issues with the test.
* **linkType**: 'Primary' | 'Secondary' | string: The link type.
* **startTime**: string: Time when the test was started.
* **status**: 'Completed' | 'Expired' | 'Invalid' | 'NotStarted' | 'Running' | 'StartFailed' | 'Starting' | 'StopFailed' | 'Stopping' | string: The current status of the test.
* **testGuid**: string: The unique GUID associated with the test.
* **testType**: 'All' | 'MultiSiteFailover' | 'SingleSiteFailover' | string: The type of failover test.
* **wasSimulationSuccessful**: bool: Whether the failover simulation was successful or not.

## ExpressRouteLinkFailoverStopApiParameters
### Properties
* **circuitTestCategory**: string: The category of the circuit test.
* **isVerified**: bool: Whether the link is verified.
* **linkType**: string: The type of the link.
* **wasSimulationSuccessful**: bool: Whether the simulation was successful.

## ExpressRouteLinkFailoverTestBgpStatus
### Properties
* **checkTimeUtc**: string: The check time in UTC.
* **link**: 'Primary' | 'Secondary' | string: The link type.
* **status**: 'Connected' | 'Disconnected' | 'Undefined' | string: The BGP status.
* **type**: 'IPv4' | 'IPv6' | string: The address family type.

## ExpressRouteLinkMacSecConfig
### Properties
* **cakSecretIdentifier**: string: Keyvault Secret Identifier URL containing Mac security CAK key.
* **cipher**: 'GcmAes128' | 'GcmAes256' | 'GcmAesXpn128' | 'GcmAesXpn256' | string: Mac security cipher.
* **cknSecretIdentifier**: string: Keyvault Secret Identifier URL containing Mac security CKN key.
* **sciState**: 'Disabled' | 'Enabled' | string: Sci mode enabled/disabled.

## ExpressRouteLinkPropertiesFormat
### Properties
* **adminState**: 'Disabled' | 'Enabled' | string: Administrative state of the physical port.
* **coloLocation**: string (ReadOnly): Cololocation for ExpressRoute Hybrid Direct.
* **connectorType**: 'LC' | 'SC' | string (ReadOnly): Physical fiber port type.
* **interfaceName**: string (ReadOnly): Name of Azure router interface.
* **macSecConfig**: [ExpressRouteLinkMacSecConfig](#expressroutelinkmacsecconfig): MacSec configuration.
* **patchPanelId**: string (ReadOnly): Mapping between physical port to patch panel port.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the express route link resource.
* **rackId**: string (ReadOnly): Mapping of physical patch panel to rack.
* **routerName**: string (ReadOnly): Name of Azure router associated with physical port.

## ExpressRoutePortAuthorizationPropertiesFormat
### Properties
* **authorizationKey**: string (ReadOnly): The authorization key.
* **authorizationUseStatus**: 'Available' | 'InUse' | string (ReadOnly): The authorization use status.
* **circuitResourceUri**: string (ReadOnly): The reference to the ExpressRoute circuit resource using the authorization.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the authorization resource.

## ExpressRoutePortPropertiesFormat
### Properties
* **allocationDate**: string (ReadOnly): Date of the physical port allocation to be used in Letter of Authorization.
* **bandwidthInGbps**: int: Bandwidth of procured ports in Gbps.
* **billingType**: 'MeteredData' | 'UnlimitedData' | string: The billing type of the ExpressRoutePort resource.
* **circuits**: [SubResource](#subresource)[] (ReadOnly): Reference the ExpressRoute circuit(s) that are provisioned on this ExpressRoutePort resource.
* **encapsulation**: 'Dot1Q' | 'QinQ' | string: Encapsulation method on physical ports.
* **etherType**: string (ReadOnly): Ether type of the physical port.
* **links**: [ExpressRouteLink](#expressroutelink)[]: The set of physical links of the ExpressRoutePort resource.
* **mtu**: string (ReadOnly): Maximum transmission unit of the physical port pair(s).
* **peeringLocation**: string: The name of the peering location that the ExpressRoutePort is mapped to physically.
* **provisionedBandwidthInGbps**: int (ReadOnly): Aggregate Gbps of associated circuit bandwidths.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the express route port resource.
* **resourceGuid**: string (ReadOnly): The resource GUID property of the express route port resource.

## ExpressRoutePortsLocationBandwidths
### Properties
* **offerName**: string (ReadOnly): Bandwidth descriptive name.
* **valueInGbps**: int (ReadOnly): Bandwidth value in Gbps.

## ExpressRoutePortsLocationPropertiesFormat
### Properties
* **address**: string (ReadOnly): Address of peering location.
* **availableBandwidths**: [ExpressRoutePortsLocationBandwidths](#expressrouteportslocationbandwidths)[]: The inventory of available ExpressRoutePort bandwidths.
* **contact**: string (ReadOnly): Contact details of peering locations.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the express route port location resource.

## ExpressRouteProviderPortProperties
### Properties
* **overprovisionFactor**: int: Overprovisioning factor for the port pair.
* **peeringLocation**: string: The peering location of the port pair.
* **portBandwidthInMbps**: int: Bandwidth of the port in Mbps
* **portPairDescriptor**: string (ReadOnly): The name of the port pair.
* **primaryAzurePort**: string (ReadOnly): The name of the primary port.
* **remainingBandwidthInMbps**: int: Remaining Bandwidth of the port in Mbps
* **secondaryAzurePort**: string (ReadOnly): The name of the secondary port.
* **usedBandwidthInMbps**: int: Used Bandwidth of the port in Mbps

## ExtendedLocation
### Properties
* **name**: string: The name of the extended location.
* **type**: 'EdgeZone' | string: The type of the extended location.

## FailoverConnectionDetails
### Properties
* **failoverConnectionName**: string: Name of the failover connection
* **failoverLocation**: string: Location of the failover connection
* **isVerified**: bool: Whether the customer was able to establish connectivity through this failover connection or not

## FilterItems
### Properties
* **field**: string: The name of the field we would like to filter
* **values**: string[]: List of values to filter the current field by

## FirewallPacketCaptureParameters
### Properties
* **durationInSeconds**: int {minValue: 30, maxValue: 1800}: Duration of packet capture in seconds. If the field is not provided, the default value is 60.
* **fileName**: string: Name of file to be uploaded to sasURL
* **filters**: [AzureFirewallPacketCaptureRule](#azurefirewallpacketcapturerule)[]: Rules to filter packet captures.
* **flags**: [AzureFirewallPacketCaptureFlags](#azurefirewallpacketcaptureflags)[]: The tcp-flag type to be captured. Used with protocol TCP
* **numberOfPacketsToCapture**: int {minValue: 100, maxValue: 90000}: Number of packets to be captured. If the field is not provided, the default value is 1000.
* **operation**: 'Start' | 'Status' | 'Stop' | string: The packet capture operation to perform. If the Start operation is selected, please provide all the fields in the firewallPacketCaptureParameters to successfully initiate the packet capture. If the Status or Stop operation is selected, only the operation field is required; all other fields in the firewallPacketCaptureParameters can be omitted to successfully retrieve the capture status or stop the capture.
* **protocol**: 'Any' | 'ICMP' | 'TCP' | 'UDP' | string: The protocol of packets to capture
* **sasUrl**: string: Upload capture location

## FirewallPolicyCertificateAuthority
### Properties
* **keyVaultSecretId**: string: Secret Id of (base-64 encoded unencrypted pfx) 'Secret' or 'Certificate' object stored in KeyVault.
* **name**: string: Name of the CA certificate.

## FirewallPolicyDraftProperties
### Properties
* **basePolicy**: [SubResource](#subresource): The parent firewall policy from which rules are inherited.
* **dnsSettings**: [DnsSettings](#dnssettings): DNS Proxy Settings definition.
* **explicitProxy**: [ExplicitProxy](#explicitproxy): Explicit Proxy Settings definition.
* **insights**: [FirewallPolicyInsights](#firewallpolicyinsights): Insights on Firewall Policy.
* **intrusionDetection**: [FirewallPolicyIntrusionDetection](#firewallpolicyintrusiondetection): The configuration for Intrusion detection.
* **snat**: [FirewallPolicySnat](#firewallpolicysnat): The private IP addresses/IP ranges to which traffic will not be SNAT.
* **sql**: [FirewallPolicySQL](#firewallpolicysql): SQL Settings definition.
* **threatIntelMode**: 'Alert' | 'Deny' | 'Off' | string: The operation mode for Threat Intelligence.
* **threatIntelWhitelist**: [FirewallPolicyThreatIntelWhitelist](#firewallpolicythreatintelwhitelist): ThreatIntel Whitelist for Firewall Policy.

## FirewallPolicyFilterRuleCollectionAction
### Properties
* **type**: 'Allow' | 'Deny' | string: The type of action.

## FirewallPolicyHttpHeaderToInsert
### Properties
* **headerName**: string: Contains the name of the header
* **headerValue**: string: Contains the value of the header

## FirewallPolicyInsights
### Properties
* **isEnabled**: bool: A flag to indicate if the insights are enabled on the policy.
* **logAnalyticsResources**: [FirewallPolicyLogAnalyticsResources](#firewallpolicyloganalyticsresources): Workspaces needed to configure the Firewall Policy Insights.
* **retentionDays**: int: Number of days the insights should be enabled on the policy.

## FirewallPolicyIntrusionDetection
### Properties
* **configuration**: [FirewallPolicyIntrusionDetectionConfiguration](#firewallpolicyintrusiondetectionconfiguration): Intrusion detection configuration properties.
* **mode**: 'Alert' | 'Deny' | 'Off' | string: Intrusion detection general state. When attached to a parent policy, the firewall's effective IDPS mode is the stricter mode of the two.
* **profile**: 'Core' | 'Emerging' | 'Extended' | 'Off' | string: IDPS profile name. When attached to a parent policy, the firewall's effective profile is the profile name of the parent policy.

## FirewallPolicyIntrusionDetectionBypassTrafficSpecifications
### Properties
* **description**: string: Description of the bypass traffic rule.
* **destinationAddresses**: string[]: List of destination IP addresses or ranges for this rule.
* **destinationIpGroups**: string[]: List of destination IpGroups for this rule.
* **destinationPorts**: string[]: List of destination ports or ranges.
* **name**: string: Name of the bypass traffic rule.
* **protocol**: 'ANY' | 'ICMP' | 'TCP' | 'UDP' | string: The rule bypass protocol.
* **sourceAddresses**: string[]: List of source IP addresses or ranges for this rule.
* **sourceIpGroups**: string[]: List of source IpGroups for this rule.

## FirewallPolicyIntrusionDetectionConfiguration
### Properties
* **bypassTrafficSettings**: [FirewallPolicyIntrusionDetectionBypassTrafficSpecifications](#firewallpolicyintrusiondetectionbypasstrafficspecifications)[]: List of rules for traffic to bypass.
* **privateRanges**: string[]: IDPS Private IP address ranges are used to identify traffic direction (i.e. inbound, outbound, etc.). By default, only ranges defined by IANA RFC 1918 are considered private IP addresses. To modify default ranges, specify your Private IP address ranges with this property
* **signatureOverrides**: [FirewallPolicyIntrusionDetectionSignatureSpecification](#firewallpolicyintrusiondetectionsignaturespecification)[]: List of specific signatures states.

## FirewallPolicyIntrusionDetectionSignatureSpecification
### Properties
* **id**: string: Signature id.
* **mode**: 'Alert' | 'Deny' | 'Off' | string: The signature state.

## FirewallPolicyKubeSelectorGroupProperties
### Properties
* **namespaceSelector**: [KubeLabelSelector](#kubelabelselector): Kubernetes Namespace selector for matching namespaces in the Kubernetes cluster.
* **podSelector**: [KubeLabelSelector](#kubelabelselector): Kubernetes Pod selector for matching pods in the Kubernetes cluster.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the firewall policy Kubernetes selector group resource.

## FirewallPolicyLogAnalyticsResources
### Properties
* **defaultWorkspaceId**: [SubResource](#subresource): The default workspace Id for Firewall Policy Insights.
* **workspaces**: [FirewallPolicyLogAnalyticsWorkspace](#firewallpolicyloganalyticsworkspace)[]: List of workspaces for Firewall Policy Insights.

## FirewallPolicyLogAnalyticsWorkspace
### Properties
* **region**: string: Region to configure the Workspace.
* **workspaceId**: [SubResource](#subresource): The workspace Id for Firewall Policy Insights.

## FirewallPolicyNatRuleCollectionAction
### Properties
* **type**: 'DNAT' | string: The type of action.

## FirewallPolicyPropertiesFormat
### Properties
* **afcManaged**: bool (ReadOnly): Indicates that the Firewall Policy is managed by AFC (Azure Firewall for Containers). When set, the policy is treated as read-only for callers that do not supply the AFC-managed sync marker on write operations.
* **basePolicy**: [SubResource](#subresource): The parent firewall policy from which rules are inherited.
* **childPolicies**: [SubResource](#subresource)[] (ReadOnly): List of references to Child Firewall Policies.
* **dnsSettings**: [DnsSettings](#dnssettings): DNS Proxy Settings definition.
* **explicitProxy**: [ExplicitProxy](#explicitproxy): Explicit Proxy Settings definition.
* **firewalls**: [SubResource](#subresource)[] (ReadOnly): List of references to Azure Firewalls that this Firewall Policy is associated with.
* **insights**: [FirewallPolicyInsights](#firewallpolicyinsights): Insights on Firewall Policy.
* **intrusionDetection**: [FirewallPolicyIntrusionDetection](#firewallpolicyintrusiondetection): The configuration for Intrusion detection.
* **kubeSelectorGroups**: [SubResource](#subresource)[] (ReadOnly): List of references to FirewallPolicyKubeSelectorGroups.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the firewall policy resource.
* **ruleCollectionGroups**: [SubResource](#subresource)[] (ReadOnly): List of references to FirewallPolicyRuleCollectionGroups.
* **size**: string (ReadOnly): A read-only string that represents the size of the FirewallPolicyPropertiesFormat in MB. (ex 0.5MB)
* **sku**: [FirewallPolicySku](#firewallpolicysku): The Firewall Policy SKU.
* **snat**: [FirewallPolicySnat](#firewallpolicysnat): The private IP addresses/IP ranges to which traffic will not be SNAT.
* **sql**: [FirewallPolicySQL](#firewallpolicysql): SQL Settings definition.
* **threatIntelMode**: 'Alert' | 'Deny' | 'Off' | string: The operation mode for Threat Intelligence.
* **threatIntelWhitelist**: [FirewallPolicyThreatIntelWhitelist](#firewallpolicythreatintelwhitelist): ThreatIntel Whitelist for Firewall Policy.
* **transportSecurity**: [FirewallPolicyTransportSecurity](#firewallpolicytransportsecurity): TLS Configuration definition.

## FirewallPolicyRule
* **Discriminator**: ruleType

### Base Properties
* **description**: string: Description of the rule.
* **name**: string: Name of the rule.

### ApplicationRule
#### Properties
* **destinationAddresses**: string[]: List of destination IP addresses or Service Tags.
* **fqdnTags**: string[]: List of FQDN Tags for this rule.
* **httpHeadersToInsert**: [FirewallPolicyHttpHeaderToInsert](#firewallpolicyhttpheadertoinsert)[]: List of HTTP/S headers to insert.
* **protocols**: [FirewallPolicyRuleApplicationProtocol](#firewallpolicyruleapplicationprotocol)[]: Array of Application Protocols.
* **ruleType**: 'ApplicationRule' (Required): Rule Type.
* **sourceAddresses**: string[]: List of source IP addresses for this rule.
* **sourceIpGroups**: string[]: List of source IpGroups for this rule.
* **sourceKubeSelectorGroups**: string[]: List of source Kubernetes Selector Groups for this rule.
* **targetFqdns**: string[]: List of FQDNs for this rule.
* **targetUrls**: string[]: List of Urls for this rule condition.
* **terminateTLS**: bool: Terminate TLS connections for this rule.
* **webCategories**: string[]: List of destination azure web categories.

### NatRule
#### Properties
* **destinationAddresses**: string[]: List of destination IP addresses or Service Tags.
* **destinationPorts**: string[]: List of destination ports.
* **ipProtocols**: ('Any' | 'ICMP' | 'TCP' | 'UDP' | string)[]: Array of FirewallPolicyRuleNetworkProtocols.
* **ruleType**: 'NatRule' (Required): Rule Type.
* **sourceAddresses**: string[]: List of source IP addresses for this rule.
* **sourceIpGroups**: string[]: List of source IpGroups for this rule.
* **translatedAddress**: string: The translated address for this NAT rule.
* **translatedFqdn**: string: The translated FQDN for this NAT rule.
* **translatedPort**: string: The translated port for this NAT rule.

### NetworkRule
#### Properties
* **destinationAddresses**: string[]: List of destination IP addresses or Service Tags.
* **destinationFqdns**: string[]: List of destination FQDNs.
* **destinationGeoLocations**: string[]: List of destination geographic location filters (ISO 3166-1 alpha-2 country codes, e.g. "US", "CA") for this rule.
* **destinationIpGroups**: string[]: List of destination IpGroups for this rule.
* **destinationPorts**: string[]: List of destination ports.
* **ipProtocols**: ('Any' | 'ICMP' | 'TCP' | 'UDP' | string)[]: Array of FirewallPolicyRuleNetworkProtocols.
* **ruleType**: 'NetworkRule' (Required): Rule Type.
* **sourceAddresses**: string[]: List of source IP addresses for this rule.
* **sourceGeoLocations**: string[]: List of source geographic location filters (ISO 3166-1 alpha-2 country codes, e.g. "US", "CA") for this rule.
* **sourceIpGroups**: string[]: List of source IpGroups for this rule.
* **sourceKubeSelectorGroups**: string[]: List of source Kubernetes Selector Groups for this rule.


## FirewallPolicyRuleApplicationProtocol
### Properties
* **port**: int {minValue: 0, maxValue: 64000}: Port number for the protocol, cannot be greater than 64000.
* **protocolType**: 'Http' | 'Https' | string: Protocol type.

## FirewallPolicyRuleCollection
* **Discriminator**: ruleCollectionType

### Base Properties
* **name**: string: The name of the rule collection.
* **priority**: int {minValue: 100, maxValue: 65000}: Priority of the Firewall Policy Rule Collection resource.

### FirewallPolicyFilterRuleCollection
#### Properties
* **action**: [FirewallPolicyFilterRuleCollectionAction](#firewallpolicyfilterrulecollectionaction): The action type of a Filter rule collection.
* **ruleCollectionType**: 'FirewallPolicyFilterRuleCollection' (Required): The type of the rule collection.
* **rules**: [FirewallPolicyRule](#firewallpolicyrule)[]: List of rules included in a rule collection.

### FirewallPolicyNatRuleCollection
#### Properties
* **action**: [FirewallPolicyNatRuleCollectionAction](#firewallpolicynatrulecollectionaction): The action type of a Nat rule collection.
* **ruleCollectionType**: 'FirewallPolicyNatRuleCollection' (Required): The type of the rule collection.
* **rules**: [FirewallPolicyRule](#firewallpolicyrule)[]: List of rules included in a rule collection.


## FirewallPolicyRuleCollectionGroupDraftProperties
### Properties
* **priority**: int {minValue: 100, maxValue: 65000}: Priority of the Firewall Policy Rule Collection Group resource.
* **ruleCollections**: [FirewallPolicyRuleCollection](#firewallpolicyrulecollection)[]: Group of Firewall Policy rule collections.
* **size**: string (ReadOnly): A read-only string that represents the size of the FirewallPolicyRuleCollectionGroupProperties in MB. (ex 1.2MB)

## FirewallPolicyRuleCollectionGroupProperties
### Properties
* **priority**: int {minValue: 100, maxValue: 65000}: Priority of the Firewall Policy Rule Collection Group resource.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the firewall policy rule collection group resource.
* **ruleCollections**: [FirewallPolicyRuleCollection](#firewallpolicyrulecollection)[]: Group of Firewall Policy rule collections.
* **size**: string (ReadOnly): A read-only string that represents the size of the FirewallPolicyRuleCollectionGroupProperties in MB. (ex 1.2MB)

## FirewallPolicySku
### Properties
* **tier**: 'Basic' | 'Premium' | 'Standard' | string: Tier of Firewall Policy.

## FirewallPolicySnat
### Properties
* **autoLearnPrivateRanges**: 'Disabled' | 'Enabled' | string: The operation mode for automatically learning private ranges to not be SNAT
* **privateRanges**: string[]: List of private IP addresses/IP address ranges to not be SNAT.

## FirewallPolicySQL
### Properties
* **allowSqlRedirect**: bool: A flag to indicate if SQL Redirect traffic filtering is enabled. Turning on the flag requires no rule using port 11000-11999.

## FirewallPolicyThreatIntelWhitelist
### Properties
* **fqdns**: string[]: List of FQDNs for the ThreatIntel Whitelist.
* **ipAddresses**: string[]: List of IP addresses for the ThreatIntel Whitelist.

## FirewallPolicyTransportSecurity
### Properties
* **certificateAuthority**: [FirewallPolicyCertificateAuthority](#firewallpolicycertificateauthority): The CA used for intermediate CA generation.

## FirstPartyServiceTagPropertiesFormat
### Properties
* **failedReason**: string (ReadOnly): The reason for failure, if any.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the first party service tag resource.
* **resourceGuid**: string (ReadOnly): The resource GUID property of the first party service tag resource.
* **value**: string (Required): The value of the first party service tag.

## FlowLog
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **identity**: [ManagedServiceIdentity](#managedserviceidentity): FlowLog resource Managed Identity
* **location**: string: Resource location.
* **name**: string (ReadOnly): Resource name.
* **properties**: [FlowLogPropertiesFormat](#flowlogpropertiesformat): Properties of the flow log.
* **tags**: [ResourceTags](#resourcetags): Resource tags.
* **type**: string (ReadOnly): Resource type.

## FlowLogFormatParameters
### Properties
* **type**: 'JSON' | string: The file type of flow log.
* **version**: int: The version (revision) of the flow log.

## FlowLogInformation
### Properties
* **flowAnalyticsConfiguration**: [TrafficAnalyticsProperties](#trafficanalyticsproperties): Parameters that define the configuration of traffic analytics.
* **identity**: [ManagedServiceIdentity](#managedserviceidentity): FlowLog resource Managed Identity
* **properties**: [FlowLogProperties](#flowlogproperties) (Required): Properties of the flow log.
* **targetResourceId**: string (Required): The ID of the resource to configure for flow log and traffic analytics (optional) .

## FlowLogProperties
### Properties
* **enabled**: bool (Required): Flag to enable/disable flow logging.
* **enabledFilteringCriteria**: string: Optional field to filter network traffic logs based on SrcIP, SrcPort, DstIP, DstPort, Protocol, Encryption, Direction and Action. If not specified, all network traffic will be logged.
* **format**: [FlowLogFormatParameters](#flowlogformatparameters): Parameters that define the flow log format.
* **recordTypes**: string: Optional field to filter network traffic logs based on flow states. Value of this field could be any comma separated combination string of letters B,C,E or D. B represents Begin, when a flow is created. C represents Continue for an ongoing flow generated at every five-minute interval. E represents End, when a flow is terminated. D represents Deny, when a flow is denied. If not specified, all network traffic will be logged.
* **retentionPolicy**: [RetentionPolicyParameters](#retentionpolicyparameters): Parameters that define the retention policy for flow log.
* **storageId**: string (Required): ID of the storage account which is used to store the flow log.

## FlowLogPropertiesFormat
### Properties
* **enabled**: bool: Flag to enable/disable flow logging.
* **enabledFilteringCriteria**: string: Optional field to filter network traffic logs based on SrcIP, SrcPort, DstIP, DstPort, Protocol, Encryption, Direction and Action. If not specified, all network traffic will be logged.
* **flowAnalyticsConfiguration**: [TrafficAnalyticsProperties](#trafficanalyticsproperties): Parameters that define the configuration of traffic analytics.
* **format**: [FlowLogFormatParameters](#flowlogformatparameters): Parameters that define the flow log format.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the flow log.
* **recordTypes**: string: Optional field to filter network traffic logs based on flow states. Value of this field could be any comma separated combination string of letters B,C,E or D. B represents Begin, when a flow is created. C represents Continue for an ongoing flow generated at every five-minute interval. E represents End, when a flow is terminated. D represents Deny, when a flow is denied. If not specified, all network traffic will be logged.
* **retentionPolicy**: [RetentionPolicyParameters](#retentionpolicyparameters): Parameters that define the retention policy for flow log.
* **storageId**: string (Required): ID of the storage account which is used to store the flow log.
* **targetResourceGuid**: string (ReadOnly): Guid of network security group to which flow log will be applied.
* **targetResourceId**: string (Required): ID of network security group to which flow log will be applied.

## FlowLogStatusParameters
### Properties
* **targetResourceId**: string (Required): The target resource where getting the flow log and traffic analytics (optional) status.

## FrontendIPConfiguration
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: Name of the resource.
* **properties**: [FrontendIPConfigurationPropertiesFormat](#frontendipconfigurationpropertiesformat): Properties of the load balancer probe.
* **type**: string (ReadOnly): Resource type.
* **zones**: string[]: A list of availability zones denoting the IP allocated for the resource needs to come from.

## FrontendIPConfigurationPropertiesFormat
### Properties
* **ddosSettings**: [DdosFrontendIpConfigurationSettings](#ddosfrontendipconfigurationsettings): The DDoS protection settings associated with the frontend IP configuration.
* **enableConnectionTracking**: bool: Enables UDP flow tracking for traffic associated with the frontend IP configuration. When enabled, packets belonging to the same UDP flow are consistently directed to the same backend instance. This setting applies to all associated load balancing rules and takes precedence over rule-level enableConnectionTracking settings.
* **gatewayLoadBalancer**: [SubResource](#subresource): The reference to gateway load balancer frontend IP.
* **inboundNatPools**: [SubResource](#subresource)[] (ReadOnly): An array of references to inbound pools that use this frontend IP.
* **inboundNatRules**: [SubResource](#subresource)[] (ReadOnly): An array of references to inbound rules that use this frontend IP.
* **loadBalancingRules**: [SubResource](#subresource)[] (ReadOnly): An array of references to load balancing rules that use this frontend IP.
* **outboundRules**: [SubResource](#subresource)[] (ReadOnly): An array of references to outbound rules that use this frontend IP.
* **privateIPAddress**: string: The private IP address of the IP configuration.
* **privateIPAddressVersion**: 'IPv4' | 'IPv6' | string: Whether the specific ipconfiguration is IPv4 or IPv6. Default is taken as IPv4.
* **privateIPAllocationMethod**: 'Dynamic' | 'Static' | string: The Private IP allocation method.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the frontend IP configuration resource.
* **publicIPAddress**: [PublicIPAddress](#publicipaddress): The reference to the Public IP resource.
* **publicIPPrefix**: [SubResource](#subresource): The reference to the Public IP Prefix resource.
* **subnet**: [Subnet](#subnet): The reference to the subnet resource.

## GatewayCustomBgpIpAddressIpConfiguration
### Properties
* **customBgpIpAddress**: string (Required): The custom BgpPeeringAddress which belongs to IpconfigurationId.
* **ipConfigurationId**: string (Required): The IpconfigurationId of ipconfiguration which belongs to gateway.

## GatewayEffectiveRoute
### Properties
* **addressPrefixes**: string[] (ReadOnly): The list of address prefixes for the effective route.
* **localAddress**: string (ReadOnly): The gateway's local address.
* **nextHopIpAddress**: string (ReadOnly): The IP address of the next hop for the effective route.
* **nextHopType**: 'Tunnel' | 'Unknown' | 'VirtualNetwork' | string (ReadOnly): The next hop type of the effective route.

## GatewayEffectiveRouteListResult
### Properties
* **value**: [GatewayEffectiveRoute](#gatewayeffectiveroute)[]: List of gateway effective routes.

## GatewayLoadBalancerTunnelInterface
### Properties
* **identifier**: int: Identifier of gateway load balancer tunnel interface.
* **port**: int: Port of gateway load balancer tunnel interface.
* **protocol**: 'Native' | 'None' | 'VXLAN' | string: Protocol of gateway load balancer tunnel interface.
* **type**: 'External' | 'Internal' | 'None' | string: Traffic type of gateway load balancer tunnel interface.

## GatewayResiliencyInformation
### Properties
* **components**: [ResiliencyRecommendationComponents](#resiliencyrecommendationcomponents)[]: List of Resiliency based Recommendation Components for the gateway
* **lastComputedTime**: string: Timestamp denoting the last time when the resiliency score was computed for the gateway
* **maxScoreFromRecommendations**: string: Maximum increase expected in the score if all of the recommendations are applied for the gateway
* **minScoreFromRecommendations**: string: Minimum increase expected in the score if the at least one of the recommendations is applied for the gateway
* **nextEligibleComputeTime**: string: Timestamp denoting the next eligible time to re-compute the resiliency score for the gateway
* **overallScore**: string: Current Resiliency Score for the gateway
* **scoreChange**: string: Update in the Resiliency Score for the gateway from the last computed score

## GatewayResiliencyRecommendation
### Properties
* **callToActionLink**: string: Link to the public documentation for the associated recommendation
* **callToActionText**: string: Acton items to apply the recommendation
* **recommendationId**: string: Recommendation Id
* **recommendationText**: string: Recommendation details
* **recommendationTitle**: string: Recommendation Title
* **severity**: string: Impact associated with the recommendation

## GatewayRoute
### Properties
* **asPath**: string (ReadOnly): The route's AS path sequence.
* **localAddress**: string (ReadOnly): The gateway's local address.
* **network**: string (ReadOnly): The route's network prefix.
* **nextHop**: string (ReadOnly): The route's next hop.
* **origin**: string (ReadOnly): The source this route was learned from.
* **sourcePeer**: string (ReadOnly): The peer this route was learned from.
* **weight**: int (ReadOnly): The route's weight.

## GatewayRouteListResult
### Properties
* **value**: [GatewayRoute](#gatewayroute)[]: List of gateway routes.

## GatewayRouteSet
### Properties
* **details**: [GatewayRouteSetDetails](#gatewayroutesetdetails): List of different Route Sources
* **locations**: string[]: List of different locations from where the routes are learned
* **name**: string: Route Set name

## GatewayRouteSetDetails
### Properties
### Additional Properties
* **Additional Properties Type**: [RouteSourceDetails](#routesourcedetails)[]

## GatewayRouteSetsInformation
### Properties
* **circuitsMetadataMap**: [GatewayRouteSetsInformationCircuitsMetadataMap](#gatewayroutesetsinformationcircuitsmetadatamap): Dictionary containing map of the circuit id and circuit details
* **lastComputedTime**: string: Timestamp denoting the last time when the route sets were computed for the gateway
* **nextEligibleComputeTime**: string: Timestamp denoting the next eligible time to re-compute the route sets for the gateway
* **routeSets**: [GatewayRouteSet](#gatewayrouteset)[]: List of Gateway Route Sets
* **routeSetVersion**: string: Version for the route set

## GatewayRouteSetsInformationCircuitsMetadataMap
### Properties
### Additional Properties
* **Additional Properties Type**: [CircuitMetadataMap](#circuitmetadatamap)

## GenerateExpressRouteLagsLOARequest
### Properties
* **customerName**: string (Required): The customer name.
* **members**: string[]: The list of member names for which LOA should be generated.

## GenerateExpressRouteLagsLOAResult
### Properties
* **encodedContent**: string: The content as a base64 encoded string.

## GenerateExpressRoutePortsLOARequest
### Properties
* **customerName**: string (Required): The customer name.

## GenerateExpressRoutePortsLOAResult
### Properties
* **encodedContent**: string: The content as a base64 encoded string.

## GetInboundRoutesParameters
### Properties
* **connectionType**: string: The type of the specified connection resource like ExpressRouteConnection, HubVirtualNetworkConnection, VpnConnection and P2SConnection.
* **resourceUri**: string: The connection resource whose inbound routes are being requested.

## GetOutboundRoutesParameters
### Properties
* **connectionType**: string: The type of the specified connection resource like ExpressRouteConnection, HubVirtualNetworkConnection, VpnConnection and P2SConnection.
* **resourceUri**: string: The connection resource whose outbound routes are being requested.

## GetVpnSitesConfigurationRequest
### Properties
* **outputBlobSasUrl**: string (Required): The sas-url to download the configurations for vpn-sites.
* **vpnSites**: string[]: List of resource-ids of the vpn-sites for which config is to be downloaded.

## GroupByUserSession
### Properties
* **groupByVariables**: [GroupByVariable](#groupbyvariable)[] (Required): List of group by clause variables.

## GroupByVariable
### Properties
* **variableName**: 'ClientAddr' | 'ClientAddrXFFHeader' | 'GeoLocation' | 'GeoLocationXFFHeader' | 'None' | string (Required): User Session clause variable.

## HeaderValueMatcher
### Properties
* **ignoreCase**: bool: Setting this parameter to truth value with force the pattern to do a case in-sensitive comparison.
* **negate**: bool: Setting this value as truth will force to check the negation of the condition given by the user in the pattern field.
* **pattern**: string: The pattern, either fixed string or regular expression, that evaluates if a header value should be selected for rewrite.

## HopLink
### Properties
* **context**: [HopLinkContext](#hoplinkcontext) (ReadOnly): Provides additional context on links.
* **issues**: [ConnectivityIssue](#connectivityissue)[] (ReadOnly): List of issues.
* **linkType**: string (ReadOnly): Link type.
* **nextHopId**: string (ReadOnly): The ID of the next hop.
* **properties**: [HopLinkProperties](#hoplinkproperties): Hop link properties.
* **resourceId**: string (ReadOnly): Resource ID.

## HopLinkContext
### Properties
### Additional Properties
* **Additional Properties Type**: string

## HopLinkProperties
### Properties
* **roundTripTimeAvg**: int {minValue: 0, maxValue: 4294967295} (ReadOnly): Average roundtrip time in milliseconds.
* **roundTripTimeMax**: int {minValue: 0, maxValue: 4294967295} (ReadOnly): Maximum roundtrip time in milliseconds.
* **roundTripTimeMin**: int {minValue: 0, maxValue: 4294967295} (ReadOnly): Minimum roundtrip time in milliseconds.

## HttpConfiguration
### Properties
* **headers**: [HttpHeader](#httpheader)[]: List of HTTP headers.
* **method**: 'Get' | string: HTTP method.
* **validStatusCodes**: int[]: Valid status codes.

## HttpHeader
### Properties
* **name**: string: The name in HTTP header.
* **value**: string: The value in HTTP header.

## Hub
### Properties
* **resourceId**: string: Resource Id.
* **resourceType**: string: Resource Type.

## HubIPAddresses
### Properties
* **privateIPAddress**: string: Private IP Address associated with azure firewall.
* **privateIPv6Address**: string: Private IPv6 Address associated with azure firewall.
* **publicIPs**: [HubPublicIPAddresses](#hubpublicipaddresses): Public IP addresses associated with azure firewall.
* **publicIPv6s**: [HubPublicIPAddresses](#hubpublicipaddresses): Public IPv6 addresses associated with azure firewall. This field is optional.

## HubIPConfigurationPropertiesFormat
### Properties
* **privateIPAddress**: string: The private IP address of the IP configuration.
* **privateIPAllocationMethod**: 'Dynamic' | 'Static' | string: The private IP address allocation method.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the IP configuration resource.
* **publicIPAddress**: [PublicIPAddress](#publicipaddress): The reference to the public IP resource.
* **subnet**: [Subnet](#subnet): The reference to the subnet resource.

## HubPublicIPAddresses
### Properties
* **addresses**: [AzureFirewallPublicIPAddress](#azurefirewallpublicipaddress)[]: The list of Public IP addresses associated with azure firewall or IP addresses to be retained.
* **count**: int: The number of Public IP addresses associated with azure firewall.

## HubRoute
### Properties
* **destinations**: string[] (Required): List of all destinations.
* **destinationType**: string (Required): The type of destinations (eg: CIDR, ResourceId, Service).
* **name**: string (Required): The name of the Route that is unique within a RouteTable. This name can be used to access this route.
* **nextHop**: string (Required): NextHop resource ID.
* **nextHopType**: string (Required): The type of next hop (eg: ResourceId).

## HubRouteTableProperties
### Properties
* **associatedConnections**: string[] (ReadOnly): List of all connections associated with this route table.
* **labels**: string[]: List of labels associated with this route table.
* **propagatingConnections**: string[] (ReadOnly): List of all connections that advertise to this route table.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the RouteTable resource.
* **routes**: [HubRoute](#hubroute)[]: List of all routes.

## HubVirtualNetworkConnectionProperties
### Properties
* **allowHubToRemoteVnetTransit**: bool: Deprecated: VirtualHub to RemoteVnet transit to enabled or not.
* **allowRemoteVnetToUseHubVnetGateways**: bool: Deprecated: Allow RemoteVnet to use Virtual Hub's gateways.
* **connectionPolicy**: [SubResource](#subresource): The resource id of the ConnectionPolicy associated with this HubVirtualNetworkConnection.
* **enableInternetSecurity**: bool: Enable internet security.
* **enableOnlyIPv6Peering**: bool: Enable Only IPv6 Peering for this connection.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the hub virtual network connection resource.
* **remoteVirtualNetwork**: [SubResource](#subresource): Reference to the remote virtual network.
* **routingConfiguration**: [RoutingConfiguration](#routingconfiguration): The Routing Configuration indicating the associated and propagated route tables on this connection.

## IdpsQueryObject
### Properties
* **filters**: [FilterItems](#filteritems)[]: Contain all filters names and values
* **orderBy**: [OrderBy](#orderby): Column to sort response by
* **resultsPerPage**: int {minValue: 1, maxValue: 1000}: The number of the results to return in each page
* **search**: string: Search term in all columns
* **skip**: int: The number of records matching the filter to skip

## InboundNatPool
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: The name of the resource that is unique within the set of inbound NAT pools used by the load balancer. This name can be used to access the resource.
* **properties**: [InboundNatPoolPropertiesFormat](#inboundnatpoolpropertiesformat): Properties of load balancer inbound nat pool.
* **type**: string (ReadOnly): Type of the resource.

## InboundNatPoolPropertiesFormat
### Properties
* **backendPort**: int (Required): The port used for internal connections on the endpoint. Acceptable values are between 1 and 65535.
* **enableFloatingIP**: bool: Configures a virtual machine's endpoint for the floating IP capability required to configure a SQL AlwaysOn Availability Group. This setting is required when using the SQL AlwaysOn Availability Groups in SQL server. This setting can't be changed after you create the endpoint.
* **enableTcpReset**: bool: Receive bidirectional TCP Reset on TCP flow idle timeout or unexpected connection termination. This element is only used when the protocol is set to TCP.
* **frontendIPConfiguration**: [SubResource](#subresource): A reference to frontend IP addresses.
* **frontendPortRangeEnd**: int (Required): The last port number in the range of external ports that will be used to provide Inbound Nat to NICs associated with a load balancer. Acceptable values range between 1 and 65535.
* **frontendPortRangeStart**: int (Required): The first port number in the range of external ports that will be used to provide Inbound Nat to NICs associated with a load balancer. Acceptable values range between 1 and 65534.
* **idleTimeoutInMinutes**: int: The timeout for the TCP idle connection. The value can be set between 4 and 30 minutes. The default value is 4 minutes. This element is only used when the protocol is set to TCP.
* **protocol**: 'All' | 'Quic' | 'Tcp' | 'Udp' | string (Required): The reference to the transport protocol used by the inbound NAT pool.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the inbound NAT pool resource.

## InboundNatRule
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: Name of the resource.
* **properties**: [InboundNatRulePropertiesFormat](#inboundnatrulepropertiesformat): Properties of load balancer inbound NAT rule.
* **type**: string (ReadOnly): Resource type.

## InboundNatRulePortMapping
### Properties
* **backendPort**: int (ReadOnly): Backend port.
* **frontendPort**: int (ReadOnly): Frontend port.
* **inboundNatRuleName**: string (ReadOnly): Name of inbound NAT rule.
* **protocol**: 'All' | 'Quic' | 'Tcp' | 'Udp' | string (ReadOnly): The reference to the transport protocol used by the inbound NAT rule.

## InboundNatRulePropertiesFormat
### Properties
* **backendAddressPool**: [SubResource](#subresource): A reference to backendAddressPool resource.
* **backendIPConfiguration**: [NetworkInterfaceIPConfiguration](#networkinterfaceipconfiguration) (ReadOnly): A reference to a private IP address defined on a network interface of a VM. Traffic sent to the frontend port of each of the frontend IP configurations is forwarded to the backend IP.
* **backendPort**: int: The port used for the internal endpoint. Acceptable values range from 1 to 65535.
* **enableFloatingIP**: bool: Configures a virtual machine's endpoint for the floating IP capability required to configure a SQL AlwaysOn Availability Group. This setting is required when using the SQL AlwaysOn Availability Groups in SQL server. This setting can't be changed after you create the endpoint.
* **enableTcpReset**: bool: Receive bidirectional TCP Reset on TCP flow idle timeout or unexpected connection termination. This element is only used when the protocol is set to TCP.
* **frontendIPConfiguration**: [SubResource](#subresource): A reference to frontend IP addresses.
* **frontendPort**: int: The port for the external endpoint. Port numbers for each rule must be unique within the Load Balancer. Acceptable values range from 1 to 65534.
* **frontendPortRangeEnd**: int: The port range end for the external endpoint. This property is used together with BackendAddressPool and FrontendPortRangeStart. Individual inbound NAT rule port mappings will be created for each backend address from BackendAddressPool. Acceptable values range from 1 to 65534.
* **frontendPortRangeStart**: int: The port range start for the external endpoint. This property is used together with BackendAddressPool and FrontendPortRangeEnd. Individual inbound NAT rule port mappings will be created for each backend address from BackendAddressPool. Acceptable values range from 1 to 65534.
* **idleTimeoutInMinutes**: int: The timeout for the TCP idle connection. The value can be set between 4 and 30 minutes. The default value is 4 minutes. This element is only used when the protocol is set to TCP.
* **protocol**: 'All' | 'Quic' | 'Tcp' | 'Udp' | string: The reference to the transport protocol used by the load balancing rule.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the inbound NAT rule resource.

## InboundSecurityRuleProperties
### Properties
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the resource.
* **rules**: [InboundSecurityRules](#inboundsecurityrules)[]: List of allowed rules.
* **ruleType**: 'AutoExpire' | 'Permanent' | string: Rule Type. This should be either AutoExpire or Permanent. Auto Expire Rule only creates NSG rules. Permanent Rule creates NSG rule and SLB LB Rule.

## InboundSecurityRules
### Properties
* **appliesOn**: string[]: Public IP name in case of Permanent Rule type & Interface Name in case of Auto Expire Rule type
* **destinationPortRange**: int {minValue: 0, maxValue: 65535}: NVA port ranges to be opened up. One needs to provide specific ports.
* **destinationPortRanges**: string[]: NVA port ranges to be opened up. One can provide a range of ports. Allowed port value between 0 and 65535.
* **loadBalancerConfiguration**: [NetworkVirtualApplianceLoadBalancerConfiguration](#networkvirtualapplianceloadbalancerconfiguration): Configuration of the Internet Ingress load-balancing rule for a managed Network Virtual Appliance. Supported only when the enclosing ruleType is Permanent; supplying this configuration for AutoExpire rules is rejected with HTTP 400 Bad Request. When omitted on create or update, Default distribution and a 5-minute idle timeout are used.
* **name**: string: Name of the rule.
* **protocol**: 'TCP' | 'UDP' | string: Protocol. This should be either TCP or UDP.
* **sourceAddressPrefix**: string: The CIDR or source IP range.

## IntentContent
### Properties
* **description**: string
* **destinationResourceId**: string (Required): Destination resource id of the intent.
* **ipTraffic**: [IPTraffic](#iptraffic) (Required): IP traffic information.
* **sourceResourceId**: string (Required): Source resource id of the intent.

## InterconnectGroupNodeAvailability
### Properties
* **subgroupsNodeAvailability**: [SubgroupNodeAvailabilityEntry](#subgroupnodeavailabilityentry)[]: The list of subgroup node availability entries.

## InterconnectGroupPropertiesFormat
### Properties
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the interconnect group resource.
* **resourceGuid**: string (ReadOnly): The resource GUID property of the interconnect group resource.
* **scope**: 'InfiniBand' | 'None' | string: Scope of interconnect group resource.
* **subgroupProfile**: [SubgroupProfile](#subgroupprofile) (Required): The subgroup profile of the interconnect group resource.
* **subgroups**: [Subgroup](#subgroup)[] (ReadOnly): A list of subgroups of the interconnect group.

## InternetIngressPublicIpsProperties
### Properties
* **id**: string: Resource Uri of Public Ip

## IpAllocationPropertiesFormat
### Properties
* **allocationTags**: [IpAllocationPropertiesFormatAllocationTags](#ipallocationpropertiesformatallocationtags): IpAllocation tags.
* **ipamAllocationId**: string: The IPAM allocation ID.
* **prefix**: string: The address prefix for the IpAllocation.
* **prefixLength**: int: The address prefix length for the IpAllocation.
* **prefixType**: 'IPv4' | 'IPv6' | string: The address prefix Type for the IpAllocation.
* **subnet**: [SubResource](#subresource) (ReadOnly): The Subnet that using the prefix of this IpAllocation resource.
* **type**: 'Hypernet' | 'Undefined' | string: The type for the IpAllocation.
* **virtualNetwork**: [SubResource](#subresource) (ReadOnly): The VirtualNetwork that using the prefix of this IpAllocation resource.

## IpAllocationPropertiesFormatAllocationTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## IpamPoolPrefixAllocation
### Properties
* **allocatedAddressPrefixes**: string[] (ReadOnly): List of assigned IP address prefixes in the IpamPool of the associated resource.
* **numberOfIpAddresses**: string: Number of IP addresses to allocate.
* **pool**: [IpamPoolPrefixAllocationPool](#ipampoolprefixallocationpool)

## IpamPoolPrefixAllocationPool
### Properties
* **id**: string: Resource id of the associated Azure IpamPool resource.

## IpamPoolProperties
### Properties
* **addressPrefixes**: string[] (Required): List of IP address prefixes of the resource.
* **description**: string
* **displayName**: string: String representing a friendly name for the resource.
* **ipAddressType**: ('IPv4' | 'IPv6' | string)[] (ReadOnly): List of IP address type for the IpamPool.
* **maxAllocationSize**: string: Maximum number of IP addresses allowed for allocations from this IpamPool to be compliant. Must be greater than or equal to the minimum allocation size. If not specified or empty, no maximum is enforced.
* **minAllocationSize**: string: Minimum number of IP addresses required for allocations from this IpamPool to be compliant. Must be less than or equal to the maximum allocation size. If not specified or empty, no minimum is enforced.
* **parentPoolName**: string: String representing parent IpamPool resource name. If empty the IpamPool will be a root pool.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): Provisioning states of a resource.

## IPConfiguration
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: The name of the resource that is unique within a resource group. This name can be used to access the resource.
* **properties**: [IPConfigurationPropertiesFormat](#ipconfigurationpropertiesformat): Properties of the IP configuration.

## IPConfigurationBgpPeeringAddress
### Properties
* **customBgpIpAddresses**: string[]: The list of custom BGP peering addresses which belong to IP configuration.
* **defaultBgpIpAddresses**: string[] (ReadOnly): The list of default BGP peering addresses which belong to IP configuration.
* **ipconfigurationId**: string: The ID of IP configuration which belongs to gateway.
* **tunnelIpAddresses**: string[] (ReadOnly): The list of tunnel public IP addresses which belong to IP configuration.

## IPConfigurationProfile
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: The name of the resource. This name can be used to access the resource.
* **properties**: [IPConfigurationProfilePropertiesFormat](#ipconfigurationprofilepropertiesformat): Properties of the IP configuration profile.
* **type**: string (ReadOnly): Sub Resource type.

## IPConfigurationProfilePropertiesFormat
### Properties
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the IP configuration profile resource.
* **subnet**: [Subnet](#subnet): The reference to the subnet resource to create a container network interface ip configuration.

## IPConfigurationPropertiesFormat
### Properties
* **privateIPAddress**: string: The private IP address of the IP configuration.
* **privateIPAllocationMethod**: 'Dynamic' | 'Static' | string: The private IP address allocation method.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the IP configuration resource.
* **publicIPAddress**: [PublicIPAddress](#publicipaddress): The reference to the public IP resource.
* **subnet**: [Subnet](#subnet): The reference to the subnet resource.

## IpGroupPropertiesFormat
### Properties
* **firewallPolicies**: [SubResource](#subresource)[] (ReadOnly): List of references to Firewall Policies resources that this IpGroups is associated with.
* **firewalls**: [SubResource](#subresource)[] (ReadOnly): List of references to Firewall resources that this IpGroups is associated with.
* **ipAddresses**: string[]: IpAddresses/IpAddressPrefixes in the IpGroups resource.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the IpGroups resource.

## IPPrefixesList
### Properties
* **ipPrefixes**: string[]: IP Prefix value.

## IPRule
### Properties
* **addressPrefix**: string: Specifies the IP or IP range in CIDR format. Only IPV4 address is allowed.

## IpsecPolicy
### Properties
* **dhGroup**: 'DHGroup1' | 'DHGroup14' | 'DHGroup2' | 'DHGroup2048' | 'DHGroup24' | 'ECP256' | 'ECP384' | 'None' | string (Required): The DH Group used in IKE Phase 1 for initial SA.
* **ikeEncryption**: 'AES128' | 'AES192' | 'AES256' | 'DES' | 'DES3' | 'GCMAES128' | 'GCMAES256' | string (Required): The IKE encryption algorithm (IKE phase 2).
* **ikeIntegrity**: 'GCMAES128' | 'GCMAES256' | 'MD5' | 'SHA1' | 'SHA256' | 'SHA384' | string (Required): The IKE integrity algorithm (IKE phase 2).
* **ipsecEncryption**: 'AES128' | 'AES192' | 'AES256' | 'DES' | 'DES3' | 'GCMAES128' | 'GCMAES192' | 'GCMAES256' | 'None' | string (Required): The IPSec encryption algorithm (IKE phase 1).
* **ipsecIntegrity**: 'GCMAES128' | 'GCMAES192' | 'GCMAES256' | 'MD5' | 'SHA1' | 'SHA256' | string (Required): The IPSec integrity algorithm (IKE phase 1).
* **pfsGroup**: 'ECP256' | 'ECP384' | 'None' | 'PFS1' | 'PFS14' | 'PFS2' | 'PFS2048' | 'PFS24' | 'PFSMM' | string (Required): The Pfs Group used in IKE Phase 2 for new child SA.
* **saDataSizeKilobytes**: int (Required): The IPSec Security Association (also called Quick Mode or Phase 2 SA) payload size in KB for a site to site VPN tunnel.
* **saLifeTimeSeconds**: int (Required): The IPSec Security Association (also called Quick Mode or Phase 2 SA) lifetime in seconds for a site to site VPN tunnel.

## IpTag
### Properties
* **firstPartyServiceTagId**: string: The resource ID of the first party service tag associated with the IP tag.
* **ipTagType**: string: The IP tag type. Example: FirstPartyUsage.
* **tag**: string: The value of the IP tag associated with the public IP. Example: SQL.

## IPTraffic
### Properties
* **destinationIps**: string[] (Required): List of destination IP addresses of the traffic..
* **destinationPorts**: string[] (Required): The destination ports of the traffic.
* **protocols**: ('Any' | 'ICMP' | 'TCP' | 'UDP' | string)[] (Required)
* **sourceIps**: string[] (Required): List of source IP addresses of the traffic..
* **sourcePorts**: string[] (Required): The source ports of the traffic.

## Ipv6CircuitConnectionConfig
### Properties
* **addressPrefix**: string: /125 IP address space to carve out customer addresses for global reach.
* **circuitConnectionStatus**: 'Connected' | 'Connecting' | 'Disconnected' | string (ReadOnly): Express Route Circuit connection state.

## Ipv6ExpressRouteCircuitPeeringConfig
### Properties
* **microsoftPeeringConfig**: [ExpressRouteCircuitPeeringConfig](#expressroutecircuitpeeringconfig): The Microsoft peering configuration.
* **primaryPeerAddressPrefix**: string: The primary address prefix.
* **routeFilter**: [SubResource](#subresource): The reference to the RouteFilter resource.
* **secondaryPeerAddressPrefix**: string: The secondary address prefix.
* **state**: 'Disabled' | 'Enabled' | string: The state of peering.

## KubeLabelSelector
### Properties
* **matchExpressions**: [LabelSelectorExpression](#labelselectorexpression)[]: matchExpressions is a list of label selector requirements. The requirements are ANDed.
* **matchLabels**: [KubeLabelSelectorMatchLabels](#kubelabelselectormatchlabels): matchLabels is a map of {key,value} pairs. A single {key,value} in the matchLabels
map is equivalent to an element of matchExpressions, whose key field is "key", the
operator is "In", and the values array contains only "value". The requirements are ANDed.

## KubeLabelSelectorMatchLabels
### Properties
### Additional Properties
* **Additional Properties Type**: string

## LabelSelectorExpression
### Properties
* **key**: string: key is a string of 63 characters or less, and must consist of alphanumeric characters,
'-', '_' or '.'.
* **operator**: 'DoesNotExist' | 'Exists' | 'In' | 'NotIn' | string: operator represents a key's relationship to a set of values.
Valid operators are In, NotIn, Exists and DoesNotExist.
* **values**: string[]: values is an array of string values. If the operator is In or NotIn,
the values array must be non-empty. If the operator is Exists or DoesNotExist,
the values array must be empty.

## LoadBalancerBackendAddress
### Properties
* **name**: string: Name of the backend address.
* **properties**: [LoadBalancerBackendAddressPropertiesFormat](#loadbalancerbackendaddresspropertiesformat): Properties of load balancer backend address pool.

## LoadBalancerBackendAddressPropertiesFormat
### Properties
* **adminState**: 'Down' | 'None' | 'Up' | string: A list of administrative states which once set can override health probe so that Load Balancer will always forward new connections to backend, or deny new connections and reset existing connections.
* **inboundNatRulesPortMapping**: [NatRulePortMapping](#natruleportmapping)[] (ReadOnly): Collection of inbound NAT rule port mappings.
* **ipAddress**: string: IP Address belonging to the referenced virtual network.
* **loadBalancerFrontendIPConfiguration**: [SubResource](#subresource): Reference to the frontend ip address configuration defined in regional loadbalancer.
* **networkInterfaceIPConfiguration**: [SubResource](#subresource) (ReadOnly): Reference to IP address defined in network interfaces.
* **subnet**: [SubResource](#subresource): Reference to an existing subnet.
* **virtualNetwork**: [SubResource](#subresource): Reference to an existing virtual network.

## LoadBalancerHealthPerRule
### Properties
* **down**: int: Number of backend instances associated to the LB rule that are considered unhealthy.
* **loadBalancerBackendAddresses**: [LoadBalancerHealthPerRulePerBackendAddress](#loadbalancerhealthperruleperbackendaddress)[]: Information about the health per rule of the backend addresses.
* **up**: int: Number of backend instances associated to the LB rule that are considered healthy.

## LoadBalancerHealthPerRulePerBackendAddress
### Properties
* **ipAddress**: string: The IP address belonging to the backend address.
* **networkInterfaceIPConfigurationId**: string: Resource ID of the Network Interface IP Configuration.
* **reason**: string: The explanation of the State
* **state**: string: The current health of the backend instances that is associated to the LB rule.

## LoadBalancerPropertiesFormat
### Properties
* **backendAddressPools**: [BackendAddressPool](#backendaddresspool)[]: Collection of backend address pools used by a load balancer.
* **frontendIPConfigurations**: [FrontendIPConfiguration](#frontendipconfiguration)[]: Object representing the frontend IPs to be used for the load balancer.
* **inboundNatPools**: [InboundNatPool](#inboundnatpool)[]: Defines an external port range for inbound NAT to a single backend port on NICs associated with a load balancer. Inbound NAT rules are created automatically for each NIC associated with the Load Balancer using an external port from this range. Defining an Inbound NAT pool on your Load Balancer is mutually exclusive with defining inbound NAT rules. Inbound NAT pools are referenced from virtual machine scale sets. NICs that are associated with individual virtual machines cannot reference an inbound NAT pool. They have to reference individual inbound NAT rules.
* **inboundNatRules**: [InboundNatRule](#inboundnatrule)[]: Collection of inbound NAT Rules used by a load balancer. Defining inbound NAT rules on your load balancer is mutually exclusive with defining an inbound NAT pool. Inbound NAT pools are referenced from virtual machine scale sets. NICs that are associated with individual virtual machines cannot reference an Inbound NAT pool. They have to reference individual inbound NAT rules.
* **loadBalancingRules**: [LoadBalancingRule](#loadbalancingrule)[]: Object collection representing the load balancing rules Gets the provisioning.
* **mode**: 'Advanced' | string: The load balancer mode. Set to `Advanced` to enable additional capabilities on a Standard SKU load balancer. Advanced mode must be specified at creation and cannot be changed afterward.
* **outboundRules**: [OutboundRule](#outboundrule)[]: The outbound rules.
* **probes**: [Probe](#probe)[]: Collection of probe objects used in the load balancer.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the load balancer resource.
* **resourceGuid**: string (ReadOnly): The resource GUID property of the load balancer resource.
* **scope**: 'Private' | 'Public' | string: Indicates the scope of the load balancer: external (Public) or internal (Private).

## LoadBalancerSku
### Properties
* **name**: 'Basic' | 'Gateway' | 'Service' | 'Standard' | string: Name of a load balancer SKU.
* **tier**: 'Global' | 'Regional' | string: Tier of a load balancer SKU.

## LoadBalancerVipSwapRequest
### Properties
* **frontendIPConfigurations**: [LoadBalancerVipSwapRequestFrontendIPConfiguration](#loadbalancervipswaprequestfrontendipconfiguration)[]: A list of frontend IP configuration resources that should swap VIPs.

## LoadBalancerVipSwapRequestFrontendIPConfiguration
### Properties
* **id**: string: The ID of frontend IP configuration resource.
* **properties**: [LoadBalancerVipSwapRequestFrontendIPConfigurationProperties](#loadbalancervipswaprequestfrontendipconfigurationproperties): The properties of VIP swap request's frontend IP configuration object.

## LoadBalancerVipSwapRequestFrontendIPConfigurationProperties
### Properties
* **publicIPAddress**: [SubResource](#subresource): A reference to public IP address resource.

## LoadBalancingRule
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: Name of the resource.
* **properties**: [LoadBalancingRulePropertiesFormat](#loadbalancingrulepropertiesformat): Properties of load balancer load balancing rule.
* **type**: string (ReadOnly): Resource type.

## LoadBalancingRulePropertiesFormat
### Properties
* **backendAddressPool**: [SubResource](#subresource): A reference to a pool of DIPs. Inbound traffic is randomly load balanced across IPs in the backend IPs.
* **backendAddressPools**: [SubResource](#subresource)[]: An array of references to pool of DIPs.
* **backendPort**: int: The port used for internal connections on the endpoint. Acceptable values are between 0 and 65535. Note that value 0 enables "Any Port".
* **disableOutboundSnat**: bool: Configures SNAT for the VMs in the backend pool to use the publicIP address specified in the frontend of the load balancing rule.
* **enableConnectionTracking**: bool: Enables UDP flow tracking for the load balancing rule. This property is retained for rule-level configuration compatibility. When enableConnectionTracking is specified on the associated frontend IP configuration, the frontend setting takes precedence.
* **enableFloatingIP**: bool: Configures a virtual machine's endpoint for the floating IP capability required to configure a SQL AlwaysOn Availability Group. This setting is required when using the SQL AlwaysOn Availability Groups in SQL server. This setting can't be changed after you create the endpoint.
* **enableTcpReset**: bool: Receive bidirectional TCP Reset on TCP flow idle timeout or unexpected connection termination. This element is only used when the protocol is set to TCP.
* **frontendIPConfiguration**: [SubResource](#subresource): A reference to frontend IP addresses.
* **frontendPort**: int (Required): The port for the external endpoint. Port numbers for each rule must be unique within the Load Balancer. Acceptable values are between 0 and 65534. Note that value 0 enables "Any Port".
* **idleTimeoutInMinutes**: int: The timeout for the TCP idle connection. The value can be set between 4 and 30 minutes. The default value is 4 minutes. This element is only used when the protocol is set to TCP.
* **loadDistribution**: 'Default' | 'SourceIP' | 'SourceIPProtocol' | string: The load distribution policy for this rule.
* **probe**: [SubResource](#subresource): The reference to the load balancer probe used by the load balancing rule.
* **protocol**: 'All' | 'Quic' | 'Tcp' | 'Udp' | string (Required): The reference to the transport protocol used by the load balancing rule.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the load balancing rule resource.

## LocalNetworkGateway
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **location**: string: Resource location.
* **name**: string (ReadOnly): Resource name.
* **properties**: [LocalNetworkGatewayPropertiesFormat](#localnetworkgatewaypropertiesformat) (Required): Properties of the local network gateway.
* **tags**: [ResourceTags](#resourcetags): Resource tags.
* **type**: string (ReadOnly): Resource type.

## LocalNetworkGatewayPropertiesFormat
### Properties
* **bgpSettings**: [BgpSettings](#bgpsettings): Local network gateway's BGP speaker settings.
* **fqdn**: string: FQDN of local network gateway.
* **gatewayIpAddress**: string: IP address of local network gateway.
* **localNetworkAddressSpace**: [AddressSpace](#addressspace): Local network site address space.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the local network gateway resource.
* **resourceGuid**: string (ReadOnly): The resource GUID property of the local network gateway resource.

## ManagedRuleGroupOverride
### Properties
* **ruleGroupName**: string (Required): The managed rule group to override.
* **rules**: [ManagedRuleOverride](#managedruleoverride)[]: List of rules that will be disabled. If none specified, all rules in the group will be disabled.

## ManagedRuleOverride
### Properties
* **action**: 'Allow' | 'AnomalyScoring' | 'Block' | 'CAPTCHA' | 'JSChallenge' | 'Log' | string: Describes the override action to be applied when rule matches.
* **ruleId**: string (Required): Identifier for the managed rule.
* **sensitivity**: 'High' | 'Low' | 'Medium' | string: Describes the override sensitivity to be applied when rule matches.
* **state**: 'Disabled' | 'Enabled' | string: The state of the managed rule. Defaults to Disabled if not specified.

## ManagedRulesDefinition
### Properties
* **exceptions**: [ExceptionEntry](#exceptionentry)[]: The exceptions that are applied on the policy.
* **exclusions**: [OwaspCrsExclusionEntry](#owaspcrsexclusionentry)[]: The Exclusions that are applied on the policy.
* **managedRuleSets**: [ManagedRuleSet](#managedruleset)[] (Required): The managed rule sets that are associated with the policy.

## ManagedRuleSet
### Properties
* **computedDisabledRules**: [ManagedRuleSetRuleGroup](#managedrulesetrulegroup)[] (ReadOnly): Stores the final list of disabled rule groups
* **ruleGroupOverrides**: [ManagedRuleGroupOverride](#managedrulegroupoverride)[]: Defines the rule group overrides to apply to the rule set.
* **ruleSetType**: string (Required): Defines the rule set type to use.
* **ruleSetVersion**: string (Required): Defines the version of the rule set to use.

## ManagedRuleSetRuleGroup
### Properties
* **ruleGroupName**: string (Required): Name of the rule group
* **rules**: int[]: List of rules within the rule group

## ManagedServiceIdentity
### Properties
* **principalId**: string (ReadOnly): The principal id of the system assigned identity. This property will only be provided for a system assigned identity.
* **tenantId**: string (ReadOnly): The tenant id of the system assigned identity. This property will only be provided for a system assigned identity.
* **type**: 'None' | 'SystemAssigned' | 'SystemAssigned, UserAssigned' | 'UserAssigned': The type of identity used for the resource. The type 'SystemAssigned, UserAssigned' includes both an implicitly created identity and a set of user assigned identities. The type 'None' will remove any identities from the virtual machine.
* **userAssignedIdentities**: [ManagedServiceIdentityUserAssignedIdentities](#managedserviceidentityuserassignedidentities): The list of user identities associated with resource. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.

## ManagedServiceIdentityUserAssignedIdentities
### Properties
### Additional Properties
* **Additional Properties Type**: [ManagedServiceIdentityUserAssignedIdentities](#managedserviceidentityuserassignedidentities)

## ManagedServiceIdentityUserAssignedIdentities
### Properties
* **clientId**: string (ReadOnly): The client id of user assigned identity.
* **principalId**: string (ReadOnly): The principal id of user assigned identity.

## MatchCondition
### Properties
* **matchValues**: string[] (Required): Match value.
* **matchVariables**: [MatchVariable](#matchvariable)[] (Required): List of match variables.
* **negationConditon**: bool: Whether this is negate condition or not.
* **operator**: 'Any' | 'BeginsWith' | 'Contains' | 'EndsWith' | 'Equal' | 'GeoMatch' | 'GreaterThan' | 'GreaterThanOrEqual' | 'IPMatch' | 'LessThan' | 'LessThanOrEqual' | 'Regex' | string (Required): The operator to be matched.
* **transforms**: ('HtmlEntityDecode' | 'Lowercase' | 'RemoveNulls' | 'Trim' | 'Uppercase' | 'UrlDecode' | 'UrlEncode' | string)[]: List of transforms.

## MatchedRule
### Properties
* **action**: string: The network traffic is allowed or denied. Possible values are 'Allow' and 'Deny'.
* **ruleName**: string: Name of the matched network security rule.

## MatchVariable
### Properties
* **selector**: string: The selector of match variable.
* **variableName**: 'PostArgs' | 'QueryString' | 'RemoteAddr' | 'RequestBody' | 'RequestCookies' | 'RequestHeaders' | 'RequestMethod' | 'RequestUri' | string (Required): Match Variable.

## Metric
### Properties
* **name**: string: The metric name.
* **unit**: string: The metric unit.
* **value**: int: The metric value.

## MigratedPools
### Properties
* **migratedPools**: string[]: A list of pools migrated from Nic based to IP based pool

## MigrateExpressRouteCircuitHealthCheckDetails
### Properties
* **portMigrationInfos**: [PortMigrationInfo](#portmigrationinfo)[]: Per-port migration details.

## MigrateExpressRouteCircuitHealthCheckResponse
### Properties
* **details**: [MigrateExpressRouteCircuitHealthCheckDetails](#migrateexpressroutecircuithealthcheckdetails): Detailed health check information for migration.
* **failureReason**: string: The failure reason if the migration operation failed.
* **newCrossConnectionUrl**: string: The URL of the new cross connection after migration.
* **newSTag**: string: The new service tag assigned after migration.
* **phase**: string: The current phase of the migration operation.
* **preparedAt**: string: The timestamp when the migration was prepared.
* **prepareExpiryTime**: string: The expiry time for the prepare phase.
* **shouldRollback**: bool: Indicates whether rollback should be performed.
* **status**: string: The overall status of the migration operation.

## MigrateExpressRouteCircuitRequest
### Properties
* **portId**: string: The port identifier used for shutDownBgp, migrate, restoreBgp, and rollback operations.
* **targetPeeringLocation**: string: The target peering location for circuit migration.
* **targetPortMapping**: [PortMapping](#portmapping)[]: The source-to-target port mappings for circuit migration.

## MigrateExpressRouteCircuitValidateAndHealthCheckRequest
### Properties
* **targetPeeringLocation**: string (Required): The target peering location for circuit migration.
* **targetPortMapping**: [PortMapping](#portmapping)[] (Required): The source-to-target port mappings for circuit migration.

## MigrateExpressRouteCircuitValidateResponse
### Properties
* **status**: string: The validation status.

## MigrateLoadBalancerToIpBasedRequest
### Properties
* **pools**: string[]: A list of pool names that should be migrated from Nic based to IP based pool

## MoveIpConfigurationItem
### Properties
* **sourceIpConfiguration**: [MoveIpConfigurationResourceReference](#moveipconfigurationresourcereference) (Required): The source IP configuration to move from.
* **targetIpConfiguration**: [MoveIpConfigurationResourceReference](#moveipconfigurationresourcereference) (Required): The target IP configuration to move to.

## MoveIpConfigurationResourceReference
### Properties
* **id**: string (Required): The ARM resource ID of the IP configuration.

## MoveIpConfigurationsRequest
### Properties
* **moveIpConfigurationItems**: [MoveIpConfigurationItem](#moveipconfigurationitem)[] (Required): A list of IP configuration move items.

## NatGateway
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **location**: string: Resource location.
* **name**: string (ReadOnly): Resource name.
* **properties**: [NatGatewayPropertiesFormat](#natgatewaypropertiesformat): Nat Gateway properties.
* **sku**: [NatGatewaySku](#natgatewaysku): The nat gateway SKU.
* **tags**: [ResourceTags](#resourcetags): Resource tags.
* **type**: string (ReadOnly): Resource type.
* **zones**: string[]: A list of availability zones denoting the zone in which Nat Gateway should be deployed.

## NatGatewayPropertiesFormat
### Properties
* **idleTimeoutInMinutes**: int: The idle timeout of the nat gateway.
* **nat64**: 'Disabled' | 'Enabled' | 'None' | string: Whether Nat64 is enabled for the NAT gateway resource.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the NAT gateway resource.
* **publicIpAddresses**: [SubResource](#subresource)[]: An array of public ip addresses V4 associated with the nat gateway resource.
* **publicIpAddressesV6**: [SubResource](#subresource)[]: An array of public ip addresses V6 associated with the nat gateway resource.
* **publicIpPrefixes**: [SubResource](#subresource)[]: An array of public ip prefixes V4 associated with the nat gateway resource.
* **publicIpPrefixesV6**: [SubResource](#subresource)[]: An array of public ip prefixes V6 associated with the nat gateway resource.
* **resourceGuid**: string (ReadOnly): The resource GUID property of the NAT gateway resource.
* **serviceGateway**: [SubResource](#subresource): Reference to an existing service gateway.
* **sourceVirtualNetwork**: [SubResource](#subresource): A reference to the source virtual network using this nat gateway resource.
* **subnets**: [SubResource](#subresource)[] (ReadOnly): An array of references to the subnets using this nat gateway resource.

## NatGatewaySku
### Properties
* **name**: 'Standard' | 'StandardV2' | string: Name of Nat Gateway SKU.

## NatRulePortMapping
### Properties
* **backendPort**: int: Backend port.
* **frontendPort**: int: Frontend port.
* **inboundNatRuleName**: string: Name of inbound NAT rule.

## NetworkConfigurationDiagnosticParameters
### Properties
* **profiles**: [NetworkConfigurationDiagnosticProfile](#networkconfigurationdiagnosticprofile)[] (Required): List of network configuration diagnostic profiles.
* **targetResourceId**: string (Required): The ID of the target resource to perform network configuration diagnostic. Valid options are VM, NetworkInterface, VMSS/NetworkInterface and Application Gateway.
* **verbosityLevel**: 'Full' | 'Minimum' | 'Normal' | string: Verbosity level.

## NetworkConfigurationDiagnosticProfile
### Properties
* **destination**: string (Required): Traffic destination. Accepted values are: '*', IP Address/CIDR, Service Tag.
* **destinationPort**: string (Required): Traffic destination port. Accepted values are '*' and a single port in the range (0 - 65535).
* **direction**: 'Inbound' | 'Outbound' | string (Required): The direction of the traffic.
* **protocol**: string (Required): Protocol to be verified on. Accepted values are '*', TCP, UDP.
* **source**: string (Required): Traffic source. Accepted values are '*', IP Address/CIDR, Service Tag.

## NetworkConfigurationDiagnosticResponse
### Properties
* **results**: [NetworkConfigurationDiagnosticResult](#networkconfigurationdiagnosticresult)[] (ReadOnly): List of network configuration diagnostic results.

## NetworkConfigurationDiagnosticResult
### Properties
* **networkSecurityGroupResult**: [NetworkSecurityGroupResult](#networksecuritygroupresult): Network security group result.
* **profile**: [NetworkConfigurationDiagnosticProfile](#networkconfigurationdiagnosticprofile): Network configuration diagnostic profile.

## NetworkGroupProperties
### Properties
* **description**: string: A description of the network group.
* **memberType**: 'Subnet' | 'VirtualNetwork' | string: The type of the group member.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the scope assignment resource.
* **resourceGuid**: string (ReadOnly): Unique identifier for this resource.

## NetworkIntentPolicy
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **location**: string: Resource location.
* **name**: string (ReadOnly): Resource name.
* **tags**: [ResourceTags](#resourcetags): Resource tags.
* **type**: string (ReadOnly): Resource type.

## NetworkIntentPolicyConfiguration
### Properties
* **networkIntentPolicyName**: string: The name of the Network Intent Policy for storing in target subscription.
* **sourceNetworkIntentPolicy**: [NetworkIntentPolicy](#networkintentpolicy): Source network intent policy.

## NetworkInterface
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **extendedLocation**: [ExtendedLocation](#extendedlocation): The extended location of the network interface.
* **id**: string: Resource ID.
* **location**: string: Resource location.
* **name**: string (ReadOnly): Resource name.
* **properties**: [NetworkInterfacePropertiesFormat](#networkinterfacepropertiesformat): Properties of the network interface.
* **tags**: [ResourceTags](#resourcetags): Resource tags.
* **type**: string (ReadOnly): Resource type.

## NetworkInterfaceAssociation
### Properties
* **id**: string (ReadOnly): Network interface ID.
* **securityRules**: [SecurityRule](#securityrule)[]: Collection of custom security rules.

## NetworkInterfaceDnsSettings
### Properties
* **appliedDnsServers**: string[] (ReadOnly): If the VM that uses this NIC is part of an Availability Set, then this list will have the union of all DNS servers from all NICs that are part of the Availability Set. This property is what is configured on each of those VMs.
* **dnsServers**: string[]: List of DNS servers IP addresses. Use 'AzureProvidedDNS' to switch to azure provided DNS resolution. 'AzureProvidedDNS' value cannot be combined with other IPs, it must be the only value in dnsServers collection.
* **internalDnsNameLabel**: string: Relative DNS name for this NIC used for internal communications between VMs in the same virtual network.
* **internalDomainNameSuffix**: string (ReadOnly): Even if internalDnsNameLabel is not specified, a DNS entry is created for the primary NIC of the VM. This DNS name can be constructed by concatenating the VM name with the value of internalDomainNameSuffix.
* **internalFqdn**: string (ReadOnly): Fully qualified DNS name supporting internal communications between VMs in the same virtual network.

## NetworkInterfaceIPConfiguration
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: Name of the resource.
* **properties**: [NetworkInterfaceIPConfigurationPropertiesFormat](#networkinterfaceipconfigurationpropertiesformat): Network interface IP configuration properties.
* **type**: string (ReadOnly): Resource type.

## NetworkInterfaceIPConfigurationPrivateLinkConnectionProperties
### Properties
* **fqdns**: string[] (ReadOnly): List of FQDNs for current private link connection.
* **groupId**: string (ReadOnly): The group ID for current private link connection.
* **requiredMemberName**: string (ReadOnly): The required member name for current private link connection.

## NetworkInterfaceIPConfigurationPropertiesFormat
### Properties
* **applicationGatewayBackendAddressPools**: [ApplicationGatewayBackendAddressPool](#applicationgatewaybackendaddresspool)[]: The reference to ApplicationGatewayBackendAddressPool resource.
* **applicationSecurityGroups**: [ApplicationSecurityGroup](#applicationsecuritygroup)[]: Application security groups in which the IP configuration is included.
* **gatewayLoadBalancer**: [SubResource](#subresource): The reference to gateway load balancer frontend IP.
* **loadBalancerBackendAddressPools**: [BackendAddressPool](#backendaddresspool)[]: The reference to LoadBalancerBackendAddressPool resource.
* **loadBalancerInboundNatRules**: [InboundNatRule](#inboundnatrule)[]: A list of references of LoadBalancerInboundNatRules.
* **primary**: bool: Whether this is a primary customer address on the network interface.
* **privateIPAddress**: string: Private IP address of the IP configuration. It can be a single IP address or a CIDR block in the format <address>/<prefix-length>.
* **privateIPAddressPrefixLength**: int {minValue: 1, maxValue: 128}: The private IP address prefix length. If specified and the allocation method is dynamic, the service will allocate a CIDR block instead of a single IP address.
* **privateIPAddressVersion**: 'IPv4' | 'IPv6' | string: Whether the specific IP configuration is IPv4 or IPv6. Default is IPv4.
* **privateIPAllocationMethod**: 'Dynamic' | 'Static' | string: The private IP address allocation method.
* **privateLinkConnectionProperties**: [NetworkInterfaceIPConfigurationPrivateLinkConnectionProperties](#networkinterfaceipconfigurationprivatelinkconnectionproperties) (ReadOnly): PrivateLinkConnection properties for the network interface.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the network interface IP configuration.
* **publicIPAddress**: [PublicIPAddress](#publicipaddress): Public IP address bound to the IP configuration.
* **subnet**: [Subnet](#subnet): Subnet bound to the IP configuration.
* **virtualNetworkTaps**: [VirtualNetworkTap](#virtualnetworktap)[]: The reference to Virtual Network Taps.

## NetworkInterfacePropertiesFormat
### Properties
* **auxiliaryMode**: 'AcceleratedConnections' | 'Floating' | 'MaxConnections' | 'None' | string: Auxiliary mode of Network Interface resource.
* **auxiliarySku**: 'A1' | 'A2' | 'A4' | 'A8' | 'None' | string: Auxiliary sku of Network Interface resource.
* **defaultOutboundConnectivityEnabled**: bool (ReadOnly): Whether default outbound connectivity for nic was configured or not.
* **disableTcpStateTracking**: bool: Indicates whether to disable tcp state tracking.
* **dnsSettings**: [NetworkInterfaceDnsSettings](#networkinterfacednssettings): The DNS settings in network interface.
* **dscpConfiguration**: [SubResource](#subresource) (ReadOnly): A reference to the dscp configuration to which the network interface is linked.
* **enableAcceleratedNetworking**: bool: If the network interface is configured for accelerated networking. Not applicable to VM sizes which require accelerated networking.
* **enableIPForwarding**: bool: Indicates whether IP forwarding is enabled on this network interface.
* **hostedWorkloads**: string[] (ReadOnly): A list of references to linked BareMetal resources.
* **ipConfigurations**: [NetworkInterfaceIPConfiguration](#networkinterfaceipconfiguration)[]: A list of IPConfigurations of the network interface.
* **macAddress**: string (ReadOnly): The MAC address of the network interface.
* **migrationPhase**: 'Abort' | 'Commit' | 'Committed' | 'None' | 'Prepare' | string: Migration phase of Network Interface resource.
* **networkAdapterIndex**: int {minValue: 0}: The index of the physical network adapter.
* **networkSecurityGroup**: [NetworkSecurityGroup](#networksecuritygroup): The reference to the NetworkSecurityGroup resource.
* **nicType**: 'Elastic' | 'Standard' | string: Type of Network Interface resource.
* **primary**: bool (ReadOnly): Whether this is a primary network interface on a virtual machine.
* **privateEndpoint**: [PrivateEndpoint](#privateendpoint) (ReadOnly): A reference to the private endpoint to which the network interface is linked.
* **privateLinkService**: [PrivateLinkService](#privatelinkservice): Privatelinkservice of the network interface resource.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the network interface resource.
* **resourceGuid**: string (ReadOnly): The resource GUID property of the network interface resource.
* **tapConfigurations**: [NetworkInterfaceTapConfiguration](#networkinterfacetapconfiguration)[] (ReadOnly): A list of TapConfigurations of the network interface.
* **virtualMachine**: [SubResource](#subresource) (ReadOnly): The reference to a virtual machine.
* **vnetEncryptionSupported**: bool (ReadOnly): Whether the virtual machine this nic is attached to supports encryption.
* **workloadType**: string: WorkloadType of the NetworkInterface for BareMetal resources

## NetworkInterfaceTapConfiguration
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: Name of the resource.
* **properties**: [NetworkInterfaceTapConfigurationPropertiesFormat](#networkinterfacetapconfigurationpropertiesformat): Properties of the Virtual Network Tap configuration.
* **type**: string (ReadOnly): Resource type.

## NetworkInterfaceTapConfigurationPropertiesFormat
### Properties
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the network interface tap configuration resource.
* **virtualNetworkTap**: [VirtualNetworkTap](#virtualnetworktap): The reference to the Virtual Network Tap resource.

## NetworkManagerCommit
### Properties
* **commitId**: string (ReadOnly): Commit Id.
* **commitType**: 'Connectivity' | 'Routing' | 'SecurityAdmin' | 'SecurityUser' | string (Required): Commit Type.
* **configurationIds**: string[]: List of configuration ids.
* **targetLocations**: string[] (Required): List of target locations.

## NetworkManagerConnectionProperties
### Properties
* **connectionState**: 'Conflict' | 'Connected' | 'Pending' | 'Rejected' | 'Revoked' | string (ReadOnly): Connection state.
* **description**: string: A description of the network manager connection.
* **networkManagerId**: string: Network Manager Id.

## NetworkManagerDeploymentStatus
### Properties
* **commitTime**: string: Commit Time.
* **configurationIds**: string[]: List of configuration ids.
* **deploymentStatus**: 'Deployed' | 'Deploying' | 'Failed' | 'NotStarted' | string: Deployment Status.
* **deploymentType**: 'Connectivity' | 'Routing' | 'SecurityAdmin' | 'SecurityUser' | string: Configuration Deployment Type.
* **errorMessage**: string: Error Message.
* **region**: string: Region Name.

## NetworkManagerDeploymentStatusListResult
### Properties
* **skipToken**: string: When present, the value can be passed to a subsequent query call (together with the same query and scopes used in the current request) to retrieve the next page of data.
* **value**: [NetworkManagerDeploymentStatus](#networkmanagerdeploymentstatus)[]: Gets a page of Network Manager Deployment Status

## NetworkManagerDeploymentStatusParameter
### Properties
* **deploymentTypes**: ('Connectivity' | 'Routing' | 'SecurityAdmin' | 'SecurityUser' | string)[]: List of deployment types.
* **regions**: string[]: List of locations.
* **skipToken**: string: Continuation token for pagination, capturing the next page size and offset, as well as the context of the query.

## NetworkManagerEffectiveConnectivityConfigurationListResult
### Properties
* **skipToken**: string: When present, the value can be passed to a subsequent query call (together with the same query and scopes used in the current request) to retrieve the next page of data.
* **value**: [EffectiveConnectivityConfiguration](#effectiveconnectivityconfiguration)[]: Gets a page of NetworkManagerEffectiveConnectivityConfiguration

## NetworkManagerEffectiveSecurityAdminRulesListResult
### Properties
* **skipToken**: string: When present, the value can be passed to a subsequent query call (together with the same query and scopes used in the current request) to retrieve the next page of data.
* **value**: [EffectiveBaseSecurityAdminRule](#effectivebasesecurityadminrule)[]: Gets a page of NetworkManagerEffectiveSecurityAdminRules

## NetworkManagerProperties
### Properties
* **description**: string: A description of the network manager.
* **networkManagerScopeAccesses**: ('Connectivity' | 'Routing' | 'SecurityAdmin' | 'SecurityUser' | string)[]: Scope Access.
* **networkManagerScopes**: [NetworkManagerPropertiesNetworkManagerScopes](#networkmanagerpropertiesnetworkmanagerscopes) (Required): Scope of Network Manager.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the network manager resource.
* **resourceGuid**: string (ReadOnly): Unique identifier for this resource.

## NetworkManagerPropertiesNetworkManagerScopes
### Properties
* **crossTenantScopes**: [CrossTenantScopes](#crosstenantscopes)[] (ReadOnly): List of cross tenant scopes.
* **managementGroups**: string[]: List of management groups.
* **subscriptions**: string[]: List of subscriptions.

## NetworkManagerRoutingConfigurationPropertiesFormat
### Properties
* **description**: string: A description of the routing configuration.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the resource.
* **resourceGuid**: string (ReadOnly): Unique identifier for this resource.
* **routeTableUsageMode**: 'ManagedOnly' | 'UseExisting' | string: Route table usage mode defines which route table will be used by the configuration. If not defined, this will default to 'ManagedOnly'.

## NetworkManagerRoutingGroupItem
### Properties
* **networkGroupId**: string (Required): Network manager group Id.

## NetworkManagerSecurityGroupItem
### Properties
* **networkGroupId**: string (Required): Network manager group Id.

## NetworkProfilePropertiesFormat
### Properties
* **containerNetworkInterfaceConfigurations**: [ContainerNetworkInterfaceConfiguration](#containernetworkinterfaceconfiguration)[]: List of chid container network interface configurations.
* **containerNetworkInterfaces**: [ContainerNetworkInterface](#containernetworkinterface)[] (ReadOnly): List of child container network interfaces.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the network profile resource.
* **resourceGuid**: string (ReadOnly): The resource GUID property of the network profile resource.

## NetworkSecurityGroup
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **location**: string: Resource location.
* **name**: string (ReadOnly): Resource name.
* **properties**: [NetworkSecurityGroupPropertiesFormat](#networksecuritygrouppropertiesformat): Properties of the network security group.
* **tags**: [ResourceTags](#resourcetags): Resource tags.
* **type**: string (ReadOnly): Resource type.

## NetworkSecurityGroupPropertiesFormat
### Properties
* **defaultSecurityRules**: [SecurityRule](#securityrule)[] (ReadOnly): The default security rules of network security group.
* **flowLogs**: [FlowLog](#flowlog)[] (ReadOnly): A collection of references to flow log resources.
* **flushConnection**: bool: When enabled, flows created from Network Security Group connections will be re-evaluated when rules are updates. Initial enablement will trigger re-evaluation.
* **networkInterfaces**: [NetworkInterface](#networkinterface)[] (ReadOnly): A collection of references to network interfaces.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the network security group resource.
* **resourceGuid**: string (ReadOnly): The resource GUID property of the network security group resource.
* **securityRules**: [SecurityRule](#securityrule)[]: A collection of security rules of the network security group.
* **subnets**: [Subnet](#subnet)[] (ReadOnly): A collection of references to subnets.

## NetworkSecurityGroupResult
### Properties
* **evaluatedNetworkSecurityGroups**: [EvaluatedNetworkSecurityGroup](#evaluatednetworksecuritygroup)[] (ReadOnly): List of results network security groups diagnostic.
* **securityRuleAccessResult**: 'Allow' | 'Deny' | string: The network traffic is allowed or denied.

## NetworkSecurityPerimeterProperties
### Properties
* **createMode**: 'Default' | 'GeoLinkedPerimeter' | string: The perimeter creation mode. When omitted, the createMode is set to Default. This property cannot be changed after creation.
* **perimeterGuid**: string (ReadOnly): perimeter guid of the network security perimeter.
* **provisioningState**: 'Accepted' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the scope assignment resource.
* **remotePerimeterId**: string: The resource ID of the primary network security perimeter in another region for which the geo-linked perimeter is created. Required when createMode is GeoLinkedPerimeter and empty for a primary perimeter. The source/primary perimeter can itself be a geo-linked perimeter. This property cannot be changed after creation. E.g. "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkSecurityPerimeters/{networkSecurityPerimeterName}"

## NetworkSecurityRulesEvaluationResult
### Properties
* **destinationMatched**: bool: Value indicating whether destination is matched.
* **destinationPortMatched**: bool: Value indicating whether destination port is matched.
* **name**: string: Name of the network security rule.
* **protocolMatched**: bool: Value indicating whether protocol is matched.
* **sourceMatched**: bool: Value indicating whether source is matched.
* **sourcePortMatched**: bool: Value indicating whether source port is matched.

## NetworkVirtualApplianceBootDiagnosticParameters
### Properties
* **consoleScreenshotStorageSasUrl**: string: Specifies the sas-url to the storage blob into which console screen shot for the requested instance will be written
* **instanceId**: int: The network virtual appliance instance id for which boot diagnostic logs is being requested
* **serialConsoleStorageSasUrl**: string: Specifies the sas-url to the storage blob into which serial console logs for the requested instance will be written

## NetworkVirtualApplianceCommitMigrationProperties
### Properties
* **migrationType**: 'MigrateToNewILBArchitecture' | 'MigrateToNewOSVersion' | string (Required): The type of migration workflow to commit.

## NetworkVirtualApplianceCommitMigrationRequest
### Properties
* **properties**: [NetworkVirtualApplianceCommitMigrationProperties](#networkvirtualappliancecommitmigrationproperties): Properties of the commit migration request.

## NetworkVirtualApplianceConnectionProperties
### Properties
* **asn**: int {minValue: 0, maxValue: 4294967295}: Network Virtual Appliance ASN.
* **bgpPeerAddress**: string[]: List of bgpPeerAddresses for the NVA instances
* **enableInternetSecurity**: bool: Enable internet security.
* **name**: string: The name of the resource.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the NetworkVirtualApplianceConnection resource.
* **routingConfiguration**: [RoutingConfiguration](#routingconfiguration): The Routing Configuration indicating the associated and propagated route tables on this connection.
* **tunnelIdentifier**: int {minValue: 0, maxValue: 4294967295}: Unique identifier for the connection.

## NetworkVirtualApplianceExecuteMigrationProperties
### Properties
* **migrationType**: 'MigrateToNewILBArchitecture' | 'MigrateToNewOSVersion' | string (Required): The type of migration workflow to execute.

## NetworkVirtualApplianceExecuteMigrationRequest
### Properties
* **properties**: [NetworkVirtualApplianceExecuteMigrationProperties](#networkvirtualapplianceexecutemigrationproperties): Properties of the execute migration request.

## NetworkVirtualApplianceInstanceId
### Properties
* **instanceId**: int: The network virtual appliance instance id for which boot diagnostic logs is being requested

## NetworkVirtualApplianceInstanceIds
### Properties
* **instanceIds**: string[]: The network virtual appliance instance ids. Omitting the network virtual appliance instance ids will result in the operation being performed on all virtual machines belonging to the network virtual appliance.

## NetworkVirtualApplianceLoadBalancerConfiguration
### Properties
* **idleTimeoutInMinutes**: int {minValue: 4, maxValue: 100}: The idle timeout of the load-balancing rule, in minutes. When omitted, the managed NVA platform default of 5 minutes is used. Values outside 4 through 100 are rejected with HTTP 400 InvalidParameter.
* **loadDistribution**: 'Default' | 'SourceIP' | 'SourceIPProtocol' | string: The load distribution policy. Default uses a five-tuple hash of source IP, destination IP, source port, destination port, and protocol. SourceIP uses a two-tuple hash of source IP and destination IP. SourceIPProtocol uses a three-tuple hash of source IP, destination IP, and protocol. When omitted, Default is used.

## NetworkVirtualApplianceMigrationStatus
### Properties
* **migrationPhase**: string: The current phase of the migration workflow (for example, Prepare, Execute, Commit, or Abort).
* **migrationPhaseStatus**: string: The detailed status of the current migration phase.
* **migrationType**: 'MigrateToNewILBArchitecture' | 'MigrateToNewOSVersion' | string: The type of migration workflow currently in progress or last performed.

## NetworkVirtualAppliancePrepareMigrationProperties
### Properties
* **marketPlaceVersion**: string: The marketplace version to migrate to. Applicable when migrationType is MigrateToNewOSVersion.
* **migrationType**: 'MigrateToNewILBArchitecture' | 'MigrateToNewOSVersion' | string (Required): The type of migration workflow to prepare.

## NetworkVirtualAppliancePrepareMigrationRequest
### Properties
* **properties**: [NetworkVirtualAppliancePrepareMigrationProperties](#networkvirtualappliancepreparemigrationproperties): Properties of the prepare migration request.

## NetworkVirtualAppliancePropertiesFormat
### Properties
* **additionalNics**: [VirtualApplianceAdditionalNicProperties](#virtualapplianceadditionalnicproperties)[]: Details required for Additional Network Interface. This property is not compatible with the NVA deployed in VNets.
* **addressFamily**: ('IPv4' | 'IPv6' | string)[] {maxLength: 2}: The address families to deploy the NVA in. ["IPv4", "IPv6"] deploys a dual-stack NVA (the vHub/VNet must also be dual-stack). ["IPv4"], an empty array, or omitting the field deploys an IPv4-only NVA. The value "IPv6" may only appear in combination with "IPv4"; standalone ["IPv6"] is reserved for future use and is rejected by the service today.
* **addressPrefix**: string (ReadOnly): Address Prefix.
* **addressPrefixV6**: string (ReadOnly): Address Prefix for Dual-Stack NVAs.
* **bootStrapConfigurationBlobs**: string[]: BootStrapConfigurationBlobs storage URLs.
* **cloudInitConfiguration**: string: CloudInitConfiguration string in plain text.
* **cloudInitConfigurationBlobs**: string[]: CloudInitConfigurationBlob storage URLs.
* **delegation**: [DelegationProperties](#delegationproperties): The delegation for the Virtual Appliance. Only appliable for SaaS NVA.
* **deploymentType**: string (ReadOnly): The deployment type. PartnerManaged for the SaaS NVA
* **inboundSecurityRules**: [SubResource](#subresource)[] (ReadOnly): List of references to InboundSecurityRules.
* **internetIngressPublicIps**: [InternetIngressPublicIpsProperties](#internetingresspublicipsproperties)[]: List of Resource Uri of Public IPs for Internet Ingress Scenario.
* **loadBalancerConfiguration**: [NetworkVirtualApplianceLoadBalancerConfiguration](#networkvirtualapplianceloadbalancerconfiguration): Configuration of the internal load balancer for a managed Network Virtual Appliance in a virtual hub or virtual network. Not applicable to partner-managed load balancers on SaaS NVAs. When omitted on create or update, Default distribution and a 5-minute idle timeout are used.
* **migrationStatus**: [NetworkVirtualApplianceMigrationStatus](#networkvirtualappliancemigrationstatus) (ReadOnly): The migration status of the Network Virtual Appliance.
* **networkProfile**: [NetworkVirtualAppliancePropertiesFormatNetworkProfile](#networkvirtualappliancepropertiesformatnetworkprofile): Network Profile containing configurations for Public and Private NIC.
* **nvaInterfaceConfigurations**: [NvaInterfaceConfigurationsProperties](#nvainterfaceconfigurationsproperties)[] {maxLength: 3}: The NVA in VNet interface configurations
* **nvaSku**: [VirtualApplianceSkuProperties](#virtualapplianceskuproperties): Network Virtual Appliance SKU.
* **partnerManagedResource**: [PartnerManagedResourceProperties](#partnermanagedresourceproperties): The delegation for the Virtual Appliance
* **privateIpAddress**: string (ReadOnly): A Internal Load Balancer's HA port frontend IP address. Can be used to set routes & UDR to load balance traffic between NVA instances
* **privateIpAddressV6**: string (ReadOnly): An Internal Load Balancer's HA port frontend IPv6 address. Can be used to set routes & UDR to load balance traffic between NVA instances. This field appears in dual-stack NVAs.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the resource.
* **sshPublicKey**: string: Public key for SSH login.
* **virtualApplianceAsn**: int {minValue: 0, maxValue: 4294967295}: VirtualAppliance ASN. Microsoft private, public and IANA reserved ASN are not supported.
* **virtualApplianceConnections**: [SubResource](#subresource)[] (ReadOnly): List of references to VirtualApplianceConnections.
* **virtualApplianceNics**: [VirtualApplianceNicProperties](#virtualappliancenicproperties)[] (ReadOnly): List of Virtual Appliance Network Interfaces.
* **virtualApplianceSites**: [SubResource](#subresource)[] (ReadOnly): List of references to VirtualApplianceSite.
* **virtualHub**: [SubResource](#subresource): The Virtual Hub where Network Virtual Appliance is being deployed.

## NetworkVirtualAppliancePropertiesFormatNetworkProfile
### Properties
* **networkInterfaceConfigurations**: [VirtualApplianceNetworkInterfaceConfiguration](#virtualappliancenetworkinterfaceconfiguration)[]

## NetworkVirtualApplianceSkuInstances
### Properties
* **instanceCount**: int (ReadOnly): Instance Count.
* **scaleUnit**: string (ReadOnly): Scale Unit.

## NetworkVirtualApplianceSkuPropertiesFormat
### Properties
* **availableScaleUnits**: [NetworkVirtualApplianceSkuInstances](#networkvirtualapplianceskuinstances)[]: The list of scale units available.
* **availableVersions**: string[] (ReadOnly): Available Network Virtual Appliance versions.
* **vendor**: string (ReadOnly): Network Virtual Appliance Sku vendor.

## NetworkWatcherPropertiesFormat
### Properties
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the network watcher resource.

## NextHopParameters
### Properties
* **destinationIPAddress**: string (Required): The destination IP address.
* **sourceIPAddress**: string (Required): The source IP address.
* **targetNicResourceId**: string: The NIC ID. (If VM has multiple NICs and IP forwarding is enabled on any of the nics, then this parameter must be specified. Otherwise optional).
* **targetResourceId**: string (Required): The resource identifier of the target resource against which the action is to be performed.

## NextHopResult
### Properties
* **nextHopIpAddress**: string: Next hop IP Address.
* **nextHopType**: 'HyperNetGateway' | 'Internet' | 'None' | 'VirtualAppliance' | 'VirtualApplianceEcmp' | 'VirtualNetworkGateway' | 'VnetLocal' | string: Next hop type.
* **routeTableId**: string: The resource identifier for the route table associated with the route being returned. If the route being returned does not correspond to any user created routes then this field will be the string 'System Route'.

## NspAccessRuleProperties
### Properties
* **addressPrefixes**: string[]: Inbound address prefixes (IPv4/IPv6)
* **direction**: 'Inbound' | 'Outbound' | string: Direction that specifies whether the access rules is inbound/outbound.
* **emailAddresses**: string[]: Outbound rules in email address format. This access rule type is currently unavailable for use.
* **fullyQualifiedDomainNames**: string[]: Outbound rules in fully qualified domain name format.
* **networkSecurityPerimeters**: [PerimeterBasedAccessRule](#perimeterbasedaccessrule)[] (ReadOnly): Rule specified by the perimeter id.
* **phoneNumbers**: string[]: Outbound rules in phone number format. This access rule type is currently unavailable for use.
* **provisioningState**: 'Accepted' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the scope assignment resource.
* **serviceTags**: string[]: Inbound rules of type service tag. This access rule type is currently unavailable for use.
* **subscriptions**: [SubscriptionId](#subscriptionid)[]: List of subscription ids

## NspAssociationProperties
### Properties
* **accessMode**: 'Audit' | 'Enforced' | 'Learning' | string: Access mode on the association.
* **hasProvisioningIssues**: string (ReadOnly): Specifies if there are provisioning issues
* **privateLinkResource**: [SubResource](#subresource): The PaaS resource to be associated.
* **profile**: [SubResource](#subresource): Profile id to which the PaaS resource is associated.
* **provisioningState**: 'Accepted' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the resource  association resource.

## NspLinkProperties
### Properties
* **autoApprovedRemotePerimeterResourceId**: string: Perimeter ARM Id for the remote NSP with which the link gets created in Auto-approval mode. It should be used when the NSP admin have Microsoft.Network/networkSecurityPerimeters/linkPerimeter/action permission on the remote NSP resource.
* **description**: string: A message passed to the owner of the remote NSP link resource with this connection request. In case of Auto-approved flow, it is default to 'Auto Approved'. Restricted to 140 chars.
* **localInboundProfiles**: string[]: Local Inbound profile names to which Inbound is allowed. Use ['*'] to allow inbound to all profiles.
* **localOutboundProfiles**: string[] (ReadOnly): Local Outbound profile names from which Outbound is allowed. In current version, it is readonly property and it's value is set to ['*'] to allow outbound from all profiles. In later version, user will be able to modify it.
* **provisioningState**: 'Accepted' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | 'WaitForRemoteCompletion' | string (ReadOnly): The provisioning state of the NSP Link resource.
* **remoteInboundProfiles**: string[]: Remote Inbound profile names to which Inbound is allowed. Use ['*'] to allow inbound to all profiles. This property can only be updated in auto-approval mode.
* **remoteOutboundProfiles**: string[] (ReadOnly): Remote Outbound profile names from which Outbound is allowed. In current version, it is readonly property and it's value is set to ['*'] to allow outbound from all profiles. In later version, user will be able to modify it.
* **remotePerimeterGuid**: string (ReadOnly): Remote NSP Guid with which the link gets created.
* **remotePerimeterLocation**: string (ReadOnly): Remote NSP location with which the link gets created.
* **status**: 'Approved' | 'Disconnected' | 'Pending' | 'Rejected' | string (ReadOnly): The NSP link state.

## NspLinkReferenceProperties
### Properties
* **description**: string (ReadOnly): A message sent by the remote NSP link admin for connection request. In case of Auto-approved flow, it is default to 'Auto Approved'.
* **localInboundProfiles**: string[]: Local Inbound profile names to which Inbound is allowed. Use ['*'] to allow inbound to all profiles.
* **localOutboundProfiles**: string[] (ReadOnly): Local Outbound profile names from which Outbound is allowed. In current version, it is readonly property and it's value is set to ['*'] to allow outbound from all profiles. In later version, user will be able to modify it.
* **provisioningState**: 'Accepted' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | 'WaitForRemoteCompletion' | string (ReadOnly): The provisioning state of the NSP LinkReference resource.
* **remoteInboundProfiles**: string[] (ReadOnly): Remote Inbound profile names to which Inbound is allowed. ['*'] value implies inbound is allowed to all profiles at remote perimeter. This property can only be updated from corresponding link resource present in remote perimeter.
* **remoteOutboundProfiles**: string[] (ReadOnly): Remote Outbound profile names from which Outbound is allowed. ['*'] value implies outbound is allowed from all profiles at remote perimeter. This property can only be updated from corresponding link resource present in remote perimeter.
* **remotePerimeterGuid**: string (ReadOnly): Remote NSP Guid with which the link is created.
* **remotePerimeterLocation**: string (ReadOnly): Remote NSP location with which the link gets created.
* **remotePerimeterResourceId**: string (ReadOnly): Perimeter ARM Id for the remote NSP with which the link is created.
* **status**: 'Approved' | 'Disconnected' | 'Pending' | 'Rejected' | string: The NSP linkReference state. It cannot be changed if link is created in auto-approval mode.

## NspLoggingConfigurationProperties
### Properties
* **enabledLogCategories**: string[]: The log categories to enable in the NSP logging configuration.
* **version**: string: The version of the NSP logging configuration.

## NspProfileProperties
### Properties
* **accessRulesVersion**: string (ReadOnly): Version number that increases with every update to access rules within the profile.
* **diagnosticSettingsVersion**: string (ReadOnly): Version number that increases with every update to diagnostic settings within the profile.

## NvaInterfaceConfigurationsProperties
### Properties
* **name**: string {maxLength: 70}: Specifies the name of the interface. Maximum length is 70 characters.
* **subnet**: [NvaInVnetSubnetReferenceProperties](#nvainvnetsubnetreferenceproperties): A subnet resource id where the NIC will be deployed. Each subnet resource uri should be unique.
* **type**: ('AdditionalPrivateNic' | 'AdditionalPublicNic' | 'PrivateNic' | 'PublicNic' | string)[]: Specifies the NIC types for the NVA interface configuration. Allowed values: PrivateNic, PublicNic, AdditionalPrivateNic, AdditionalPublicNic. Only the combination of PrivateNic and PublicNic is currently supported.

## NvaInVnetSubnetReferenceProperties
### Properties
* **id**: string: Resource Uri of Subnet

## O365BreakOutCategoryPolicies
### Properties
* **allow**: bool: Flag to control allow category.
* **default**: bool: Flag to control default category.
* **optimize**: bool: Flag to control optimize category.

## O365PolicyProperties
### Properties
* **breakOutCategories**: [O365BreakOutCategoryPolicies](#o365breakoutcategorypolicies): Office365 breakout categories.

## Office365PolicyProperties
### Properties
* **breakOutCategories**: [BreakOutCategoryPolicies](#breakoutcategorypolicies): Office 365 breakout categories.

## OrderBy
### Properties
* **field**: string: Describes the actual column name to sort by
* **order**: 'Ascending' | 'Descending' | string: Describes if results should be in ascending/descending order

## OutboundRule
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: Name of the resource.
* **properties**: [OutboundRulePropertiesFormat](#outboundrulepropertiesformat): Properties of load balancer outbound rule.
* **type**: string (ReadOnly): Resource type.

## OutboundRulePropertiesFormat
### Properties
* **allocatedOutboundPorts**: int: The number of outbound ports to be used for NAT.
* **backendAddressPool**: [SubResource](#subresource) (Required): A reference to a pool of DIPs. Outbound traffic is randomly load balanced across IPs in the backend IPs.
* **enableTcpReset**: bool: Receive bidirectional TCP Reset on TCP flow idle timeout or unexpected connection termination. This element is only used when the protocol is set to TCP.
* **frontendIPConfigurations**: [SubResource](#subresource)[] (Required): The Frontend IP addresses of the load balancer.
* **idleTimeoutInMinutes**: int: The timeout for the TCP idle connection.
* **protocol**: 'All' | 'Tcp' | 'Udp' | string (Required): The protocol for the outbound rule in load balancer.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the outbound rule resource.

## OutputSettings
### Properties
* **storageAccountSettings**: [StorageAccountSettings](#storageaccountsettings): Storage account where output is written.

## OwaspCrsExclusionEntry
### Properties
* **exclusionManagedRuleSets**: [ExclusionManagedRuleSet](#exclusionmanagedruleset)[]: The managed rule sets that are associated with the exclusion.
* **matchVariable**: 'RequestArgKeys' | 'RequestArgNames' | 'RequestArgValues' | 'RequestCookieKeys' | 'RequestCookieNames' | 'RequestCookieValues' | 'RequestHeaderKeys' | 'RequestHeaderNames' | 'RequestHeaderValues' | string (Required): The variable to be excluded.
* **selector**: string (Required): When matchVariable is a collection, operator used to specify which elements in the collection this exclusion applies to.
* **selectorMatchOperator**: 'Contains' | 'EndsWith' | 'Equals' | 'EqualsAny' | 'StartsWith' | string (Required): When matchVariable is a collection, operate on the selector to specify which elements in the collection this exclusion applies to.

## P2SConnectionConfiguration
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: The name of the resource that is unique within a resource group. This name can be used to access the resource.
* **properties**: [P2SConnectionConfigurationProperties](#p2sconnectionconfigurationproperties): Properties of the P2S connection configuration.

## P2SConnectionConfigurationProperties
### Properties
* **configurationPolicyGroupAssociations**: [SubResource](#subresource)[]: List of Configuration Policy Groups that this P2SConnectionConfiguration is attached to.
* **enableInternetSecurity**: bool: Flag indicating whether the enable internet security flag is turned on for the P2S Connections or not.
* **previousConfigurationPolicyGroupAssociations**: [VpnServerConfigurationPolicyGroup](#vpnserverconfigurationpolicygroup)[] (ReadOnly): List of previous Configuration Policy Groups that this P2SConnectionConfiguration was attached to.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the P2SConnectionConfiguration resource.
* **routingConfiguration**: [RoutingConfiguration](#routingconfiguration): The Routing Configuration indicating the associated and propagated route tables on this connection.
* **vpnClientAddressPool**: [AddressSpace](#addressspace): The reference to the address space resource which represents Address space for P2S VpnClient.

## P2SVpnConnectionHealth
### Properties
* **sasUrl**: string: Returned sas url of the blob to which the p2s vpn connection detailed health will be written.

## P2SVpnConnectionHealthRequest
### Properties
* **outputBlobSasUrl**: string: The sas-url to download the P2S Vpn connection health detail.
* **vpnUserNamesFilter**: string[]: The list of p2s vpn user names whose p2s vpn connection detailed health to retrieve for.

## P2SVpnConnectionRequest
### Properties
* **vpnConnectionIds**: string[]: List of p2s vpn connection Ids.

## P2SVpnGateway
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **location**: string: Resource location.
* **name**: string (ReadOnly): Resource name.
* **properties**: [P2SVpnGatewayProperties](#p2svpngatewayproperties): Properties of the P2SVpnGateway.
* **tags**: [TrackedResourceWithSettableIdOptionalLocationTags](#trackedresourcewithsettableidoptionallocationtags): Resource tags.
* **type**: string (ReadOnly): Resource type.

## P2SVpnGatewayProperties
### Properties
* **customDnsServers**: string[]: List of all customer specified DNS servers IP addresses.
* **isRoutingPreferenceInternet**: bool: Enable Routing Preference property for the Public IP Interface of the P2SVpnGateway.
* **p2SConnectionConfigurations**: [P2SConnectionConfiguration](#p2sconnectionconfiguration)[]: List of all p2s connection configurations of the gateway.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the P2S VPN gateway resource.
* **virtualHub**: [SubResource](#subresource): The VirtualHub to which the gateway belongs.
* **vpnClientConnectionHealth**: [VpnClientConnectionHealth](#vpnclientconnectionhealth) (ReadOnly): All P2S VPN clients' connection health status.
* **vpnGatewayScaleUnit**: int: The scale unit for this p2s vpn gateway.
* **vpnServerConfiguration**: [SubResource](#subresource): The VpnServerConfiguration to which the p2sVpnGateway is attached to.

## P2SVpnProfileParameters
### Properties
* **authenticationMethod**: 'EAPMSCHAPv2' | 'EAPTLS' | string: VPN client authentication method.

## PacketCaptureFilter
### Properties
* **localIPAddress**: string: Local IP Address to be filtered on. Notation: "127.0.0.1" for single address entry. "127.0.0.1-127.0.0.255" for range. "127.0.0.1;127.0.0.5"? for multiple entries. Multiple ranges not currently supported. Mixing ranges with multiple entries not currently supported. Default = null.
* **localPort**: string: Local port to be filtered on. Notation: "80" for single port entry."80-85" for range. "80;443;" for multiple entries. Multiple ranges not currently supported. Mixing ranges with multiple entries not currently supported. Default = null.
* **protocol**: 'Any' | 'TCP' | 'UDP' | string: Protocol to be filtered on.
* **remoteIPAddress**: string: Local IP Address to be filtered on. Notation: "127.0.0.1" for single address entry. "127.0.0.1-127.0.0.255" for range. "127.0.0.1;127.0.0.5;" for multiple entries. Multiple ranges not currently supported. Mixing ranges with multiple entries not currently supported. Default = null.
* **remotePort**: string: Remote port to be filtered on. Notation: "80" for single port entry."80-85" for range. "80;443;" for multiple entries. Multiple ranges not currently supported. Mixing ranges with multiple entries not currently supported. Default = null.

## PacketCaptureMachineScope
### Properties
* **exclude**: string[]: List of AzureVMSS instances which has to be excluded from the AzureVMSS from running packet capture.
* **include**: string[]: List of AzureVMSS instances to run packet capture on.

## PacketCaptureParametersOrPacketCaptureResultProperties
### Properties
* **bytesToCapturePerPacket**: int {minValue: 0, maxValue: 4294967295}: Number of bytes captured per packet, the remaining bytes are truncated.
* **captureSettings**: [PacketCaptureSettings](#packetcapturesettings): The capture setting holds the 'FileCount', 'FileSizeInBytes', 'SessionTimeLimitInSeconds' values.
* **continuousCapture**: bool: This continuous capture is a nullable boolean, which can hold 'null', 'true' or 'false' value. If we do not pass this parameter, it would be consider as 'null', default value is 'null'.
* **filters**: [PacketCaptureFilter](#packetcapturefilter)[]: A list of packet capture filters.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the packet capture session.
* **scope**: [PacketCaptureMachineScope](#packetcapturemachinescope): A list of AzureVMSS instances which can be included or excluded to run packet capture. If both included and excluded are empty, then the packet capture will run on all instances of AzureVMSS.
* **storageLocation**: [PacketCaptureStorageLocation](#packetcapturestoragelocation) (Required): The storage location for a packet capture session.
* **target**: string (Required): The ID of the targeted resource, only AzureVM and AzureVMSS as target type are currently supported.
* **targetType**: 'AzureVM' | 'AzureVMSS': Target type of the resource provided.
* **timeLimitInSeconds**: int {minValue: 0, maxValue: 18000}: Maximum duration of the capture session in seconds.
* **totalBytesPerSession**: int {minValue: 0, maxValue: 4294967295}: Maximum size of the capture output.

## PacketCaptureQueryStatusResult
### Properties
* **captureStartTime**: string: The start time of the packet capture session.
* **id**: string: The ID of the packet capture resource.
* **name**: string: The name of the packet capture resource.
* **packetCaptureError**: ('AgentStopped' | 'CaptureFailed' | 'InternalError' | 'LocalFileFailed' | 'StorageFailed' | string)[]: List of errors of packet capture session.
* **packetCaptureStatus**: 'Error' | 'NotStarted' | 'Running' | 'Stopped' | 'Unknown' | string: The status of the packet capture session.
* **stopReason**: string: The reason the current packet capture session was stopped.

## PacketCaptureSettings
### Properties
* **fileCount**: int {minValue: 0, maxValue: 10000}: Number of file count. Default value of count is 10 and maximum number is 10000.
* **fileSizeInBytes**: int {minValue: 0, maxValue: 4294967295}: Number of bytes captured per packet. Default value in bytes 104857600 (100MB) and maximum in bytes 4294967295 (4GB).
* **sessionTimeLimitInSeconds**: int {minValue: 0, maxValue: 604800}: Maximum duration of the capture session in seconds is 604800s (7 days) for a file. Default value in second 86400s (1 day).

## PacketCaptureStorageLocation
### Properties
* **filePath**: string: This path is invalid if 'Continuous Capture' is provided with 'true' or 'false'. A valid local path on the targeting VM. Must include the name of the capture file (*.cap). For linux virtual machine it must start with /var/captures. Required if no storage ID is provided, otherwise optional.
* **localPath**: string: This path is valid if 'Continuous Capture' is provided with 'true' or 'false' and required if no storage ID is provided, otherwise optional. Must include the name of the capture file (*.cap). For linux virtual machine it must start with /var/captures.
* **storageId**: string: The ID of the storage account to save the packet capture session. Required if no localPath or filePath is provided.
* **storagePath**: string: The URI of the storage path to save the packet capture. Must be a well-formed URI describing the location to save the packet capture.

## Parameter
### Properties
* **asPath**: string[]: List of AS paths.
* **community**: string[]: List of BGP communities.
* **routePrefix**: string[]: List of route prefixes.

## PartnerManagedResourceProperties
### Properties
* **id**: string (ReadOnly): The partner managed resource id.
* **internalLoadBalancerId**: string (ReadOnly): The partner managed ILB resource id
* **standardLoadBalancerId**: string (ReadOnly): The partner managed SLB resource id

## PeerExpressRouteCircuitConnection
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: Name of the resource.
* **properties**: [PeerExpressRouteCircuitConnectionPropertiesFormat](#peerexpressroutecircuitconnectionpropertiesformat): Properties of the peer express route circuit connection.
* **type**: string (ReadOnly): Resource type.

## PeerExpressRouteCircuitConnectionPropertiesFormat
### Properties
* **addressPrefix**: string: /29 IP address space to carve out Customer addresses for tunnels.
* **authResourceGuid**: string: The resource guid of the authorization used for the express route circuit connection.
* **circuitConnectionStatus**: 'Connected' | 'Connecting' | 'Disconnected' | string (ReadOnly): Express Route Circuit connection state.
* **connectionName**: string: The name of the express route circuit connection resource.
* **expressRouteCircuitPeering**: [SubResource](#subresource): Reference to Express Route Circuit Private Peering Resource of the circuit.
* **peerExpressRouteCircuitPeering**: [SubResource](#subresource): Reference to Express Route Circuit Private Peering Resource of the peered circuit.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the peer express route circuit connection resource.

## PeeringHealth
### Properties
* **statsAtPrepare**: [PeeringStats](#peeringstats): The peering statistics captured at prepare phase.
* **statsCurrent**: [PeeringStats](#peeringstats): The current peering statistics.
* **type**: string: The type of peering (for example, Private, Microsoft, Public).

## PeeringStats
### Properties
* **metrics**: [Metric](#metric)[]: The collection of peering metrics.
* **timestamp**: string: The timestamp when these statistics were captured.

## PeerRoute
### Properties
* **asPath**: string (ReadOnly): The route's AS path sequence.
* **localAddress**: string (ReadOnly): The peer's local address.
* **network**: string (ReadOnly): The route's network prefix.
* **nextHop**: string (ReadOnly): The route's next hop.
* **origin**: string (ReadOnly): The source this route was learned from.
* **sourcePeer**: string (ReadOnly): The peer this route was learned from.
* **weight**: int (ReadOnly): The route's weight.

## PerimeterBasedAccessRule
### Properties
* **id**: string (ReadOnly): NSP id in the ARM id format.
* **location**: string (ReadOnly): Location of the NSP supplied.
* **perimeterGuid**: string (ReadOnly): Resource guid of the NSP supplied.

## PolicySettings
### Properties
* **captchaExpirationInMins**: int {minValue: 5, maxValue: 1440}: Web Application Firewall CAPTCHA Cookie Expiration time in minutes.
* **customBlockResponseBody**: string {maxLength: 32768, pattern: "^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=|[A-Za-z0-9+/]{4})$"}: If the action type is block, customer can override the response body. The body must be specified in base64 encoding.
* **customBlockResponseStatusCode**: int {minValue: 0}: If the action type is block, customer can override the response status code.
* **fileUploadEnforcement**: bool: Whether allow WAF to enforce file upload limits.
* **fileUploadLimitInMb**: int {minValue: 0}: Maximum file upload size in Mb for WAF.
* **jsChallengeCookieExpirationInMins**: int {minValue: 5, maxValue: 1440}: Web Application Firewall JavaScript Challenge Cookie Expiration time in minutes.
* **logScrubbing**: [PolicySettingsLogScrubbing](#policysettingslogscrubbing): To scrub sensitive log fields
* **maxRequestBodySizeInKb**: int {minValue: 8}: Maximum request body size in Kb for WAF.
* **mode**: 'Detection' | 'Prevention' | string: The mode of the policy.
* **requestBodyCheck**: bool: Whether to allow WAF to check request Body.
* **requestBodyEnforcement**: bool: Whether allow WAF to enforce request body limits.
* **requestBodyInspectLimitInKB**: int: Max inspection limit in KB for request body inspection for WAF.
* **state**: 'Disabled' | 'Enabled' | string: The state of the policy.

## PolicySettingsLogScrubbing
### Properties
* **scrubbingRules**: [WebApplicationFirewallScrubbingRules](#webapplicationfirewallscrubbingrules)[]: The rules that are applied to the logs for scrubbing.
* **state**: 'Disabled' | 'Enabled' | string: State of the log scrubbing config. Default value is Enabled.

## PoolAssociation
### Properties
* **addressPrefixes**: string[] (ReadOnly): List of assigned IP address prefixes in the IpamPool of the associated resource.
* **createdAt**: string (ReadOnly): Creation time of the association.
* **description**: string
* **numberOfReservedIPAddresses**: string (ReadOnly): Total number of reserved IP addresses of the association.
* **poolId**: string: IpamPool id for which the resource is associated to.
* **reservationExpiresAt**: string (ReadOnly): Expire time for IP addresses reserved.
* **reservedPrefixes**: string[] (ReadOnly): List of reserved IP address prefixes in the IpamPool of the associated resource.
* **resourceId**: string (Required): Resource id of the associated Azure resource.
* **totalNumberOfIPAddresses**: string (ReadOnly): Total number of assigned IP addresses of the association.

## PoolAssociationList
### Properties
* **nextLink**: string: The link to the next page of items
* **value**: [PoolAssociation](#poolassociation)[] (Required): The PoolAssociation items on this page

## PoolUsage
### Properties
* **addressPrefixes**: string[] (ReadOnly): List of IP address prefixes of the resource.
* **allocatedAddressPrefixes**: string[] (ReadOnly): List of assigned IP address prefixes.
* **availableAddressPrefixes**: string[] (ReadOnly): List of available IP address prefixes.
* **childPools**: [ResourceBasics](#resourcebasics)[] (ReadOnly): List of IpamPool that are children of this IpamPool.
* **numberOfAllocatedIPAddresses**: string (ReadOnly): Total number of assigned IP addresses in the IpamPool.
* **numberOfAvailableIPAddresses**: string (ReadOnly): Total number of available IP addresses in the IpamPool.
* **numberOfReservedIPAddresses**: string (ReadOnly): Total number of reserved IP addresses in the IpamPool.
* **reservedAddressPrefixes**: string[] (ReadOnly): List of reserved IP address prefixes. These IP addresses could be reclaimed if not assigned in the given time.
* **totalNumberOfIPAddresses**: string (ReadOnly): Total number of IP addresses managed in the IpamPool.

## PortMapping
### Properties
* **sourcePortId**: string (Required): The source port identifier.
* **targetPortId**: string (Required): The target port identifier.

## PortMigrationInfo
### Properties
* **failureReason**: string: The reason for failure if migration failed for the port.
* **peerings**: [PeeringHealth](#peeringhealth)[]: The peering health details for the port.
* **phase**: string: The current migration phase for the port.
* **portId**: string: The identifier of the port being migrated.
* **sourcePortId**: string: The source port identifier before migration.
* **sourcePortStats**: [SourcePortStats](#sourceportstats): The source port statistics before migration.
* **status**: string: The migration status for the port.

## PrepareNetworkPoliciesRequest
### Properties
* **networkIntentPolicyConfigurations**: [NetworkIntentPolicyConfiguration](#networkintentpolicyconfiguration)[]: A list of NetworkIntentPolicyConfiguration.
* **serviceName**: string: The name of the service for which subnet is being prepared for.

## PrivateDnsZoneConfig
### Properties
* **name**: string: Name of the resource that is unique within a resource group. This name can be used to access the resource.
* **properties**: [PrivateDnsZonePropertiesFormat](#privatednszonepropertiesformat): Properties of the private dns zone configuration.

## PrivateDnsZoneGroupPropertiesFormat
### Properties
* **privateDnsZoneConfigs**: [PrivateDnsZoneConfig](#privatednszoneconfig)[]: A collection of private dns zone configurations of the private dns zone group.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the private dns zone group resource.

## PrivateDnsZonePropertiesFormat
### Properties
* **privateDnsZoneId**: string: The resource id of the private dns zone.
* **recordSets**: [RecordSet](#recordset)[] (ReadOnly): A collection of information regarding a recordSet, holding information to identify private resources.

## PrivateEndpoint
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **extendedLocation**: [ExtendedLocation](#extendedlocation): The extended location of the load balancer.
* **id**: string: Resource ID.
* **location**: string: Resource location.
* **name**: string (ReadOnly): Resource name.
* **properties**: [PrivateEndpointProperties](#privateendpointproperties): Properties of the private endpoint.
* **tags**: [ResourceTags](#resourcetags): Resource tags.
* **type**: string (ReadOnly): Resource type.

## PrivateEndpointConnection
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: Name of the resource.
* **properties**: [PrivateEndpointConnectionProperties](#privateendpointconnectionproperties): Properties of the private end point connection.
* **type**: string (ReadOnly): Resource type.

## PrivateEndpointConnectionProperties
### Properties
* **linkIdentifier**: string (ReadOnly): The consumer link id.
* **privateEndpoint**: [PrivateEndpoint](#privateendpoint) (ReadOnly): The resource of private end point.
* **privateEndpointLocation**: string (ReadOnly): The location of the private endpoint.
* **privateLinkServiceConnectionState**: [PrivateLinkServiceConnectionState](#privatelinkserviceconnectionstate): A collection of information about the state of the connection between service consumer and provider.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the private endpoint connection resource.

## PrivateEndpointIPConfiguration
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **name**: string: The name of the resource that is unique within a resource group.
* **properties**: [PrivateEndpointIPConfigurationProperties](#privateendpointipconfigurationproperties): Properties of private endpoint IP configurations.
* **type**: string (ReadOnly): The resource type.

## PrivateEndpointIPConfigurationProperties
### Properties
* **groupId**: string: The ID of a group obtained from the remote resource that this private endpoint should connect to.
* **memberName**: string: The member name of a group obtained from the remote resource that this private endpoint should connect to.
* **privateIPAddress**: string: A private ip address obtained from the private endpoint's subnet.

## PrivateEndpointProperties
### Properties
* **applicationSecurityGroups**: [ApplicationSecurityGroup](#applicationsecuritygroup)[]: Application security groups in which the private endpoint IP configuration is included.
* **billingSku**: 'Fixed' | 'PayAsYouGo' | string: The billing sku of the private endpoint.
* **customDnsConfigs**: [CustomDnsConfigPropertiesFormat](#customdnsconfigpropertiesformat)[]: An array of custom dns configurations.
* **customNetworkInterfaceName**: string: The custom name of the network interface attached to the private endpoint.
* **ipConfigurations**: [PrivateEndpointIPConfiguration](#privateendpointipconfiguration)[]: A list of IP configurations of the private endpoint. This will be used to map to the First Party Service's endpoints.
* **ipVersionType**: 'DualStack' | 'IPv4' | 'IPv6' | string: Specifies the IP version type for the private IPs of the private endpoint. If not defined, this defaults to IPv4.
* **manualPrivateLinkServiceConnections**: [PrivateLinkServiceConnection](#privatelinkserviceconnection)[]: A grouping of information about the connection to the remote resource. Used when the network admin does not have access to approve connections to the remote resource.
* **networkInterfaces**: [NetworkInterface](#networkinterface)[] (ReadOnly): An array of references to the network interfaces created for this private endpoint.
* **privateLinkServiceConnections**: [PrivateLinkServiceConnection](#privatelinkserviceconnection)[]: A grouping of information about the connection to the remote resource.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the private endpoint resource.
* **subnet**: [Subnet](#subnet): The ID of the subnet from which the private IP will be allocated.

## PrivateLinkService
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **extendedLocation**: [ExtendedLocation](#extendedlocation): The extended location of the load balancer.
* **id**: string: Resource ID.
* **location**: string: Resource location.
* **name**: string (ReadOnly): Resource name.
* **properties**: [PrivateLinkServiceProperties](#privatelinkserviceproperties): Properties of the private link service.
* **tags**: [ResourceTags](#resourcetags): Resource tags.
* **type**: string (ReadOnly): Resource type.

## PrivateLinkServiceConnection
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: The name of the resource that is unique within a resource group. This name can be used to access the resource.
* **properties**: [PrivateLinkServiceConnectionProperties](#privatelinkserviceconnectionproperties): Properties of the private link service connection.
* **type**: string (ReadOnly): The resource type.

## PrivateLinkServiceConnectionProperties
### Properties
* **approvalReference**: [ApprovalReference](#approvalreference): A reference to an existing approved private endpoint whose connection approval state should be inherited by this connection at creation time.
* **groupIds**: string[]: The ID(s) of the group(s) obtained from the remote resource that this private endpoint should connect to.
* **privateLinkServiceConnectionState**: [PrivateLinkServiceConnectionState](#privatelinkserviceconnectionstate): A collection of read-only information about the state of the connection to the remote resource.
* **privateLinkServiceId**: string: The resource id of private link service.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the private link service connection resource.
* **requestMessage**: string: A message passed to the owner of the remote resource with this connection request. Restricted to 140 chars.

## PrivateLinkServiceConnectionState
### Properties
* **actionsRequired**: string: A message indicating if changes on the service provider require any updates on the consumer.
* **description**: string: The reason for approval/rejection of the connection.
* **status**: string: Indicates whether the connection has been Approved/Rejected/Removed by the owner of the service.

## PrivateLinkServiceIpConfiguration
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: The name of private link service ip configuration.
* **properties**: [PrivateLinkServiceIpConfigurationProperties](#privatelinkserviceipconfigurationproperties): Properties of the private link service ip configuration.
* **type**: string (ReadOnly): The resource type.

## PrivateLinkServiceIpConfigurationProperties
### Properties
* **primary**: bool: Whether the ip configuration is primary or not.
* **privateIPAddress**: string: The private IP address of the IP configuration.
* **privateIPAddressVersion**: 'IPv4' | 'IPv6' | string: Whether the specific IP configuration is IPv4 or IPv6. Default is IPv4.
* **privateIPAllocationMethod**: 'Dynamic' | 'Static' | string: The private IP address allocation method.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the private link service IP configuration resource.
* **subnet**: [Subnet](#subnet): The reference to the subnet resource.

## PrivateLinkServiceProperties
### Properties
* **accessMode**: 'Default' | 'Restricted' | string: The access mode of the private link service.
* **alias**: string (ReadOnly): The alias of the private link service.
* **autoApproval**: [PrivateLinkServicePropertiesAutoApproval](#privatelinkservicepropertiesautoapproval): The auto-approval list of the private link service.
* **destinationIPAddress**: string: The destination IP address of the private link service.
* **enableProxyProtocol**: bool: Whether the private link service is enabled for proxy protocol or not.
* **fqdns**: string[]: The list of Fqdn.
* **ipConfigurations**: [PrivateLinkServiceIpConfiguration](#privatelinkserviceipconfiguration)[]: An array of private link service IP configurations.
* **loadBalancerFrontendIpConfigurations**: [FrontendIPConfiguration](#frontendipconfiguration)[]: An array of references to the load balancer IP configurations.
* **networkInterfaces**: [NetworkInterface](#networkinterface)[] (ReadOnly): An array of references to the network interfaces created for this private link service.
* **privateEndpointConnections**: [PrivateEndpointConnection](#privateendpointconnection)[] (ReadOnly): An array of list about connections to the private endpoint.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the private link service resource.
* **visibility**: [PrivateLinkServicePropertiesVisibility](#privatelinkservicepropertiesvisibility): The visibility list of the private link service.

## PrivateLinkServicePropertiesAutoApproval
### Properties
* **subscriptions**: string[]: The list of subscriptions.

## PrivateLinkServicePropertiesVisibility
### Properties
* **subscriptions**: string[]: The list of subscriptions.

## PrivateLinkServiceVisibility
### Properties
* **visible**: bool: Private Link Service Visibility (True/False).

## Probe
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: Name of the resource.
* **properties**: [ProbePropertiesFormat](#probepropertiesformat): Properties of load balancer probe.
* **type**: string (ReadOnly): Resource type.

## ProbePropertiesFormat
### Properties
* **intervalInSeconds**: int: The interval, in seconds, for how frequently to probe the endpoint for health status. Typically, the interval is slightly less than half the allocated timeout period (in seconds) which allows two full probes before taking the instance out of rotation. The default value is 15, the minimum value is 5.
* **loadBalancingRules**: [SubResource](#subresource)[] (ReadOnly): The load balancer rules that use this probe.
* **noHealthyBackendsBehavior**: 'AllProbedDown' | 'AllProbedUp' | string: Determines how new connections are handled by the load balancer when all backend instances are probed down.
* **numberOfProbes**: int: The number of probes where if no response, will result in stopping further traffic from being delivered to the endpoint. This values allows endpoints to be taken out of rotation faster or slower than the typical times used in Azure.
* **port**: int (Required): The port for communicating the probe. Possible values range from 1 to 65535, inclusive.
* **probeThreshold**: int: The number of consecutive successful or failed probes in order to allow or deny traffic from being delivered to this endpoint. After failing the number of consecutive probes equal to this value, the endpoint will be taken out of rotation and require the same number of successful consecutive probes to be placed back in rotation.
* **protocol**: 'Http' | 'Https' | 'Tcp' | string (Required): The protocol of the end point. If 'Tcp' is specified, a received ACK is required for the probe to be successful. If 'Http' or 'Https' is specified, a 200 OK response from the specifies URI is required for the probe to be successful.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the probe resource.
* **requestPath**: string: The URI used for requesting health status from the VM. Path is required if a protocol is set to http. Otherwise, it is not allowed. There is no default value.

## PropagatedRouteTable
### Properties
* **ids**: [SubResource](#subresource)[]: The list of resource ids of all the RouteTables.
* **labels**: string[]: The list of labels.

## ProtocolConfiguration
### Properties
* **HTTPConfiguration**: [HttpConfiguration](#httpconfiguration): HTTP configuration of the connectivity check.

## ProtocolSettings
### Properties
* **httpConfiguration**: [HttpConfiguration](#httpconfiguration): HTTP configuration (used when protocol is Http or Https).
* **protocol**: 'Http' | 'Https' | 'Icmp' | 'Tcp' | string: Network protocol.

## PublicIPAddress
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **extendedLocation**: [ExtendedLocation](#extendedlocation): The extended location of the public ip address.
* **id**: string: Resource ID.
* **location**: string: Resource location.
* **name**: string (ReadOnly): Resource name.
* **properties**: [PublicIPAddressPropertiesFormat](#publicipaddresspropertiesformat): Public IP address properties.
* **sku**: [PublicIPAddressSku](#publicipaddresssku): The public IP address SKU.
* **tags**: [ResourceTags](#resourcetags): Resource tags.
* **type**: string (ReadOnly): Resource type.
* **zones**: string[]: A list of availability zones denoting the IP allocated for the resource needs to come from.

## PublicIPAddressDnsSettings
### Properties
* **domainNameLabel**: string: The domain name label. The concatenation of the domain name label and the regionalized DNS zone make up the fully qualified domain name associated with the public IP address. If a domain name label is specified, an A DNS record is created for the public IP in the Microsoft Azure DNS system.
* **domainNameLabelScope**: 'NoReuse' | 'ResourceGroupReuse' | 'SubscriptionReuse' | 'TenantReuse': The domain name label scope. If a domain name label and a domain name label scope are specified, an A DNS record is created for the public IP in the Microsoft Azure DNS system with a hashed value includes in FQDN.
* **fqdn**: string: The Fully Qualified Domain Name of the A DNS record associated with the public IP. This is the concatenation of the domainNameLabel and the regionalized DNS zone.
* **reverseFqdn**: string: The reverse FQDN. A user-visible, fully qualified domain name that resolves to this public IP address. If the reverseFqdn is specified, then a PTR DNS record is created pointing from the IP address in the in-addr.arpa domain to the reverse FQDN.

## PublicIPAddressPropertiesFormat
### Properties
* **ddosSettings**: [DdosSettings](#ddossettings): The DDoS protection custom policy associated with the public IP address.
* **deleteOption**: 'Delete' | 'Detach' | string: Specify what happens to the public IP address when the VM using it is deleted
* **dnsSettings**: [PublicIPAddressDnsSettings](#publicipaddressdnssettings): The FQDN of the DNS record associated with the public IP address.
* **idleTimeoutInMinutes**: int: The idle timeout of the public IP address.
* **ipAddress**: string: The IP address associated with the public IP address resource.
* **ipConfiguration**: [IPConfiguration](#ipconfiguration) (ReadOnly): The IP configuration associated with the public IP address.
* **ipTags**: [IpTag](#iptag)[]: The list of tags associated with the public IP address.
* **linkedPublicIPAddress**: [PublicIPAddress](#publicipaddress): The linked public IP address of the public IP address resource.
* **migrationPhase**: 'Abort' | 'Commit' | 'Committed' | 'None' | 'Prepare' | string: Migration phase of Public IP Address.
* **natGateway**: [NatGateway](#natgateway): The NatGateway for the Public IP address.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the public IP address resource.
* **publicIPAddressVersion**: 'IPv4' | 'IPv6' | string: The public IP address version.
* **publicIPAllocationMethod**: 'Dynamic' | 'Static' | string: The public IP address allocation method.
* **publicIPPrefix**: [SubResource](#subresource): The Public IP Prefix this Public IP Address should be allocated from.
* **resourceGuid**: string (ReadOnly): The resource GUID property of the public IP address resource.
* **servicePublicIPAddress**: [PublicIPAddress](#publicipaddress): The service public IP address of the public IP address resource.
* **upgradedToV2**: bool (ReadOnly): Whether the public IP address SKU has been upgraded from Standard to StandardV2.

## PublicIPAddressSku
### Properties
* **name**: 'Basic' | 'Standard' | 'StandardV2' | string: Name of a public IP address SKU.
* **tier**: 'Global' | 'Regional' | string: Tier of a public IP address SKU.

## PublicIpDdosProtectionStatusResult
### Properties
* **ddosProtectionPlanId**: string: DDoS protection plan Resource Id of a if IP address is protected through a plan.
* **isWorkloadProtected**: 'False' | 'True' | string: Value indicating whether the IP address is DDoS workload protected or not.
* **publicIpAddress**: string: IP Address of the Public IP Resource
* **publicIpAddressId**: string: Public IP ARM resource ID

## PublicIPPrefixPropertiesFormat
### Properties
* **customIPPrefix**: [SubResource](#subresource): The customIpPrefix that this prefix is associated with.
* **ipPrefix**: string (ReadOnly): The allocated Prefix.
* **ipTags**: [IpTag](#iptag)[]: The list of tags associated with the public IP prefix.
* **loadBalancerFrontendIpConfiguration**: [SubResource](#subresource) (ReadOnly): The reference to load balancer frontend IP configuration associated with the public IP prefix.
* **natGateway**: [NatGateway](#natgateway): NatGateway of Public IP Prefix.
* **prefixLength**: int: The Length of the Public IP Prefix.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the public IP prefix resource.
* **publicIPAddresses**: [ReferencedPublicIpAddress](#referencedpublicipaddress)[] (ReadOnly): The list of all referenced PublicIPAddresses.
* **publicIPAddressVersion**: 'IPv4' | 'IPv6' | string: The public IP address version.
* **resourceGuid**: string (ReadOnly): The resource GUID property of the public IP prefix resource.
* **upgradedToV2**: bool (ReadOnly): Whether the public IP prefix SKU has been upgraded from Standard to StandardV2.

## PublicIPPrefixSku
### Properties
* **name**: 'Standard' | 'StandardV2' | string: Name of a public IP prefix SKU.
* **tier**: 'Global' | 'Regional' | string: Tier of a public IP prefix SKU.

## QosDefinition
### Properties
* **destinationIpRanges**: [QosIpRange](#qosiprange)[]: Destination IP ranges.
* **destinationPortRanges**: [QosPortRange](#qosportrange)[]: Destination port ranges.
* **markings**: int[]: List of markings to be used in the configuration.
* **protocol**: 'Ah' | 'All' | 'DoNotUse' | 'Esp' | 'Gre' | 'Icmp' | 'Tcp' | 'Udp' | 'Vxlan' | string: RNM supported protocol types.
* **sourceIpRanges**: [QosIpRange](#qosiprange)[]: Source IP ranges.
* **sourcePortRanges**: [QosPortRange](#qosportrange)[]: Sources port ranges.

## QosIpRange
### Properties
* **endIP**: string: End IP Address.
* **startIP**: string: Start IP Address.

## QosPortRange
### Properties
* **end**: int: Qos Port Range end.
* **start**: int: Qos Port Range start.

## QueryInboundNatRulePortMappingRequest
### Properties
* **ipAddress**: string: IP address set in load balancer backend address.
* **ipConfiguration**: [SubResource](#subresource): NetworkInterfaceIPConfiguration set in load balancer backend address.

## QueryRequestOptions
### Properties
* **skipToken**: string: When present, the value can be passed to a subsequent query call (together with the same query and scopes used in the current request) to retrieve the next page of data.

## QueryResults
### Properties
* **matchingRecordsCount**: int: Number of total records matching the query.
* **signatures**: [SingleQueryResult](#singlequeryresult)[]: Array containing the results of the query

## QueryTroubleshootingParameters
### Properties
* **targetResourceId**: string (Required): The target resource ID to query the troubleshooting result.

## RadiusAuthServer
### Properties
* **radiusServerAddress**: string: Radius server IPAddress
* **radiusServerSecret**: string {sensitive}: Radius server secret

## RadiusAuthServerListResult
### Properties
* **nextLink**: string: The link to the next page of items
* **value**: [RadiusAuthServer](#radiusauthserver)[] (Required): The RadiusAuthServer items on this page

## RadiusServer
### Properties
* **radiusServerAddress**: string (Required): The address of this radius server.
* **radiusServerScore**: int: The initial score assigned to this radius server.
* **radiusServerSecret**: string {sensitive}: The secret used for this radius server. We will no longer return radiusServerSecret in VirtualNetworkGateway Create/Update/Get/List/UpdateTags APIs response. Please use VirtualNetworkGateway ListRadiusSecrets API to fetch radius server secrets.

## ReachabilityAnalysisIntentProperties
### Properties
* **description**: string
* **destinationResourceId**: string (Required): Destination resource id to verify the reachability path of.
* **ipTraffic**: [IPTraffic](#iptraffic) (Required): IP traffic information.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): Provisioning states of a resource.
* **sourceResourceId**: string (Required): Source resource id to verify the reachability path of.

## ReachabilityAnalysisRunProperties
### Properties
* **analysisResult**: string (ReadOnly)
* **description**: string
* **errorMessage**: string (ReadOnly)
* **intentContent**: [IntentContent](#intentcontent) (ReadOnly): Intent information.
* **intentId**: string (Required): Id of the intent resource to run analysis on.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): Provisioning states of a resource.

## RecordSet
### Properties
* **fqdn**: string: Fqdn that resolves to private endpoint ip address.
* **ipAddresses**: string[]: The private ip address of the private endpoint.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the recordset.
* **recordSetName**: string: Recordset name.
* **recordType**: string: Resource record type.
* **ttl**: int: Recordset time to live.

## ReferencedPublicIpAddress
### Properties
* **id**: string: The PublicIPAddress Reference.

## ReserveCloudServicePublicIpAddressRequest
### Properties
* **isRollback**: 'false' | 'true' | string (Required): When true, reverts from Static to Dynamic allocation (undo reservation).

## ResiliencyRecommendationComponents
### Properties
* **currentScore**: string: Current Score of the gateway
* **maxScore**: string: Max score that the gateway can achieve if the specified recommendation is applied
* **name**: string: Name of the Resiliency based Recommendation Component
* **recommendations**: [GatewayResiliencyRecommendation](#gatewayresiliencyrecommendation)[]: List of Gateway Resiliency based Recommendations

## ResourceBasics
### Properties
* **addressPrefixes**: string[]: List of IP address prefixes of the resource.
* **resourceId**: string: ResourceId of the Azure resource.

## ResourceNavigationLink
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: Name of the resource that is unique within a resource group. This name can be used to access the resource.
* **properties**: [ResourceNavigationLinkFormat](#resourcenavigationlinkformat): Resource navigation link properties format.
* **type**: string (ReadOnly): Resource type.

## ResourceNavigationLinkFormat
### Properties
* **link**: string: Link to the external resource.
* **linkedResourceType**: string: Resource type of the linked resource.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the resource navigation link resource.

## ResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## ResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## RetentionPolicyParameters
### Properties
* **days**: int: Number of days to retain flow log records.
* **enabled**: bool: Flag to enable/disable retention.

## Route
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: Name of the resource.
* **properties**: [RoutePropertiesFormat](#routepropertiesformat): Properties of the route.
* **type**: string (ReadOnly): Resource type.

## RouteFilterPropertiesFormat
### Properties
* **ipv6Peerings**: [ExpressRouteCircuitPeering](#expressroutecircuitpeering)[] (ReadOnly): A collection of references to express route circuit ipv6 peerings.
* **peerings**: [ExpressRouteCircuitPeering](#expressroutecircuitpeering)[] (ReadOnly): A collection of references to express route circuit peerings.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the route filter resource.
* **rules**: [RouteFilterRule](#routefilterrule)[]: Collection of RouteFilterRules contained within a route filter.

## RouteFilterRule
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **location**: string: Resource location.
* **name**: string: The name of the resource that is unique within a resource group. This name can be used to access the resource.
* **properties**: [RouteFilterRulePropertiesFormat](#routefilterrulepropertiesformat): Properties of the route filter rule.

## RouteFilterRulePropertiesFormat
### Properties
* **access**: 'Allow' | 'Deny' | string (Required): The access type of the rule.
* **communities**: string[] (Required): The collection for bgp community values to filter on. e.g. ['12076:5010','12076:5020'].
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the route filter rule resource.
* **routeFilterRuleType**: 'Community' | string (Required): The rule type of the rule.

## RouteMapProperties
### Properties
* **associatedInboundConnections**: string[]: List of connections which have this RoutMap associated for inbound traffic.
* **associatedOutboundConnections**: string[]: List of connections which have this RoutMap associated for outbound traffic.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the RouteMap resource.
* **rules**: [RouteMapRule](#routemaprule)[]: List of RouteMap rules to be applied.

## RouteMapRule
### Properties
* **actions**: [Action](#action)[]: List of actions which will be applied on a match.
* **matchCriteria**: [Criterion](#criterion)[]: List of matching criterion which will be applied to traffic.
* **name**: string: The unique name for the rule.
* **nextStepIfMatched**: 'Continue' | 'Terminate' | 'Unknown' | string: Next step after rule is evaluated. Current supported behaviors are 'Continue'(to next rule) and 'Terminate'.

## RouteNextHopEcmp
### Properties
* **nextHopIpAddresses**: string[] {minLength: 2, maxLength: 64} (Required): List of next hop IP addresses for ECMP routing. Must contain between 2 and 64 IP addresses.

## RoutePropertiesFormat
### Properties
* **addressPrefix**: string: The destination CIDR to which the route applies.
* **hasBgpOverride**: bool (ReadOnly): A value indicating whether this route overrides overlapping BGP routes regardless of LPM.
* **nextHop**: [RouteNextHopEcmp](#routenexthopecmp): The next hop definition containing ECMP next hop IP addresses. Only allowed when nextHopType is VirtualApplianceEcmp.
* **nextHopIpAddress**: string: The IP address packets should be forwarded to. Next hop values are only allowed in routes where the next hop type is VirtualAppliance.
* **nextHopType**: 'Internet' | 'None' | 'VirtualAppliance' | 'VirtualApplianceEcmp' | 'VirtualNetworkGateway' | 'VnetLocal' | string (Required): The type of Azure hop the packet should be sent to.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the route resource.

## RouteSourceDetails
### Properties
* **circuit**: string: Express Route Circuit identifier
* **pri**: string: Flag to indicate if the route learned from the primary device is active or passive
* **sec**: string: Flag to indicate if the route learned from the secondary device is active or passive

## RouteTable
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **location**: string: Resource location.
* **name**: string (ReadOnly): Resource name.
* **properties**: [RouteTablePropertiesFormat](#routetablepropertiesformat): Properties of the route table.
* **tags**: [ResourceTags](#resourcetags): Resource tags.
* **type**: string (ReadOnly): Resource type.

## RouteTablePropertiesFormat
### Properties
* **disableBgpRoutePropagation**: bool: Whether to disable the routes learned by BGP on that route table. True means disable.
* **disablePeeringRoute**: 'All' | 'None' | string: Whether to disable the routes learned by peering on the route table. 'None' means peering routes are enabled, 'All' means all peering routes are disabled.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the route table resource.
* **resourceGuid**: string (ReadOnly): The resource GUID property of the route table.
* **routes**: [Route](#route)[]: Collection of routes contained within a route table.
* **subnets**: [Subnet](#subnet)[] (ReadOnly): A collection of references to subnets.

## RouteTargetAddressPropertiesFormat
### Properties
* **privateIPAddress**: string: The private IPv4 or IPv6 address of the service gateway route target address.
* **privateIPAllocationMethod**: 'Dynamic' | 'Static' | string: The Private IP allocation method.
* **subnet**: [Subnet](#subnet): The reference to the subnet resource.

## RoutingConfiguration
### Properties
* **associatedRouteTable**: [SubResource](#subresource): The resource id RouteTable associated with this RoutingConfiguration.
* **inboundRouteMap**: [SubResource](#subresource): The resource id of the RouteMap associated with this RoutingConfiguration for inbound learned routes.
* **outboundRouteMap**: [SubResource](#subresource): The resource id of theRouteMap associated with this RoutingConfiguration for outbound advertised routes.
* **propagatedRouteTables**: [PropagatedRouteTable](#propagatedroutetable): The list of RouteTables to advertise the routes to.
* **vnetRoutes**: [VnetRoute](#vnetroute): List of routes that control routing from VirtualHub into a virtual network connection.

## RoutingIntentProperties
### Properties
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the RoutingIntent resource.
* **routingPolicies**: [RoutingPolicy](#routingpolicy)[]: List of routing policies.

## RoutingPolicy
### Properties
* **destinations**: string[] (Required): List of all destinations which this routing policy is applicable to (for example: Internet, PrivateTraffic).
* **name**: string (Required): The unique name for the routing policy.
* **nextHop**: string (Required): The next hop resource id on which this routing policy is applicable to.

## RoutingRuleCollectionPropertiesFormat
### Properties
* **appliesTo**: [NetworkManagerRoutingGroupItem](#networkmanagerroutinggroupitem)[] (Required): Groups for configuration
* **description**: string: A description of the routing rule collection.
* **disableBgpRoutePropagation**: 'False' | 'True' | string: Determines whether BGP route propagation is enabled. Defaults to true.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the resource.
* **resourceGuid**: string (ReadOnly): Unique identifier for this resource.

## RoutingRuleNextHop
### Properties
* **nextHopAddress**: string: Next hop address. Only required if the next hop type is VirtualAppliance.
* **nextHopType**: 'Internet' | 'NoNextHop' | 'VirtualAppliance' | 'VirtualNetworkGateway' | 'VnetLocal' | string (Required): Next hop type.

## RoutingRulePropertiesFormat
### Properties
* **description**: string: A description for this rule.
* **destination**: [RoutingRuleRouteDestination](#routingruleroutedestination) (Required): Indicates the destination for this particular rule.
* **nextHop**: [RoutingRuleNextHop](#routingrulenexthop) (Required): Indicates the next hop for this particular rule.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the resource.
* **resourceGuid**: string (ReadOnly): Unique identifier for this resource.

## RoutingRuleRouteDestination
### Properties
* **destinationAddress**: string (Required): Destination address.
* **type**: 'AddressPrefix' | 'ServiceTag' | string (Required): Destination type.

## ScopeConnectionProperties
### Properties
* **connectionState**: 'Conflict' | 'Connected' | 'Pending' | 'Rejected' | 'Revoked' | string (ReadOnly): Connection State
* **description**: string: A description of the scope connection.
* **resourceId**: string: Resource ID.
* **tenantId**: string: Tenant ID.

## SecurityAdminConfigurationPropertiesFormat
### Properties
* **applyOnNetworkIntentPolicyBasedServices**: ('All' | 'AllowRulesOnly' | 'None' | string)[]: Enum list of network intent policy based services.
* **description**: string: A description of the security configuration.
* **networkGroupAddressSpaceAggregationOption**: 'Manual' | 'None' | string: Determine update behavior for changes to network groups referenced within the rules in this configuration.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the resource.
* **resourceGuid**: string (ReadOnly): Unique identifier for this resource.

## SecurityGroupNetworkInterface
### Properties
* **id**: string: ID of the network interface.
* **securityRuleAssociations**: [SecurityRuleAssociations](#securityruleassociations): All security rules associated with the network interface.

## SecurityGroupViewParameters
### Properties
* **targetResourceId**: string (Required): ID of the target VM.

## SecurityGroupViewResult
### Properties
* **networkInterfaces**: [SecurityGroupNetworkInterface](#securitygroupnetworkinterface)[]: List of network interfaces on the specified VM.

## SecurityPartnerProviderPropertiesFormat
### Properties
* **connectionStatus**: 'Connected' | 'NotConnected' | 'PartiallyConnected' | 'Unknown' | string (ReadOnly): The connection status with the Security Partner Provider.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the Security Partner Provider resource.
* **securityProviderName**: 'Checkpoint' | 'IBoss' | 'ZScaler' | string: The security provider name.
* **virtualHub**: [SubResource](#subresource): The virtualHub to which the Security Partner Provider belongs.

## SecurityPerimeterTrackedResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## SecurityPerimeterTrackedResourceTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## SecurityRule
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: Name of the resource.
* **properties**: [SecurityRulePropertiesFormat](#securityrulepropertiesformat): Properties of the security rule.
* **type**: string (ReadOnly): Resource type.

## SecurityRuleAssociations
### Properties
* **defaultSecurityRules**: [SecurityRule](#securityrule)[]: Collection of default security rules of the network security group.
* **effectiveSecurityRules**: [EffectiveNetworkSecurityRule](#effectivenetworksecurityrule)[]: Collection of effective security rules.
* **networkInterfaceAssociation**: [NetworkInterfaceAssociation](#networkinterfaceassociation): Network interface and it's custom security rules.
* **subnetAssociation**: [SubnetAssociation](#subnetassociation): Subnet and it's custom security rules.

## SecurityRulePropertiesFormat
### Properties
* **access**: 'Allow' | 'Deny' | string (Required): The network traffic is allowed or denied.
* **description**: string: A description for this rule. Restricted to 140 chars.
* **destinationAddressPrefix**: string: The destination address prefix. CIDR or destination IP range. Asterisk '*' can also be used to match all source IPs. Default tags such as 'VirtualNetwork', 'AzureLoadBalancer' and 'Internet' can also be used.
* **destinationAddressPrefixes**: string[]: The destination address prefixes. CIDR or destination IP ranges.
* **destinationApplicationSecurityGroups**: [ApplicationSecurityGroup](#applicationsecuritygroup)[]: The application security group specified as destination.
* **destinationPortRange**: string: The destination port or range. Integer or range between 0 and 65535. Asterisk '*' can also be used to match all ports.
* **destinationPortRanges**: string[]: The destination port ranges.
* **direction**: 'Inbound' | 'Outbound' | string (Required): The direction of the rule. The direction specifies if rule will be evaluated on incoming or outgoing traffic.
* **priority**: int (Required): The priority of the rule. The value can be between 100 and 4096. The priority number must be unique for each rule in the collection. The lower the priority number, the higher the priority of the rule.
* **protocol**: '*' | 'Ah' | 'Esp' | 'Icmp' | 'Tcp' | 'Udp' | string (Required): Network protocol this rule applies to.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the security rule resource.
* **sourceAddressPrefix**: string: The CIDR or source IP range. Asterisk '*' can also be used to match all source IPs. Default tags such as 'VirtualNetwork', 'AzureLoadBalancer' and 'Internet' can also be used. If this is an ingress rule, specifies where network traffic originates from.
* **sourceAddressPrefixes**: string[]: The CIDR or source IP ranges.
* **sourceApplicationSecurityGroups**: [ApplicationSecurityGroup](#applicationsecuritygroup)[]: The application security group specified as source.
* **sourcePortRange**: string: The source port or range. Integer or range between 0 and 65535. Asterisk '*' can also be used to match all ports.
* **sourcePortRanges**: string[]: The source port ranges.

## SecurityUserConfigurationPropertiesFormat
### Properties
* **description**: string: A description of the security user configuration.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the resource.
* **resourceGuid**: string (ReadOnly): Unique identifier for this resource.

## SecurityUserGroupItem
### Properties
* **networkGroupId**: string (Required): Network manager group Id.

## SecurityUserRuleCollectionPropertiesFormat
### Properties
* **appliesToGroups**: [SecurityUserGroupItem](#securityusergroupitem)[] (Required): Groups for configuration
* **description**: string: A description of the security user rule collection.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the resource.
* **resourceGuid**: string (ReadOnly): Unique identifier for this resource.

## SecurityUserRulePropertiesFormat
### Properties
* **description**: string: A description for this rule.
* **destinationPortRanges**: string[]: The destination port ranges.
* **destinations**: [AddressPrefixItem](#addressprefixitem)[]: The destination address prefixes. CIDR or destination IP ranges.
* **direction**: 'Inbound' | 'Outbound' | string (Required): Indicates if the traffic matched against the rule in inbound or outbound.
* **protocol**: 'Ah' | 'Any' | 'Esp' | 'Icmp' | 'Tcp' | 'Udp' | string (Required): Network protocol this rule applies to.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the security configuration user rule resource.
* **resourceGuid**: string (ReadOnly): Unique identifier for this resource.
* **sourcePortRanges**: string[]: The source port ranges.
* **sources**: [AddressPrefixItem](#addressprefixitem)[]: The CIDR or source IP ranges.

## ServiceAssociationLink
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: Name of the resource that is unique within a resource group. This name can be used to access the resource.
* **properties**: [ServiceAssociationLinkPropertiesFormat](#serviceassociationlinkpropertiesformat): Resource navigation link properties format.
* **type**: string (ReadOnly): Resource type.

## ServiceAssociationLinkPropertiesFormat
### Properties
* **allowDelete**: bool: If true, the resource can be deleted.
* **link**: string: Link to the external resource.
* **linkedResourceType**: string: Resource type of the linked resource.
* **locations**: string[]: A list of locations.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the service association link resource.

## ServiceDelegationPropertiesFormat
### Properties
* **actions**: string[] (ReadOnly): The actions permitted to the service upon delegation.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the service delegation resource.
* **serviceName**: string: The name of the service to whom the subnet should be delegated (e.g. Microsoft.Sql/servers).

## ServiceEndpointPolicy
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **kind**: string (ReadOnly): Kind of service endpoint policy. This is metadata used for the Azure portal experience.
* **location**: string: Resource location.
* **name**: string (ReadOnly): Resource name.
* **properties**: [ServiceEndpointPolicyPropertiesFormat](#serviceendpointpolicypropertiesformat): Properties of the service end point policy.
* **tags**: [ResourceTags](#resourcetags): Resource tags.
* **type**: string (ReadOnly): Resource type.

## ServiceEndpointPolicyDefinition
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: Name of the resource.
* **properties**: [ServiceEndpointPolicyDefinitionPropertiesFormat](#serviceendpointpolicydefinitionpropertiesformat): Properties of the service endpoint policy definition.
* **type**: string (ReadOnly): Resource type.

## ServiceEndpointPolicyDefinitionPropertiesFormat
### Properties
* **description**: string: A description for this rule. Restricted to 140 chars.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the service endpoint policy definition resource.
* **service**: string: Service endpoint name.
* **serviceResources**: string[]: A list of service resources.

## ServiceEndpointPolicyPropertiesFormat
### Properties
* **contextualServiceEndpointPolicies**: string[]: A collection of contextual service endpoint policy.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the service endpoint policy resource.
* **resourceGuid**: string (ReadOnly): The resource GUID property of the service endpoint policy resource.
* **serviceAlias**: string: The alias indicating if the policy belongs to a service
* **serviceEndpointPolicyDefinitions**: [ServiceEndpointPolicyDefinition](#serviceendpointpolicydefinition)[]: A collection of service endpoint policy definitions of the service endpoint policy.
* **subnets**: [Subnet](#subnet)[] (ReadOnly): A collection of references to subnets.

## ServiceEndpointPropertiesFormat
### Properties
* **locations**: string[]: A list of locations.
* **networkIdentifier**: [SubResource](#subresource): SubResource as network identifier.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the service endpoint resource.
* **service**: string: The type of the endpoint service.

## ServiceGatewayActionOkResponseBody
### Properties
* **status**: string (ReadOnly): The status of the operation.

## ServiceGatewayAddress
### Properties
* **address**: string: Address to update
* **services**: string[]: Collection of services in address.

## ServiceGatewayAddressLocation
### Properties
* **addresses**: [ServiceGatewayAddress](#servicegatewayaddress)[]: An array of addresses to create or update in locations.
* **addressLocation**: string: Location to update
* **addressUpdateAction**: 'FullUpdate' | 'PartialUpdate' | string: Specifies the type of update operation to perform on addresses within the address location of service gateway.

- FullUpdate: Replaces all existing address data with the new list provided in the request. Any previously defined addresses not included will be removed.
- PartialUpdate: Updates only the specified addresses.

## ServiceGatewayPropertiesFormat
### Properties
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the service gateway resource.
* **resourceGuid**: string (ReadOnly): The resource GUID property of the service gateway resource.
* **routeTargetAddress**: [RouteTargetAddressPropertiesFormat](#routetargetaddresspropertiesformat): Route Target address of Service gateway
* **routeTargetAddressV6**: [RouteTargetAddressPropertiesFormat](#routetargetaddresspropertiesformat): Route Target address V6 of Service gateway
* **virtualNetwork**: [VirtualNetwork](#virtualnetwork): Reference to an existing virtual network.

## ServiceGatewayService
### Properties
* **name**: string: Name of the service
* **properties**: [ServiceGatewayServicePropertiesFormat](#servicegatewayservicepropertiesformat): Properties of service gateway service.

## ServiceGatewayServicePropertiesFormat
### Properties
* **isDefault**: bool: Set to true to mark default service for inbound or outbound.
* **loadBalancerBackendPools**: [BackendAddressPool](#backendaddresspool)[]: An array of load balancer backend address pools.
* **publicNatGatewayId**: string: Azure Resource Id of public natgateway.
* **serviceType**: 'Inbound' | 'InboundOutbound' | 'Outbound' | string: Name of the service.

## ServiceGatewayServiceRequest
### Properties
* **isDelete**: bool: Set to true to mark the service for deletion.
* **service**: [ServiceGatewayService](#servicegatewayservice): Service of service gateway.

## ServiceGatewaySku
### Properties
* **name**: 'Standard' | string: Name of a service gateway SKU.
* **tier**: 'Regional' | string: Tier of a service gateway SKU.

## ServiceGatewayUpdateAddressLocationsRequest
### Properties
* **action**: 'FullUpdate' | 'PartialUpdate' | string: Specifies the type of update operation to perform on address locations within the service gateway.

- FullUpdate: Replaces all existing address location data with the new list provided in the request. Any previously defined locations not included will be removed.
- PartialUpdate: Updates only the specified address locations.
* **addressLocations**: [ServiceGatewayAddressLocation](#servicegatewayaddresslocation)[]: An array of address locations to create or update.

## ServiceGatewayUpdateServicesRequest
### Properties
* **action**: 'FullUpdate' | 'PartialUpdate' | string: Specifies the type of update operation to perform on services within the service gateway.

- FullUpdate: Replaces all existing services with the new list provided in the request. Any previously defined services not included will be removed.
- PartialUpdate: Updates only the specified services.
* **serviceRequests**: [ServiceGatewayServiceRequest](#servicegatewayservicerequest)[]: Collection of service updates.

## SessionIds
### Properties
* **sessionIds**: string[]: List of session IDs.

## SessionRecordingIdentity
### Properties
* **type**: 'SystemAssigned' | 'UserAssigned' | string (Required): The type of identity to use
* **userAssignedIdentityId**: string: User assigned identity to use for accessing blob container Uri. Ex: /subscriptions/fa5fc227-a624-475e-b696-cdd604c735bc/resourceGroups/<resource group>/providers/Microsoft.ManagedIdentity/userAssignedIdentities/myId. Mutually exclusive with identity type systemAssigned.

## SharedKeyProperties
### Properties
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the SharedKey resource.
* **sharedKey**: string {sensitive}: The value of the shared key for the vpn link connection.
* **sharedKeyLength**: int {minValue: 1, maxValue: 128}: The length of the shared key for the vpn link connection.

## SignatureOverridesFilterValuesQuery
### Properties
* **filterName**: string: Describes the name of the column which values will be returned

## SignatureOverridesFilterValuesResponse
### Properties
* **filterValues**: string[]: Describes the possible values

## SignaturesOverridesProperties
### Properties
* **signatures**: [SignaturesOverridesPropertiesSignatures](#signaturesoverridespropertiessignatures): Dictionary of <string>

## SignaturesOverridesPropertiesSignatures
### Properties
### Additional Properties
* **Additional Properties Type**: string

## SingleQueryResult
### Properties
* **description**: string: Describes what is the signature enforces
* **destinationPorts**: string[]: Describes the list of destination ports related to this signature
* **direction**: int: Describes in which direction signature is being enforced: 0 - OutBound, 1 - InBound, 2 - Any, 3 - Internal, 4 - InternalOutbound, 5 - InternalInbound
* **group**: string: Describes the groups the signature belongs to
* **inheritedFromParentPolicy**: bool: Describes if this override is inherited from base policy or not
* **lastUpdated**: string: Describes the last updated time of the signature (provided from 3rd party vendor)
* **mode**: int: The current mode enforced, 0 - Disabled, 1 - Alert, 2 -Deny
* **protocol**: string: Describes the protocol the signatures is being enforced in
* **severity**: int: Describes the severity of signature: 1 - High, 2 - Medium, 3 - Low
* **signatureId**: int: The ID of the signature
* **sourcePorts**: string[]: Describes the list of source ports related to this signature

## Sku
### Properties
* **name**: 'Basic' | 'Developer' | 'Premium' | 'Standard' | string: The name of the sku of this Bastion Host.

## SourcePortStats
### Properties
* **peerings**: [PeeringHealth](#peeringhealth)[]: The peering health information from the source port.

## StaticCidrProperties
### Properties
* **addressPrefixes**: string[]: List of IP address prefixes of the resource.
* **description**: string
* **numberOfIPAddressesToAllocate**: string: Number of IP addresses to allocate for a static CIDR resource. The IP addresses will be assigned based on IpamPools available space.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): Provisioning states of a resource.
* **totalNumberOfIPAddresses**: string (ReadOnly): Total number of IP addresses allocated for the static CIDR resource.

## StaticMemberProperties
### Properties
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the scope assignment resource.
* **region**: string (ReadOnly): Resource region.
* **resourceId**: string: Resource Id.

## StaticRoute
### Properties
* **addressPrefixes**: string[]: List of all address prefixes.
* **name**: string: The name of the StaticRoute that is unique within a VnetRoute.
* **nextHopIpAddress**: string: The ip address of the next hop.

## StaticRoutesConfig
### Properties
* **propagateStaticRoutes**: bool: Boolean indicating whether static routes on this connection are automatically propagate to route tables which this connection propagates to.
* **vnetLocalRouteOverrideCriteria**: 'Contains' | 'Equal' | string: Parameter determining whether NVA in spoke vnet is bypassed for traffic with destination in spoke.

## StorageAccountSettings
### Properties
* **path**: string: Sub-path within the storage account where results are written.
* **storageAccountId**: string (Required): Resource ID of the storage account.

## Subgroup
### Properties
* **id**: string: Resource ID.
* **name**: string: Name of the resource.
* **properties**: [SubgroupProperties](#subgroupproperties): Properties of the subgroup.
* **type**: string (ReadOnly): Resource type.

## SubgroupNodeAvailabilityEntry
### Properties
* **count**: int: The total node count for the subgroup.
* **inServiceNodeCount**: int: The number of nodes that are in service.
* **internalSubgroupId**: string: The unique identifier of the subgroup.
* **inUseNodeCount**: int: The number of nodes that are currently in use.
* **name**: string: The subgroup name.

## SubgroupProfile
### Properties
* **scope**: 'None' | 'VerticalConnect' | string: Scope of the subgroup profile.
* **size**: int {minValue: 0}: Size of the subgroup profile.
* **vmSize**: string (Required): VM size of the subgroup profile.

## SubgroupProperties
### Properties
* **interconnectBlock**: [SubResource](#subresource) (ReadOnly): The reference to an interconnect block resource.
* **internalSubgroupId**: string (ReadOnly): The unique identifier of the subgroup.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the subgroup.
* **virtualMachines**: [SubResource](#subresource)[] (ReadOnly): A list of virtual machine references.

## Subnet
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: Name of the resource.
* **properties**: [SubnetPropertiesFormat](#subnetpropertiesformat): Properties of the subnet.
* **type**: string (ReadOnly): Resource type.

## SubnetAssociation
### Properties
* **id**: string (ReadOnly): Subnet ID.
* **securityRules**: [SecurityRule](#securityrule)[]: Collection of custom security rules.

## SubnetPropertiesFormat
### Properties
* **addressPrefix**: string: The address prefix for the subnet.
* **addressPrefixes**: string[]: List of address prefixes for the subnet.
* **applicationGatewayIPConfigurations**: [ApplicationGatewayIPConfiguration](#applicationgatewayipconfiguration)[]: Application gateway IP configurations of virtual network resource.
* **defaultOutboundAccess**: bool: Set this property to false to disable default outbound connectivity for all VMs in the subnet.
* **delegations**: [Delegation](#delegation)[]: An array of references to the delegations on the subnet.
* **ipAllocations**: [SubResource](#subresource)[]: Array of IpAllocation which reference this subnet.
* **ipamPoolPrefixAllocations**: [IpamPoolPrefixAllocation](#ipampoolprefixallocation)[]: A list of IPAM Pools for allocating IP address prefixes.
* **ipConfigurationProfiles**: [IPConfigurationProfile](#ipconfigurationprofile)[] (ReadOnly): Array of IP configuration profiles which reference this subnet.
* **ipConfigurations**: [IPConfiguration](#ipconfiguration)[] (ReadOnly): An array of references to the network interface IP configurations using subnet.
* **natGateway**: [SubResource](#subresource): Nat gateway associated with this subnet.
* **networkSecurityGroup**: [NetworkSecurityGroup](#networksecuritygroup): The reference to the NetworkSecurityGroup resource.
* **privateEndpointNetworkPolicies**: 'Disabled' | 'Enabled' | 'NetworkSecurityGroupEnabled' | 'RouteTableEnabled' | string: Enable or Disable apply network policies on private end point in the subnet.
* **privateEndpoints**: [PrivateEndpoint](#privateendpoint)[] (ReadOnly): An array of references to private endpoints.
* **privateLinkServiceNetworkPolicies**: 'Disabled' | 'Enabled' | string: Enable or Disable apply network policies on private link service in the subnet.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the subnet resource.
* **purpose**: string (ReadOnly): A read-only string identifying the intention of use for this subnet based on delegations and other user-defined properties.
* **resourceNavigationLinks**: [ResourceNavigationLink](#resourcenavigationlink)[] (ReadOnly): An array of references to the external resources using subnet.
* **routeTable**: [RouteTable](#routetable): The reference to the RouteTable resource.
* **serviceAssociationLinks**: [ServiceAssociationLink](#serviceassociationlink)[] (ReadOnly): An array of references to services injecting into this subnet.
* **serviceEndpointPolicies**: [ServiceEndpointPolicy](#serviceendpointpolicy)[]: An array of service endpoint policies.
* **serviceEndpoints**: [ServiceEndpointPropertiesFormat](#serviceendpointpropertiesformat)[]: An array of service endpoints.
* **serviceGateway**: [SubResource](#subresource): Reference to an existing service gateway.
* **sharingScope**: 'DelegatedServices' | 'Tenant' | string: Set this property to Tenant to allow sharing subnet with other subscriptions in your AAD tenant. This property can only be set if defaultOutboundAccess is set to false, both properties can only be set if subnet is empty.

## SubResource
### Properties
* **id**: string: Resource ID.

## SubscriptionId
### Properties
* **id**: string: Subscription id in the ARM id format.

## SwapResourceProperties
### Properties
* **slotType**: 'Production' | 'Staging': Specifies slot info on a cloud service

## SystemData
### Properties
* **createdAt**: string: The timestamp of resource creation (UTC).
* **createdBy**: string: The identity that created the resource.
* **createdByType**: 'Application' | 'Key' | 'ManagedIdentity' | 'User' | string: The type of identity that created the resource.
* **lastModifiedAt**: string: The timestamp of resource last modification (UTC)
* **lastModifiedBy**: string: The identity that last modified the resource.
* **lastModifiedByType**: 'Application' | 'Key' | 'ManagedIdentity' | 'User' | string: The type of identity that last modified the resource.

## Topology
### Properties
* **createdDateTime**: string (ReadOnly): The datetime when the topology was initially created for the resource group.
* **id**: string (ReadOnly): GUID representing the operation id.
* **lastModified**: string (ReadOnly): The datetime when the topology was last modified.
* **resources**: [TopologyResource](#topologyresource)[]: A list of topology resources.

## TopologyAssociation
### Properties
* **associationType**: 'Associated' | 'Contains' | string: The association type of the child resource to the parent resource.
* **name**: string: The name of the resource that is associated with the parent resource.
* **resourceId**: string: The ID of the resource that is associated with the parent resource.

## TopologyParameters
### Properties
* **targetResourceGroupName**: string: The name of the target resource group to perform topology on.
* **targetSubnet**: [SubResource](#subresource): The reference to the Subnet resource.
* **targetVirtualNetwork**: [SubResource](#subresource): The reference to the Virtual Network resource.

## TopologyResource
### Properties
* **associations**: [TopologyAssociation](#topologyassociation)[]: Holds the associations the resource has with other resources in the resource group.
* **id**: string: ID of the resource.
* **location**: string: Resource location.
* **name**: string: Name of the resource.

## TrackedResourceWithOptionalLocationTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## TrackedResourceWithOptionalLocationTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## TrackedResourceWithSettableIdOptionalLocationTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## TrackedResourceWithSettableIdOptionalLocationTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## TrackedResourceWithSettableIdOptionalLocationTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## TrackedResourceWithSettableIdOptionalLocationTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## TrackedResourceWithSettableIdOptionalLocationTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## TrackedResourceWithSettableIdOptionalLocationTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## TrackedResourceWithSettableIdOptionalLocationTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## TrackedResourceWithSettableIdOptionalLocationTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## TrackedResourceWithSettableNameTags
### Properties
### Additional Properties
* **Additional Properties Type**: string

## TrafficAnalyticsConfigurationProperties
### Properties
* **enabled**: bool: Flag to enable/disable traffic analytics.
* **trafficAnalyticsInterval**: int: The interval in minutes which would decide how frequently TA service should do flow analytics.
* **workspaceId**: string: The resource guid of the attached workspace.
* **workspaceRegion**: string: The location of the attached workspace.
* **workspaceResourceId**: string: Resource Id of the attached workspace.

## TrafficAnalyticsProperties
### Properties
* **networkWatcherFlowAnalyticsConfiguration**: [TrafficAnalyticsConfigurationProperties](#trafficanalyticsconfigurationproperties): Parameters that define the configuration of traffic analytics.

## TrafficDetectionRule
### Properties
* **packetsPerSecond**: int: The customized packets per second threshold.
* **trafficType**: 'Tcp' | 'TcpSyn' | 'Udp' | string: The traffic type (one of Tcp, Udp, TcpSyn) that the detection rule will be applied upon.

## TrafficSelectorPolicy
### Properties
* **localAddressRanges**: string[] (Required): A collection of local address spaces in CIDR format.
* **remoteAddressRanges**: string[] (Required): A collection of remote address spaces in CIDR format.

## TroubleshootingDetails
### Properties
* **detail**: string: Details on troubleshooting results.
* **id**: string: The id of the get troubleshoot operation.
* **reasonType**: string: Reason type of failure.
* **recommendedActions**: [TroubleshootingRecommendedActions](#troubleshootingrecommendedactions)[]: List of recommended actions.
* **summary**: string: A summary of troubleshooting.

## TroubleshootingParameters
### Properties
* **properties**: [TroubleshootingProperties](#troubleshootingproperties) (Required): Properties of the troubleshooting resource.
* **targetResourceId**: string (Required): The target resource to troubleshoot.

## TroubleshootingProperties
### Properties
* **storageId**: string (Required): The ID for the storage account to save the troubleshoot result.
* **storagePath**: string (Required): The path to the blob to save the troubleshoot result in.

## TroubleshootingRecommendedActions
### Properties
* **actionId**: string: ID of the recommended action.
* **actionText**: string: Description of recommended actions.
* **actionUri**: string: The uri linking to a documentation for the recommended troubleshooting actions.
* **actionUriText**: string: The information from the URI for the recommended troubleshooting actions.

## TroubleshootingResult
### Properties
* **code**: string: The result code of the troubleshooting.
* **endTime**: string: The end time of the troubleshooting.
* **results**: [TroubleshootingDetails](#troubleshootingdetails)[]: Information from troubleshooting.
* **startTime**: string: The start time of the troubleshooting.

## TunnelConnectionHealth
### Properties
* **connectionStatus**: 'Connected' | 'Connecting' | 'NotConnected' | 'Unknown' | string (ReadOnly): Virtual Network Gateway connection status.
* **egressBytesTransferred**: int (ReadOnly): The Egress Bytes Transferred in this connection.
* **ingressBytesTransferred**: int (ReadOnly): The Ingress Bytes Transferred in this connection.
* **lastConnectionEstablishedUtcTime**: string (ReadOnly): The time at which connection was established in Utc format.
* **tunnel**: string (ReadOnly): Tunnel name.

## UnprepareNetworkPoliciesRequest
### Properties
* **serviceName**: string: The name of the service for which subnet is being unprepared for.

## VerificationIPFlowParameters
### Properties
* **direction**: 'Inbound' | 'Outbound' | string (Required): The direction of the packet represented as a 5-tuple.
* **localIPAddress**: string (Required): The local IP address. Acceptable values are valid IPv4 addresses.
* **localPort**: string (Required): The local port. Acceptable values are a single integer in the range (0-65535). Support for * for the source port, which depends on the direction.
* **protocol**: 'TCP' | 'UDP' | string (Required): Protocol to be verified on.
* **remoteIPAddress**: string (Required): The remote IP address. Acceptable values are valid IPv4 addresses.
* **remotePort**: string (Required): The remote port. Acceptable values are a single integer in the range (0-65535). Support for * for the source port, which depends on the direction.
* **targetNicResourceId**: string: The NIC ID. (If VM has multiple NICs and IP forwarding is enabled on any of them, then this parameter must be specified. Otherwise optional).
* **targetResourceId**: string (Required): The ID of the target resource to perform next-hop on.

## VerificationIPFlowResult
### Properties
* **access**: 'Allow' | 'Deny' | string: Indicates whether the traffic is allowed or denied.
* **ruleName**: string: Name of the rule. If input is not matched against any security rule, it is not displayed.

## VerifierWorkspaceProperties
### Properties
* **description**: string
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): Provisioning states of a resource.

## VirtualApplianceAdditionalNicProperties
### Properties
* **hasPublicIp**: bool: Flag (true or false) for Intent for Public Ip on additional nic
* **name**: string: Name of additional nic

## VirtualApplianceIPConfiguration
### Properties
* **name**: string: For hub NVAs, primary IP configs must be named 'privatenicipconfig' and 'publicnicipconfig', with non-primary configs using these prefixes; no naming restrictions apply for NVAs in VNets. Maximum 80 character are allowed.
* **properties**: [VirtualApplianceIPConfigurationProperties](#virtualapplianceipconfigurationproperties): Represents a single IP configuration properties.

## VirtualApplianceIPConfigurationProperties
### Properties
* **primary**: bool: Whether or not this is primary IP configuration of the NIC.

## VirtualApplianceNetworkInterfaceConfiguration
### Properties
* **properties**: [VirtualApplianceNetworkInterfaceConfigurationProperties](#virtualappliancenetworkinterfaceconfigurationproperties): Represents a single NIC configuration properties.
* **type**: 'PrivateNic' | 'PublicNic' | string: NIC type. This should be either PublicNic or PrivateNic.

## VirtualApplianceNetworkInterfaceConfigurationProperties
### Properties
* **ipConfigurations**: [VirtualApplianceIPConfiguration](#virtualapplianceipconfiguration)[]

## VirtualApplianceNicProperties
### Properties
* **instanceName**: string (ReadOnly): Instance on which nic is attached.
* **name**: string (ReadOnly): NIC name.
* **nicType**: 'AdditionalNic' | 'PrivateNic' | 'PublicNic' | string (ReadOnly): NIC type - PublicNic, PrivateNic, or AdditionalNic; AdditionalPrivateNic and AdditionalPublicNic are only supported for NVAs deployed in VNets.
* **privateIpAddress**: string (ReadOnly): Private IP address.
* **privateIpAddressV6**: string (ReadOnly): Private IPv6 address. Populated for dual-stack NVAs, including on additional-NIC configurations when the NVA is dual-stack.
* **publicIpAddress**: string (ReadOnly): Public IP address.
* **publicIpAddressV6**: string (ReadOnly): Public IPv6 address. Populated for dual-stack NVAs, including on additional-NIC configurations when the NVA is dual-stack.

## VirtualApplianceSiteProperties
### Properties
* **addressPrefix**: string: Address Prefix.
* **o365Policy**: [Office365PolicyProperties](#office365policyproperties): Office 365 Policy.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the resource.

## VirtualApplianceSkuProperties
### Properties
* **bundledScaleUnit**: string: Virtual Appliance Scale Unit.
* **marketPlaceVersion**: string: Virtual Appliance Version.
* **vendor**: string: Virtual Appliance Vendor.

## VirtualHubEffectiveRoute
### Properties
* **addressPrefixes**: string[]: The list of address prefixes.
* **asPath**: string: The ASPath of this route.
* **nextHops**: string[]: The list of next hops.
* **nextHopType**: string: The type of the next hop.
* **routeOrigin**: string: The origin of this route.

## VirtualHubEffectiveRouteList
### Properties
* **value**: [VirtualHubEffectiveRoute](#virtualhubeffectiveroute)[]: The list of effective routes configured on the virtual hub or the specified resource.

## VirtualHubId
### Properties
* **id**: string: The resource URI for the Virtual Hub where the ExpressRoute gateway is or will be deployed. The Virtual Hub resource and the ExpressRoute gateway resource reside in the same subscription.

## VirtualHubProperties
### Properties
* **addressPrefix**: string: Address-prefix for this VirtualHub.
* **addressPrefixV6**: string: IPv6 Address-prefix for this VirtualHub.
* **allowBranchToBranchTraffic**: bool: Flag to control transit for VirtualRouter hub.
* **azureFirewall**: [SubResource](#subresource): The azureFirewall associated with this VirtualHub.
* **bgpConnections**: [SubResource](#subresource)[] (ReadOnly): List of references to Bgp Connections.
* **expressRouteGateway**: [SubResource](#subresource): The expressRouteGateway associated with this VirtualHub.
* **hubRoutingPreference**: 'ASPath' | 'ExpressRoute' | 'VpnGateway' | string: The hubRoutingPreference of this VirtualHub.
* **ipConfigurations**: [SubResource](#subresource)[] (ReadOnly): List of references to IpConfigurations.
* **p2SVpnGateway**: [SubResource](#subresource): The P2SVpnGateway associated with this VirtualHub.
* **preferredRoutingGateway**: 'ExpressRoute' | 'None' | 'VpnGateway' | string: The preferred gateway to route on-prem traffic
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the virtual hub resource.
* **routeMaps**: [SubResource](#subresource)[] (ReadOnly): List of references to RouteMaps.
* **routeTable**: [VirtualHubRouteTable](#virtualhubroutetable): The routeTable associated with this virtual hub.
* **routingState**: 'Failed' | 'None' | 'Provisioned' | 'Provisioning' | string (ReadOnly): The routing state.
* **securityPartnerProvider**: [SubResource](#subresource): The securityPartnerProvider associated with this VirtualHub.
* **securityProviderName**: string: The Security Provider name.
* **sku**: string: The sku of this VirtualHub.
* **virtualHubRouteTableV2s**: [VirtualHubRouteTableV2](#virtualhubroutetablev2)[]: List of all virtual hub route table v2s associated with this VirtualHub.
* **virtualRouterAsn**: int {minValue: 0, maxValue: 4294967295}: VirtualRouter ASN.
* **virtualRouterAutoScaleConfiguration**: [VirtualRouterAutoScaleConfiguration](#virtualrouterautoscaleconfiguration): The VirtualHub Router autoscale configuration.
* **virtualRouterIps**: string[]: VirtualRouter IPs.
* **virtualRouterIpsV6**: string[]: VirtualRouter IPv6 IPs.
* **virtualWan**: [SubResource](#subresource): The VirtualWAN to which the VirtualHub belongs.
* **vpnGateway**: [SubResource](#subresource): The VpnGateway associated with this VirtualHub.

## VirtualHubRoute
### Properties
* **addressPrefixes**: string[]: List of all addressPrefixes.
* **nextHopIpAddress**: string: NextHop ip address.

## VirtualHubRouteTable
### Properties
* **routes**: [VirtualHubRoute](#virtualhubroute)[]: List of all routes.

## VirtualHubRouteTableV2
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: The name of the resource that is unique within a resource group. This name can be used to access the resource.
* **properties**: [VirtualHubRouteTableV2Properties](#virtualhubroutetablev2properties): Properties of the virtual hub route table v2.

## VirtualHubRouteTableV2Properties
### Properties
* **attachedConnections**: string[]: List of all connections attached to this route table v2.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the virtual hub route table v2 resource.
* **routes**: [VirtualHubRouteV2](#virtualhubroutev2)[]: List of all routes.

## VirtualHubRouteV2
### Properties
* **destinations**: string[]: List of all destinations.
* **destinationType**: string: The type of destinations.
* **nextHops**: string[]: NextHops ip address.
* **nextHopType**: string: The type of next hops.

## VirtualNetwork
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **extendedLocation**: [ExtendedLocation](#extendedlocation): The extended location of the virtual network.
* **id**: string: Resource ID.
* **location**: string: Resource location.
* **name**: string (ReadOnly): Resource name.
* **properties**: [VirtualNetworkPropertiesFormat](#virtualnetworkpropertiesformat): Properties of the virtual network.
* **tags**: [ResourceTags](#resourcetags): Resource tags.
* **type**: string (ReadOnly): Resource type.

## VirtualNetworkApplianceCapabilityProperties
### Properties
* **ipVersion**: 'DualStack' | 'IPv6' | string: The IP version the capability applies to. Private Link Gateway FastPath (`PLGatewayFastpath`)
only accepts `DualStack`; Private Link Gateway (`PLGateway`) and Private Link IP-forwarders
(`PLIPForwarders`) only accept `IPv6`. Not applicable to `NAT64`, which is property-less and must
omit this value. The service validates the value against the resource's `kind` when the
capability is created or updated.
* **linkedResourceId**: string (ReadOnly): The Azure resource ID of the owning virtual network. System-derived and read-only.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the capability resource.

## VirtualNetworkApplianceIpConfiguration
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: The name of virtual network appliance ip configuration.
* **properties**: [VirtualNetworkApplianceIpConfigurationProperties](#virtualnetworkapplianceipconfigurationproperties): Properties of the virtual network appliance ip configuration.
* **type**: string (ReadOnly): The resource type.

## VirtualNetworkApplianceIpConfigurationProperties
### Properties
* **primary**: bool: Whether the ip configuration is primary or not.
* **privateIPAddress**: string: The private IP address of the IP configuration.
* **privateIPAddressVersion**: 'IPv4' | 'IPv6' | string: Whether the specific IP configuration is IPv4 or IPv6. Default is IPv4.
* **privateIPAllocationMethod**: 'Dynamic' | 'Static' | string: The private IP address allocation method.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the private link service IP configuration resource.

## VirtualNetworkAppliancePropertiesFormat
### Properties
* **bandwidthInGbps**: int: Bandwidth of the VirtualNetworkAppliance resource in Gbps.
* **capacityProvider**: [SubResource](#subresource): The reference to the capacity provider resource.
* **ipConfigurations**: [VirtualNetworkApplianceIpConfiguration](#virtualnetworkapplianceipconfiguration)[] (ReadOnly): A list of IPConfigurations of the virtual network appliance.
* **privateIPAddressVersion**: 'DualStack' | 'IPv4' | string: Whether the specific virtual network appliance is IPv4 or Dual Stack. Default is IPv4.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the virtual network appliance resource.
* **resourceGuid**: string (ReadOnly): The resource GUID property of the virtual network appliance resource.
* **subnet**: [Subnet](#subnet): The reference to the subnet resource.

## VirtualNetworkBgpCommunities
### Properties
* **regionalCommunity**: string (ReadOnly): The BGP community associated with the region of the virtual network.
* **virtualNetworkCommunity**: string (Required): The BGP community associated with the virtual network.

## VirtualNetworkDdosProtectionStatusResult
### Properties
* **nextLink**: string: The link to the next page of items
* **value**: [PublicIpDdosProtectionStatusResult](#publicipddosprotectionstatusresult)[] (Required): The PublicIpDdosProtectionStatusResult items on this page

## VirtualNetworkEncryption
### Properties
* **enabled**: bool (Required): Indicates if encryption is enabled on the virtual network.
* **enforcement**: 'AllowUnencrypted' | 'DropUnencrypted' | string: If the encrypted VNet allows VM that does not support encryption. This field is for future support, AllowUnencrypted is the only supported value at general availability.

## VirtualNetworkGateway
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **extendedLocation**: [ExtendedLocation](#extendedlocation): The extended location of type local virtual network gateway.
* **id**: string: Resource ID.
* **identity**: [ManagedServiceIdentity](#managedserviceidentity): The identity of the virtual network gateway, if configured.
* **location**: string: Resource location.
* **name**: string (ReadOnly): Resource name.
* **properties**: [VirtualNetworkGatewayPropertiesFormat](#virtualnetworkgatewaypropertiesformat) (Required): Properties of the virtual network gateway.
* **tags**: [ResourceTags](#resourcetags): Resource tags.
* **type**: string (ReadOnly): Resource type.

## VirtualNetworkGatewayAutoScaleBounds
### Properties
* **max**: int: Maximum Scale Units for Autoscale configuration
* **min**: int: Minimum scale Units for Autoscale configuration

## VirtualNetworkGatewayAutoScaleConfiguration
### Properties
* **bounds**: [VirtualNetworkGatewayAutoScaleBounds](#virtualnetworkgatewayautoscalebounds): The bounds of the autoscale configuration

## VirtualNetworkGatewayConnectionPropertiesFormat
### Properties
* **authenticationType**: 'Certificate' | 'PSK' | string: Gateway connection authentication type.
* **authorizationKey**: string: The authorizationKey.
* **certificateAuthentication**: [CertificateAuthentication](#certificateauthentication): Certificate Authentication information for a certificate based authentication connection.
* **connectionMode**: 'Default' | 'InitiatorOnly' | 'ResponderOnly' | string: The connection mode for this connection.
* **connectionProtocol**: 'IKEv1' | 'IKEv2' | string: Connection protocol used for this connection.
* **connectionStatus**: 'Connected' | 'Connecting' | 'NotConnected' | 'Unknown' | string (ReadOnly): Virtual Network Gateway connection status.
* **connectionType**: 'ExpressRoute' | 'IPsec' | 'VPNClient' | 'Vnet2Vnet' | string (Required): Gateway connection type.
* **dpdTimeoutSeconds**: int: The dead peer detection timeout of this connection in seconds.
* **egressBytesTransferred**: int (ReadOnly): The egress bytes transferred in this connection.
* **egressNatRules**: [SubResource](#subresource)[]: List of egress NatRules.
* **enableBgp**: bool: EnableBgp flag.
* **enablePrivateLinkFastPath**: bool: Bypass the ExpressRoute gateway when accessing private-links. ExpressRoute FastPath (expressRouteGatewayBypass) must be enabled.
* **expressRouteGatewayBypass**: bool: Bypass ExpressRoute Gateway for data forwarding.
* **gatewayCustomBgpIpAddresses**: [GatewayCustomBgpIpAddressIpConfiguration](#gatewaycustombgpipaddressipconfiguration)[]: GatewayCustomBgpIpAddresses to be used for virtual network gateway Connection.
* **ingressBytesTransferred**: int (ReadOnly): The ingress bytes transferred in this connection.
* **ingressNatRules**: [SubResource](#subresource)[]: List of ingress NatRules.
* **ipsecPolicies**: [IpsecPolicy](#ipsecpolicy)[]: The IPSec Policies to be considered by this connection.
* **localNetworkGateway2**: [LocalNetworkGateway](#localnetworkgateway): The reference to local network gateway resource.
* **peer**: [SubResource](#subresource): The reference to peerings resource.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the virtual network gateway connection resource.
* **resourceGuid**: string (ReadOnly): The resource GUID property of the virtual network gateway connection resource.
* **routingConfiguration**: [RoutingConfiguration](#routingconfiguration): The routing configuration indicating the associated and propagated route tables for this connection.
* **routingWeight**: int: The routing weight.
* **sharedKey**: string {sensitive}: The IPSec shared key.
* **trafficSelectorPolicies**: [TrafficSelectorPolicy](#trafficselectorpolicy)[]: The Traffic Selector Policies to be considered by this connection.
* **tunnelConnectionStatus**: [TunnelConnectionHealth](#tunnelconnectionhealth)[] (ReadOnly): Collection of all tunnels' connection health status.
* **tunnelProperties**: [VirtualNetworkGatewayConnectionTunnelProperties](#virtualnetworkgatewayconnectiontunnelproperties)[]: Tunnel properties for virtual network gateway connection
* **useLocalAzureIpAddress**: bool: Use private local Azure IP for the connection.
* **usePolicyBasedTrafficSelectors**: bool: Enable policy-based traffic selectors.
* **virtualNetworkGateway1**: [VirtualNetworkGateway](#virtualnetworkgateway) (Required): The reference to virtual network gateway resource.
* **virtualNetworkGateway2**: [VirtualNetworkGateway](#virtualnetworkgateway): The reference to virtual network gateway resource.

## VirtualNetworkGatewayConnectionTunnelProperties
### Properties
* **bgpPeeringAddress**: string: Tunnel BGP peering address
* **tunnelIpAddress**: string: Tunnel remote IP address

## VirtualNetworkGatewayIPConfiguration
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: The name of the resource that is unique within a resource group. This name can be used to access the resource.
* **properties**: [VirtualNetworkGatewayIPConfigurationPropertiesFormat](#virtualnetworkgatewayipconfigurationpropertiesformat): Properties of the virtual network gateway ip configuration.

## VirtualNetworkGatewayIPConfigurationPropertiesFormat
### Properties
* **privateIPAddress**: string (ReadOnly): Private IP Address for this gateway.
* **privateIPAllocationMethod**: 'Dynamic' | 'Static' | string: The private IP address allocation method.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the virtual network gateway IP configuration resource.
* **publicIPAddress**: [SubResource](#subresource): The reference to the public IP resource.
* **subnet**: [SubResource](#subresource): The reference to the subnet resource.

## VirtualNetworkGatewayMigrationParameters
### Properties
* **migrationType**: 'MigrateGatewayForPointToSiteProfile' | 'UpgradeDeploymentToStandardIP' | 'UpgradeGatewayToDualStack' | string (Required): MigrationType for the virtual network gateway.
* **resourceUrl**: string: Resource url that needs to be passed in to migration.

## VirtualNetworkGatewayMigrationStatus
### Properties
* **errorMessage**: string: Error if any occurs during migration.
* **phase**: 'Abort' | 'AbortSucceeded' | 'Commit' | 'CommitSucceeded' | 'Execute' | 'ExecuteSucceeded' | 'None' | 'Prepare' | 'PrepareSucceeded' | string: Represent the current migration phase of gateway.
* **state**: 'Failed' | 'InProgress' | 'None' | 'Succeeded' | string: Represent the current state of gateway migration.

## VirtualNetworkGatewayNatRule
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: Name of the resource.
* **properties**: [VirtualNetworkGatewayNatRuleProperties](#virtualnetworkgatewaynatruleproperties): Properties of the Virtual Network Gateway NAT rule.
* **type**: string (ReadOnly): Resource type.

## VirtualNetworkGatewayNatRuleProperties
### Properties
* **externalMappings**: [VpnNatRuleMapping](#vpnnatrulemapping)[]: The private IP address external mapping for NAT.
* **internalMappings**: [VpnNatRuleMapping](#vpnnatrulemapping)[]: The private IP address internal mapping for NAT.
* **ipConfigurationId**: string: The IP Configuration ID this NAT rule applies to.
* **mode**: 'EgressSnat' | 'IngressSnat' | string: The Source NAT direction of a VPN NAT.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the NAT Rule resource.
* **type**: 'Dynamic' | 'Static' | string: The type of NAT rule for VPN NAT.

## VirtualNetworkGatewayPolicyGroup
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: The name of the resource that is unique within a resource group. This name can be used to access the resource.
* **properties**: [VirtualNetworkGatewayPolicyGroupProperties](#virtualnetworkgatewaypolicygroupproperties): Properties of tVirtualNetworkGatewayPolicyGroup.

## VirtualNetworkGatewayPolicyGroupMember
### Properties
* **attributeType**: 'AADGroupId' | 'CertificateGroupId' | 'RadiusAzureGroupId' | string: The Vpn Policy member attribute type.
* **attributeValue**: string: The value of Attribute used for this VirtualNetworkGatewayPolicyGroupMember.
* **name**: string: Name of the VirtualNetworkGatewayPolicyGroupMember.

## VirtualNetworkGatewayPolicyGroupProperties
### Properties
* **isDefault**: bool (Required): Shows if this is a Default VirtualNetworkGatewayPolicyGroup or not.
* **policyMembers**: [VirtualNetworkGatewayPolicyGroupMember](#virtualnetworkgatewaypolicygroupmember)[] (Required): Multiple PolicyMembers for VirtualNetworkGatewayPolicyGroup.
* **priority**: int (Required): Priority for VirtualNetworkGatewayPolicyGroup.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the VirtualNetworkGatewayPolicyGroup resource.
* **vngClientConnectionConfigurations**: [SubResource](#subresource)[] (ReadOnly): List of references to vngClientConnectionConfigurations.

## VirtualNetworkGatewayPropertiesFormat
### Properties
* **activeActive**: bool: ActiveActive flag.
* **adminState**: 'Disabled' | 'Enabled' | string: Property to indicate if the Express Route Gateway serves traffic when there are multiple Express Route Gateways in the vnet
* **allowRemoteVnetTraffic**: bool: Configure this gateway to accept traffic from other Azure Virtual Networks. This configuration does not support connectivity to Azure Virtual WAN.
* **allowVirtualWanTraffic**: bool: Configures this gateway to accept traffic from remote Virtual WAN networks.
* **autoScaleConfiguration**: [VirtualNetworkGatewayAutoScaleConfiguration](#virtualnetworkgatewayautoscaleconfiguration): Autoscale configuration for virutal network gateway
* **bgpSettings**: [BgpSettings](#bgpsettings): Virtual network gateway's BGP speaker settings.
* **customRoutes**: [AddressSpace](#addressspace): The reference to the address space resource which represents the custom routes address space specified by the customer for virtual network gateway and VpnClient.
* **disableIPSecReplayProtection**: bool: disableIPSecReplayProtection flag.
* **enableBgp**: bool: Whether BGP is enabled for this virtual network gateway or not.
* **enableBgpRouteTranslationForNat**: bool: EnableBgpRouteTranslationForNat flag.
* **enableDnsForwarding**: bool: Whether dns forwarding is enabled or not.
* **enableHighBandwidthVpnGateway**: bool: To enable Advanced Connectivity feature for VPN gateway
* **enablePrivateIpAddress**: bool: Whether private IP needs to be enabled on this gateway for connections or not.
* **gatewayDefaultSite**: [SubResource](#subresource): The reference to the LocalNetworkGateway resource which represents local network site having default routes. Assign Null value in case of removing existing default site setting.
* **gatewayType**: 'ExpressRoute' | 'LocalGateway' | 'Vpn' | string: The type of this virtual network gateway.
* **inboundDnsForwardingEndpoint**: string (ReadOnly): The IP address allocated by the gateway to which dns requests can be sent.
* **ipConfigurations**: [VirtualNetworkGatewayIPConfiguration](#virtualnetworkgatewayipconfiguration)[]: IP configurations for virtual network gateway.
* **natRules**: [VirtualNetworkGatewayNatRule](#virtualnetworkgatewaynatrule)[]: NatRules for virtual network gateway.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the virtual network gateway resource.
* **resiliencyModel**: 'MultiHomed' | 'SingleHomed' | string: Property to indicate if the Express Route Gateway has resiliency model of MultiHomed or SingleHomed
* **resourceGuid**: string (ReadOnly): The resource GUID property of the virtual network gateway resource.
* **sku**: [VirtualNetworkGatewaySku](#virtualnetworkgatewaysku): The reference to the VirtualNetworkGatewaySku resource which represents the SKU selected for Virtual network gateway.
* **virtualNetworkGatewayMigrationStatus**: [VirtualNetworkGatewayMigrationStatus](#virtualnetworkgatewaymigrationstatus): The reference to the VirtualNetworkGatewayMigrationStatus which represents the status of migration.
* **virtualNetworkGatewayPolicyGroups**: [VirtualNetworkGatewayPolicyGroup](#virtualnetworkgatewaypolicygroup)[]: The reference to the VirtualNetworkGatewayPolicyGroup resource which represents the available VirtualNetworkGatewayPolicyGroup for the gateway.
* **vNetExtendedLocationResourceId**: string: Customer vnet resource id. VirtualNetworkGateway of type local gateway is associated with the customer vnet.
* **vpnClientConfiguration**: [VpnClientConfiguration](#vpnclientconfiguration): The reference to the VpnClientConfiguration resource which represents the P2S VpnClient configurations.
* **vpnGatewayGeneration**: 'Generation1' | 'Generation2' | 'None' | string: The generation for this VirtualNetworkGateway. Must be None if gatewayType is not VPN.
* **vpnType**: 'PolicyBased' | 'RouteBased' | string: The type of this virtual network gateway.

## VirtualNetworkGatewaySku
### Properties
* **capacity**: int (ReadOnly): The capacity.
* **name**: 'Basic' | 'ErGw1AZ' | 'ErGw2AZ' | 'ErGw3AZ' | 'ErGwScale' | 'HighPerformance' | 'Standard' | 'UltraPerformance' | 'VpnGw1' | 'VpnGw1AZ' | 'VpnGw2' | 'VpnGw2AZ' | 'VpnGw3' | 'VpnGw3AZ' | 'VpnGw4' | 'VpnGw4AZ' | 'VpnGw5' | 'VpnGw5AZ' | string: Gateway SKU name.
* **tier**: 'Basic' | 'ErGw1AZ' | 'ErGw2AZ' | 'ErGw3AZ' | 'ErGwScale' | 'HighPerformance' | 'Standard' | 'UltraPerformance' | 'VpnGw1' | 'VpnGw1AZ' | 'VpnGw2' | 'VpnGw2AZ' | 'VpnGw3' | 'VpnGw3AZ' | 'VpnGw4' | 'VpnGw4AZ' | 'VpnGw5' | 'VpnGw5AZ' | string: Gateway SKU tier.

## VirtualNetworkPeering
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: Name of the resource.
* **properties**: [VirtualNetworkPeeringPropertiesFormat](#virtualnetworkpeeringpropertiesformat): Properties of the virtual network peering.
* **type**: string (ReadOnly): Resource type.

## VirtualNetworkPeeringPropertiesFormat
### Properties
* **allowForwardedTraffic**: bool: Whether the forwarded traffic from the VMs in the local virtual network will be allowed/disallowed in remote virtual network.
* **allowGatewayTransit**: bool: If gateway links can be used in remote virtual networking to link to this virtual network.
* **allowVirtualNetworkAccess**: bool: Whether the VMs in the local virtual network space would be able to access the VMs in remote virtual network space.
* **doNotVerifyRemoteGateways**: bool: If we need to verify the provisioning state of the remote gateway.
* **enableOnlyIPv6Peering**: bool: Whether only Ipv6 address space is peered for subnet peering.
* **localAddressSpace**: [AddressSpace](#addressspace): The local address space of the local virtual network that is peered.
* **localSubnetNames**: string[]: List of local subnet names that are subnet peered with remote virtual network.
* **localVirtualNetworkAddressSpace**: [AddressSpace](#addressspace): The current local address space of the local virtual network that is peered.
* **peerCompleteVnets**: bool: Whether complete virtual network address space is peered.
* **peeringState**: 'Connected' | 'Disconnected' | 'Initiated' | string: The status of the virtual network peering.
* **peeringSyncLevel**: 'FullyInSync' | 'LocalAndRemoteNotInSync' | 'LocalNotInSync' | 'RemoteNotInSync' | string: The peering sync status of the virtual network peering.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the virtual network peering resource.
* **remoteAddressSpace**: [AddressSpace](#addressspace): The reference to the address space peered with the remote virtual network.
* **remoteBgpCommunities**: [VirtualNetworkBgpCommunities](#virtualnetworkbgpcommunities): The reference to the remote virtual network's Bgp Communities.
* **remoteSubnetNames**: string[]: List of remote subnet names from remote virtual network that are subnet peered.
* **remoteVirtualNetwork**: [SubResource](#subresource): The reference to the remote virtual network. The remote virtual network can be in the same or different region (preview). See here to register for the preview and learn more (https://docs.microsoft.com/en-us/azure/virtual-network/virtual-network-create-peering).
* **remoteVirtualNetworkAddressSpace**: [AddressSpace](#addressspace): The reference to the current address space of the remote virtual network.
* **remoteVirtualNetworkEncryption**: [VirtualNetworkEncryption](#virtualnetworkencryption) (ReadOnly): The reference to the remote virtual network's encryption
* **resourceGuid**: string (ReadOnly): The resourceGuid property of the Virtual Network peering resource.
* **useRemoteGateways**: bool: If remote gateways can be used on this virtual network. If the flag is set to true, and allowGatewayTransit on remote peering is also true, virtual network will use gateways of remote virtual network for transit. Only one peering can have this flag set to true. This flag cannot be set if virtual network already has a gateway.

## VirtualNetworkPropertiesFormat
### Properties
* **addressSpace**: [AddressSpace](#addressspace): The AddressSpace that contains an array of IP address ranges that can be used by subnets.
* **bgpCommunities**: [VirtualNetworkBgpCommunities](#virtualnetworkbgpcommunities): Bgp Communities sent over ExpressRoute with each route corresponding to a prefix in this VNET.
* **ddosProtectionPlan**: [SubResource](#subresource): The DDoS protection plan associated with the virtual network.
* **defaultPublicNatGateway**: [SubResource](#subresource) (ReadOnly): A reference to the default public nat gateway being used by this virtual network resource.
* **dhcpOptions**: [DhcpOptions](#dhcpoptions): The dhcpOptions that contains an array of DNS servers available to VMs deployed in the virtual network.
* **enableDdosProtection**: bool: Indicates if DDoS protection is enabled for all the protected resources in the virtual network. It requires a DDoS protection plan associated with the resource.
* **enableVmProtection**: bool: Indicates if VM protection is enabled for all the subnets in the virtual network.
* **encryption**: [VirtualNetworkEncryption](#virtualnetworkencryption): Indicates if encryption is enabled on virtual network and if VM without encryption is allowed in encrypted VNet.
* **flowLogs**: [FlowLog](#flowlog)[] (ReadOnly): A collection of references to flow log resources.
* **flowTimeoutInMinutes**: int: The FlowTimeout value (in minutes) for the Virtual Network
* **ipAllocations**: [SubResource](#subresource)[]: Array of IpAllocation which reference this VNET.
* **privateEndpointVNetPolicies**: 'Basic' | 'Disabled' | string: Private Endpoint VNet Policies.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the virtual network resource.
* **resourceGuid**: string (ReadOnly): The resourceGuid property of the Virtual Network resource.
* **subnets**: [Subnet](#subnet)[]: A list of subnets in a Virtual Network.
* **summarizedGatewayPrefixes**: [AddressSpace](#addressspace): A configurable list of summarized gateway prefixes advertised for the virtual network.
* **virtualNetworkPeerings**: [VirtualNetworkPeering](#virtualnetworkpeering)[]: A list of peerings in a Virtual Network.

## VirtualNetworkTap
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **location**: string: Resource location.
* **name**: string (ReadOnly): Resource name.
* **properties**: [VirtualNetworkTapPropertiesFormat](#virtualnetworktappropertiesformat): Virtual Network Tap Properties.
* **tags**: [ResourceTags](#resourcetags): Resource tags.
* **type**: string (ReadOnly): Resource type.

## VirtualNetworkTapPropertiesFormat
### Properties
* **destinationLoadBalancerFrontEndIPConfiguration**: [FrontendIPConfiguration](#frontendipconfiguration): The reference to the private IP address on the internal Load Balancer that will receive the tap.
* **destinationNetworkInterfaceIPConfiguration**: [NetworkInterfaceIPConfiguration](#networkinterfaceipconfiguration): The reference to the private IP Address of the collector nic that will receive the tap.
* **destinationPort**: int: The VXLAN destination port that will receive the tapped traffic.
* **networkInterfaceTapConfigurations**: [NetworkInterfaceTapConfiguration](#networkinterfacetapconfiguration)[] (ReadOnly): Specifies the list of resource IDs for the network interface IP configuration that needs to be tapped.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the virtual network tap resource.
* **resourceGuid**: string (ReadOnly): The resource GUID property of the virtual network tap resource.

## VirtualRouterAutoScaleConfiguration
### Properties
* **minCapacity**: int {minValue: 0}: The minimum number of scale units for VirtualHub Router.

## VirtualRouterPeeringProperties
### Properties
* **peerAsn**: int {minValue: 0, maxValue: 4294967295}: Peer ASN.
* **peerIp**: string: Peer IP.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the resource.

## VirtualRouterPropertiesFormat
### Properties
* **hostedGateway**: [SubResource](#subresource): The Gateway on which VirtualRouter is hosted.
* **hostedSubnet**: [SubResource](#subresource): The Subnet on which VirtualRouter is hosted.
* **peerings**: [SubResource](#subresource)[] (ReadOnly): List of references to VirtualRouterPeerings.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the resource.
* **virtualRouterAsn**: int {minValue: 0, maxValue: 4294967295}: VirtualRouter ASN.
* **virtualRouterIps**: string[]: VirtualRouter IPs.

## VirtualWanProperties
### Properties
* **allowBranchToBranchTraffic**: bool: True if branch to branch traffic is allowed.
* **allowVnetToVnetTraffic**: bool: True if Vnet to Vnet traffic is allowed.
* **disableVpnEncryption**: bool: Vpn encryption to be disabled or not.
* **office365LocalBreakoutCategory**: 'All' | 'None' | 'Optimize' | 'OptimizeAndAllow' | string (ReadOnly): The office local breakout category.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the virtual WAN resource.
* **type**: string: The type of the VirtualWAN.
* **virtualHubs**: [SubResource](#subresource)[] (ReadOnly): List of VirtualHubs in the VirtualWAN.
* **vpnSites**: [SubResource](#subresource)[] (ReadOnly): List of VpnSites in the VirtualWAN.

## VirtualWanVpnProfileParameters
### Properties
* **authenticationMethod**: 'EAPMSCHAPv2' | 'EAPTLS' | string: VPN client authentication method.
* **vpnServerConfigurationResourceId**: string: VpnServerConfiguration partial resource uri with which VirtualWan is associated to.

## VM
### Properties
* **id**: string: Resource ID.
* **location**: string: Resource location.
* **name**: string (ReadOnly): Resource name.
* **tags**: [ResourceTags](#resourcetags): Resource tags.
* **type**: string (ReadOnly): Resource type.

## VnetRoute
### Properties
* **bgpConnections**: [SubResource](#subresource)[] (ReadOnly): The list of references to HubBgpConnection objects.
* **staticRoutes**: [StaticRoute](#staticroute)[]: List of all Static Routes.
* **staticRoutesConfig**: [StaticRoutesConfig](#staticroutesconfig): Configuration for static routes on this HubVnetConnection.

## VngClientConnectionConfiguration
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: The name of the resource that is unique within a resource group. This name can be used to access the resource.
* **properties**: [VngClientConnectionConfigurationProperties](#vngclientconnectionconfigurationproperties): Properties of the vpn client root certificate.

## VngClientConnectionConfigurationProperties
### Properties
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the VngClientConnectionConfiguration resource.
* **virtualNetworkGatewayPolicyGroups**: [SubResource](#subresource)[] (Required): List of references to virtualNetworkGatewayPolicyGroups
* **vpnClientAddressPool**: [AddressSpace](#addressspace) (Required): The reference to the address space resource which represents Address space for P2S VpnClient.

## VpnClientConfiguration
### Properties
* **aadAudience**: string: The AADAudience property of the VirtualNetworkGateway resource for vpn client connection used for AAD authentication.
* **aadIssuer**: string: The AADIssuer property of the VirtualNetworkGateway resource for vpn client connection used for AAD authentication.
* **aadTenant**: string: The AADTenant property of the VirtualNetworkGateway resource for vpn client connection used for AAD authentication.
* **radiusServerAddress**: string: The radius server address property of the VirtualNetworkGateway resource for vpn client connection.
* **radiusServers**: [RadiusServer](#radiusserver)[]: The radiusServers property for multiple radius server configuration.
* **radiusServerSecret**: string {sensitive}: The radius secret property of the VirtualNetworkGateway resource for vpn client connection. We will no longer return radiusServerSecret in VirtualNetworkGateway Create/Update/Get/List/UpdateTags APIs response. Please use VirtualNetworkGateway ListRadiusSecrets API to fetch radius server secrets.
* **vngClientConnectionConfigurations**: [VngClientConnectionConfiguration](#vngclientconnectionconfiguration)[]: per ip address pool connection policy for virtual network gateway P2S client.
* **vpnAuthenticationTypes**: ('AAD' | 'Certificate' | 'Radius' | string)[]: VPN authentication types for the virtual network gateway..
* **vpnClientAddressPool**: [AddressSpace](#addressspace): The reference to the address space resource which represents Address space for P2S VpnClient.
* **vpnClientIpsecPolicies**: [IpsecPolicy](#ipsecpolicy)[]: VpnClientIpsecPolicies for virtual network gateway P2S client.
* **vpnClientProtocols**: ('IkeV2' | 'OpenVPN' | 'SSTP' | string)[]: VpnClientProtocols for Virtual network gateway.
* **vpnClientRevokedCertificates**: [VpnClientRevokedCertificate](#vpnclientrevokedcertificate)[]: VpnClientRevokedCertificate for Virtual network gateway.
* **vpnClientRootCertificates**: [VpnClientRootCertificate](#vpnclientrootcertificate)[]: VpnClientRootCertificate for virtual network gateway.

## VpnClientConnectionHealth
### Properties
* **allocatedIpAddresses**: string[]: List of allocated ip addresses to the connected p2s vpn clients.
* **totalEgressBytesTransferred**: int (ReadOnly): Total of the Egress Bytes Transferred in this connection.
* **totalIngressBytesTransferred**: int (ReadOnly): Total of the Ingress Bytes Transferred in this P2S Vpn connection.
* **vpnClientConnectionsCount**: int: The total of p2s vpn clients connected at this time to this P2SVpnGateway.

## VpnClientConnectionHealthDetail
### Properties
* **egressBytesTransferred**: int (ReadOnly): The egress bytes per second.
* **egressPacketsTransferred**: int (ReadOnly): The egress packets per second.
* **ingressBytesTransferred**: int (ReadOnly): The ingress bytes per second.
* **ingressPacketsTransferred**: int (ReadOnly): The ingress packets per second.
* **maxBandwidth**: int (ReadOnly): The max band width.
* **maxPacketsPerSecond**: int (ReadOnly): The max packets transferred per second.
* **privateIpAddress**: string (ReadOnly): The assigned private Ip of a connected vpn client.
* **publicIpAddress**: string (ReadOnly): The public Ip of a connected vpn client.
* **vpnConnectionDuration**: int (ReadOnly): The duration time of a connected vpn client.
* **vpnConnectionId**: string (ReadOnly): The vpn client Id.
* **vpnConnectionTime**: string (ReadOnly): The start time of a connected vpn client.
* **vpnUserName**: string (ReadOnly): The user name of a connected vpn client.

## VpnClientConnectionHealthDetailListResult
### Properties
* **value**: [VpnClientConnectionHealthDetail](#vpnclientconnectionhealthdetail)[]: List of vpn client connection health.

## VpnClientIPsecParameters
### Properties
* **dhGroup**: 'DHGroup1' | 'DHGroup14' | 'DHGroup2' | 'DHGroup2048' | 'DHGroup24' | 'ECP256' | 'ECP384' | 'None' | string (Required): The DH Group used in IKE Phase 1 for initial SA.
* **ikeEncryption**: 'AES128' | 'AES192' | 'AES256' | 'DES' | 'DES3' | 'GCMAES128' | 'GCMAES256' | string (Required): The IKE encryption algorithm (IKE phase 2).
* **ikeIntegrity**: 'GCMAES128' | 'GCMAES256' | 'MD5' | 'SHA1' | 'SHA256' | 'SHA384' | string (Required): The IKE integrity algorithm (IKE phase 2).
* **ipsecEncryption**: 'AES128' | 'AES192' | 'AES256' | 'DES' | 'DES3' | 'GCMAES128' | 'GCMAES192' | 'GCMAES256' | 'None' | string (Required): The IPSec encryption algorithm (IKE phase 1).
* **ipsecIntegrity**: 'GCMAES128' | 'GCMAES192' | 'GCMAES256' | 'MD5' | 'SHA1' | 'SHA256' | string (Required): The IPSec integrity algorithm (IKE phase 1).
* **pfsGroup**: 'ECP256' | 'ECP384' | 'None' | 'PFS1' | 'PFS14' | 'PFS2' | 'PFS2048' | 'PFS24' | 'PFSMM' | string (Required): The Pfs Group used in IKE Phase 2 for new child SA.
* **saDataSizeKilobytes**: int (Required): The IPSec Security Association (also called Quick Mode or Phase 2 SA) payload size in KB for P2S client..
* **saLifeTimeSeconds**: int (Required): The IPSec Security Association (also called Quick Mode or Phase 2 SA) lifetime in seconds for P2S client.

## VpnClientParameters
### Properties
* **authenticationMethod**: 'EAPMSCHAPv2' | 'EAPTLS' | string: VPN client authentication method.
* **clientRootCertificates**: string[]: A list of client root certificates public certificate data encoded as Base-64 strings. Optional parameter for external radius based authentication with EAPTLS.
* **processorArchitecture**: 'Amd64' | 'X86' | string: VPN client Processor Architecture.
* **radiusServerAuthCertificate**: string: The public certificate data for the radius server authentication certificate as a Base-64 encoded string. Required only if external radius authentication has been configured with EAPTLS authentication.

## VpnClientRevokedCertificate
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: The name of the resource that is unique within a resource group. This name can be used to access the resource.
* **properties**: [VpnClientRevokedCertificatePropertiesFormat](#vpnclientrevokedcertificatepropertiesformat): Properties of the vpn client revoked certificate.

## VpnClientRevokedCertificatePropertiesFormat
### Properties
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the VPN client revoked certificate resource.
* **thumbprint**: string: The revoked VPN client certificate thumbprint.

## VpnClientRootCertificate
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: The name of the resource that is unique within a resource group. This name can be used to access the resource.
* **properties**: [VpnClientRootCertificatePropertiesFormat](#vpnclientrootcertificatepropertiesformat) (Required): Properties of the vpn client root certificate.

## VpnClientRootCertificatePropertiesFormat
### Properties
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the VPN client root certificate resource.
* **publicCertData**: string (Required): The certificate public data.

## VpnConnection
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: The name of the resource that is unique within a resource group. This name can be used to access the resource.
* **properties**: [VpnConnectionProperties](#vpnconnectionproperties): Properties of the VPN connection.

## VpnConnectionPacketCaptureStartParameters
### Properties
* **filterData**: string: Start Packet capture parameters on vpn connection.
* **linkConnectionNames**: string[]: List of site link connection names.

## VpnConnectionPacketCaptureStopParameters
### Properties
* **linkConnectionNames**: string[]: List of site link connection names.
* **sasUrl**: string: SAS url for packet capture on vpn connection.

## VpnConnectionProperties
### Properties
* **connectionBandwidth**: int: Expected bandwidth in MBPS.
* **connectionStatus**: 'Connected' | 'Connecting' | 'NotConnected' | 'Unknown' | string (ReadOnly): The connection status.
* **dpdTimeoutSeconds**: int: DPD timeout in seconds for vpn connection.
* **egressBytesTransferred**: int (ReadOnly): Egress bytes transferred.
* **enableBgp**: bool: EnableBgp flag.
* **enableInternetSecurity**: bool: Enable internet security.
* **enableRateLimiting**: bool: EnableBgp flag.
* **ingressBytesTransferred**: int (ReadOnly): Ingress bytes transferred.
* **ipsecPolicies**: [IpsecPolicy](#ipsecpolicy)[]: The IPSec Policies to be considered by this connection.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the VPN connection resource.
* **remoteVpnSite**: [SubResource](#subresource): Id of the connected vpn site.
* **routingConfiguration**: [RoutingConfiguration](#routingconfiguration): The Routing Configuration indicating the associated and propagated route tables on this connection.
* **routingWeight**: int: Routing weight for vpn connection.
* **sharedKey**: string: Deprecated: SharedKey for the vpn connection. This is no more used.
* **trafficSelectorPolicies**: [TrafficSelectorPolicy](#trafficselectorpolicy)[]: The Traffic Selector Policies to be considered by this connection.
* **useLocalAzureIpAddress**: bool: Use local azure ip to initiate connection.
* **usePolicyBasedTrafficSelectors**: bool: Enable policy-based traffic selectors.
* **vpnConnectionProtocolType**: 'IKEv1' | 'IKEv2' | string: Connection protocol used for this connection.
* **vpnLinkConnections**: [VpnSiteLinkConnection](#vpnsitelinkconnection)[]: List of all vpn site link connections to the gateway.

## VpnDeviceScriptParameters
### Properties
* **deviceFamily**: string: The device family for the vpn device.
* **firmwareVersion**: string: The firmware version for the vpn device.
* **vendor**: string: The vendor for the vpn device.

## VpnGateway
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **location**: string: Resource location.
* **name**: string (ReadOnly): Resource name.
* **properties**: [VpnGatewayProperties](#vpngatewayproperties): Properties of the VPN gateway.
* **tags**: [TrackedResourceWithSettableIdOptionalLocationTags](#trackedresourcewithsettableidoptionallocationtags): Resource tags.
* **type**: string (ReadOnly): Resource type.

## VpnGatewayIpConfiguration
### Properties
* **id**: string: The identifier of the IP configuration for a VPN Gateway.
* **privateIpAddress**: string: The private IP address of this IP configuration.
* **publicIpAddress**: string: The public IP address of this IP configuration.

## VpnGatewayNatRule
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: Name of the resource.
* **properties**: [VpnGatewayNatRuleProperties](#vpngatewaynatruleproperties): Properties of the VpnGateway NAT rule.
* **type**: string (ReadOnly): Resource type.

## VpnGatewayNatRuleProperties
### Properties
* **egressVpnSiteLinkConnections**: [SubResource](#subresource)[] (ReadOnly): List of egress VpnSiteLinkConnections.
* **externalMappings**: [VpnNatRuleMapping](#vpnnatrulemapping)[]: The private IP address external mapping for NAT.
* **ingressVpnSiteLinkConnections**: [SubResource](#subresource)[] (ReadOnly): List of ingress VpnSiteLinkConnections.
* **internalMappings**: [VpnNatRuleMapping](#vpnnatrulemapping)[]: The private IP address internal mapping for NAT.
* **ipConfigurationId**: string: The IP Configuration ID this NAT rule applies to.
* **mode**: 'EgressSnat' | 'IngressSnat' | string: The Source NAT direction of a VPN NAT.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the NAT Rule resource.
* **type**: 'Dynamic' | 'Static' | string: The type of NAT rule for VPN NAT.

## VpnGatewayPacketCaptureStartParameters
### Properties
* **filterData**: string: Start Packet capture parameters on vpn gateway.

## VpnGatewayPacketCaptureStopParameters
### Properties
* **sasUrl**: string: SAS url for packet capture on vpn gateway.

## VpnGatewayProperties
### Properties
* **bgpSettings**: [BgpSettings](#bgpsettings): Local network gateway's BGP speaker settings.
* **connections**: [VpnConnection](#vpnconnection)[]: List of all vpn connections to the gateway.
* **enableBgpRouteTranslationForNat**: bool: Enable BGP routes translation for NAT on this VpnGateway.
* **ipConfigurations**: [VpnGatewayIpConfiguration](#vpngatewayipconfiguration)[] (ReadOnly): List of all IPs configured on the gateway.
* **isRoutingPreferenceInternet**: bool: Enable Routing Preference property for the Public IP Interface of the VpnGateway.
* **natRules**: [VpnGatewayNatRule](#vpngatewaynatrule)[]: List of all the nat Rules associated with the gateway.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the VPN gateway resource.
* **virtualHub**: [SubResource](#subresource): The VirtualHub to which the gateway belongs.
* **vpnGatewayScaleUnit**: int: The scale unit for this vpn gateway.

## VpnLinkBgpSettings
### Properties
* **asn**: int: The BGP speaker's ASN.
* **bgpPeeringAddress**: string: The BGP peering address and BGP identifier of this BGP speaker.

## VpnLinkProviderProperties
### Properties
* **linkProviderName**: string: Name of the link provider.
* **linkSpeedInMbps**: int: Link speed.

## VpnNatRuleMapping
### Properties
* **addressSpace**: string: Address space for Vpn NatRule mapping.
* **portRange**: string: Port range for Vpn NatRule mapping.

## VpnPacketCaptureStartParameters
### Properties
* **filterData**: string: Start Packet capture parameters.

## VpnPacketCaptureStopParameters
### Properties
* **sasUrl**: string: SAS url for packet capture on virtual network gateway.

## VpnProfileResponse
### Properties
* **profileUrl**: string: URL to the VPN profile.

## VpnServerConfigRadiusClientRootCertificate
### Properties
* **name**: string: The certificate name.
* **thumbprint**: string: The Radius client root certificate thumbprint.

## VpnServerConfigRadiusServerRootCertificate
### Properties
* **name**: string: The certificate name.
* **publicCertData**: string: The certificate public data.

## VpnServerConfigurationPolicyGroup
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: Name of the resource.
* **properties**: [VpnServerConfigurationPolicyGroupProperties](#vpnserverconfigurationpolicygroupproperties): Properties of the VpnServerConfigurationPolicyGroup.
* **type**: string (ReadOnly): Resource type.

## VpnServerConfigurationPolicyGroupMember
### Properties
* **attributeType**: 'AADGroupId' | 'CertificateGroupId' | 'RadiusAzureGroupId' | string: The Vpn Policy member attribute type.
* **attributeValue**: string: The value of Attribute used for this VpnServerConfigurationPolicyGroupMember.
* **name**: string: Name of the VpnServerConfigurationPolicyGroupMember.

## VpnServerConfigurationPolicyGroupProperties
### Properties
* **isDefault**: bool: Shows if this is a Default VpnServerConfigurationPolicyGroup or not.
* **p2SConnectionConfigurations**: [SubResource](#subresource)[] (ReadOnly): List of references to P2SConnectionConfigurations.
* **policyMembers**: [VpnServerConfigurationPolicyGroupMember](#vpnserverconfigurationpolicygroupmember)[]: Multiple PolicyMembers for VpnServerConfigurationPolicyGroup.
* **priority**: int: Priority for VpnServerConfigurationPolicyGroup.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the VpnServerConfigurationPolicyGroup resource.

## VpnServerConfigurationProperties
### Properties
* **aadAuthenticationParameters**: [AadAuthenticationParameters](#aadauthenticationparameters): The set of aad vpn authentication parameters.
* **configurationPolicyGroups**: [VpnServerConfigurationPolicyGroup](#vpnserverconfigurationpolicygroup)[]: List of all VpnServerConfigurationPolicyGroups.
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **name**: string: The name of the VpnServerConfiguration that is unique within a resource group.
* **p2SVpnGateways**: [P2SVpnGateway](#p2svpngateway)[] (ReadOnly): List of references to P2SVpnGateways.
* **provisioningState**: string (ReadOnly): The provisioning state of the VpnServerConfiguration resource. Possible values are: 'Updating', 'Deleting', and 'Failed'.
* **radiusClientRootCertificates**: [VpnServerConfigRadiusClientRootCertificate](#vpnserverconfigradiusclientrootcertificate)[]: Radius client root certificate of VpnServerConfiguration.
* **radiusServerAddress**: string: The radius server address property of the VpnServerConfiguration resource for point to site client connection.
* **radiusServerRootCertificates**: [VpnServerConfigRadiusServerRootCertificate](#vpnserverconfigradiusserverrootcertificate)[]: Radius Server root certificate of VpnServerConfiguration.
* **radiusServers**: [RadiusServer](#radiusserver)[]: Multiple Radius Server configuration for VpnServerConfiguration.
* **radiusServerSecret**: string {sensitive}: The radius secret property of the VpnServerConfiguration resource for point to site client connection. We will no longer return radiusServerSecret in VpnServerConfiguration Create/Update/Get/List/UpdateTags APIs response. Please use VpnServerConfiguration ListRadiusSecrets API to fetch radius server secrets.
* **vpnAuthenticationTypes**: ('AAD' | 'Certificate' | 'Radius' | string)[]: VPN authentication types for the VpnServerConfiguration.
* **vpnClientIpsecPolicies**: [IpsecPolicy](#ipsecpolicy)[]: VpnClientIpsecPolicies for VpnServerConfiguration.
* **vpnClientRevokedCertificates**: [VpnServerConfigVpnClientRevokedCertificate](#vpnserverconfigvpnclientrevokedcertificate)[]: VPN client revoked certificate of VpnServerConfiguration.
* **vpnClientRootCertificates**: [VpnServerConfigVpnClientRootCertificate](#vpnserverconfigvpnclientrootcertificate)[]: VPN client root certificate of VpnServerConfiguration.
* **vpnProtocols**: ('IkeV2' | 'OpenVPN' | string)[]: VPN protocols for the VpnServerConfiguration.

## VpnServerConfigurationsResponse
### Properties
* **vpnServerConfigurationResourceIds**: string[]: List of VpnServerConfigurations associated with VirtualWan.

## VpnServerConfigVpnClientRevokedCertificate
### Properties
* **name**: string: The certificate name.
* **thumbprint**: string: The revoked VPN client certificate thumbprint.

## VpnServerConfigVpnClientRootCertificate
### Properties
* **name**: string: The certificate name.
* **publicCertData**: string: The certificate public data.

## VpnSiteLink
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: Name of the resource.
* **properties**: [VpnSiteLinkProperties](#vpnsitelinkproperties): Properties of the VPN site link.
* **type**: string (ReadOnly): Resource type.

## VpnSiteLinkConnection
### Properties
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **id**: string: Resource ID.
* **name**: string: Name of the resource.
* **properties**: [VpnSiteLinkConnectionProperties](#vpnsitelinkconnectionproperties): Properties of the VPN site link connection.
* **type**: string (ReadOnly): Resource type.

## VpnSiteLinkConnectionProperties
### Properties
* **connectionBandwidth**: int: Expected bandwidth in MBPS.
* **connectionStatus**: 'Connected' | 'Connecting' | 'NotConnected' | 'Unknown' | string (ReadOnly): The connection status.
* **dpdTimeoutSeconds**: int: Dead Peer Detection timeout in seconds for VpnLink connection.
* **egressBytesTransferred**: int (ReadOnly): Egress bytes transferred.
* **egressNatRules**: [SubResource](#subresource)[]: List of egress NatRules.
* **enableBgp**: bool: EnableBgp flag.
* **enableRateLimiting**: bool: EnableBgp flag.
* **ingressBytesTransferred**: int (ReadOnly): Ingress bytes transferred.
* **ingressNatRules**: [SubResource](#subresource)[]: List of ingress NatRules.
* **ipsecPolicies**: [IpsecPolicy](#ipsecpolicy)[]: The IPSec Policies to be considered by this connection.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the VPN site link connection resource.
* **routingWeight**: int: Routing weight for vpn connection.
* **sharedKey**: string {sensitive}: SharedKey for the vpn link connection. We will no longer return sharedKey in any Create/Update/Get/List/UpdateTags VpnGateway/VpnConnection/VpnLinkConnection APIs response. Please use 'Vpn Link Connections - List Default Shared Key' API to fetch Vpn link connection sharedKey.
* **useLocalAzureIpAddress**: bool: Use local azure ip to initiate connection.
* **usePolicyBasedTrafficSelectors**: bool: Enable policy-based traffic selectors.
* **vpnConnectionProtocolType**: 'IKEv1' | 'IKEv2' | string: Connection protocol used for this connection.
* **vpnGatewayCustomBgpAddresses**: [GatewayCustomBgpIpAddressIpConfiguration](#gatewaycustombgpipaddressipconfiguration)[]: vpnGatewayCustomBgpAddresses used by this connection.
* **vpnLinkConnectionMode**: 'Default' | 'InitiatorOnly' | 'ResponderOnly' | string: Vpn link connection mode.
* **vpnSiteLink**: [SubResource](#subresource): Id of the connected vpn site link.

## VpnSiteLinkProperties
### Properties
* **bgpProperties**: [VpnLinkBgpSettings](#vpnlinkbgpsettings): The set of bgp properties.
* **fqdn**: string: FQDN of vpn-site-link.
* **ipAddress**: string: The ip-address for the vpn-site-link.
* **linkProperties**: [VpnLinkProviderProperties](#vpnlinkproviderproperties): The link provider properties.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the VPN site link resource.

## VpnSiteProperties
### Properties
* **addressSpace**: [AddressSpace](#addressspace): The AddressSpace that contains an array of IP address ranges.
* **bgpProperties**: [BgpSettings](#bgpsettings): The set of bgp properties.
* **deviceProperties**: [DeviceProperties](#deviceproperties): The device properties.
* **ipAddress**: string: The ip-address for the vpn-site.
* **isSecuritySite**: bool: IsSecuritySite flag.
* **o365Policy**: [O365PolicyProperties](#o365policyproperties): Office365 Policy.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the VPN site resource.
* **siteKey**: string: The key for vpn-site that can be used for connections.
* **virtualWan**: [SubResource](#subresource): The VirtualWAN to which the vpnSite belongs.
* **vpnSiteLinks**: [VpnSiteLink](#vpnsitelink)[]: List of all vpn site links.

## WebApplicationFirewallCustomRule
### Properties
* **action**: 'Allow' | 'Block' | 'CAPTCHA' | 'JSChallenge' | 'Log' | string (Required): Type of Actions.
* **etag**: string (ReadOnly): A unique read-only string that changes whenever the resource is updated.
* **groupByUserSession**: [GroupByUserSession](#groupbyusersession)[]: List of user session identifier group by clauses.
* **matchConditions**: [MatchCondition](#matchcondition)[] (Required): List of match conditions.
* **name**: string {maxLength: 128}: The name of the resource that is unique within a policy. This name can be used to access the resource.
* **priority**: int (Required): Priority of the rule. Rules with a lower value will be evaluated before rules with a higher value.
* **rateLimitDuration**: 'FiveMins' | 'OneMin' | string: Duration over which Rate Limit policy will be applied. Applies only when ruleType is RateLimitRule.
* **rateLimitThreshold**: int: Rate Limit threshold to apply in case ruleType is RateLimitRule. Must be greater than or equal to 1
* **ruleType**: 'Invalid' | 'MatchRule' | 'RateLimitRule' | string (Required): The rule type.
* **state**: 'Disabled' | 'Enabled' | string: Describes if the custom rule is in enabled or disabled state. Defaults to Enabled if not specified.

## WebApplicationFirewallPolicyPropertiesFormat
### Properties
* **applicationGatewayForContainers**: [ApplicationGatewayForContainersReferenceDefinition](#applicationgatewayforcontainersreferencedefinition)[] (ReadOnly): A collection of references to application gateway for containers.
* **applicationGateways**: [ApplicationGateway](#applicationgateway)[] (ReadOnly): A collection of references to application gateways.
* **customRules**: [WebApplicationFirewallCustomRule](#webapplicationfirewallcustomrule)[]: The custom rules inside the policy.
* **httpListeners**: [SubResource](#subresource)[] (ReadOnly): A collection of references to application gateway http listeners.
* **managedRules**: [ManagedRulesDefinition](#managedrulesdefinition) (Required): Describes the managedRules structure.
* **pathBasedRules**: [SubResource](#subresource)[] (ReadOnly): A collection of references to application gateway path rules.
* **policySettings**: [PolicySettings](#policysettings): The PolicySettings for policy.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the web application firewall policy resource.
* **resourceState**: 'Creating' | 'Deleting' | 'Disabled' | 'Disabling' | 'Enabled' | 'Enabling' | string (ReadOnly): Resource status of the policy.
* **tier**: 'Basic' | 'Standard' | string: Tier of a web application firewall policy.

## WebApplicationFirewallScrubbingRules
### Properties
* **matchVariable**: 'RequestArgNames' | 'RequestCookieNames' | 'RequestHeaderNames' | 'RequestIPAddress' | 'RequestJSONArgNames' | 'RequestPostArgNames' | string (Required): The variable to be scrubbed from the logs.
* **selector**: string: When matchVariable is a collection, operator used to specify which elements in the collection this rule applies to.
* **selectorMatchOperator**: 'Equals' | 'EqualsAny' | string (Required): When matchVariable is a collection, operate on the selector to specify which elements in the collection this rule applies to.
* **state**: 'Disabled' | 'Enabled' | string: Defines the state of log scrubbing rule. Default value is Enabled.

