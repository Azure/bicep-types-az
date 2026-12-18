# PaloAltoNetworks.Cloudngfw @ 2026-11-27-preview

## Resource PaloAltoNetworks.Cloudngfw/firewalls@2026-11-27-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-11-27-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **identity**: [AzureResourceManagerManagedIdentityProperties](#azureresourcemanagermanagedidentityproperties): The managed service identities assigned to this resource.
* **location**: string (Required): The geo-location where the resource lives
* **name**: string {pattern: "^(?![-_])(?!.*[-_]{2})(?!.*[-_]$)[a-zA-Z0-9][a-zA-Z0-9-]{0,127}$"} (Required, DeployTimeConstant): The resource name
* **properties**: [FirewallDeploymentProperties](#firewalldeploymentproperties) (Required): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [TypeSpec.Record](#typespecrecord): Resource tags.
* **type**: 'PaloAltoNetworks.Cloudngfw/firewalls' (ReadOnly, DeployTimeConstant): The resource type

## Resource PaloAltoNetworks.Cloudngfw/firewalls/aiGatewayLogSettings@2026-11-27-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-11-27-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: 'default' (Required, DeployTimeConstant): The resource name
* **properties**: [AiGatewayLogSettingsProperties](#aigatewaylogsettingsproperties) (Required): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'PaloAltoNetworks.Cloudngfw/firewalls/aiGatewayLogSettings' (ReadOnly, DeployTimeConstant): The resource type

## Resource PaloAltoNetworks.Cloudngfw/firewalls/customCaptureConfigurations@2026-11-27-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-11-27-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: 'default' (Required, DeployTimeConstant): The resource name
* **properties**: [CustomCaptureConfigurationsProperties](#customcaptureconfigurationsproperties) (Required): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'PaloAltoNetworks.Cloudngfw/firewalls/customCaptureConfigurations' (ReadOnly, DeployTimeConstant): The resource type

## Resource PaloAltoNetworks.Cloudngfw/firewalls/logIngestionSettings@2026-11-27-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-11-27-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: 'default' (Required, DeployTimeConstant): The resource name
* **properties**: [LogIngestionSettingsProperties](#logingestionsettingsproperties) (Required): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'PaloAltoNetworks.Cloudngfw/firewalls/logIngestionSettings' (ReadOnly, DeployTimeConstant): The resource type

## Resource PaloAltoNetworks.Cloudngfw/firewalls/metrics@2026-11-27-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-11-27-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: 'default' (Required, DeployTimeConstant): The resource name
* **properties**: [MetricsObject](#metricsobject) (Required): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'PaloAltoNetworks.Cloudngfw/firewalls/metrics' (ReadOnly, DeployTimeConstant): The resource type

## Resource PaloAltoNetworks.Cloudngfw/firewalls/statuses@2026-11-27-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-11-27-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: 'default' (Required, DeployTimeConstant): The resource name
* **properties**: [FirewallStatusProperty](#firewallstatusproperty) (ReadOnly): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'PaloAltoNetworks.Cloudngfw/firewalls/statuses' (ReadOnly, DeployTimeConstant): The resource type

## Resource PaloAltoNetworks.Cloudngfw/globalRulestacks@2026-11-27-preview
* **Readable Scope(s)**: Tenant
* **Writable Scope(s)**: Tenant
### Properties
* **apiVersion**: '2026-11-27-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **identity**: [AzureResourceManagerManagedIdentityProperties](#azureresourcemanagermanagedidentityproperties): The managed service identities assigned to this resource.
* **location**: string (Required): Global Location
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [RulestackProperties](#rulestackproperties) (Required): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'PaloAltoNetworks.Cloudngfw/globalRulestacks' (ReadOnly, DeployTimeConstant): The resource type

## Resource PaloAltoNetworks.Cloudngfw/globalRulestacks/certificates@2026-11-27-preview
* **Readable Scope(s)**: Tenant
* **Writable Scope(s)**: Tenant
### Properties
* **apiVersion**: '2026-11-27-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [CertificateObject](#certificateobject) (Required): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'PaloAltoNetworks.Cloudngfw/globalRulestacks/certificates' (ReadOnly, DeployTimeConstant): The resource type

## Resource PaloAltoNetworks.Cloudngfw/globalRulestacks/fqdnlists@2026-11-27-preview
* **Readable Scope(s)**: Tenant
* **Writable Scope(s)**: Tenant
### Properties
* **apiVersion**: '2026-11-27-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [FqdnObject](#fqdnobject) (Required): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'PaloAltoNetworks.Cloudngfw/globalRulestacks/fqdnlists' (ReadOnly, DeployTimeConstant): The resource type

## Resource PaloAltoNetworks.Cloudngfw/globalRulestacks/postRules@2026-11-27-preview
* **Readable Scope(s)**: Tenant
* **Writable Scope(s)**: Tenant
### Properties
* **apiVersion**: '2026-11-27-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [RuleEntry](#ruleentry) (Required): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'PaloAltoNetworks.Cloudngfw/globalRulestacks/postRules' (ReadOnly, DeployTimeConstant): The resource type

## Resource PaloAltoNetworks.Cloudngfw/globalRulestacks/prefixlists@2026-11-27-preview
* **Readable Scope(s)**: Tenant
* **Writable Scope(s)**: Tenant
### Properties
* **apiVersion**: '2026-11-27-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [PrefixObject](#prefixobject) (Required): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'PaloAltoNetworks.Cloudngfw/globalRulestacks/prefixlists' (ReadOnly, DeployTimeConstant): The resource type

## Resource PaloAltoNetworks.Cloudngfw/globalRulestacks/preRules@2026-11-27-preview
* **Readable Scope(s)**: Tenant
* **Writable Scope(s)**: Tenant
### Properties
* **apiVersion**: '2026-11-27-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [RuleEntry](#ruleentry) (Required): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'PaloAltoNetworks.Cloudngfw/globalRulestacks/preRules' (ReadOnly, DeployTimeConstant): The resource type

## Resource PaloAltoNetworks.Cloudngfw/localRulestacks@2026-11-27-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-11-27-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **identity**: [AzureResourceManagerManagedIdentityProperties](#azureresourcemanagermanagedidentityproperties): The managed service identities assigned to this resource.
* **location**: string (Required): The geo-location where the resource lives
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [RulestackProperties](#rulestackproperties) (Required): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [TypeSpec.Record](#typespecrecord): Resource tags.
* **type**: 'PaloAltoNetworks.Cloudngfw/localRulestacks' (ReadOnly, DeployTimeConstant): The resource type

## Resource PaloAltoNetworks.Cloudngfw/localRulestacks/certificates@2026-11-27-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-11-27-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [CertificateObject](#certificateobject) (Required): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'PaloAltoNetworks.Cloudngfw/localRulestacks/certificates' (ReadOnly, DeployTimeConstant): The resource type

## Resource PaloAltoNetworks.Cloudngfw/localRulestacks/fqdnlists@2026-11-27-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-11-27-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [FqdnObject](#fqdnobject) (Required): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'PaloAltoNetworks.Cloudngfw/localRulestacks/fqdnlists' (ReadOnly, DeployTimeConstant): The resource type

## Resource PaloAltoNetworks.Cloudngfw/localRulestacks/localRules@2026-11-27-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-11-27-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [RuleEntry](#ruleentry) (Required): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'PaloAltoNetworks.Cloudngfw/localRulestacks/localRules' (ReadOnly, DeployTimeConstant): The resource type

## Resource PaloAltoNetworks.Cloudngfw/localRulestacks/prefixlists@2026-11-27-preview
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2026-11-27-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [PrefixObject](#prefixobject) (Required): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'PaloAltoNetworks.Cloudngfw/localRulestacks/prefixlists' (ReadOnly, DeployTimeConstant): The resource type

## Resource PaloAltoNetworks.Cloudngfw/marketplaceOffers@2026-11-27-preview
* **Readable Scope(s)**: Subscription
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-11-27-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^[A-Za-z0-9_-]{1,50}$"} (Required, DeployTimeConstant): The resource name
* **properties**: [OfferPlanGroupProperties](#offerplangroupproperties) (ReadOnly): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'PaloAltoNetworks.Cloudngfw/marketplaceOffers' (ReadOnly, DeployTimeConstant): The resource type

## Function commit (PaloAltoNetworks.Cloudngfw/globalRulestacks@2026-11-27-preview)
* **Resource**: PaloAltoNetworks.Cloudngfw/globalRulestacks
* **ApiVersion**: 2026-11-27-preview
* **Output**: any

## Function commit (PaloAltoNetworks.Cloudngfw/localRulestacks@2026-11-27-preview)
* **Resource**: PaloAltoNetworks.Cloudngfw/localRulestacks
* **ApiVersion**: 2026-11-27-preview
* **Output**: any

## Function createProductSerialNumber (PaloAltoNetworks.Cloudngfw@2026-11-27-preview)
* **Resource**: PaloAltoNetworks.Cloudngfw
* **ApiVersion**: 2026-11-27-preview
* **Output**: [ProductSerialNumberRequestStatus](#productserialnumberrequeststatus)

## Function getChangeLog (PaloAltoNetworks.Cloudngfw/globalRulestacks@2026-11-27-preview)
* **Resource**: PaloAltoNetworks.Cloudngfw/globalRulestacks
* **ApiVersion**: 2026-11-27-preview
* **Output**: [Changelog](#changelog)

## Function getChangeLog (PaloAltoNetworks.Cloudngfw/localRulestacks@2026-11-27-preview)
* **Resource**: PaloAltoNetworks.Cloudngfw/localRulestacks
* **ApiVersion**: 2026-11-27-preview
* **Output**: [Changelog](#changelog)

## Function getCounters (PaloAltoNetworks.Cloudngfw/globalRulestacks/postRules@2026-11-27-preview)
* **Resource**: PaloAltoNetworks.Cloudngfw/globalRulestacks/postRules
* **ApiVersion**: 2026-11-27-preview
* **Output**: [RuleCounter](#rulecounter)

## Function getCounters (PaloAltoNetworks.Cloudngfw/globalRulestacks/preRules@2026-11-27-preview)
* **Resource**: PaloAltoNetworks.Cloudngfw/globalRulestacks/preRules
* **ApiVersion**: 2026-11-27-preview
* **Output**: [RuleCounter](#rulecounter)

## Function getCounters (PaloAltoNetworks.Cloudngfw/localRulestacks/localRules@2026-11-27-preview)
* **Resource**: PaloAltoNetworks.Cloudngfw/localRulestacks/localRules
* **ApiVersion**: 2026-11-27-preview
* **Output**: [RuleCounter](#rulecounter)

## Function getGlobalRulestack (PaloAltoNetworks.Cloudngfw/firewalls@2026-11-27-preview)
* **Resource**: PaloAltoNetworks.Cloudngfw/firewalls
* **ApiVersion**: 2026-11-27-preview
* **Output**: [GlobalRulestackInfo](#globalrulestackinfo)

## Function getLogProfile (PaloAltoNetworks.Cloudngfw/firewalls@2026-11-27-preview)
* **Resource**: PaloAltoNetworks.Cloudngfw/firewalls
* **ApiVersion**: 2026-11-27-preview
* **Output**: [LogSettings](#logsettings)

## Function getSupportInfo (PaloAltoNetworks.Cloudngfw/firewalls@2026-11-27-preview)
* **Resource**: PaloAltoNetworks.Cloudngfw/firewalls
* **ApiVersion**: 2026-11-27-preview
* **Output**: [SupportInfo](#supportinfo)

## Function getSupportInfo (PaloAltoNetworks.Cloudngfw/localRulestacks@2026-11-27-preview)
* **Resource**: PaloAltoNetworks.Cloudngfw/localRulestacks
* **ApiVersion**: 2026-11-27-preview
* **Output**: [SupportInfo](#supportinfo)

## Function listAdvancedSecurityObjects (PaloAltoNetworks.Cloudngfw/globalRulestacks@2026-11-27-preview)
* **Resource**: PaloAltoNetworks.Cloudngfw/globalRulestacks
* **ApiVersion**: 2026-11-27-preview
* **Output**: [AdvSecurityObjectListResponse](#advsecurityobjectlistresponse)

## Function listAdvancedSecurityObjects (PaloAltoNetworks.Cloudngfw/localRulestacks@2026-11-27-preview)
* **Resource**: PaloAltoNetworks.Cloudngfw/localRulestacks
* **ApiVersion**: 2026-11-27-preview
* **Output**: [AdvSecurityObjectListResponse](#advsecurityobjectlistresponse)

## Function listAppIds (PaloAltoNetworks.Cloudngfw/globalRulestacks@2026-11-27-preview)
* **Resource**: PaloAltoNetworks.Cloudngfw/globalRulestacks
* **ApiVersion**: 2026-11-27-preview
* **Output**: [ListAppIdResponse](#listappidresponse)

## Function listAppIds (PaloAltoNetworks.Cloudngfw/localRulestacks@2026-11-27-preview)
* **Resource**: PaloAltoNetworks.Cloudngfw/localRulestacks
* **ApiVersion**: 2026-11-27-preview
* **Output**: [ListAppIdResponse](#listappidresponse)

## Function listCloudManagerTenants (PaloAltoNetworks.Cloudngfw@2026-11-27-preview)
* **Resource**: PaloAltoNetworks.Cloudngfw
* **ApiVersion**: 2026-11-27-preview
* **Output**: [CloudManagerTenantList](#cloudmanagertenantlist)

## Function listCountries (PaloAltoNetworks.Cloudngfw/globalRulestacks@2026-11-27-preview)
* **Resource**: PaloAltoNetworks.Cloudngfw/globalRulestacks
* **ApiVersion**: 2026-11-27-preview
* **Output**: [CountriesResponse](#countriesresponse)

## Function listCountries (PaloAltoNetworks.Cloudngfw/localRulestacks@2026-11-27-preview)
* **Resource**: PaloAltoNetworks.Cloudngfw/localRulestacks
* **ApiVersion**: 2026-11-27-preview
* **Output**: [CountriesResponse](#countriesresponse)

## Function listFirewalls (PaloAltoNetworks.Cloudngfw/globalRulestacks@2026-11-27-preview)
* **Resource**: PaloAltoNetworks.Cloudngfw/globalRulestacks
* **ApiVersion**: 2026-11-27-preview
* **Output**: [ListFirewallsResponse](#listfirewallsresponse)

## Function listFirewalls (PaloAltoNetworks.Cloudngfw/localRulestacks@2026-11-27-preview)
* **Resource**: PaloAltoNetworks.Cloudngfw/localRulestacks
* **ApiVersion**: 2026-11-27-preview
* **Output**: [ListFirewallsResponse](#listfirewallsresponse)

## Function listPredefinedUrlCategories (PaloAltoNetworks.Cloudngfw/globalRulestacks@2026-11-27-preview)
* **Resource**: PaloAltoNetworks.Cloudngfw/globalRulestacks
* **ApiVersion**: 2026-11-27-preview
* **Output**: [PredefinedUrlCategoriesResponse](#predefinedurlcategoriesresponse)

## Function listPredefinedUrlCategories (PaloAltoNetworks.Cloudngfw/localRulestacks@2026-11-27-preview)
* **Resource**: PaloAltoNetworks.Cloudngfw/localRulestacks
* **ApiVersion**: 2026-11-27-preview
* **Output**: [PredefinedUrlCategoriesResponse](#predefinedurlcategoriesresponse)

## Function listProductSerialNumberStatus (PaloAltoNetworks.Cloudngfw@2026-11-27-preview)
* **Resource**: PaloAltoNetworks.Cloudngfw
* **ApiVersion**: 2026-11-27-preview
* **Output**: [ProductSerialNumberStatus](#productserialnumberstatus)

## Function listSecurityServices (PaloAltoNetworks.Cloudngfw/globalRulestacks@2026-11-27-preview)
* **Resource**: PaloAltoNetworks.Cloudngfw/globalRulestacks
* **ApiVersion**: 2026-11-27-preview
* **Output**: [SecurityServicesResponse](#securityservicesresponse)

## Function listSecurityServices (PaloAltoNetworks.Cloudngfw/localRulestacks@2026-11-27-preview)
* **Resource**: PaloAltoNetworks.Cloudngfw/localRulestacks
* **ApiVersion**: 2026-11-27-preview
* **Output**: [SecurityServicesResponse](#securityservicesresponse)

## Function listSupportInfo (PaloAltoNetworks.Cloudngfw@2026-11-27-preview)
* **Resource**: PaloAltoNetworks.Cloudngfw
* **ApiVersion**: 2026-11-27-preview
* **Output**: [SupportInfoModel](#supportinfomodel)

## Function refreshCounters (PaloAltoNetworks.Cloudngfw/globalRulestacks/postRules@2026-11-27-preview)
* **Resource**: PaloAltoNetworks.Cloudngfw/globalRulestacks/postRules
* **ApiVersion**: 2026-11-27-preview
* **Output**: any

## Function refreshCounters (PaloAltoNetworks.Cloudngfw/globalRulestacks/preRules@2026-11-27-preview)
* **Resource**: PaloAltoNetworks.Cloudngfw/globalRulestacks/preRules
* **ApiVersion**: 2026-11-27-preview
* **Output**: any

## Function refreshCounters (PaloAltoNetworks.Cloudngfw/localRulestacks/localRules@2026-11-27-preview)
* **Resource**: PaloAltoNetworks.Cloudngfw/localRulestacks/localRules
* **ApiVersion**: 2026-11-27-preview
* **Output**: any

## Function resetCounters (PaloAltoNetworks.Cloudngfw/globalRulestacks/postRules@2026-11-27-preview)
* **Resource**: PaloAltoNetworks.Cloudngfw/globalRulestacks/postRules
* **ApiVersion**: 2026-11-27-preview
* **Output**: [RuleCounterReset](#rulecounterreset)

## Function resetCounters (PaloAltoNetworks.Cloudngfw/globalRulestacks/preRules@2026-11-27-preview)
* **Resource**: PaloAltoNetworks.Cloudngfw/globalRulestacks/preRules
* **ApiVersion**: 2026-11-27-preview
* **Output**: [RuleCounterReset](#rulecounterreset)

## Function resetCounters (PaloAltoNetworks.Cloudngfw/localRulestacks/localRules@2026-11-27-preview)
* **Resource**: PaloAltoNetworks.Cloudngfw/localRulestacks/localRules
* **ApiVersion**: 2026-11-27-preview
* **Output**: [RuleCounterReset](#rulecounterreset)

## Function resolveStrataCloudManager (PaloAltoNetworks.Cloudngfw@2026-11-27-preview)
* **Resource**: PaloAltoNetworks.Cloudngfw
* **ApiVersion**: 2026-11-27-preview
* **Input**: [ScmLinkCodeRequest](#scmlinkcoderequest)
* **Output**: [StrataCloudManagerInstance](#stratacloudmanagerinstance)

## Function revert (PaloAltoNetworks.Cloudngfw/globalRulestacks@2026-11-27-preview)
* **Resource**: PaloAltoNetworks.Cloudngfw/globalRulestacks
* **ApiVersion**: 2026-11-27-preview
* **Output**: any

## Function revert (PaloAltoNetworks.Cloudngfw/localRulestacks@2026-11-27-preview)
* **Resource**: PaloAltoNetworks.Cloudngfw/localRulestacks
* **ApiVersion**: 2026-11-27-preview
* **Output**: any

## Function saveLogProfile (PaloAltoNetworks.Cloudngfw/firewalls@2026-11-27-preview)
* **Resource**: PaloAltoNetworks.Cloudngfw/firewalls
* **ApiVersion**: 2026-11-27-preview
* **Input**: [LogSettings](#logsettings)
* **Output**: any

## AdvSecurityObjectListResponse
### Properties
* **nextLink**: string: next link
* **value**: [AdvSecurityObjectModel](#advsecurityobjectmodel) (Required): response value

## AdvSecurityObjectModel
### Properties
* **entry**: [NameDescriptionObject](#namedescriptionobject)[] (Required): URL entry
* **type**: string: type of object

## AiGatewayConfig
### Properties
* **fqdnPrefix**: string {minLength: 2, maxLength: 64, pattern: "^(?![-_])(?!.*[-_]{2})(?!.*[-_]$)[a-zA-Z0-9][a-zA-Z0-9-]{1,63}$"} (Required): Prefix of the AI Gateway fully qualified domain name.
* **name**: string {minLength: 2, maxLength: 64, pattern: "^(?![-_])(?!.*[-_]{2})(?!.*[-_]$)[a-zA-Z0-9][a-zA-Z0-9-]{1,63}$"} (Required): AI Gateway name.
* **port**: int {minValue: 1, maxValue: 65534}: Port the AI Gateway listens on.
* **publicIp**: [IPAddress](#ipaddress) (Required): Public IP address the AI Gateway is exposed on.

## AiGatewayLogSettingsProperties
### Properties
* **storageAccount**: [AiGatewayLogStorageAccount](#aigatewaylogstorageaccount) (Required): Storage account destination for the logs.
* **targetType**: 'STORAGE_ACCOUNT' | string (Required): Log destination type.

## AiGatewayLogStorageAccount
### Properties
* **armId**: string (Required): Resource ID of the storage account.
* **containerName**: string (Required): Name of the blob container the logs are written to.

## ApplicationInsights
### Properties
* **id**: string: Resource id for Application Insights
* **key**: string: Application Insights key

## AppSeenData
### Properties
* **appSeenList**: [AppSeenInfo](#appseeninfo)[] (Required): array of appSeen
* **count**: int (Required): number of rows

## AppSeenInfo
### Properties
* **category**: string (Required): category
* **risk**: string (Required): risk
* **standardPorts**: string (Required): standardPorts
* **subCategory**: string (Required): subCategory
* **tag**: string (Required): tag
* **technology**: string (Required): technology
* **title**: string (Required): title

## AzureResourceManagerManagedIdentityProperties
### Properties
* **principalId**: string (ReadOnly): The active directory identifier of this principal.
* **tenantId**: string (ReadOnly): The Active Directory tenant id of the principal.
* **type**: 'None' | 'SystemAssigned' | 'SystemAssigned,UserAssigned' | 'UserAssigned' | string (Required): The type of managed identity assigned to this resource.
* **userAssignedIdentities**: [Record](#record): The identities assigned to this resource by the user.

## AzureResourceManagerUserAssignedIdentity
### Properties
* **clientId**: string: The active directory client identifier for this principal.
* **principalId**: string: The active directory identifier for this principal.

## Category
### Properties
* **feeds**: string[] (Required): feed list
* **urlCustom**: string[] (Required): custom URL

## CertificateObject
### Properties
* **auditComment**: string: comment for this object
* **certificateSelfSigned**: 'FALSE' | 'TRUE' | string (Required): use certificate self signed
* **certificateSignerResourceId**: string: Resource Id of certificate signer, to be populated only when certificateSelfSigned is false
* **description**: string: user description for this object
* **etag**: string: read only string representing last create or update
* **provisioningState**: 'Accepted' | 'Canceled' | 'Creating' | 'Deleted' | 'Deleting' | 'Failed' | 'NotSpecified' | 'Succeeded' | 'Updating' | string (ReadOnly): Provisioning state of the resource.

## Changelog
### Properties
* **changes**: string[] (Required): list of changes
* **lastCommitted**: string: lastCommitted timestamp
* **lastModified**: string: lastModified timestamp

## CloudManagerTenantList
### Properties
* **value**: string[] (Required): List of Cloud Manager Tenants

## CountriesResponse
### Properties
* **nextLink**: string: The link to the next page of items
* **value**: [Country](#country)[] (Required): The Country items on this page

## Country
### Properties
* **code**: string (Required): country code
* **description**: string: code description

## CustomCaptureConfigurationsFilter
### Properties
* **destinationIpAddress**: string (Required): Destination IPv4 address in dotted format (e.g., 52.39.204.87).
* **destinationPort**: int {minValue: 1, maxValue: 65535} (Required): Destination port number (1-65535). Required.
* **protocol**: 'TCP' | 'UDP' | string (Required): Network protocol — TCP or UDP.
* **sourceIpAddress**: string (Required): Source IPv4 address in dotted format (e.g., 10.0.0.5).
* **sourcePort**: int {minValue: 1, maxValue: 65535}: Source port number (1-65535). Optional — omit to match any source port.

## CustomCaptureConfigurationsProperties
### Properties
* **durationInSec**: int {minValue: 1, maxValue: 180}: Capture duration in seconds (1-180). Required on PUT (input). May be omitted in GET responses while pcapStatus is InProgress because the backend has not finalized echo-back yet; echoed in terminal Success responses.
* **message**: string (ReadOnly): Human-readable status message for display in client UIs (Portal blade, CLI output, etc.). English only. Read-only.
* **nextCheckInSeconds**: int (ReadOnly): Polling-cadence hint in seconds. Set on non-terminal responses (pcapStatus = InProgress) so clients know how long to wait before the next GET. Omitted on terminal responses (Success / Failed). Read-only.
* **pcapDetailReason**: string (ReadOnly): Detailed reason for the current status, populated by PAN. Typically set when pcapStatus is Failed. Read-only.
* **pcapFilter**: [CustomCaptureConfigurationsFilter](#customcaptureconfigurationsfilter)[] {minLength: 1, maxLength: 4}: List of filters to match packets against (1-4 entries). Required on PUT (input). May be omitted in GET responses while pcapStatus is InProgress because the backend has not finalized echo-back yet; echoed in terminal Success responses.
* **pcapStages**: ('Drop' | 'Firewall' | 'Receive' | 'Transmit' | string)[] {minLength: 1, maxLength: 4}: List of firewall stages where packets should be captured (1-4 entries). Required on PUT (input). May be omitted in GET responses while pcapStatus is InProgress because the backend has not finalized echo-back yet; echoed in terminal Success responses.
* **pcapStatus**: 'Failed' | 'InProgress' | 'Success' | string (ReadOnly): Current capture status. Read-only. Clients should poll GET until this is Success or Failed.
* **storageAccountResourceId**: string: ARM resource ID of the customer's storage account where the capture file will be written. Required on PUT (input). May be omitted in GET responses while pcapStatus is InProgress because the backend has not finalized echo-back yet; echoed in terminal Success responses.

## DestinationAddr
### Properties
* **cidrs**: string[]: special value 'any'
* **countries**: string[]: list of countries
* **feeds**: string[]: list of feeds
* **fqdnLists**: string[]: fqdn list
* **prefixLists**: string[]: prefix list

## DNSSettings
### Properties
* **dnsServers**: [IPAddress](#ipaddress)[]: List of IPs associated with the Firewall
* **enabledDnsType**: 'AZURE' | 'CUSTOM' | string: Enabled DNS proxy type, disabled by default
* **enableDnsProxy**: 'DISABLED' | 'ENABLED' | string: Enable DNS proxy, disabled by default

## EndpointConfiguration
### Properties
* **address**: [IPAddress](#ipaddress) (Required): Address Space
* **port**: string (Required): port ID

## EventHub
### Properties
* **id**: string: Resource ID of EventHub
* **name**: string: EventHub name
* **nameSpace**: string: EventHub namespace
* **policyName**: string: EventHub policy name
* **subscriptionId**: string: Subscription Id

## FirewallDeploymentProperties
### Properties
* **aigwConfig**: [AiGatewayConfig](#aigatewayconfig): AI Gateway configuration. Required when firewallMode is AIRSM; must be absent for CNGFW firewalls.
* **associatedRulestack**: [RulestackDetails](#rulestackdetails): Associated Rulestack
* **dnsSettings**: [DNSSettings](#dnssettings) (Required): DNS settings for Firewall
* **firewallMode**: 'AIRSM' | 'CNGFW' | string (ReadOnly): The firewall mode this resource provisions, derived by the service from the Marketplace plan.
This property is read-only: any caller-supplied value is discarded and replaced with the mode
derived from the plan. It is absent on firewalls stored before this property was introduced,
and a reader must treat an absent value as CNGFW.
* **firewallSku**: string: Firewall SKU type, Default will be STANDARD.
* **frontEndSettings**: [FrontendSetting](#frontendsetting)[]: Frontend settings for Firewall
* **isPanoramaManaged**: 'FALSE' | 'TRUE' | string: Panorama Managed: Default is False. Default will be CloudSec managed
* **isStrataCloudManaged**: 'FALSE' | 'TRUE' | string: Strata Cloud Managed: Default is False. Default will be CloudSec managed
* **marketplaceDetails**: [MarketplaceDetails](#marketplacedetails) (Required): Marketplace details
* **networkProfile**: [NetworkProfile](#networkprofile) (Required): Network settings
* **panEtag**: string: panEtag info
* **panoramaConfig**: [PanoramaConfig](#panoramaconfig): Panorama Configuration
* **planData**: [PlanData](#plandata) (Required): Billing plan information.
* **provisioningState**: 'Accepted' | 'Canceled' | 'Creating' | 'Deleted' | 'Deleting' | 'Failed' | 'NotSpecified' | 'Succeeded' | 'Updating' | string (ReadOnly): Provisioning state of the resource.
* **sessionDrainTimeoutInMinutes**: int {minValue: 15, maxValue: 120}: Time in minutes to keep serving existing traffic during scale-in or upgrade events before removing a firewall instance. Can only be set on PUT, not updatable via PATCH, Default will be 15.
* **strataCloudManagerConfig**: [StrataCloudManagerConfig](#stratacloudmanagerconfig): Strata Cloud Manager Configuration, only applicable if Strata Cloud Manager is selected.

## FirewallStatusProperty
### Properties
* **healthReason**: string (ReadOnly): Detail description of current health of the Firewall
* **healthStatus**: 'GREEN' | 'INITIALIZING' | 'RED' | 'YELLOW' | string (ReadOnly): Current status of the Firewall
* **isPanoramaManaged**: 'FALSE' | 'TRUE' | string (ReadOnly): Panorama Managed: Default is False. Default will be CloudSec managed
* **isStrataCloudManaged**: 'FALSE' | 'TRUE' | string (ReadOnly): Strata Cloud Manager
* **panoramaStatus**: [PanoramaStatus](#panoramastatus) (ReadOnly): Panorama Status
* **provisioningState**: 'Deleted' | 'Failed' | 'Succeeded' | string (ReadOnly): Provisioning state of the resource.
* **strataCloudManagerInfo**: [StrataCloudManagerInfo](#stratacloudmanagerinfo): This field is only present if Strata Cloud Manager is managing the policy for this firewall

## FqdnObject
### Properties
* **auditComment**: string: comment for this object
* **description**: string: fqdn object description
* **etag**: string: etag info
* **fqdnList**: string[] (Required): fqdn list
* **provisioningState**: 'Accepted' | 'Canceled' | 'Creating' | 'Deleted' | 'Deleting' | 'Failed' | 'NotSpecified' | 'Succeeded' | 'Updating' | string (ReadOnly): Provisioning state of the resource.

## FrontendSetting
### Properties
* **backendConfiguration**: [EndpointConfiguration](#endpointconfiguration) (Required): Backend configurations
* **frontendConfiguration**: [EndpointConfiguration](#endpointconfiguration) (Required): Frontend configurations
* **idleTimeoutInMinutes**: int {minValue: 4, maxValue: 100}: Time in minutes an inbound session can stay inactive before termination, Default will be 4.
* **loadDistribution**: 'Default' | 'SourceIP' | string: Hash algorithm used to distribute inbound traffic, Default will be a five-tuple hash.
* **name**: string (Required): Settings name
* **protocol**: 'TCP' | 'UDP' | string (Required): Protocol Type
* **tcpReset**: 'Disabled' | 'Enabled' | string: Send a TCP reset when an inactive inbound session is terminated, Default will be Disabled.

## GlobalRulestackInfo
### Properties
* **azureId**: string (Required): rulestack description

## IPAddress
### Properties
* **address**: string: Address value
* **resourceId**: string: Resource Id

## IPAddressSpace
### Properties
* **addressSpace**: string: Address Space
* **resourceId**: string: Resource Id

## ListAppIdResponse
### Properties
* **nextLink**: string
* **value**: string[] (Required)

## ListFirewallsResponse
### Properties
* **nextLink**: string: next link
* **value**: string[] (Required): firewalls list

## LogDestination
### Properties
* **eventHubConfigurations**: [EventHub](#eventhub): Event Hub configurations
* **monitorConfigurations**: [MonitorLog](#monitorlog): Monitor Log configurations
* **storageConfigurations**: [StorageAccount](#storageaccount): Storage account configurations

## LogDestinationV2
### Properties
* **eventHubConfigurations**: [EventHub](#eventhub): Event Hub configurations
* **monitorConfigurationsV2**: [MonitorLogV2](#monitorlogv2): Azure Monitor Log Ingestion (Data Collection Rule) configuration for this destination.
* **storageConfigurations**: [StorageAccount](#storageaccount): Storage account configurations

## LogIngestionSettingsProperties
### Properties
* **applicationInsights**: [ApplicationInsights](#applicationinsights): Application Insight details
* **commonDestination**: [LogDestinationV2](#logdestinationv2): Common destination configurations
* **decryptLogDestination**: [LogDestinationV2](#logdestinationv2): Decrypt destination configurations
* **logOption**: 'INDIVIDUAL_DESTINATION' | 'SAME_DESTINATION' | string: Log option SAME/INDIVIDUAL
* **logType**: 'AUDIT' | 'DECRYPTION' | 'DLP' | 'THREAT' | 'TRAFFIC' | 'WILDFIRE' | string: One of possible log type
* **threatLogDestination**: [LogDestinationV2](#logdestinationv2): Threat destination configurations
* **trafficLogDestination**: [LogDestinationV2](#logdestinationv2): Traffic destination configurations

## LogSettings
### Properties
* **applicationInsights**: [ApplicationInsights](#applicationinsights): Application Insight details
* **commonDestination**: [LogDestination](#logdestination): Common destination configurations
* **decryptLogDestination**: [LogDestination](#logdestination): Decrypt destination configurations
* **logOption**: 'INDIVIDUAL_DESTINATION' | 'SAME_DESTINATION' | string: Log option SAME/INDIVIDUAL
* **logType**: 'AUDIT' | 'DECRYPTION' | 'DLP' | 'THREAT' | 'TRAFFIC' | 'WILDFIRE' | string: One of possible log type
* **threatLogDestination**: [LogDestination](#logdestination): Threat destination configurations
* **trafficLogDestination**: [LogDestination](#logdestination): Traffic destination configurations

## MarketplaceDetails
### Properties
* **marketplaceSubscriptionId**: string (ReadOnly): Marketplace Subscription Id
* **marketplaceSubscriptionStatus**: 'FulfillmentRequested' | 'NotStarted' | 'PendingFulfillmentStart' | 'Subscribed' | 'Suspended' | 'Unsubscribed' | string: Marketplace Subscription Status
* **offerId**: string (Required): Offer Id
* **publisherId**: string (Required): Publisher Id

## MarketplacePlanInfo
### Properties
* **description**: string: The plan description.
* **displayName**: string: The plan display name shown to the customer. The property is omitted when the Marketplace
catalogue does not publish a display name for the plan.
* **firewallMode**: 'AIRSM' | 'CNGFW' | string: The firewall mode this plan provisions. The property is omitted when the plan cannot be
classified into exactly one mode, in which case the mode is left out rather than guessed.
* **planId**: string (Required): The Marketplace plan identifier.

## MetricsObject
### Properties
* **applicationInsightsConnectionString**: string (Required): Connection string of application insights resource
* **applicationInsightsResourceId**: string (Required): Resource Id of application insights resource
* **panEtag**: string: read only string representing last create or update
* **provisioningState**: 'Accepted' | 'Canceled' | 'Creating' | 'Deleted' | 'Deleting' | 'Failed' | 'NotSpecified' | 'Succeeded' | 'Updating' | string (ReadOnly): Provisioning state of the resource.

## MonitorLog
### Properties
* **id**: string: Resource ID of MonitorLog
* **primaryKey**: string: Primary Key value for Monitor
* **secondaryKey**: string: Secondary Key value for Monitor
* **subscriptionId**: string: Subscription Id
* **workspace**: string: MonitorLog workspace

## MonitorLogV2
### Properties
* **dcrId**: string (Required): ARM resource ID of the Data Collection Rule (DCR) that governs how these logs are transformed and routed.
* **dcrImmutableId**: string (Required): Immutable ID of the Data Collection Rule (the value that begins with `dcr-`).
* **logIngestionEndpoint**: string (Required): HTTPS logs ingestion endpoint that receives the data (the DCR's logs ingestion endpoint or its Data Collection Endpoint).
* **streamName**: string (Required): DCR input stream that receives the data. For a custom table this is typically `Custom-<TableName>`.

## NameDescriptionObject
### Properties
* **description**: string: description value
* **name**: string (Required): name value

## NetworkProfile
### Properties
* **egressNatIp**: [IPAddress](#ipaddress)[]: Egress nat IP to use
* **enableEgressNat**: 'DISABLED' | 'ENABLED' | string (Required): Enable egress NAT, enabled by default
* **networkType**: 'VNET' | 'VWAN' | string (Required): vnet or vwan, cannot be updated
* **outboundIdleTimeoutInMinutes**: int {minValue: 4, maxValue: 120}: Time in minutes an outbound source NAT session can stay inactive before termination, Default will be 4.
* **outboundTcpReset**: 'Disabled' | 'Enabled' | string: Send a TCP reset when an inactive outbound source NAT session is terminated, Default will be Enabled.
* **privateSourceNatRulesDestination**: string[]: Array of ipv4 destination address for which source NAT is to be performed
* **publicIps**: [IPAddress](#ipaddress)[] (Required): List of IPs associated with the Firewall
* **trustedRanges**: string[]: Non-RFC 1918 address
* **vnetConfiguration**: [VnetConfiguration](#vnetconfiguration): Vnet configurations
* **vwanConfiguration**: [VwanConfiguration](#vwanconfiguration): Vwan configurations

## OfferPlanGroupProperties
### Properties
* **offerId**: string (Required): The Marketplace offer identifier.
* **plans**: [MarketplacePlanInfo](#marketplaceplaninfo)[] (Required): The plans visible to the caller for this offer. The list may be empty.
* **publisherId**: string (Required): The Marketplace publisher identifier.

## PanoramaConfig
### Properties
* **cgName**: string (ReadOnly): Panorama Collector Group to join - (Once configured we can not edit the value)
* **configString**: string (Required): Base64 encoded string representing Panorama parameters to be used by Firewall to connect to Panorama. This string is generated via azure plugin in Panorama
* **dgName**: string (ReadOnly): Panorama Device Group to join
* **hostName**: string (ReadOnly): Resource name(may be unique) for PN admin
* **panoramaServer**: string (ReadOnly): Primary Panorama Server IP address value in dotted format for IPv4
* **panoramaServer2**: string (ReadOnly): Secondary Panorama Server IP address value in dotted format for IPv4
* **tplName**: string (ReadOnly): Panorama Template Stack to join - (Once configured we can not edit the value)
* **vmAuthKey**: string (ReadOnly): VM auth key for panorama connectivity

## PanoramaStatus
### Properties
* **panoramaServer2Status**: 'DOWN' | 'UP' | string (ReadOnly): Secondary Panorama connection status
* **panoramaServerStatus**: 'DOWN' | 'UP' | string (ReadOnly): Primary Panorama connection status

## PlanData
### Properties
* **billingCycle**: 'MONTHLY' | 'WEEKLY' | string (Required): different billing cycles like MONTHLY/WEEKLY
* **effectiveDate**: string (ReadOnly): date when plan was applied
* **planId**: string {maxLength: 50} (Required): plan id as published by Liftr.PAN
* **usageType**: 'COMMITTED' | 'PAYG' | string: different usage type like PAYG/COMMITTED

## PredefinedUrlCategoriesResponse
### Properties
* **nextLink**: string: The link to the next page of items
* **value**: [PredefinedUrlCategory](#predefinedurlcategory)[] (Required): The PredefinedUrlCategory items on this page

## PredefinedUrlCategory
### Properties
* **action**: string (Required)
* **name**: string (Required)

## PrefixObject
### Properties
* **auditComment**: string: comment for this object
* **description**: string: prefix description
* **etag**: string: etag info
* **prefixList**: string[] (Required): prefix list
* **provisioningState**: 'Accepted' | 'Canceled' | 'Creating' | 'Deleted' | 'Deleting' | 'Failed' | 'NotSpecified' | 'Succeeded' | 'Updating' | string (ReadOnly): Provisioning state of the resource.

## ProductSerialNumberRequestStatus
### Properties
* **status**: string (Required): allocation status of the product serial number

## ProductSerialNumberStatus
### Properties
* **serialNumber**: string: product Serial associated with given resource
* **status**: 'Allocated' | 'InProgress' (Required): allocation status of the product serial number

## Record
### Properties
### Additional Properties
* **Additional Properties Type**: [AzureResourceManagerUserAssignedIdentity](#azureresourcemanageruserassignedidentity)

## RuleCounter
### Properties
* **appSeen**: [AppSeenData](#appseendata): apps seen
* **firewallName**: string: firewall name
* **hitCount**: int: hit count
* **lastUpdatedTimestamp**: string: last updated timestamp
* **priority**: string (Required): priority number
* **requestTimestamp**: string: timestamp of request
* **ruleListName**: string: rule list name
* **ruleName**: string (Required): rule name
* **ruleStackName**: string: rule Stack Name
* **timestamp**: string: timestamp of response

## RuleCounterReset
### Properties
* **firewallName**: string: firewall name
* **priority**: string (ReadOnly): priority number
* **ruleListName**: string: rule list name
* **ruleName**: string: rule name
* **ruleStackName**: string: rule Stack Name

## RuleEntry
### Properties
* **actionType**: 'Allow' | 'DenyResetBoth' | 'DenyResetServer' | 'DenySilent' | string: rule action
* **applications**: string[]: array of rule applications
* **auditComment**: string: rule comment
* **category**: [Category](#category): rule category
* **decryptionRuleType**: 'None' | 'SSLInboundInspection' | 'SSLOutboundInspection' | string: enable or disable decryption
* **description**: string: rule description
* **destination**: [DestinationAddr](#destinationaddr): destination address
* **enableLogging**: 'DISABLED' | 'ENABLED' | string: enable or disable logging
* **etag**: string: etag info
* **inboundInspectionCertificate**: string: inbound Inspection Certificate
* **negateDestination**: 'FALSE' | 'TRUE' | string: cidr should not be 'any'
* **negateSource**: 'FALSE' | 'TRUE' | string: cidr should not be 'any'
* **priority**: int (ReadOnly)
* **protocol**: string: any, application-default, TCP:number, UDP:number
* **protocolPortList**: string[]: prot port list
* **provisioningState**: 'Accepted' | 'Canceled' | 'Creating' | 'Deleted' | 'Deleting' | 'Failed' | 'NotSpecified' | 'Succeeded' | 'Updating' | string (ReadOnly): Provisioning state of the resource.
* **ruleName**: string (Required): rule name
* **ruleState**: 'DISABLED' | 'ENABLED' | string: state of this rule
* **source**: [SourceAddr](#sourceaddr): source address
* **tags**: [TagInfo](#taginfo)[]: tag for rule

## RulestackDetails
### Properties
* **location**: string: Rulestack location
* **resourceId**: string: Resource Id
* **rulestackId**: string: Associated rulestack Id

## RulestackProperties
### Properties
* **associatedSubscriptions**: string[]: subscription scope of global rulestack
* **defaultMode**: 'FIREWALL' | 'IPS' | 'NONE' | string: Mode for default rules creation
* **description**: string: rulestack description
* **minAppIdVersion**: string: minimum version
* **panEtag**: string: PanEtag info
* **panLocation**: string: Rulestack Location, Required for GlobalRulestacks, Not for LocalRulestacks
* **provisioningState**: 'Accepted' | 'Canceled' | 'Creating' | 'Deleted' | 'Deleting' | 'Failed' | 'NotSpecified' | 'Succeeded' | 'Updating' | string (ReadOnly): Provisioning state of the resource.
* **scope**: 'GLOBAL' | 'LOCAL' | string: Rulestack Type
* **securityServices**: [SecurityServices](#securityservices): Security Profile

## ScmLinkCodeRequest
### Properties
* **scmLinkCode**: string (Required): The Strata Cloud Manager link code supplied by the customer.

## SecurityServices
### Properties
* **antiSpywareProfile**: string: Anti spyware Profile data
* **antiVirusProfile**: string: anti virus profile data
* **dnsSubscription**: string: DNS Subscription profile data
* **fileBlockingProfile**: string: File blocking profile data
* **outboundTrustCertificate**: string: Trusted Egress Decryption profile data
* **outboundUnTrustCertificate**: string: Untrusted Egress Decryption profile data
* **urlFilteringProfile**: string: URL filtering profile data
* **vulnerabilityProfile**: string: IPs Vulnerability Profile Data

## SecurityServicesResponse
### Properties
* **nextLink**: string: next link
* **value**: [SecurityServicesTypeList](#securityservicestypelist) (Required): response value

## SecurityServicesTypeList
### Properties
* **entry**: [NameDescriptionObject](#namedescriptionobject)[] (Required): list
* **type**: string: security services type

## SourceAddr
### Properties
* **cidrs**: string[]: special value 'any'
* **countries**: string[]: list of countries
* **feeds**: string[]: list of feeds
* **prefixLists**: string[]: prefix list

## StorageAccount
### Properties
* **accountName**: string: Storage account name
* **id**: string: Resource ID of storage account
* **subscriptionId**: string: Subscription Id

## StrataCloudManagerConfig
### Properties
* **cloudManagerName**: string (Required): Strata Cloud Manager name which is intended to manage the policy for this firewall.
* **scmLinkCode**: string: The Strata Cloud Manager link code supplied by the customer and validated through the
resolveStrataCloudManager provider action.

## StrataCloudManagerInfo
### Properties
* **folderName**: string: Strata Cloud Manager folder in which this firewall has been placed
* **hubUrl**: string: URL for Strata Cloud Manager

## StrataCloudManagerInstance
### Properties
* **cloudManagerTenantName**: string (Required): The resolved Strata Cloud Manager instance name. This value feeds
properties.strataCloudManagerConfig.cloudManagerName on the firewall create payload.

## SupportInfo
### Properties
* **accountId**: string: Support account associated with given resource
* **accountRegistered**: 'FALSE' | 'TRUE' | string: account registered in Customer Support Portal
* **freeTrial**: 'FALSE' | 'TRUE' | string: Product usage is in free trial period
* **freeTrialCreditLeft**: int: Free trial credit remaining
* **freeTrialDaysLeft**: int: Free trial days remaining
* **helpURL**: string: URL for paloaltonetworks live community
* **productSerial**: string: product Serial associated with given resource
* **productSku**: string: product SKU associated with given resource
* **registerURL**: string: URL for registering product in paloaltonetworks Customer Service Portal
* **supportURL**: string: URL for paloaltonetworks Customer Service Portal
* **userDomainSupported**: 'FALSE' | 'TRUE' | string: user domain is supported in Customer Support Portal
* **userRegistered**: 'FALSE' | 'TRUE' | string: user registered in Customer Support Portal

## SupportInfoModel
### Properties
* **accountId**: string: Support account associated with given resource
* **accountRegistrationStatus**: 'Not Registered' | 'Registered' | string: account registered in Customer Support Portal
* **credits**: int: credits purchased, unit per hour
* **endDateForCredits**: string: date in format yyyy-mm-dd
* **freeTrial**: 'Disabled' | 'Enabled' | string: Product usage is in free trial period
* **freeTrialCreditLeft**: int: Free trial credit remaining
* **freeTrialDaysLeft**: int: Free trial days remaining
* **helpURL**: string: URL for paloaltonetworks live community
* **hubUrl**: string: URL for Strata Cloud Manager
* **monthlyCreditLeft**: int: monthly credit is computed as credits * days in calendar month
* **productSerial**: string: product Serial associated with given resource
* **productSku**: string: product SKU associated with given resource
* **registerURL**: string: URL for registering product in paloaltonetworks Customer Service Portal
* **startDateForCredits**: string: date in format yyyy-mm-dd
* **supportURL**: string: URL for paloaltonetworks Customer Service Portal

## SystemData
### Properties
* **createdAt**: string: The timestamp of resource creation (UTC).
* **createdBy**: string: The identity that created the resource.
* **createdByType**: 'Application' | 'Key' | 'ManagedIdentity' | 'User' | string: The type of identity that created the resource.
* **lastModifiedAt**: string: The timestamp of resource last modification (UTC)
* **lastModifiedBy**: string: The identity that last modified the resource.
* **lastModifiedByType**: 'Application' | 'Key' | 'ManagedIdentity' | 'User' | string: The type of identity that last modified the resource.

## TagInfo
### Properties
* **key**: string (Required): tag name
* **value**: string (Required): tag value

## TypeSpec.Record
### Properties
### Additional Properties
* **Additional Properties Type**: string

## VnetConfiguration
### Properties
* **ipOfTrustSubnetForUdr**: [IPAddress](#ipaddress): IP of trust subnet for UDR
* **trustSubnet**: [IPAddressSpace](#ipaddressspace) (Required): Trust Subnet
* **unTrustSubnet**: [IPAddressSpace](#ipaddressspace) (Required): Untrust Subnet
* **vnet**: [IPAddressSpace](#ipaddressspace) (Required): Azure Virtual Network

## VwanConfiguration
### Properties
* **ipOfTrustSubnetForUdr**: [IPAddress](#ipaddress): IP of trust subnet for UDR
* **networkVirtualApplianceId**: string: Network Virtual Appliance resource ID
* **trustSubnet**: [IPAddressSpace](#ipaddressspace): Trust Subnet
* **unTrustSubnet**: [IPAddressSpace](#ipaddressspace): Untrust Subnet
* **vHub**: [IPAddressSpace](#ipaddressspace) (Required): vHub Address

