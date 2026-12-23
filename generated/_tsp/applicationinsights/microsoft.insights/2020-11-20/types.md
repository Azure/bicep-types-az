# Microsoft.Insights @ 2020-11-20

## Resource Microsoft.Insights/workbooktemplates@2020-11-20
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2020-11-20' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (Required): The geo-location where the resource lives
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [WorkbookTemplateProperties](#workbooktemplateproperties): Metadata describing a workbook template for an Azure resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: 'Microsoft.Insights/workbooktemplates' (ReadOnly, DeployTimeConstant): The resource type

## Record
### Properties
### Additional Properties
* **Additional Properties Type**: string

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
* **Additional Properties Type**: [WorkbookTemplateLocalizedGallery](#workbooktemplatelocalizedgallery)[]

## WorkbookTemplateGallery
### Properties
* **category**: string: Category for the gallery.
* **name**: string: Name of the workbook template in the gallery.
* **order**: int: Order of the template within the gallery.
* **resourceType**: string: Azure resource type supported by the gallery.
* **type**: string: Type of workbook supported by the workbook template.

## WorkbookTemplateLocalizedGallery
### Properties
* **galleries**: [WorkbookTemplateGallery](#workbooktemplategallery)[]: Workbook galleries supported by the template.
* **templateData**: any: Valid JSON object containing workbook template payload.

## WorkbookTemplateProperties
### Properties
* **author**: string: Information about the author of the workbook template.
* **galleries**: [WorkbookTemplateGallery](#workbooktemplategallery)[] (Required): Workbook galleries supported by the template.
* **localized**: [TypeSpec.Record](#typespecrecord): Key value pair of localized gallery. Each key is the locale code of languages supported by the Azure portal.
* **priority**: int: Priority of the template. Determines which template to open when a workbook gallery is opened in viewer mode.
* **templateData**: any (Required): Valid JSON object containing workbook template payload.

