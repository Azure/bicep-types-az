# Microsoft.Marketplace @ 2025-05-01

## Resource Microsoft.Marketplace/products@2025-05-01
* **Readable Scope(s)**: Tenant, Subscription, Extension
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2025-05-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^[a-zA-Z0-9-]{3,24}$"} (Required, DeployTimeConstant): The resource name
* **properties**: [ProductSummary](#productsummary) (ReadOnly): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.Marketplace/products' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Marketplace/productSingles@2025-05-01
* **Readable Scope(s)**: Extension
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2025-05-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^[a-zA-Z0-9-]{3,24}$"} (Required, DeployTimeConstant): The resource name
* **properties**: [ProductDetails](#productdetails) (ReadOnly): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.Marketplace/productSingles' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.Marketplace/skus@2025-05-01
* **Readable Scope(s)**: Extension
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2025-05-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {pattern: "^[a-zA-Z0-9-]{3,24}$"} (Required, DeployTimeConstant): The resource name
* **properties**: [SkuSummary](#skusummary) (ReadOnly): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.Marketplace/skus' (ReadOnly, DeployTimeConstant): The resource type

## Artifact
### Properties
* **artifactType**: string (Required): Defines the artifact resource type and its role in the marketplace offering deployment process.
- `Template` - Primary Azure Resource Manager template containing the main deployment configuration
- `Fragment` - Nested Azure Resource Manager template referenced by the primary template for modular deployments
- `Custom` - Publisher-defined artifact with specialized deployment or configuration requirements
- `Metadata` - Supplementary information and configuration data supporting the deployment process
* **name**: string: Artifact name
* **uri**: string: Artifact uri

## AssetOwnershipLimit
### Properties
* **maxAssets**: int: Maximum number of assets
* **minAssets**: int: Minimum number of assets
* **type**: string: Limit type

## Attribute
### Properties
* **key**: string: The attribute key
* **value**: string: The attribute value

## Attribute
### Properties
* **key**: string: The attribute key.
* **value**: string: The attribute value.

## Availability
### Properties
* **actions**: string[]: List of allowed actions
* **consumptionUnitType**: string: Consumption unit type
* **displayRank**: int (Required): Display rank
* **hasFreeTrials**: bool (Required): A value indicating whether it has free trials
* **id**: string: The document id
* **meter**: [Meter](#meter): Applicable billing meter information
* **prerequisiteConstraints**: [PrerequisiteConstraints](#prerequisiteconstraints): Prerequisite constraints for the availability
* **pricingAudience**: string (Required): Specifies the distribution channel and customer segment for product pricing and availability. Possible values:
- `Direct-Commercial` - Available through direct Azure Marketplace purchases for commercial customers without intermediaries like partners or resellers
- `Partner-Commercial` - Available through Cloud Solution Provider partner channel for reseller distribution
* **pricingBenefit**: [PricingBenefit](#pricingbenefit): Pricing benefit applicable to the availability (e.g. percent discounts)
* **subscriptionStatusConstraints**: [SubscriptionStatusConstraints](#subscriptionstatusconstraints): Subscription status eligibility constraints for the availability
* **terms**: [Term](#term)[]: List of applicable terms

## Benefit
### Properties
* **basePlanId**: string: Base plan ID
* **baseProductCode**: string: Base product code
* **benefitType**: string: Benefit type
* **billingPlan**: string: Billing plan
* **meterType**: string: Meter type
* **termDuration**: string: Term duration. Examples: 'P1M' (1 month), 'P30D' (30 days)

## BillingComponent
### Properties
* **billingTag**: string: Billing Tag

## BillingPlan
### Properties
* **billingPeriod**: string: Billing period
* **description**: string: Description of the billing plan
* **price**: [Price](#price): Retail price with currency
* **title**: string: Title of the billing plan

## ConstraintsData
### Properties
* **assetOwnershipLimits**: [AssetOwnershipLimit](#assetownershiplimit)[]: Asset ownership limits
* **prerequisiteSkus**: [Prerequisites](#prerequisites): Lists eligible prerequisite SKUs
* **seatConstraints**: [MinMaxSeatsConstraint](#minmaxseatsconstraint)[]: Seat constraint configurations defining minimum and maximum seat limits

## FulfillmentAttributes
### Properties
* **fulfillmentDelayMitigation**: string: Mitigation explanation for delayed fulfillment
* **fulfillmentTiming**: string: Timing configuration for product fulfillment

## FulfillmentData
### Properties
* **additionalProducts**: [ProductFulfillmentConfig](#productfulfillmentconfig)[]: Bundled products included defining additional product/SKU combinations
* **attributes**: [FulfillmentAttributes](#fulfillmentattributes): Fulfillment attributes
* **fulfillmentType**: string: Differentiates between fulfillment types

## Image
### Properties
* **id**: string: Image id
* **type**: string: Image type
* **uri**: string: Image uri

## ImageGroup
### Properties
* **context**: string: Context of the image group
* **items**: [Image](#image)[]: List of images

## IncludedQuantityProperty
### Properties
* **quantity**: string: Included quantity
* **termId**: string: Term id

## LifecyclePolicy
### Properties
* **graceDuration**: string: Grace period duration where customers retain access to their product. Examples: 'P1M' (1 month), 'P30D' (30 days), 'P0D' (0 days)
* **inactiveDuration**: string: Inactive period duration
* **lockoutDuration**: string: Lockout period duration

## LinkProperties
### Properties
* **displayName**: string: Display name of the link
* **id**: string: Id of the link
* **uri**: string: Uri of the link

## LookbackWindow
### Properties
* **period**: string: Lookback window period
* **type**: string: Lookback window type

## MarketingMaterial
### Properties
* **learnUri**: string: Path to the learn site
* **path**: string: Path to the marketing site

## Meter
### Properties
* **consumptionResourceId**: string: Consumption resource id
* **includedQuantityProperties**: [IncludedQuantityProperty](#includedquantityproperty)[]: Included quantity properties
* **meterId**: string: Meter id
* **partNumber**: string: Compute part number
* **price**: [Price](#price): Retail price with currency
* **type**: string: Type of this meter

## MeterTypeDescription
### Properties
* **key**: string: Meter Type Description key
* **value**: [MeterTypeDescriptionValue](#metertypedescriptionvalue): Meter type description value

## MeterTypeDescriptionValue
### Properties
* **meterType**: string: The type of meter
* **unitOfMeasure**: string: The unit of measurement for the meter

## MinMaxPercentageSeatsConstraint
### Properties
* **maxPercentSeats**: int: Maximum percent seats
* **minPercentSeats**: int: Minimum percent seats
* **type**: string: Constraint type

## MinMaxSeatsConstraint
### Properties
* **maxSeats**: int: Maximum seats
* **minSeats**: int: Minimum seats
* **type**: string: Constraint type

## OfferingProperties
### Properties
* **billingMeterId**: string: The billing meter id
* **meterType**: string: The meter type
* **offeringId**: string: The offering id
* **productCode**: string: The product code (UPN)
* **termId**: string: The term id
* **type**: string: Entitlement, Consumption or Reservation

## OfferingProperties
### Properties
* **billingMeterId**: string: The billing meter id.
* **meterType**: string: The meter type.
* **offeringId**: string: The offering id.
* **productCode**: string: The product code (UPN).
* **termId**: string: The term id.
* **type**: string: The pricing property type (e.g., Consumption, Reservation, Entitlement).

## PlanDetails
### Properties
* **altArchitectureReference**: string: The alternative architecture reference
* **altStackReference**: string: Alternative stack reference
* **armRegionName**: string: The Arm region name
* **artifacts**: [Artifact](#artifact)[]: Files related to the marketplace item
* **availabilities**: [Availability](#availability)[]: List of availabilities for this plan
* **benefits**: [Benefit](#benefit)[]: Provides promotion data
* **billingComponents**: [BillingComponent](#billingcomponent)[]: Billing components
* **categoryIds**: string[]: Plan CategoryIds
* **certifications**: [LinkProperties](#linkproperties)[]: List of certifications
* **cloud**: string: Applicable cloud, such as 'Global'
* **constraintsData**: [ConstraintsData](#constraintsdata): Contains constraint product properties to determine eligibility
* **cspState**: string: Controls plan availability and partner access within the Microsoft Cloud Solution Provider (CSP) program.
- `OptIn` - Enables all authorized Cloud Solution Provider partners to resell and deploy the product to customers
- `OptOut` - Excluded from Cloud Solution Provider program, available only through direct channels
- `SelectiveOptIn` - Available only to selected Cloud Solution Provider partners for resale and customer deployment
* **customerInstruction**: string: Plan's customer instruction for purchasing
* **description**: string: Plan / sku description
* **displayName**: string: Display name of the plan / sku
* **displayRank**: string: The order the plan is displayed in the 'Plans' table
* **entraIdVersion**: string: The entra id version for products that come with entra id support
* **faqUri**: string: The URI to the FAQ page
* **feature**: string: The feature, such as 'Spot'
* **fulfillmentData**: [FulfillmentData](#fulfillmentdata): Fulfillment instructions for this SKU
* **hasConsumptionComponents**: bool: Indicates if this SKU has consumption components
* **hasProtectedArtifacts**: bool: Set to true if plan has artifacts that are to be hidden for non authenticated users
* **hasRi**: bool: Indication whether the SKU supports reservations
* **id**: string: The id
* **isAdminEligible**: bool: Indicates if this SKU is available for admins
* **isEndUserEligible**: bool: Indicates if this SKU is available for end users
* **isHidden**: bool (Required): A value indicating whether the plan is hidden
* **isHiddenPrivateOffer**: bool: A value indicating whether the plan is used as hidden private offer requiring a quote
* **isPrivate**: bool: Indication that the plan is accessible to restricted audience only
* **isQuantifiable**: bool (Required): A value indicating whether the plan is quantifiable
* **isStopSell**: bool (Required): A value indicating whether plan has been stopped from selling
* **location**: string: SKU location
* **locationType**: string: The location type, such as 'Region'
* **maxQuantity**: int: Max quantity
* **metadata**: [PlanMetadata](#planmetadata): Expanded plan/SKU metadata.
* **meterTypeDescriptions**: [MeterTypeDescription](#metertypedescription)[]: Meter type descriptions
* **minQuantity**: int: Min quantity
* **offeringProperties**: [OfferingProperties](#offeringproperties)[]: SKU price related properties.
* **planId**: string: Plan identifier
* **planLabels**: string[]: Plan labels
* **planType**: string (Required): Specifies the primary deployment model and hosting architecture for the marketplace product. Currently supported values are:
- `None` - Unspecified product type, typically used for products without a defined deployment model
- `DevService` - Development-focused services and tools for software creation workflows
- `ManagedApplication` - Azure Managed Applications that deploy and manage resources in customer subscriptions
- `VirtualMachine` - Pre-configured virtual machine images deployable to Azure compute infrastructure
- `AzureApplication` - Native Azure applications leveraging platform services and APIs
- `Container` - Containerized applications deployed through Azure Container Instances or similar services
- `SaaS` - Software as a Service solutions hosted and managed by the publisher
- `SolutionTemplate` - Azure Resource Manager templates that provision multiple Azure resources
- `IotEdgeModules` - Modules designed for deployment to Azure IoT Edge runtime environments
- `ManagedServices` - Fully managed services where the publisher handles infrastructure and operations
- `ContainerApps` - Applications built for Azure Container Apps serverless container platform
- `VisualStudioExtension` - Extensions that integrate with Visual Studio IDE functionality
- `DynamicsOps` - Microsoft Dynamics 365 Finance and Operations applications and extensions
- `DynamicsCE` - Microsoft Dynamics 365 Customer Engagement applications and customizations
- `DynamicsBC` - Microsoft Dynamics 365 Business Central applications and add-ons
- `PowerBI` - Microsoft Power BI reports, dashboards, and data visualization components
- `ConsultingServices` - Professional services offerings including implementation and advisory services
- `CosellOnly` - Products available exclusively through Microsoft co-sell partner programs
- `CoreVirtualMachine` - Core virtual machine offerings with baseline Azure compute capabilities
- `PowerBIVisuals` - Custom visualizations for Microsoft Power BI reporting platform
- `Office365` - Microsoft 365 and Office 365 applications, add-ins, and integrations
- `AADApps` - Azure Active Directory integrated applications supporting organizational identity
- `AzureServices` - Native Azure platform services and resource providers
- `AppService` - Web applications hosted on Azure App Service platform
- `LogAnalytics` - Azure Monitor Log Analytics solutions and workspace configurations
- `MicrosoftProduct` - First-party Microsoft products available through marketplace channels
* **pricingTypes**: string[]: Indicates the billing models and cost structures available for the plan.
- `Free` - No charge for plan usage, typically for community editions or basic service tiers
- `FreeTrial` - Time-limited free access period before transitioning to paid billing model
- `Byol` - Bring Your Own License model where customers provide existing software licenses
- `Payg` - Pay As You Go consumption-based billing calculated on actual resource usage
- `Ri` - Reserved Instance billing with upfront commitment for discounted long-term pricing
- `ContactPublisher` - Pricing is not listed and the customer must contact the publisher to obtain pricing details
- `Freemium` - Free base tier with paid upgrades, applies to Microsoft managed products
- `RequestPrivateOffer` - Customer must request a private offer to obtain pricing, applies to Marketplace products
- `PrivateOffer` - Indicates the plan is a promo plan tied to a private offer
* **purchaseDurationDiscounts**: [PurchaseDurationDiscount](#purchasedurationdiscount)[]: List of purchase duration discounts
* **region**: string: The region
* **serviceType**: string: The service type
* **skuAttributes**: [Attribute](#attribute)[]: Set of SKU attributes (varies per sku type), where each attribute is represented by a pair of key (attribute name) and value(attribute value)
* **skuGroupId**: string: The sku group id
* **skuId**: string: The SKU id
* **skuName**: string: Sku name
* **skuProperties**: [SkuProperties](#skuproperties): The sku properties
* **skuTitle**: string: Sku title localized
* **skuType**: string: SKU type
* **stackType**: string: Stack type : Classic, Gen1, Gen2
* **stopSellInfo**: [StopSellInfo](#stopsellinfo): A StopSellInfo object providing stop sell related data
* **summary**: string: The plan summary text
* **technicalRequirements**: string: Technical Requirements
* **uiDefinitionUri**: string: What blade to open when someone wants to create a marketplace item
* **uniquePlanId**: string: Unique plan identifier which is prefixed by combining uniqueProductId and PlanId with no separator in between
* **usageUnit**: string: Usage unit
* **version**: string: Version of the marketplace item
* **vmArchitectureType**: string: Specifies the virtual machine processor architecture and generation. Applies exclusively to Virtual Machine product types.
- `X64Gen1` - x64 processor architecture with Generation 1 virtual machine firmware and BIOS support
- `X64Gen2` - x64 processor architecture with Generation 2 virtual machine firmware and UEFI support
- `Arm64` - ARM 64-bit processor architecture optimized for energy efficiency and cloud-native workloads
* **vmSecuritytypes**: string[]: Defines the security enhancement level for virtual machine deployments. Applies exclusively to Virtual Machine product types.
- `None` - Standard virtual machine security without additional protection features
- `Trusted` - Trusted Launch security with secure boot and virtual Trusted Platform Module capabilities
- `Confidential` - Confidential computing with memory encryption and attestation for sensitive workloads
* **zone**: string: The zone, such as 'Zone 1'

## PlanMetadata
### Properties
* **altStackReference**: string: Pointing to a planId which holds the alternative stack reference
* **generation**: string: The VM image generation (applicable to Virtual Machine products only)

## PlanSummary
### Properties
* **altArchitectureReference**: string: The alternative architecture reference
* **altStackReference**: string: Alternative stack reference
* **categoryIds**: string[]: Plan CategoryIds
* **cspState**: string: Controls plan availability and partner access within the Microsoft Cloud Solution Provider (CSP) program.
- `OptIn` - Enables all authorized Cloud Solution Provider partners to resell and deploy the product to customers
- `OptOut` - Excluded from Cloud Solution Provider program, available only through direct channels
- `SelectiveOptIn` - Available only to selected Cloud Solution Provider partners for resale and customer deployment
* **description**: string: Plan / sku description
* **displayName**: string: Display name of the plan / sku
* **displayRank**: string: The order the plan is displayed in the 'Plans' table
* **hasProtectedArtifacts**: bool: Set to true if plan has artifacts that are to be hidden for non authenticated users
* **hasRi**: bool: Indication whether the SKU supports reservations
* **isPrivate**: bool: Indication that the plan is accessible to restricted audience only
* **metadata**: [PlanMetadata](#planmetadata): Expanded plan/SKU metadata.
* **planId**: string: Plan identifier
* **planType**: string (Required): Specifies the primary deployment model and hosting architecture for the marketplace product. Currently supported values are:
- `None` - Unspecified product type, typically used for products without a defined deployment model
- `DevService` - Development-focused services and tools for software creation workflows
- `ManagedApplication` - Azure Managed Applications that deploy and manage resources in customer subscriptions
- `VirtualMachine` - Pre-configured virtual machine images deployable to Azure compute infrastructure
- `AzureApplication` - Native Azure applications leveraging platform services and APIs
- `Container` - Containerized applications deployed through Azure Container Instances or similar services
- `SaaS` - Software as a Service solutions hosted and managed by the publisher
- `SolutionTemplate` - Azure Resource Manager templates that provision multiple Azure resources
- `IotEdgeModules` - Modules designed for deployment to Azure IoT Edge runtime environments
- `ManagedServices` - Fully managed services where the publisher handles infrastructure and operations
- `ContainerApps` - Applications built for Azure Container Apps serverless container platform
- `VisualStudioExtension` - Extensions that integrate with Visual Studio IDE functionality
- `DynamicsOps` - Microsoft Dynamics 365 Finance and Operations applications and extensions
- `DynamicsCE` - Microsoft Dynamics 365 Customer Engagement applications and customizations
- `DynamicsBC` - Microsoft Dynamics 365 Business Central applications and add-ons
- `PowerBI` - Microsoft Power BI reports, dashboards, and data visualization components
- `ConsultingServices` - Professional services offerings including implementation and advisory services
- `CosellOnly` - Products available exclusively through Microsoft co-sell partner programs
- `CoreVirtualMachine` - Core virtual machine offerings with baseline Azure compute capabilities
- `PowerBIVisuals` - Custom visualizations for Microsoft Power BI reporting platform
- `Office365` - Microsoft 365 and Office 365 applications, add-ins, and integrations
- `AADApps` - Azure Active Directory integrated applications supporting organizational identity
- `AzureServices` - Native Azure platform services and resource providers
- `AppService` - Web applications hosted on Azure App Service platform
- `LogAnalytics` - Azure Monitor Log Analytics solutions and workspace configurations
- `MicrosoftProduct` - First-party Microsoft products available through marketplace channels
* **pricingTypes**: string[]: Indicates the billing models and cost structures available for the plan.
- `Free` - No charge for plan usage, typically for community editions or basic service tiers
- `FreeTrial` - Time-limited free access period before transitioning to paid billing model
- `Byol` - Bring Your Own License model where customers provide existing software licenses
- `Payg` - Pay As You Go consumption-based billing calculated on actual resource usage
- `Ri` - Reserved Instance billing with upfront commitment for discounted long-term pricing
- `ContactPublisher` - Pricing is not listed and the customer must contact the publisher to obtain pricing details
- `Freemium` - Free base tier with paid upgrades, applies to Microsoft managed products
- `RequestPrivateOffer` - Customer must request a private offer to obtain pricing, applies to Marketplace products
- `PrivateOffer` - Indicates the plan is a promo plan tied to a private offer
* **skuId**: string: The SKU id
* **stackType**: string: Stack type : Classic, Gen1, Gen2
* **summary**: string: The plan summary text
* **uniquePlanId**: string: Unique plan identifier which is prefixed by combining uniqueProductId and PlanId with no separator in between
* **vmArchitectureType**: string: Specifies the virtual machine processor architecture and generation. Applies exclusively to Virtual Machine product types.
- `X64Gen1` - x64 processor architecture with Generation 1 virtual machine firmware and BIOS support
- `X64Gen2` - x64 processor architecture with Generation 2 virtual machine firmware and UEFI support
- `Arm64` - ARM 64-bit processor architecture optimized for energy efficiency and cloud-native workloads
* **vmSecuritytypes**: string[]: Defines the security enhancement level for virtual machine deployments. Applies exclusively to Virtual Machine product types.
- `None` - Standard virtual machine security without additional protection features
- `Trusted` - Trusted Launch security with secure boot and virtual Trusted Platform Module capabilities
- `Confidential` - Confidential computing with memory encryption and attestation for sensitive workloads

## PrerequisiteConstraint
### Properties
* **lookbackWindow**: [LookbackWindow](#lookbackwindow): Lookback window
* **products**: [PrerequisiteProduct](#prerequisiteproduct)[]: Prerequisite products
* **seatConstraint**: [MinMaxSeatsConstraint](#minmaxseatsconstraint): Seat constraint

## PrerequisiteConstraints
### Properties
* **mustHaveAll**: [PrerequisiteConstraint](#prerequisiteconstraint): Constraint requiring all of the specified prerequisites to be met
* **mustHaveAny**: [PrerequisiteConstraint](#prerequisiteconstraint): Constraint requiring any of the specified prerequisites to be met
* **mustHaveNone**: [PrerequisiteConstraint](#prerequisiteconstraint): Constraint requiring none of the specified prerequisites to be met

## PrerequisiteProduct
### Properties
* **basePlanId**: string: Base plan id
* **maxSeats**: int: Maximum seats
* **minSeats**: int: Minimum seats

## Prerequisites
### Properties
* **mustHaveAll**: [PrerequisiteSet](#prerequisiteset)[]: Prerequisite sets where all specified SKUs must be owned
* **mustHaveAny**: [PrerequisiteSet](#prerequisiteset)[]: Prerequisite sets where any one of the specified SKUs must be owned
* **seatConstraints**: [MinMaxPercentageSeatsConstraint](#minmaxpercentageseatsconstraint)[]: Percentage-based seat constraints for prerequisite SKUs

## PrerequisiteSet
### Properties
* **productId**: string: Product ID
* **skuIds**: string[]: SKU IDs

## PreviewImage
### Properties
* **caption**: string: Image caption
* **imagePurpose**: string: Purpose of the image
* **uri**: string: Image uri

## Price
### Properties
* **currencyCode**: string: Currency code i.e. 'USD'
* **isPiRequired**: bool (Required): A value indicating whether a payment instrument is required
* **listPrice**: int (Required): Retail price for the item
* **msrp**: int (Required): Manufacturer's suggested retail price for the item

## PricingBenefit
### Properties
* **rank**: int: Rank of the pricing benefit
* **type**: string: Type of the pricing benefit (e.g. PercentDiscount)
* **value**: int: Value of the pricing benefit (e.g. 0.2 for a 20% discount)

## ProductAlternateIds
### Properties
* **addOnParent**: string[]: Add-on parent product identifiers.
* **applicableFuturePriceConcession**: string[]: Applicable future price concession product identifiers.
* **applicablePromotion**: string[]: Applicable promotion product identifiers.
* **associatedSku**: string[]: Associated SKU product identifiers.
* **benefitSku**: string[]: Benefit SKU product identifiers.
* **includedInBundle**: string[]: Included in bundle product identifiers.

## ProductDetails
### Properties
* **applicableProducts**: string[]: Product categories the offer belongs to
* **artifacts**: [Artifact](#artifact)[]: List of artifacts
* **attributes**: [Attribute](#attribute)[]: Set of products attributes
* **azureBenefit**: string: Indicates whether product purchases count toward Azure consumption commitment benefits for enterprise customers.
- `Eligible` - Product costs apply to Azure consumption commitment benefit calculations and credits
- `NotEligible` - Product costs do not qualify for Azure consumption commitment benefit programs
* **badges**: string[]: Displays certification and qualification badges earned by the product for marketplace visibility.
- `PreferredSolution` - Microsoft-recognized solution meeting specific quality and partnership criteria
- `PowerBICertified` - Certified compatibility and integration with Microsoft Power BI platform
- `AdditionalPurchaseRequirement` - Product requires additional purchases or subscriptions for full functionality
* **categoryIds**: string[]: Array of product categories
* **cspLegalTermsUri**: string: The legal terms of the product for the CSP
* **description**: string: The product description text
* **disableSendEmailOnPurchase**: bool: Indication to disable sending email on purchase
* **displayName**: string: Product display name
* **hasAddOns**: bool: Indicates that the SKU has add-ons
* **hasMarketplaceFootprint**: bool: Indication if product has a representation in the marketplace
* **hasRiPlans**: bool: Indication whether the product has plans with reservations
* **hasStandardContractAmendments**: bool: A value indicating whether standard contract amendments are present
* **images**: [ImageGroup](#imagegroup)[]: List of Images
* **industryIds**: string[]: List of industry IDs the item belongs to
* **isCoreVm**: bool: Indicates if VM was originally a Core Virtual Machine
* **isPrivate**: bool (Required): Indicates if a product is private
* **isReseller**: bool: A value indicating whether microsoft is acting as a reseller
* **isStopSell**: bool (Required): Indicates if a product is no longer available for sale
* **language**: string: The product language
* **largeIconUri**: string: URI to the large product icon
* **lastModifiedDateTime**: string: Latest update date of the product
* **legalTermsType**: string: Identifies the legal agreement framework governing product licensing and usage terms.
- `None` - Standard marketplace terms apply without additional legal agreement requirements
- `EA` - Microsoft Enterprise Agreement terms for volume licensing and enterprise customer deployments
* **legalTermsUri**: string: Legal terms URI
* **linkedAddIns**: string[]: List of linked add ins provided for the item
* **links**: [LinkProperties](#linkproperties)[]: List of Links provided for the item
* **locations**: string[]: List of locations which are available on the SKUs
* **longSummary**: string: Product long summary
* **marketingMaterial**: [MarketingMaterial](#marketingmaterial): Includes links to the learning and marketing materials as configured by the publisher
* **mediumIconUri**: string: URI to the medium product icon
* **offerId**: string: The offer id
* **offeringType**: string: Offering type of product family Offers
* **operatingSystems**: string[]: Operating system info for this product
* **plans**: [PlanDetails](#plandetails)[]: Full set of plan/SKU attributes
* **popularity**: int: Popularity of the product
* **pricingDetailsUri**: string: Pricing details uri of the product
* **pricingTypes**: string[]: Indicates the billing models and cost structures available for the plan.
- `Free` - No charge for plan usage, typically for community editions or basic service tiers
- `FreeTrial` - Time-limited free access period before transitioning to paid billing model
- `Byol` - Bring Your Own License model where customers provide existing software licenses
- `Payg` - Pay As You Go consumption-based billing calculated on actual resource usage
- `Ri` - Reserved Instance billing with upfront commitment for discounted long-term pricing
- `ContactPublisher` - Pricing is not listed and the customer must contact the publisher to obtain pricing details
- `Freemium` - Free base tier with paid upgrades, applies to Microsoft managed products
- `RequestPrivateOffer` - Customer must request a private offer to obtain pricing, applies to Marketplace products
- `PrivateOffer` - Indicates the plan is a promo plan tied to a private offer
* **privacyPolicyUri**: string: The privacy policy of the product
* **productCode**: string: The product code
* **productFamily**: string: Product Family
* **productId**: string: The unique id of the product
* **productOwnershipSellingMotion**: string: Product ownership selling motion
* **productSubType**: string: Product sub type
* **productType**: string (Required): Specifies the primary deployment model and hosting architecture for the marketplace product stored in the Marketplace Catalog.
- `None` - Unspecified product type, typically used for products without a defined deployment model
- `ManagedApplication` - Azure Managed Applications that deploy and manage resources in customer subscriptions
- `VirtualMachine` - Pre-configured virtual machine images deployable to Azure compute infrastructure
- `AzureApplication` - Native Azure applications leveraging platform services and APIs
- `Container` - Containerized applications deployed through Azure Container Instances or similar services
- `SaaS` - Software as a Service solutions hosted and managed by the publisher
- `SolutionTemplate` - Azure Resource Manager templates that provision multiple Azure resources
- `IotEdgeModules` - Modules designed for deployment to Azure IoT Edge runtime environments
- `ManagedServices` - Fully managed services where the publisher handles infrastructure and operations
- `ContainerApps` - Applications built for Azure Container Apps serverless container platform
- `DynamicsOps` - Microsoft Dynamics 365 Finance and Operations applications and extensions
- `DynamicsCE` - Microsoft Dynamics 365 Customer Engagement applications and customizations
- `DynamicsBC` - Microsoft Dynamics 365 Business Central applications and add-ons
- `PowerBI` - Microsoft Power BI reports, dashboards, and data visualization components
- `ConsultingServices` - Professional services offerings including implementation and advisory services
- `CosellOnly` - Products available exclusively through Microsoft co-sell partner programs
- `CoreVirtualMachine` - Core virtual machine offerings with baseline Azure compute capabilities
- `PowerBIVisuals` - Custom visualizations for Microsoft Power BI reporting platform
- `Office365` - Microsoft 365 and Office 365 applications, add-ins, and integrations
- `AADApps` - Azure Active Directory integrated applications supporting organizational identity
- `AzureServices` - Native Azure platform services and resource providers
- `AppService` - Web applications hosted on Azure App Service platform
- `LogAnalytics` - Azure Monitor Log Analytics solutions and workspace configurations
- `MicrosoftProduct` - First-party Microsoft products available through marketplace channels
* **publisherDisplayName**: string: Publisher display name
* **publisherId**: string: Publisher id
* **publisherType**: string: Identifies the publisher relationship to Microsoft for support and partnership classification.
- `Microsoft` - First-party Microsoft product with direct Microsoft support and development
- `ThirdParty` - Independent software vendor product with publisher-provided support and maintenance
* **publishingStage**: string: Indicates the product availability status and customer access level within Azure Marketplace.
- `Preview` - Limited availability to selected customers for testing and early access evaluation
- `Public` - General availability to all Azure Marketplace customers for production deployment
* **ratingAverage**: int: Average rating for the offer
* **ratingBuckets**: string[]: Categorizes products by customer rating thresholds for marketplace filtering and discovery.
- `AboveOne` - Products with customer ratings exceeding 1.0 stars based on marketplace reviews
- `AboveTwo` - Products with customer ratings exceeding 2.0 stars based on marketplace reviews
- `AboveThree` - Products with customer ratings exceeding 3.0 stars based on marketplace reviews
- `AboveFour` - Products with customer ratings exceeding 4.0 stars based on marketplace reviews
* **ratingCount**: int: Total number of ratings for the offer
* **screenshotUris**: string[]: List of screenshot image URIs
* **service**: string: The service name of the product, such as 'Virtual Machines'
* **serviceFamily**: string: The service family of the product, such as 'Compute'
* **smallIconUri**: string: URI to the small product icon
* **standardContractAmendmentsRevisionId**: string: Standard contract amendments for the product
* **stopSellInfo**: [StopSellInfo](#stopsellinfo): A StopSellInfo object providing stop sell related data
* **summary**: string: Product summary
* **supportedProducts**: string[]: Maps to the list of compatible products
* **supportUri**: string: Support uri of the product
* **uiDefinitionUri**: string: User interface definition uri
* **uniqueProductId**: string (Required, ReadOnly): Unique product identifier
* **universalAmendmentUrl**: string: The universal amendment link for an enterprise contract
* **videos**: [ProductVideo](#productvideo)[]: List of product videos
* **wideIconUri**: string: URI to the wide product icon

## ProductFulfillmentConfig
### Properties
* **defaultKeyActivationCount**: int: Quantity of the bundled product per license
* **productSkuId**: string: Product and SKU ID for bundled products included with the license

## ProductSummary
### Properties
* **applicableProducts**: string[]: Product categories the offer belongs to
* **attributes**: [Attribute](#attribute)[]: Set of products attributes
* **azureBenefit**: string: Indicates whether product purchases count toward Azure consumption commitment benefits for enterprise customers.
- `Eligible` - Product costs apply to Azure consumption commitment benefit calculations and credits
- `NotEligible` - Product costs do not qualify for Azure consumption commitment benefit programs
* **badges**: string[]: Displays certification and qualification badges earned by the product for marketplace visibility.
- `PreferredSolution` - Microsoft-recognized solution meeting specific quality and partnership criteria
- `PowerBICertified` - Certified compatibility and integration with Microsoft Power BI platform
- `AdditionalPurchaseRequirement` - Product requires additional purchases or subscriptions for full functionality
* **categoryIds**: string[]: Array of product categories
* **cspLegalTermsUri**: string: The legal terms of the product for the CSP
* **description**: string: The product description text
* **displayName**: string: Product display name
* **hasMarketplaceFootprint**: bool: Indication if product has a representation in the marketplace
* **hasRiPlans**: bool: Indication whether the product has plans with reservations
* **industryIds**: string[]: List of industry IDs the item belongs to
* **lastModifiedDateTime**: string: Latest update date of the product
* **locations**: string[]: List of locations which are available on the SKUs
* **longSummary**: string: Product long summary
* **offeringType**: string: Offering type of product family Offers
* **operatingSystems**: string[]: Operating system info for this product
* **plans**: [PlanSummary](#plansummary)[]: Full set of plan/SKU attributes
* **popularity**: int: Popularity of the product
* **pricingTypes**: string[]: Indicates the billing models and cost structures available for the plan.
- `Free` - No charge for plan usage, typically for community editions or basic service tiers
- `FreeTrial` - Time-limited free access period before transitioning to paid billing model
- `Byol` - Bring Your Own License model where customers provide existing software licenses
- `Payg` - Pay As You Go consumption-based billing calculated on actual resource usage
- `Ri` - Reserved Instance billing with upfront commitment for discounted long-term pricing
- `ContactPublisher` - Pricing is not listed and the customer must contact the publisher to obtain pricing details
- `Freemium` - Free base tier with paid upgrades, applies to Microsoft managed products
- `RequestPrivateOffer` - Customer must request a private offer to obtain pricing, applies to Marketplace products
- `PrivateOffer` - Indicates the plan is a promo plan tied to a private offer
* **privacyPolicyUri**: string: The privacy policy of the product
* **productFamily**: string: Product Family
* **productId**: string: The unique id of the product
* **productSubType**: string: Product sub type
* **productType**: string (Required): Specifies the primary deployment model and hosting architecture for the marketplace product stored in the Marketplace Catalog.
- `None` - Unspecified product type, typically used for products without a defined deployment model
- `ManagedApplication` - Azure Managed Applications that deploy and manage resources in customer subscriptions
- `VirtualMachine` - Pre-configured virtual machine images deployable to Azure compute infrastructure
- `AzureApplication` - Native Azure applications leveraging platform services and APIs
- `Container` - Containerized applications deployed through Azure Container Instances or similar services
- `SaaS` - Software as a Service solutions hosted and managed by the publisher
- `SolutionTemplate` - Azure Resource Manager templates that provision multiple Azure resources
- `IotEdgeModules` - Modules designed for deployment to Azure IoT Edge runtime environments
- `ManagedServices` - Fully managed services where the publisher handles infrastructure and operations
- `ContainerApps` - Applications built for Azure Container Apps serverless container platform
- `DynamicsOps` - Microsoft Dynamics 365 Finance and Operations applications and extensions
- `DynamicsCE` - Microsoft Dynamics 365 Customer Engagement applications and customizations
- `DynamicsBC` - Microsoft Dynamics 365 Business Central applications and add-ons
- `PowerBI` - Microsoft Power BI reports, dashboards, and data visualization components
- `ConsultingServices` - Professional services offerings including implementation and advisory services
- `CosellOnly` - Products available exclusively through Microsoft co-sell partner programs
- `CoreVirtualMachine` - Core virtual machine offerings with baseline Azure compute capabilities
- `PowerBIVisuals` - Custom visualizations for Microsoft Power BI reporting platform
- `Office365` - Microsoft 365 and Office 365 applications, add-ins, and integrations
- `AADApps` - Azure Active Directory integrated applications supporting organizational identity
- `AzureServices` - Native Azure platform services and resource providers
- `AppService` - Web applications hosted on Azure App Service platform
- `LogAnalytics` - Azure Monitor Log Analytics solutions and workspace configurations
- `MicrosoftProduct` - First-party Microsoft products available through marketplace channels
* **publisherDisplayName**: string: Publisher display name
* **publisherId**: string: Publisher id
* **publisherType**: string: Identifies the publisher relationship to Microsoft for support and partnership classification.
- `Microsoft` - First-party Microsoft product with direct Microsoft support and development
- `ThirdParty` - Independent software vendor product with publisher-provided support and maintenance
* **publishingStage**: string: Indicates the product availability status and customer access level within Azure Marketplace.
- `Preview` - Limited availability to selected customers for testing and early access evaluation
- `Public` - General availability to all Azure Marketplace customers for production deployment
* **ratingAverage**: int: Average rating for the offer
* **ratingBuckets**: string[]: Categorizes products by customer rating thresholds for marketplace filtering and discovery.
- `AboveOne` - Products with customer ratings exceeding 1.0 stars based on marketplace reviews
- `AboveTwo` - Products with customer ratings exceeding 2.0 stars based on marketplace reviews
- `AboveThree` - Products with customer ratings exceeding 3.0 stars based on marketplace reviews
- `AboveFour` - Products with customer ratings exceeding 4.0 stars based on marketplace reviews
* **ratingCount**: int: Total number of ratings for the offer
* **service**: string: The service name of the product, such as 'Virtual Machines'
* **serviceFamily**: string: The service family of the product, such as 'Compute'
* **smallIconUri**: string: URI to the small product icon
* **summary**: string: Product summary
* **supportedProducts**: string[]: Maps to the list of compatible products
* **uniqueProductId**: string (Required, ReadOnly): Unique product identifier

## ProductVideo
### Properties
* **caption**: string: Video Caption
* **previewImage**: [PreviewImage](#previewimage): Preview image
* **uri**: string: Video uri
* **videoPurpose**: string: Video purpose

## ProrationPolicy
### Properties
* **minimumProratedUnits**: string: Minimum prorated units

## PurchaseDurationDiscount
### Properties
* **discountPercentage**: int (Required): The discount percentage
* **duration**: string: The duration

## SkuAlternateIds
### Properties
* **aadSkuId**: string[]: AAD SKU identifiers.
* **addOnParent**: string[]: Add-on parent identifiers.
* **applicableFuturePriceConcession**: string[]: Applicable future price concession identifiers.
* **applicablePromotion**: string[]: Applicable promotion identifiers.
* **associatedSku**: string[]: Associated SKU identifiers.
* **benefitSku**: string[]: Benefit SKU identifiers.
* **includedInBundle**: string[]: Included in bundle identifiers.
* **legacyOfferGuid**: string[]: Legacy offer GUID identifiers.
* **products**: [ProductAlternateIds](#productalternateids): Product-level alternate ids (product id without SKU id), used for OData lookup on SKUs of a specific product.

## SkuProperties
### Properties
* **accessTier**: string: The access tier, such as 'Standard'
* **armSkuName**: string: The ARM SKU name
* **category**: string: The sku category
* **dataDiskType**: string: The data disk type, such as 'Ssd'
* **diskType**: string: The disk type, such as 'Ssd'
* **numberOfCores**: string: The number of cores
* **ram**: string: The RAM
* **vCpu**: string: The number of virtual CPUs

## SkuProperties
### Properties
* **accessTier**: string: The access tier, such as 'Standard'.
* **armSkuName**: string: The ARM SKU name.
* **category**: string: The SKU category.
* **dataDiskType**: string: The data disk type, such as 'Ssd'.
* **diskType**: string: The disk type, such as 'Ssd'.
* **numberOfCores**: string: The number of cores.
* **ram**: string: The RAM.
* **vCpu**: string: The number of virtual CPUs.

## SkuSummary
### Properties
* **alternateIds**: [SkuAlternateIds](#skualternateids): Alternate ids for the SKU.
* **armRegionName**: string: The ARM region name.
* **categoryIds**: string[]: Category IDs for this SKU.
* **cloud**: string (Required): The cloud, such as 'Global'.
* **cspState**: string: Controls plan availability and partner access within the Microsoft Cloud Solution Provider (CSP) program.\n- `OptIn` - Enables all authorized Cloud Solution Provider partners to resell and deploy the product to customers\n- `OptOut` - Excluded from Cloud Solution Provider program, available only through direct channels\n- `SelectiveOptIn` - Available only to selected Cloud Solution Provider partners for resale and customer deployment
* **feature**: string: The feature.
* **hasRi**: bool: A value indicating whether the SKU supports reservations.
* **language**: string (Required): Language code for the SKU content.
* **lastModifiedDateTime**: string: Latest update date of the SKU.
* **location**: string (Required): Location (region).
* **locationType**: string (Required): The location type, such as 'Region'.
* **maxQuantity**: int: Maximum order quantity.
* **minQuantity**: int: Minimum order quantity.
* **offeringProperties**: [OfferingProperties](#offeringproperties)[]: Offering properties such as: product code (UPN), term id, meter type, offering id.
* **offeringType**: string: Offering type of product family Offers.
* **pricingAudiences**: string[]: Pricing audiences for the SKU.
* **productAttributes**: [Attribute](#attribute)[]: The product attributes.
* **productDescription**: string: The product description text.
* **productDisplayName**: string: Product display name.
* **productId**: string (Required): The unique id of the product.
* **productSubType**: string: Product sub type.
* **productType**: string: Offer type.
* **publisherId**: string: Publisher id.
* **publisherType**: string: Identifies the publisher relationship to Microsoft for support and partnership classification.\n- `Microsoft` - First-party Microsoft product with direct Microsoft support and development\n- `ThirdParty` - Independent software vendor product with publisher-provided support and maintenance
* **region**: string: The region.
* **service**: string: The service name of the product, such as 'Virtual Machines'.
* **serviceFamily**: string: The service family of the product, such as 'Compute'.
* **serviceType**: string: The service type.
* **skuAttributes**: [Attribute](#attribute)[]: The SKU attributes.
* **skuDescription**: string (Required): SKU description localized.
* **skuGroupId**: string: The SKU group id.
* **skuId**: string (Required, ReadOnly): SKU id.
* **skuName**: string (Required): SKU name.
* **skuProperties**: [SkuProperties](#skuproperties): The SKU properties.
* **skuTitle**: string (Required): SKU title localized.
* **skuType**: string (Required): SKU type.
* **summary**: string: Product summary.
* **zone**: string: The zone, such as 'Zone 1'.

## StopSellInfo
### Properties
* **alternativeOfferId**: string: A value indicating an ID of an alternative offer provided by the same publisher
* **alternativePlanId**: string: A value indicating an ID of an alternative plan of the same offer
* **reason**: string: Specifies the business or technical justification for discontinuing product sales in the marketplace.
- `EndOfSupport` - Product lifecycle has reached end-of-support status with no further updates or maintenance
- `SecurityIssue` - Critical security vulnerability or compliance issue requiring immediate sales suspension
- `Other` - Alternative business reason not covered by standard discontinuation categories
* **startDate**: string: A value indicating when the sale of this item is going to be stopped

## SubscriptionStatusConstraints
### Properties
* **requireAnyOf**: string[]: List of subscription statuses of which any must be satisfied

## SystemData
### Properties
* **createdAt**: string: The timestamp of resource creation (UTC).
* **createdBy**: string: The identity that created the resource.
* **createdByType**: 'Application' | 'Key' | 'ManagedIdentity' | 'User' | string: The type of identity that created the resource.
* **lastModifiedAt**: string: The timestamp of resource last modification (UTC)
* **lastModifiedBy**: string: The identity that last modified the resource.
* **lastModifiedByType**: 'Application' | 'Key' | 'ManagedIdentity' | 'User' | string: The type of identity that last modified the resource.

## SystemData
### Properties
* **createdAt**: string: The timestamp of resource creation (UTC).
* **createdBy**: string: The identity that created the resource.
* **createdByType**: 'Application' | 'Key' | 'ManagedIdentity' | 'User' | string: The type of identity that created the resource.
* **lastModifiedAt**: string: The timestamp of resource last modification (UTC)
* **lastModifiedBy**: string: The identity that last modified the resource.
* **lastModifiedByType**: 'Application' | 'Key' | 'ManagedIdentity' | 'User' | string: The type of identity that last modified the resource.

## Term
### Properties
* **actions**: string[]: Term Actions
* **billingPlan**: [BillingPlan](#billingplan): Billing Plan
* **isAutorenewable**: bool: Indicates if autorenew is enabled
* **lifecyclePolicy**: [LifecyclePolicy](#lifecyclepolicy): Defines the lifecycle management policy for the term
* **price**: [Price](#price): Retail price with currency
* **productCode**: string: Product code for this term
* **prorationPolicy**: [ProrationPolicy](#prorationpolicy): Defines the rules for calculating prorated charges or refunds for a subscription.
* **renewTermId**: string: Renew term id
* **renewTermUnits**: string: Renew term units
* **renewToTermBillingPlan**: string: Renew Billing Plan
* **state**: string: Term state
* **termDescription**: string: Term description
* **termDescriptionParameters**: [TermDescriptionParameter](#termdescriptionparameter)[]: Term description parameters
* **termId**: string: Term id
* **termUnit**: string: Term unit

## TermDescriptionParameter
### Properties
* **parameter**: string: Description parameter
* **value**: string: Parameter's value

