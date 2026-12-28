# Microsoft.Insights @ 2023-05-01-preview

## Resource Microsoft.Insights/tenantActionGroups@2023-05-01-preview
* **Readable Scope(s)**: ManagementGroup
* **Writable Scope(s)**: ManagementGroup
### Properties
* **apiVersion**: '2023-05-01-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (Required): The geo-location where the resource lives
* **name**: string {minLength: 1, maxLength: 260, pattern: "^[A-Za-z][A-Za-z0-9]*$"} (Required, DeployTimeConstant): The resource name
* **properties**: [TenantActionGroup](#tenantactiongroup): The tenant action groups properties of the resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: 'Microsoft.Insights/tenantActionGroups' (ReadOnly, DeployTimeConstant): The resource type

## Function createNotifications (Microsoft.Insights/tenantActionGroups@2023-05-01-preview)
* **Resource**: Microsoft.Insights/tenantActionGroups
* **ApiVersion**: 2023-05-01-preview
* **Input**: [TenantNotificationRequestBody](#tenantnotificationrequestbody)
* **Output**: [TestNotificationDetailsResponse](#testnotificationdetailsresponse)

## ActionDetail
### Properties
* **mechanismType**: string: The mechanism type
* **message**: string: The detail of the friendly error message
* **name**: string: The name of the action
* **sendTime**: string: The send time
* **status**: string: The status of the action
* **subState**: string: The substatus of the action

## AzureAppPushReceiver
### Properties
* **emailAddress**: string (Required): The email address registered for the Azure mobile app.
* **name**: string (Required): The name of the Azure mobile app push receiver. Names must be unique across all receivers within an action group.

## Context
### Properties
* **contextType**: string: The context id type
* **notificationSource**: string: The source of the notification request

## EmailReceiver
### Properties
* **emailAddress**: string (Required): The email address of this receiver.
* **name**: string (Required): The name of the email receiver. Names must be unique across all receivers within an action group.
* **status**: 'Disabled' | 'Enabled' | 'NotSpecified' (ReadOnly): The receiver status of the e-mail.
* **useCommonAlertSchema**: bool: Indicates whether to use common alert schema.

## Record
### Properties
### Additional Properties
* **Additional Properties Type**: string

## SmsReceiver
### Properties
* **countryCode**: string (Required): The country code of the SMS receiver.
* **name**: string (Required): The name of the SMS receiver. Names must be unique across all receivers within an action group.
* **phoneNumber**: string (Required): The phone number of the SMS receiver.
* **status**: 'Disabled' | 'Enabled' | 'NotSpecified' (ReadOnly): The status of the receiver.

## SystemData
### Properties
* **createdAt**: string: The timestamp of resource creation (UTC).
* **createdBy**: string: The identity that created the resource.
* **createdByType**: 'Application' | 'Key' | 'ManagedIdentity' | 'User' | string: The type of identity that created the resource.
* **lastModifiedAt**: string: The timestamp of resource last modification (UTC)
* **lastModifiedBy**: string: The identity that last modified the resource.
* **lastModifiedByType**: 'Application' | 'Key' | 'ManagedIdentity' | 'User' | string: The type of identity that last modified the resource.

## TenantActionGroup
### Properties
* **azureAppPushReceivers**: [AzureAppPushReceiver](#azureapppushreceiver)[]: The list of AzureAppPush receivers that are part of this tenant action group.
* **emailReceivers**: [EmailReceiver](#emailreceiver)[]: The list of email receivers that are part of this tenant action group.
* **enabled**: bool (Required): Indicates whether this tenant action group is enabled. If a tenant action group is not enabled, then none of its receivers will receive communications.
* **groupShortName**: string {maxLength: 12} (Required): The short name of the action group. This will be used in SMS messages.
* **smsReceivers**: [SmsReceiver](#smsreceiver)[]: The list of SMS receivers that are part of this tenant action group.
* **voiceReceivers**: [VoiceReceiver](#voicereceiver)[]: The list of voice receivers that are part of this tenant action group.
* **webhookReceivers**: [WebhookReceiver](#webhookreceiver)[]: The list of webhook receivers that are part of this tenant action group.

## TenantNotificationRequestBody
### Properties
* **alertType**: string {maxLength: 30} (Required): The value of the supported alert type. Supported alert type value is: servicehealth
* **azureAppPushReceivers**: [AzureAppPushReceiver](#azureapppushreceiver)[]: The list of AzureAppPush receivers that are part of this action group.
* **emailReceivers**: [EmailReceiver](#emailreceiver)[]: The list of email receivers that are part of this action group.
* **smsReceivers**: [SmsReceiver](#smsreceiver)[]: The list of SMS receivers that are part of this action group.
* **voiceReceivers**: [VoiceReceiver](#voicereceiver)[]: The list of voice receivers that are part of this action group.
* **webhookReceivers**: [WebhookReceiver](#webhookreceiver)[]: The list of webhook receivers that are part of this action group.

## TestNotificationDetailsResponse
### Properties
* **actionDetails**: [ActionDetail](#actiondetail)[]: The list of action detail
* **completedTime**: string: The completed time
* **context**: [Context](#context): The context info
* **createdTime**: string: The created time
* **state**: string (Required): The overall state

## VoiceReceiver
### Properties
* **countryCode**: string (Required): The country code of the voice receiver.
* **name**: string (Required): The name of the voice receiver. Names must be unique across all receivers within an action group.
* **phoneNumber**: string (Required): The phone number of the voice receiver.

## WebhookReceiver
### Properties
* **identifierUri**: string: Indicates the identifier uri for aad auth.
* **name**: string (Required): The name of the webhook receiver. Names must be unique across all receivers within a tenant action group.
* **objectId**: string: Indicates the webhook app object Id for aad auth.
* **serviceUri**: string (Required): The URI where webhooks should be sent.
* **tenantId**: string: Indicates the tenant id for aad auth.
* **useAadAuth**: bool: Indicates whether or not use AAD authentication.
* **useCommonAlertSchema**: bool: Indicates whether to use common alert schema.

