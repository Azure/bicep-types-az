# Microsoft.Compute @ 2026-12-05

## Resource Microsoft.Compute/locations/placementScores@2026-12-05
* **Readable Scope(s)**: Subscription
* **Writable Scope(s)**: None
* **Discriminator**: name

### Base Properties

### Microsoft.Compute/locations/placementScores
#### Properties
* **apiVersion**: '2026-12-05' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: 'regular' (Required, DeployTimeConstant): The resource name
* **properties**: [PlacementScoresProperties](#placementscoresproperties) (ReadOnly): Contains additional properties of a placement scores resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.Compute/locations/placementScores' (ReadOnly, DeployTimeConstant): The resource type

### Microsoft.Compute/locations/placementScores
#### Properties
* **apiVersion**: '2026-12-05' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: 'spot' (Required, DeployTimeConstant): The resource name
* **properties**: [PlacementScoresProperties](#placementscoresproperties) (ReadOnly): Contains additional properties of a placement scores resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.Compute/locations/placementScores' (ReadOnly, DeployTimeConstant): The resource type


## Function generate (Microsoft.Compute/locations/placementScores@2026-12-05)
* **Resource**: Microsoft.Compute/locations/placementScores
* **ApiVersion**: 2026-12-05
* **Input**: [SpotPlacementScoresInput](#spotplacementscoresinput)
* **Output**: [SpotPlacementScoresResponse](#spotplacementscoresresponse)

## PlacementScore
### Properties
* **availabilityZone**: string: The availability zone.
* **placementPreference**: int {minValue: 0, maxValue: 10}: Placement preference from 0 to 10 (inclusive). Higher is better.
* **region**: string: The region.
* **score**: 'DataNotFoundOrStale' | 'High' | 'InsufficientQuota' | 'Low' | 'Medium' | 'RestrictedSkuNotAvailable' | string: A placement score indicating the likelihood of successfully allocating the specified virtual machines.
* **sku**: string: The resource's CRP virtual machine SKU size.

## PlacementScoresProperties
### Properties
* **supportedResourceTypes**: string[]: Describes the supported resource types for placement scoring.

## ResourceSize
### Properties
* **sku**: string: The resource's CRP virtual machine SKU size.

## SpotPlacementScoresInput
### Properties
* **availabilityZones**: bool: Defines if the scope is zonal or regional.
* **desiredCount**: int: Desired instance count per region/zone based on the scope. If not set, defaults to 1.
* **desiredLocations**: string[]: The desired regions. If not set, the location from the request URI is used as the desired location. Each location in this list must be a valid Azure region.
* **desiredSizes**: [ResourceSize](#resourcesize)[] (Required): The desired virtual machine SKU sizes.
* **priority**: 'Spot' | 'SpotPlus' | string: The virtual machine priority to generate placement scores for: `Spot` scores Classic Spot capacity and `SpotPlus` scores Spot Plus capacity. The value is matched case-insensitively and leading or trailing whitespace is not trimmed. An explicit value is honored whether or not Spot Plus placement scores are enabled for the subscription. If omitted or null, `SpotPlus` is used when Spot Plus placement scores are enabled for the subscription; otherwise `Spot` is used. Any other value, including an empty or whitespace-only string or a non-string value, is rejected with HTTP status 400 and error code `ParameterValueInvalid`; the error message lists the allowed values.

## SpotPlacementScoresResponse
### Properties
* **availabilityZones**: bool: Defines if the scope is zonal or regional.
* **desiredCount**: int: Desired instance count per region/zone based on the scope.
* **desiredLocations**: string[]: The desired regions
* **desiredSizes**: [ResourceSize](#resourcesize)[]: The desired virtual machine SKU sizes.
* **placementScores**: [PlacementScore](#placementscore)[]: A placement score indicating the likelihood of successfully allocating the specified Spot VM(s), as well as the expected lifetimes of the Spot VM(s) after allocation.
* **priority**: 'Spot' | 'SpotPlus' | string: The virtual machine priority the placement scores were generated for, either `Spot` or `SpotPlus`. Always returned, including when the request omitted `priority`.

## SystemData
### Properties
* **createdAt**: string: The timestamp of resource creation (UTC).
* **createdBy**: string: The identity that created the resource.
* **createdByType**: 'Application' | 'Key' | 'ManagedIdentity' | 'User' | string: The type of identity that created the resource.
* **lastModifiedAt**: string: The timestamp of resource last modification (UTC)
* **lastModifiedBy**: string: The identity that last modified the resource.
* **lastModifiedByType**: 'Application' | 'Key' | 'ManagedIdentity' | 'User' | string: The type of identity that last modified the resource.

