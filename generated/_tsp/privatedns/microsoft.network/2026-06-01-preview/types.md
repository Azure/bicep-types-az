# Microsoft.Network @ 2026-06-01-preview

## Resource Microsoft.Network/privateDnsZones@2026-06-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-06-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string: The ETag of the zone.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string: The Azure Region where the resource lives
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [PrivateZoneProperties](#privatezoneproperties): Properties of the Private DNS zone.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: 'Microsoft.Network/privateDnsZones' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Network/privateDnsZones/virtualNetworkLinks@2026-06-01-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-06-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **etag**: string: The ETag of the virtual network link.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string: The Azure Region where the resource lives
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [VirtualNetworkLinkProperties](#virtualnetworklinkproperties): Properties of the virtual network link to the Private DNS zone.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: 'Microsoft.Network/privateDnsZones/virtualNetworkLinks' (ReadOnly, DeployTimeConstant): The resource type

## Function getPrivateDnsResourceReference (Microsoft.Network@2026-06-01-preview)
* **Resource**: Microsoft.Network
* **ApiVersion**: 2026-06-01-preview
* **Input**: [PrivateDnsResourceReferenceRequest](#privatednsresourcereferencerequest)
* **Output**: [PrivateDnsResourceReferenceResult](#privatednsresourcereferenceresult)

## PrivateDnsResourceReference
### Properties
* **privateDnsResources**: [SubResource](#subresource)[]: A list of private DNS record sets that reference the target resource.
* **targetResource**: [SubResource](#subresource): A reference to an azure resource from where the private DNS resource value is taken.

## PrivateDnsResourceReferenceRequest
### Properties
* **properties**: [PrivateDnsResourceReferenceRequestProperties](#privatednsresourcereferencerequestproperties): The properties of the Resource Reference Request.

## PrivateDnsResourceReferenceRequestProperties
### Properties
* **targetResources**: [SubResource](#subresource)[]: A list of references to azure resources for which referencing private DNS records need to be queried.

## PrivateDnsResourceReferenceResult
### Properties
* **properties**: [PrivateDnsResourceReferenceResultProperties](#privatednsresourcereferenceresultproperties): The result of private dns resource reference request. Returns a list of private dns resource references for each of the azure resource in the request.

## PrivateDnsResourceReferenceResultProperties
### Properties
* **privateDnsResourceReferences**: [PrivateDnsResourceReference](#privatednsresourcereference)[]: The result of private dns resource reference request. A list of private dns resource references for each of the azure resource in the request

## PrivateZoneProperties
### Properties
* **internalId**: string (ReadOnly): Private zone internal Id
* **maxNumberOfRecordSets**: int (ReadOnly): The maximum number of record sets that can be created in this Private DNS zone. This is a read-only property and any attempt to set this value will be ignored.
* **maxNumberOfVirtualNetworkLinks**: int (ReadOnly): The maximum number of virtual networks that can be linked to this Private DNS zone. This is a read-only property and any attempt to set this value will be ignored.
* **maxNumberOfVirtualNetworkLinksWithRegistration**: int (ReadOnly): The maximum number of virtual networks that can be linked to this Private DNS zone with registration enabled. This is a read-only property and any attempt to set this value will be ignored.
* **numberOfRecordSets**: int (ReadOnly): The current number of record sets in this Private DNS zone. This is a read-only property and any attempt to set this value will be ignored.
* **numberOfVirtualNetworkLinks**: int (ReadOnly): The current number of virtual networks that are linked to this Private DNS zone. This is a read-only property and any attempt to set this value will be ignored.
* **numberOfVirtualNetworkLinksWithRegistration**: int (ReadOnly): The current number of virtual networks that are linked to this Private DNS zone with registration enabled. This is a read-only property and any attempt to set this value will be ignored.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the resource. This is a read-only property and any attempt to set this value will be ignored.

## Record
### Properties
### Additional Properties
* **Additional Properties Type**: string

## SubResource
### Properties
* **id**: string: Resource ID.

## SystemData
### Properties
* **createdAt**: string: The timestamp of resource creation (UTC).
* **createdBy**: string: The identity that created the resource.
* **createdByType**: 'Application' | 'Key' | 'ManagedIdentity' | 'User' | string: The type of identity that created the resource.
* **lastModifiedAt**: string: The timestamp of resource last modification (UTC)
* **lastModifiedBy**: string: The identity that last modified the resource.
* **lastModifiedByType**: 'Application' | 'Key' | 'ManagedIdentity' | 'User' | string: The type of identity that last modified the resource.

## VirtualNetworkLinkProperties
### Properties
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): The provisioning state of the resource. This is a read-only property and any attempt to set this value will be ignored.
* **registrationEnabled**: bool: Is auto-registration of virtual machine records in the virtual network in the Private DNS zone enabled?
* **resolutionPolicy**: 'Default' | 'NxDomainRedirect' | string: The resolution policy on the virtual network link. Only applicable for virtual network links to privatelink zones, and for A,AAAA,CNAME queries. When set to 'NxDomainRedirect', Azure DNS resolver falls back to public resolution if private dns query resolution results in non-existent domain response.
* **virtualNetwork**: [SubResource](#subresource): The reference of the virtual network.
* **virtualNetworkLinkState**: 'Completed' | 'InProgress' | string (ReadOnly): The status of the virtual network link to the Private DNS zone. Possible values are 'InProgress' and 'Done'. This is a read-only property and any attempt to set this value will be ignored.

