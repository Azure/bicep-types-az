# Microsoft.Management @ 2023-04-01

## Resource Microsoft.Management/managementGroups@2023-04-01
* **Readable Scope(s)**: Tenant
* **Writable Scope(s)**: Tenant
### Properties
* **apiVersion**: '2023-04-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [CreateManagementGroupPropertiesOrManagementGroupProperties](#createmanagementgrouppropertiesormanagementgroupproperties): The generic properties of a management group used during creation.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.Management/managementGroups' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Management/managementGroups/settings@2023-04-01
* **Readable Scope(s)**: Tenant
* **Writable Scope(s)**: Tenant
### Properties
* **apiVersion**: '2023-04-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: 'default' (Required, DeployTimeConstant): The resource name
* **properties**: [CreateOrUpdateSettingsPropertiesOrHierarchySettingsProperties](#createorupdatesettingspropertiesorhierarchysettingsproperties): The properties of the request to create or update Management Group settings
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.Management/managementGroups/settings' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Management/managementGroups/subscriptions@2023-04-01
* **Readable Scope(s)**: Tenant
* **Writable Scope(s)**: Tenant
### Properties
* **apiVersion**: '2023-04-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [SubscriptionUnderManagementGroupProperties](#subscriptionundermanagementgroupproperties) (ReadOnly): The generic properties of subscription under a management group.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.Management/managementGroups/subscriptions' (ReadOnly, DeployTimeConstant): The resource type

## Function checkNameAvailability (Microsoft.Management@2023-04-01)
* **Resource**: Microsoft.Management
* **ApiVersion**: 2023-04-01
* **Input**: [CheckNameAvailabilityRequest](#checknameavailabilityrequest)
* **Output**: [CheckNameAvailabilityResult](#checknameavailabilityresult)

## Function getEntities (Microsoft.Management@2023-04-01)
* **Resource**: Microsoft.Management
* **ApiVersion**: 2023-04-01
* **Output**: [EntityListResult](#entitylistresult)

## Function startTenantBackfill (Microsoft.Management@2023-04-01)
* **Resource**: Microsoft.Management
* **ApiVersion**: 2023-04-01
* **Output**: [TenantBackfillStatusResult](#tenantbackfillstatusresult)

## Function tenantBackfillStatus (Microsoft.Management@2023-04-01)
* **Resource**: Microsoft.Management
* **ApiVersion**: 2023-04-01
* **Output**: [TenantBackfillStatusResult](#tenantbackfillstatusresult)

## CheckNameAvailabilityRequest
### Properties
* **name**: string: the name to check for availability
* **type**: 'Microsoft.Management/managementGroups': fully qualified resource type which includes provider namespace

## CheckNameAvailabilityResult
### Properties
* **message**: string (ReadOnly): Required if nameAvailable == false. Localized. If reason == invalid, provide the user with the reason why the given name is invalid, and provide the resource naming requirements so that the user can select a valid name. If reason == AlreadyExists, explain that is already in use, and direct them to select a different name.
* **nameAvailable**: bool (ReadOnly): Required. True indicates name is valid and available. False indicates the name is invalid, unavailable, or both.
* **reason**: 'AlreadyExists' | 'Invalid' (ReadOnly): Required if nameAvailable == false. Invalid indicates the name provided does not match the resource provider's naming requirements (incorrect length, unsupported characters, etc.) AlreadyExists indicates that the name is already in use and is therefore unavailable.

## CreateManagementGroupDetailsOrManagementGroupDetails
### Properties
* **managementGroupAncestors**: null | string[] (ReadOnly): The ancestors of the management group.
* **managementGroupAncestorsChain**: [ManagementGroupPathElement](#managementgrouppathelement)[] (ReadOnly): The ancestors of the management group displayed in reversed order, from immediate parent to the root.
* **parent**: [CreateParentGroupInfoOrParentGroupInfo](#createparentgroupinfoorparentgroupinfo): (Optional) The ID of the parent management group used during creation.
* **path**: [ManagementGroupPathElement](#managementgrouppathelement)[] (ReadOnly): The path from the root to the current group.
* **updatedBy**: string (ReadOnly): The identity of the principal or process that updated the object.
* **updatedTime**: string (ReadOnly): The date and time when this object was last updated.
* **version**: int (ReadOnly): The version number of the object.

## CreateManagementGroupPropertiesOrManagementGroupProperties
### Properties
* **children**: [CreateManagementGroupChildInfoOrManagementGroupChildInfo](#createmanagementgroupchildinfoormanagementgroupchildinfo)[] | null (ReadOnly): The list of children.
* **details**: [CreateManagementGroupDetailsOrManagementGroupDetails](#createmanagementgroupdetailsormanagementgroupdetails): The details of a management group used during creation.
* **displayName**: null | string: The friendly name of the management group. If no value is passed then this  field will be set to the groupId.
* **tenantId**: string (ReadOnly): The AAD Tenant ID associated with the management group. For example, 00000000-0000-0000-0000-000000000000

## CreateOrUpdateSettingsPropertiesOrHierarchySettingsProperties
### Properties
* **defaultManagementGroup**: string: Settings that sets the default Management Group under which new subscriptions get added in this tenant. For example, /providers/Microsoft.Management/managementGroups/defaultGroup
* **requireAuthorizationForGroupCreation**: bool: Indicates whether RBAC access is required upon group creation under the root Management Group. If set to true, user will require Microsoft.Management/managementGroups/write action on the root Management Group scope in order to create new Groups directly under the root. This will prevent new users from creating new Management Groups, unless they are given access.
* **tenantId**: string (ReadOnly): The AAD Tenant ID associated with the hierarchy settings. For example, 00000000-0000-0000-0000-000000000000

## CreateParentGroupInfoOrParentGroupInfo
### Properties
* **displayName**: string (ReadOnly): The friendly name of the parent management group.
* **id**: string: The fully qualified ID for the parent management group.  For example, /providers/Microsoft.Management/managementGroups/0000000-0000-0000-0000-000000000000
* **name**: string (ReadOnly): The name of the parent management group

## EntityInfo
### Properties
* **id**: null | string (ReadOnly): The fully qualified ID for the entity.  For example, /providers/Microsoft.Management/managementGroups/0000000-0000-0000-0000-000000000000
* **name**: string (ReadOnly): The name of the entity. For example, 00000000-0000-0000-0000-000000000000
* **properties**: [EntityInfoProperties](#entityinfoproperties) | null: The generic properties of an entity.
* **type**: null | string (ReadOnly): The type of the resource. For example, Microsoft.Management/managementGroups

## EntityListResult
### Properties
* **count**: int: Total count of records that match the filter.
* **nextLink**: string: The link to the next page of items
* **value**: [EntityInfo](#entityinfo)[] (Required): The EntityInfo items on this page

## ManagementGroupPathElement
### Properties
* **displayName**: string: The friendly name of the group.
* **name**: string: The name of the group.

## SubscriptionUnderManagementGroupProperties
### Properties
* **displayName**: string: The friendly name of the subscription.
* **parent**: [DescendantParentGroupInfo](#descendantparentgroupinfo) | null: The ID of the parent management group.
* **state**: string: The state of the subscription.
* **tenant**: string: The AAD Tenant ID associated with the subscription. For example, 00000000-0000-0000-0000-000000000000

## SystemData
### Properties
* **createdAt**: string: The timestamp of resource creation (UTC).
* **createdBy**: string: The identity that created the resource.
* **createdByType**: 'Application' | 'Key' | 'ManagedIdentity' | 'User' | string: The type of identity that created the resource.
* **lastModifiedAt**: string: The timestamp of resource last modification (UTC)
* **lastModifiedBy**: string: The identity that last modified the resource.
* **lastModifiedByType**: 'Application' | 'Key' | 'ManagedIdentity' | 'User' | string: The type of identity that last modified the resource.

## TenantBackfillStatusResult
### Properties
* **status**: 'Cancelled' | 'Completed' | 'Failed' | 'NotStarted' | 'NotStartedButGroupsExist' | 'Started' (ReadOnly): The status of the Tenant Backfill
* **tenantId**: string (ReadOnly): The AAD Tenant ID associated with the management group. For example, 00000000-0000-0000-0000-000000000000

