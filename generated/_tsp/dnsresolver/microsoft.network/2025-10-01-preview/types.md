# Microsoft.Network @ 2025-10-01-preview

## Resource Microsoft.Network/dnsForwardingRulesets@2025-10-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2025-10-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): "If etag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.")
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (Required): The geo-location where the resource lives
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [DnsForwardingRulesetProperties](#dnsforwardingrulesetproperties) (Required): Properties of the DNS forwarding ruleset.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: 'Microsoft.Network/dnsForwardingRulesets' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/dnsForwardingRulesets/forwardingRules@2025-10-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2025-10-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): "If etag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.")
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [ForwardingRuleProperties](#forwardingruleproperties) (Required): Properties of the forwarding rule.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.Network/dnsForwardingRulesets/forwardingRules' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/dnsForwardingRulesets/virtualNetworkLinks@2025-10-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2025-10-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): "If etag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.")
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [VirtualNetworkLinkProperties](#virtualnetworklinkproperties) (Required): Properties of the virtual network link.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.Network/dnsForwardingRulesets/virtualNetworkLinks' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/dnsResolverDomainLists@2025-10-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2025-10-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): "If etag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.")
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (Required): The geo-location where the resource lives
* **name**: string {minLength: 1, maxLength: 80, pattern: "^[a-zA-Z0-9]([a-zA-Z0-9_\-]*[a-zA-Z0-9])?$"} (Required, DeployTimeConstant): The resource name
* **properties**: [DnsResolverDomainListProperties](#dnsresolverdomainlistproperties): Properties of the DNS resolver domain list.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: 'Microsoft.Network/dnsResolverDomainLists' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/dnsResolverPolicies@2025-10-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2025-10-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): "If etag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.")
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (Required): The geo-location where the resource lives
* **name**: string {minLength: 1, maxLength: 80, pattern: "^[a-zA-Z0-9]([a-zA-Z0-9_\-]*[a-zA-Z0-9])?$"} (Required, DeployTimeConstant): The resource name
* **properties**: [DnsResolverPolicyProperties](#dnsresolverpolicyproperties): Properties of the DNS resolver policy.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: 'Microsoft.Network/dnsResolverPolicies' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/dnsResolverPolicies/dnsSecurityRules@2025-10-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2025-10-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): "If etag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.")
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (Required): The geo-location where the resource lives
* **name**: string {minLength: 1, maxLength: 80, pattern: "^[a-zA-Z0-9]([a-zA-Z0-9_\-]*[a-zA-Z0-9])?$"} (Required, DeployTimeConstant): The resource name
* **properties**: [DnsSecurityRuleProperties](#dnssecurityruleproperties) (Required): Properties of the DNS security rule.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: 'Microsoft.Network/dnsResolverPolicies/dnsSecurityRules' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/dnsResolverPolicies/virtualNetworkLinks@2025-10-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2025-10-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): "If etag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.")
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (Required): The geo-location where the resource lives
* **name**: string {minLength: 1, maxLength: 80, pattern: "^[a-zA-Z0-9]([a-zA-Z0-9_\-]*[a-zA-Z0-9])?$"} (Required, DeployTimeConstant): The resource name
* **properties**: [DnsResolverPolicyVirtualNetworkLinkProperties](#dnsresolverpolicyvirtualnetworklinkproperties) (Required): Properties of the DNS resolver policy virtual network link.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: 'Microsoft.Network/dnsResolverPolicies/virtualNetworkLinks' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/dnsResolvers@2025-10-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2025-10-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): "If etag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.")
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (Required): The geo-location where the resource lives
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [DnsResolverProperties](#dnsresolverproperties) (Required): Properties of the DNS resolver.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: 'Microsoft.Network/dnsResolvers' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/dnsResolvers/inboundEndpoints@2025-10-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2025-10-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): "If etag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.")
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (Required): The geo-location where the resource lives
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [InboundEndpointProperties](#inboundendpointproperties) (Required): Properties of the inbound endpoint.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: 'Microsoft.Network/dnsResolvers/inboundEndpoints' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/dnsResolvers/outboundEndpoints@2025-10-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2025-10-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string (ReadOnly): "If etag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.")
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (Required): The geo-location where the resource lives
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [OutboundEndpointProperties](#outboundendpointproperties) (Required): Properties of the outbound endpoint.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: 'Microsoft.Network/dnsResolvers/outboundEndpoints' (ReadOnly, DeployTimeConstant): The resource type

## Function bulk (Microsoft.Network/dnsResolverDomainLists@2025-10-01-preview)
* **Resource**: Microsoft.Network/dnsResolverDomainLists
* **ApiVersion**: 2025-10-01-preview
* **Input**: [DnsResolverDomainListBulk](#dnsresolverdomainlistbulk)
* **Output**: [DnsResolverDomainList](#dnsresolverdomainlist)

## Function listDnsForwardingRulesets (Microsoft.Network/virtualNetworks@2025-10-01-preview)
* **Resource**: Microsoft.Network/virtualNetworks
* **ApiVersion**: 2025-10-01-preview
* **Output**: [VirtualNetworkDnsForwardingRulesetListResult](#virtualnetworkdnsforwardingrulesetlistresult)

## Function listDnsResolverPolicies (Microsoft.Network/virtualNetworks@2025-10-01-preview)
* **Resource**: Microsoft.Network/virtualNetworks
* **ApiVersion**: 2025-10-01-preview
* **Output**: [SubResourceListResult](#subresourcelistresult)

## Function listDnsResolvers (Microsoft.Network/virtualNetworks@2025-10-01-preview)
* **Resource**: Microsoft.Network/virtualNetworks
* **ApiVersion**: 2025-10-01-preview
* **Output**: [SubResourceListResult](#subresourcelistresult)

## DnsForwardingRulesetProperties
### Properties
* **dnsResolverOutboundEndpoints**: [SubResource](#subresource)[] (Required): The reference to the DNS resolver outbound endpoints that are used to route DNS queries matching the forwarding rules in the ruleset to the target DNS servers.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The current provisioning state of the DNS forwarding ruleset. This is a read-only property and any attempt to set this value will be ignored.
* **resourceGuid**: string (ReadOnly): The resourceGuid for the DNS forwarding ruleset.

## DnsResolverDomainList
### Properties
* **etag**: string (ReadOnly): "If etag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.")
* **id**: string (ReadOnly): Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}
* **location**: string (Required): The geo-location where the resource lives
* **name**: string {minLength: 1, maxLength: 80, pattern: "^[a-zA-Z0-9]([a-zA-Z0-9_\-]*[a-zA-Z0-9])?$"} (Required, ReadOnly): The name of the DNS resolver domain list.
* **properties**: [DnsResolverDomainListProperties](#dnsresolverdomainlistproperties): Properties of the DNS resolver domain list.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: string (ReadOnly): The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"

## DnsResolverDomainListBulk
### Properties
* **properties**: [DnsResolverDomainListBulkProperties](#dnsresolverdomainlistbulkproperties) (Required): Properties of the DNS resolver domain list upload or download request.

## DnsResolverDomainListBulkProperties
### Properties
* **action**: 'Download' | 'Upload' | string (Required): The action to take in the request, Upload or Download.
* **storageUrl**: string (Required): The storage account blob file URL to be used in the bulk upload or download request of DNS resolver domain list.

## DnsResolverDomainListProperties
### Properties
* **domains**: string[]: The domains in the domain list. Will be null if user is using large domain list.
* **domainsUrl**: string (ReadOnly): The URL for bulk upload or download for domain lists containing larger set of domains. This will be populated if domains is empty or null.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The current provisioning state of the DNS resolver domain list. This is a read-only property and any attempt to set this value will be ignored.
* **resourceGuid**: string (ReadOnly): The resourceGuid property of the DNS resolver domain list resource.

## DnsResolverPolicyProperties
### Properties
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The current provisioning state of the DNS resolver policy. This is a read-only property and any attempt to set this value will be ignored.
* **resourceGuid**: string (ReadOnly): The resourceGuid property of the DNS resolver policy resource.

## DnsResolverPolicyVirtualNetworkLinkProperties
### Properties
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The current provisioning state of the DNS resolver policy virtual network link. This is a read-only property and any attempt to set this value will be ignored.
* **virtualNetwork**: [SubResource](#subresource) (Required): The reference to the virtual network. This cannot be changed after creation.

## DnsResolverProperties
### Properties
* **dnsResolverState**: 'Connected' | 'Disconnected' | string (ReadOnly): The current status of the DNS resolver. This is a read-only property and any attempt to set this value will be ignored.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The current provisioning state of the DNS resolver. This is a read-only property and any attempt to set this value will be ignored.
* **resourceGuid**: string (ReadOnly): The resourceGuid property of the DNS resolver resource.
* **virtualNetwork**: [SubResource](#subresource) (Required): The reference to the virtual network. This cannot be changed after creation.

## DnsSecurityRuleAction
### Properties
* **actionType**: 'Alert' | 'Allow' | 'Block' | string: The type of action to take.

## DnsSecurityRuleProperties
### Properties
* **action**: [DnsSecurityRuleAction](#dnssecurityruleaction) (Required): The action to take on DNS requests that match the DNS security rule.
* **dnsResolverDomainLists**: [SubResource](#subresource)[]: DNS resolver policy domains lists that the DNS security rule applies to.
* **dnsSecurityRuleState**: 'Disabled' | 'Enabled' | string: The state of DNS security rule.
* **managedDomainLists**: ('AzureDnsThreatIntel' | string)[]: Managed domain lists that the DNS security rule applies to.
* **priority**: int (Required): The priority of the DNS security rule.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The current provisioning state of the DNS security rule. This is a read-only property and any attempt to set this value will be ignored.

## ForwardingRuleProperties
### Properties
* **domainName**: string (Required): The domain name for the forwarding rule.
* **forwardingRuleState**: 'Disabled' | 'Enabled' | string: The state of forwarding rule.
* **metadata**: [Record](#record): Metadata attached to the forwarding rule.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The current provisioning state of the forwarding rule. This is a read-only property and any attempt to set this value will be ignored.
* **targetDnsServers**: [TargetDnsServer](#targetdnsserver)[] (Required): DNS servers to forward the DNS query to.

## InboundEndpointProperties
### Properties
* **ipConfigurations**: [IpConfiguration](#ipconfiguration)[] (Required): IP configurations for the inbound endpoint.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The current provisioning state of the inbound endpoint. This is a read-only property and any attempt to set this value will be ignored.
* **resourceGuid**: string (ReadOnly): The resourceGuid property of the inbound endpoint resource.

## IpConfiguration
### Properties
* **privateIpAddress**: string: Private IP address of the IP configuration.
* **privateIpAllocationMethod**: 'Dynamic' | 'Static' | string: Private IP address allocation method.
* **subnet**: [SubResource](#subresource) (Required): The reference to the subnet bound to the IP configuration.

## OutboundEndpointProperties
### Properties
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The current provisioning state of the outbound endpoint. This is a read-only property and any attempt to set this value will be ignored.
* **resourceGuid**: string (ReadOnly): The resourceGuid property of the outbound endpoint resource.
* **subnet**: [SubResource](#subresource) (Required): The reference to the subnet used for the outbound endpoint.

## Record
### Properties
### Additional Properties
* **Additional Properties Type**: string

## SubResource
### Properties
* **id**: string (Required): Resource ID.

## SubResourceListResult
### Properties
* **nextLink**: string: The link to the next page of items
* **value**: [SubResource](#subresource)[] (Required): The SubResource items on this page

## SystemData
### Properties
* **createdAt**: string: The timestamp of resource creation (UTC).
* **createdBy**: string: The identity that created the resource.
* **createdByType**: 'Application' | 'Key' | 'ManagedIdentity' | 'User' | string: The type of identity that created the resource.
* **lastModifiedAt**: string: The timestamp of resource last modification (UTC)
* **lastModifiedBy**: string: The identity that last modified the resource.
* **lastModifiedByType**: 'Application' | 'Key' | 'ManagedIdentity' | 'User' | string: The type of identity that last modified the resource.

## TargetDnsServer
### Properties
* **ipAddress**: string (Required): DNS server IP address.
* **port**: int: DNS server port.

## VirtualNetworkDnsForwardingRuleset
### Properties
* **id**: string: DNS Forwarding Ruleset Resource ID.
* **properties**: [VirtualNetworkLinkSubResourceProperties](#virtualnetworklinksubresourceproperties): Properties of the virtual network link sub-resource reference.

## VirtualNetworkDnsForwardingRulesetListResult
### Properties
* **nextLink**: string: The link to the next page of items
* **value**: [VirtualNetworkDnsForwardingRuleset](#virtualnetworkdnsforwardingruleset)[] (Required): The VirtualNetworkDnsForwardingRuleset items on this page

## VirtualNetworkLinkProperties
### Properties
* **metadata**: [Record](#record): Metadata attached to the virtual network link.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The current provisioning state of the virtual network link. This is a read-only property and any attempt to set this value will be ignored.
* **virtualNetwork**: [SubResource](#subresource) (Required): The reference to the virtual network. This cannot be changed after creation.

## VirtualNetworkLinkSubResourceProperties
### Properties
* **virtualNetworkLink**: [SubResource](#subresource): The reference to the virtual network link.

