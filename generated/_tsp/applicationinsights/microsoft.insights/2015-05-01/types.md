# Microsoft.Insights @ 2015-05-01

## Resource Microsoft.Insights/components/exportconfiguration@2015-05-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2015-05-01' (ReadOnly, DeployTimeConstant): The resource api version
* **ApplicationName**: string (ReadOnly): The name of the Application Insights component.
* **ContainerName**: string (ReadOnly): The name of the destination storage container.
* **DestinationAccountId**: string: The name of destination storage account.
* **DestinationAddress**: string (WriteOnly): The SAS URL for the destination storage container. It must grant write permission.
* **DestinationStorageLocationId**: string: The location ID of the destination storage container.
* **DestinationStorageSubscriptionId**: string: The subscription ID of the destination storage container.
* **DestinationType**: string: The Continuous Export destination type. This has to be 'Blob'.
* **ExportId**: string (ReadOnly): The unique ID of the export configuration inside an Application Insights component. It is auto generated when the Continuous Export configuration is created.
* **ExportStatus**: string (ReadOnly): This indicates current Continuous Export configuration status. The possible values are 'Preparing', 'Success', 'Failure'.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **InstrumentationKey**: string (ReadOnly): The instrumentation key of the Application Insights component.
* **IsEnabled**: string (WriteOnly): Set to 'true' to create a Continuous Export configuration as enabled, otherwise set it to 'false'.
* **IsUserEnabled**: string (ReadOnly): This will be 'true' if the Continuous Export configuration is enabled, otherwise it will be 'false'.
* **LastGapTime**: string (ReadOnly): The last time the Continuous Export configuration started failing.
* **LastSuccessTime**: string (ReadOnly): The last time data was successfully delivered to the destination storage container for this Continuous Export configuration.
* **LastUserUpdate**: string (ReadOnly): Last time the Continuous Export configuration was updated.
* **name**: string (Required, DeployTimeConstant): The resource name
* **NotificationQueueEnabled**: string: Deprecated
* **NotificationQueueUri**: string (WriteOnly): Deprecated
* **PermanentErrorReason**: string (ReadOnly): This is the reason the Continuous Export configuration started failing. It can be 'AzureStorageNotFound' or 'AzureStorageAccessDenied'.
* **RecordTypes**: string: The document types to be exported, as comma separated values. Allowed values include 'Requests', 'Event', 'Exceptions', 'Metrics', 'PageViews', 'PageViewPerformance', 'Rdd', 'PerformanceCounters', 'Availability', 'Messages'.
* **ResourceGroup**: string (ReadOnly): The resource group of the Application Insights component.
* **StorageName**: string (ReadOnly): The name of the destination storage account.
* **SubscriptionId**: string (ReadOnly): The subscription of the Application Insights component.
* **type**: 'Microsoft.Insights/components/exportconfiguration' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Insights/components/favorites@2015-05-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2015-05-01' (ReadOnly, DeployTimeConstant): The resource api version
* **Category**: string: Favorite category, as defined by the user at creation time.
* **Config**: string: Configuration of this particular favorite, which are driven by the Azure portal UX. Configuration data is a string containing valid JSON
* **FavoriteId**: string (ReadOnly): Internally assigned unique id of the favorite definition.
* **FavoriteType**: 'shared' | 'user': Enum indicating if this favorite definition is owned by a specific user or is shared between all users with access to the Application Insights component.
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **IsGeneratedFromTemplate**: bool: Flag denoting wether or not this favorite was generated from a template.
* **name**: string (Required, DeployTimeConstant): The resource name
* **Name**: string: The user-defined name of the favorite.
* **SourceType**: string: The source of the favorite definition.
* **Tags**: string[]: A list of 0 or more tags that are associated with this favorite definition
* **TimeModified**: string (ReadOnly): Date and time in UTC of the last modification that was made to this favorite definition.
* **type**: 'Microsoft.Insights/components/favorites' (ReadOnly, DeployTimeConstant): The resource type
* **UserId**: string (ReadOnly): Unique user id of the specific user that owns this favorite.
* **Version**: string: This instance's version of the data model. This can change as new features are added that can be marked favorite. Current examples include MetricsExplorer (ME) and Search.

## Resource Microsoft.Insights/components/ProactiveDetectionConfigs@2015-05-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2015-05-01' (ReadOnly, DeployTimeConstant): The resource api version
* **customEmails**: string[]: Custom email addresses for this rule notifications
* **enabled**: bool: A flag that indicates whether this rule is enabled by the user
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **lastUpdatedTime**: string: The last time this rule was updated
* **name**: string (Required, DeployTimeConstant): The resource name
* **ruleDefinitions**: [ApplicationInsightsComponentProactiveDetectionConfigurationRuleDefinitions](#applicationinsightscomponentproactivedetectionconfigurationruledefinitions): Static definitions of the ProactiveDetection configuration rule (same values for all components).
* **sendEmailsToSubscriptionOwners**: bool: A flag that indicated whether notifications on this rule should be sent to subscription owners
* **type**: 'Microsoft.Insights/components/ProactiveDetectionConfigs' (ReadOnly, DeployTimeConstant): The resource type

## Function ApiKeys (Microsoft.Insights/components@2015-05-01)
* **Resource**: Microsoft.Insights/components
* **ApiVersion**: 2015-05-01
* **Input**: [APIKeyRequest](#apikeyrequest)
* **Output**: [ApplicationInsightsComponentAPIKey](#applicationinsightscomponentapikey)

## Function exportconfiguration (Microsoft.Insights/components@2015-05-01)
* **Resource**: Microsoft.Insights/components
* **ApiVersion**: 2015-05-01
* **Input**: [ApplicationInsightsComponentExportRequest](#applicationinsightscomponentexportrequest)
* **Output**: [ApplicationInsightsComponentExportConfiguration](#applicationinsightscomponentexportconfiguration)[]

## Function WorkItemConfigs (Microsoft.Insights/components@2015-05-01)
* **Resource**: Microsoft.Insights/components
* **ApiVersion**: 2015-05-01
* **Input**: [WorkItemCreateConfiguration](#workitemcreateconfiguration)
* **Output**: [WorkItemConfiguration](#workitemconfiguration)

## APIKeyRequest
### Properties
* **linkedReadProperties**: string[]: The read access rights of this API Key.
* **linkedWriteProperties**: string[]: The write access rights of this API Key.
* **name**: string: The name of the API Key.

## ApplicationInsightsComponentAPIKey
### Properties
* **apiKey**: string (ReadOnly): The API key value. It will be only return once when the API Key was created.
* **createdDate**: string: The create date of this API key.
* **id**: string (ReadOnly): The unique ID of the API key inside an Application Insights component. It is auto generated when the API key is created.
* **linkedReadProperties**: string[]: The read access rights of this API Key.
* **linkedWriteProperties**: string[]: The write access rights of this API Key.
* **name**: string: The name of the API key.

## ApplicationInsightsComponentExportConfiguration
### Properties
* **ApplicationName**: string (ReadOnly): The name of the Application Insights component.
* **ContainerName**: string (ReadOnly): The name of the destination storage container.
* **DestinationAccountId**: string (ReadOnly): The name of destination account.
* **DestinationStorageLocationId**: string (ReadOnly): The destination account location ID.
* **DestinationStorageSubscriptionId**: string (ReadOnly): The destination storage account subscription ID.
* **DestinationType**: string (ReadOnly): The destination type.
* **ExportId**: string (ReadOnly): The unique ID of the export configuration inside an Application Insights component. It is auto generated when the Continuous Export configuration is created.
* **ExportStatus**: string (ReadOnly): This indicates current Continuous Export configuration status. The possible values are 'Preparing', 'Success', 'Failure'.
* **InstrumentationKey**: string (ReadOnly): The instrumentation key of the Application Insights component.
* **IsUserEnabled**: string (ReadOnly): This will be 'true' if the Continuous Export configuration is enabled, otherwise it will be 'false'.
* **LastGapTime**: string (ReadOnly): The last time the Continuous Export configuration started failing.
* **LastSuccessTime**: string (ReadOnly): The last time data was successfully delivered to the destination storage container for this Continuous Export configuration.
* **LastUserUpdate**: string (ReadOnly): Last time the Continuous Export configuration was updated.
* **NotificationQueueEnabled**: string: Deprecated
* **PermanentErrorReason**: string (ReadOnly): This is the reason the Continuous Export configuration started failing. It can be 'AzureStorageNotFound' or 'AzureStorageAccessDenied'.
* **RecordTypes**: string: This comma separated list of document types that will be exported. The possible values include 'Requests', 'Event', 'Exceptions', 'Metrics', 'PageViews', 'PageViewPerformance', 'Rdd', 'PerformanceCounters', 'Availability', 'Messages'.
* **ResourceGroup**: string (ReadOnly): The resource group of the Application Insights component.
* **StorageName**: string (ReadOnly): The name of the destination storage account.
* **SubscriptionId**: string (ReadOnly): The subscription of the Application Insights component.

## ApplicationInsightsComponentExportRequest
### Properties
* **DestinationAccountId**: string: The name of destination storage account.
* **DestinationAddress**: string: The SAS URL for the destination storage container. It must grant write permission.
* **DestinationStorageLocationId**: string: The location ID of the destination storage container.
* **DestinationStorageSubscriptionId**: string: The subscription ID of the destination storage container.
* **DestinationType**: string: The Continuous Export destination type. This has to be 'Blob'.
* **IsEnabled**: string: Set to 'true' to create a Continuous Export configuration as enabled, otherwise set it to 'false'.
* **NotificationQueueEnabled**: string: Deprecated
* **NotificationQueueUri**: string: Deprecated
* **RecordTypes**: string: The document types to be exported, as comma separated values. Allowed values include 'Requests', 'Event', 'Exceptions', 'Metrics', 'PageViews', 'PageViewPerformance', 'Rdd', 'PerformanceCounters', 'Availability', 'Messages'.

## ApplicationInsightsComponentProactiveDetectionConfigurationRuleDefinitions
### Properties
* **Description**: string: The rule description
* **DisplayName**: string: The rule name as it is displayed in UI
* **HelpUrl**: string: URL which displays additional info about the proactive detection rule
* **IsEnabledByDefault**: bool: A flag indicating whether the rule is enabled by default
* **IsHidden**: bool: A flag indicating whether the rule is hidden (from the UI)
* **IsInPreview**: bool: A flag indicating whether the rule is in preview
* **Name**: string: The rule name
* **SupportsEmailNotifications**: bool: A flag indicating whether email notifications are supported for detections for this rule

## Record
### Properties
### Additional Properties
* **Additional Properties Type**: string

## WorkItemConfiguration
### Properties
* **ConfigDisplayName**: string: Configuration friendly name
* **ConfigProperties**: string: Serialized JSON object for detailed properties
* **ConnectorId**: string: Connector identifier where work item is created
* **Id**: string: Unique Id for work item
* **IsDefault**: bool: Boolean value indicating whether configuration is default

## WorkItemCreateConfiguration
### Properties
* **ConnectorDataConfiguration**: string: Serialized JSON object for detailed properties
* **ConnectorId**: string: Unique connector id
* **ValidateOnly**: bool: Boolean indicating validate only
* **WorkItemProperties**: [Record](#record): Custom work item properties

