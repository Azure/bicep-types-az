# Microsoft.GcpConnector @ 2027-01-01

## Resource Microsoft.GcpConnector/bigQueryDatasets@2027-01-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2027-01-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (Required): The geo-location where the resource lives
* **name**: string {pattern: "^(?=.{0,259}[^\s.]$)(?!.*[<>%&\?/#])"} (Required, DeployTimeConstant): The resource name
* **properties**: [BigQueryDatasetProperties](#bigquerydatasetproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: 'Microsoft.GcpConnector/bigQueryDatasets' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.GcpConnector/cloudFunctions@2027-01-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2027-01-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (Required): The geo-location where the resource lives
* **name**: string {pattern: "^(?=.{0,259}[^\s.]$)(?!.*[<>%&\?/#])"} (Required, DeployTimeConstant): The resource name
* **properties**: [FunctionProperties](#functionproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: 'Microsoft.GcpConnector/cloudFunctions' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.GcpConnector/computeInstances@2027-01-01
* **Readable Scope(s)**: Tenant, ManagementGroup, Subscription, ResourceGroup, Extension
* **Writable Scope(s)**: Tenant, ManagementGroup, Subscription, ResourceGroup, Extension
### Properties
* **apiVersion**: '2027-01-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: 'default' (Required, DeployTimeConstant): The resource name
* **properties**: [InstanceProperties](#instanceproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.GcpConnector/computeInstances' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.GcpConnector/containerClusters@2027-01-01
* **Readable Scope(s)**: Tenant, ManagementGroup, Subscription, ResourceGroup, Extension
* **Writable Scope(s)**: Tenant, ManagementGroup, Subscription, ResourceGroup, Extension
### Properties
* **apiVersion**: '2027-01-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: 'default' (Required, DeployTimeConstant): The resource name
* **properties**: [ClusterProperties](#clusterproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.GcpConnector/containerClusters' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.GcpConnector/sqlAdminInstances@2027-01-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2027-01-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (Required): The geo-location where the resource lives
* **name**: string {pattern: "^(?=.{0,259}[^\s.]$)(?!.*[<>%&\?/#])"} (Required, DeployTimeConstant): The resource name
* **properties**: [SQLAdminInstanceProperties](#sqladmininstanceproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: 'Microsoft.GcpConnector/sqlAdminInstances' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.GcpConnector/storageBuckets@2027-01-01
* **Readable Scope(s)**: ResourceGroup
* **Writable Scope(s)**: ResourceGroup
### Properties
* **apiVersion**: '2027-01-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **location**: string (Required): The geo-location where the resource lives
* **name**: string {pattern: "^(?=.{0,259}[^\s.]$)(?!.*[<>%&\?/#])"} (Required, DeployTimeConstant): The resource name
* **properties**: [BucketProperties](#bucketproperties): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **tags**: [Record](#record): Resource tags.
* **type**: 'Microsoft.GcpConnector/storageBuckets' (ReadOnly, DeployTimeConstant): The resource type

## AcceleratorConfig
### Properties
* **acceleratorCount**: int: The number of the guest accelerator cards exposed to this instance.
* **acceleratorType**: string: Full or partial URL of the accelerator type resource to attach to this instance. For example: projects/my-project/zones/us-central1-c/acceleratorTypes/nvidia-tesla-p100 If you are creating an instance template, specify only the accelerator name. See GPUs on Compute Engine for a full list of accelerator types.

## AcceleratorConfig
### Properties
* **acceleratorCount**: string: The number of the accelerator cards exposed to an instance
* **acceleratorType**: string: The accelerator type resource name
* **gpuDriverInstallationConfig**: [GpuDriverInstallationConfig](#gpudriverinstallationconfig): The configuration for auto-installing GPU driver
* **gpuPartitionSize**: string: Size of partitions to create on the GPU
* **gpuSharingConfig**: [GpuSharingConfig](#gpusharingconfig): The configuration for GPU sharing options

## AccessConfig
### Properties
* **externalIpv6**: string: Applies to ipv6AccessConfigs only. The first IPv6 address of the external IPv6 range associated with this instance, prefix length is stored in externalIpv6PrefixLength in ipv6AccessConfig. To use a static external IP address, it must be unused and in the same region as the instance's zone. If not specified, Google Cloud will automatically assign an external IPv6 address from the instance's subnetwork.
* **externalIpv6PrefixLength**: int: Applies to ipv6AccessConfigs only. The prefix length of the external IPv6 range.
* **kind**: string: [Output Only] Type of the resource. Always compute#accessConfig for access configs.
* **name**: string: The name of this access configuration. In accessConfigs (IPv4), the default and recommended name is External NAT, but you can use any arbitrary string, such as My external IP or Network Access. In ipv6AccessConfigs, the recommend name is External IPv6.
* **natIP**: string: Applies to accessConfigs (IPv4) only. An external IP address associated with this instance. Specify an unused static external IP address available to the project or leave this field undefined to use an IP from a shared ephemeral IP address pool. If you specify a static external IP address, it must live in the same region as the zone of the instance.
* **networkTier**: 'FIXED_STANDARD' | 'PREMIUM' | 'STANDARD' | 'STANDARD_OVERRIDES_FIXED_STANDARD' | string: This signifies the networking tier used for configuring this access configuration and can only take the following values: PREMIUM, STANDARD. If an AccessConfig is specified without a valid external IP address, an ephemeral IP will be created with this networkTier. If an AccessConfig with a valid external IP address is specified, it must match that of the networkTier associated with the Address resource owning that IP.
* **publicPtrDomainName**: string: The DNS domain name for the public PTR record. You can set this field only if the `setPublicPtr` field is enabled in accessConfig. If this field is unspecified in ipv6AccessConfig, a default PTR record will be createc for first IP in associated external IPv6 range.
* **securityPolicy**: string: [Output Only] The resource URL for the security policy associated with this access config.
* **setPublicPtr**: bool: Specifies whether a public DNS 'PTR' record should be created to map the external IP address of the instance to a DNS domain name. This field is not used in ipv6AccessConfig. A default PTR record will be created if the VM has external IPv6 range associated.
* **type**: 'DIRECT_IPV6' | 'ONE_TO_ONE_NAT' | string: The type of configuration. In accessConfigs (IPv4), the default and only option is ONE_TO_ONE_NAT. In ipv6AccessConfigs, the default and only option is DIRECT_IPV6.

## AclEntry
### Properties
* **expirationTime**: string: The time when this access control entry expires in RFC 3339 format.
* **kind**: string: This is always sql#aclEntry.
* **name**: string: A label to identify this entry.
* **value**: string: The allowlisted value for the access control list.

## AdditionalNodeNetworkConfig
### Properties
* **network**: string: Name of the VPC where the additional interface belongs.
* **subnetwork**: string: Name of the subnetwork where the additional interface belongs.

## AdditionalPodNetworkConfig
### Properties
* **maxPodsPerNode**: [MaxPodsConstraint](#maxpodsconstraint): The maximum number of pods per node which use this pod network.
* **secondaryPodRange**: string: Name of the secondary range on the subnetwork.
* **subnetwork**: string: Name of the subnetwork where the additional pod network belongs.

## AdditionalPodRangesConfig
### Properties
* **podRangeInfo**: [RangeInfo](#rangeinfo)[]: Output only. [Output only] Information for additional pod range.
* **podRangeNames**: string[]: Name for pod secondary ipv4 range which has the actual range defined ahead.

## AddonsConfig
### Properties
* **cloudRunConfig**: [CloudRunConfig](#cloudrunconfig): Configuration for the Cloud Run addon
* **configConnectorConfig**: [ConfigConnectorConfig](#configconnectorconfig): Configuration for the Config Connector addon
* **dnsCacheConfig**: [DnsCacheConfig](#dnscacheconfig): Configuration for the DNS Cache addon
* **gcePersistentDiskCsiDriverConfig**: [GcePersistentDiskCsiDriverConfig](#gcepersistentdiskcsidriverconfig): Configuration for the GCE Persistent Disk CSI Driver addon
* **gcpFilestoreCsiDriverConfig**: [GcpFilestoreCsiDriverConfig](#gcpfilestorecsidriverconfig): Configuration for the GCP Filestore CSI Driver addon
* **gcsFuseCsiDriverConfig**: [GcsFuseCsiDriverConfig](#gcsfusecsidriverconfig): Configuration for the GCS Fuse CSI Driver addon
* **gkeBackupAgentConfig**: [GkeBackupAgentConfig](#gkebackupagentconfig): Configuration for the GKE Backup Agent addon
* **highScaleCheckpointingConfig**: [HighScaleCheckpointingConfig](#highscalecheckpointingconfig): Configuration for the High Scale Checkpointing addon
* **horizontalPodAutoscaling**: [HorizontalPodAutoscaling](#horizontalpodautoscaling): Configuration for the Horizontal Pod Autoscaling addon
* **httpLoadBalancing**: [HttpLoadBalancing](#httploadbalancing): Configuration for the HTTP Load Balancing addon
* **kubernetesDashboard**: [KubernetesDashboard](#kubernetesdashboard): Configuration for the Kubernetes Dashboard addon
* **lustreCsiDriverConfig**: [LustreCsiDriverConfig](#lustrecsidriverconfig): Configuration for the Lustre CSI Driver addon
* **networkPolicyConfig**: [NetworkPolicyConfig](#networkpolicyconfig): Configuration for the Network Policy addon
* **parallelstoreCsiDriverConfig**: [ParallelstoreCsiDriverConfig](#parallelstorecsidriverconfig): Configuration for the Parallelstore CSI Driver addon
* **rayOperatorConfig**: [RayOperatorConfig](#rayoperatorconfig): Configuration for the Ray Operator addon
* **statefulHaConfig**: [StatefulHaConfig](#statefulhaconfig): Configuration for the Stateful HA addon

## AdvancedMachineFeatures
### Properties
* **enableNestedVirtualization**: bool: Whether to enable nested virtualization or not (default is false).
* **enableUefiNetworking**: bool: Whether to enable UEFI networking for instance creation.
* **threadsPerCore**: int: The number of threads per physical core. To disable simultaneous multithreading (SMT) set this to 1. If unset, the maximum number of threads supported per core by the underlying processor is assumed.
* **visibleCoreCount**: int: The number of physical cores to expose to an instance. Multiply by the number of threads per core to compute the total number of virtual CPUs to expose to the instance. If unset, the number of cores is inferred from the instance's nominal CPU count and the underlying platform's SMT width.

## AdvancedMachineFeatures
### Properties
* **enableNestedVirtualization**: bool: Whether or not to enable nested virtualization
* **threadsPerCore**: string: The number of threads per physical core

## AliasIpRange
### Properties
* **ipCidrRange**: string: The IP alias ranges to allocate for this interface. This IP CIDR range must belong to the specified subnetwork and cannot contain IP addresses reserved by system or used by other network interfaces. This range may be a single IP address (such as 10.2.3.4), a netmask (such as /24) or a CIDR-formatted string (such as 10.1.2.0/24).
* **subnetworkRangeName**: string: The name of a subnetwork secondary IP range from which to allocate an IP alias range. If not specified, the primary range of the subnetwork is used.

## AnonymousModel1
### Properties
* **key**: string {pattern: "[a-zA-Z0-9-_]{1,128}"}
* **value**: string

## AnonymousModel1
### Properties
* **available**: bool: The availability status of the failover replica. A false status indicates that the failover replica is out of sync. The primary instance can only failover to the failover replica when the status is true.
* **name**: string: The name of the failover replica. This property is applicable only if the instance has a failover replica.

## AnonymousModel1
### Properties
* **projectNumber**: string: The project number.
* **team**: string: The team.

## AnonymousModel10
### Properties
* **enabled**: bool: If set, access is controlled only by bucket-level or above IAM policies.
* **lockedTime**: string: The deadline for changing iamConfiguration.bucketPolicyOnly.enabled from true to false in RFC 3339 format. iamConfiguration.bucketPolicyOnly.enabled may be changed from true to false until the locked time, after which the field is immutable.

## AnonymousModel11
### Properties
* **enabled**: bool: If set, access is controlled only by bucket-level or above IAM policies.
* **lockedTime**: string: The deadline for changing iamConfiguration.uniformBucketLevelAccess.enabled from true to false in RFC 3339  format. iamConfiguration.uniformBucketLevelAccess.enabled may be changed from true to false until the locked time, after which the field is immutable.

## AnonymousModel12
### Properties
* **rule**: [AnonymousModel13](#anonymousmodel13)[]: A lifecycle management rule, which is made of an action to take and the condition(s) under which the action will be taken.

## AnonymousModel13
### Properties
* **action**: [AnonymousModel14](#anonymousmodel14): The action to take.
* **condition**: [AnonymousModel15](#anonymousmodel15): The condition(s) under which the action will be taken.

## AnonymousModel14
### Properties
* **storageClass**: string: Target storage class. Required iff the type of the action is SetStorageClass.
* **type**: string: Type of the action. Currently, only Delete, SetStorageClass, and AbortIncompleteMultipartUpload are supported.

## AnonymousModel15
### Properties
* **age**: int: Age of an object (in days). This condition is satisfied when an object reaches the specified age.
* **createdBefore**: string: A date in RFC 3339 format with only the date part (for instance, "2013-01-15"). This condition is satisfied when an object is created before midnight of the specified date in UTC.
* **customTimeBefore**: string: A date in RFC 3339 format with only the date part (for instance, "2013-01-15"). This condition is satisfied when the custom time on an object is before this date in UTC.
* **daysSinceCustomTime**: int: Number of days elapsed since the user-specified timestamp set on an object. The condition is satisfied if the days elapsed is at least this number. If no custom timestamp is specified on an object, the condition does not apply.
* **daysSinceNoncurrentTime**: int: Number of days elapsed since the noncurrent timestamp of an object. The condition is satisfied if the days elapsed is at least this number. This condition is relevant only for versioned objects. The value of the field must be a nonnegative integer. If it's zero, the object version will become eligible for Lifecycle action as soon as it becomes noncurrent.
* **isLive**: bool: Relevant only for versioned objects. If the value is true, this condition matches live objects; if the value is false, it matches archived objects.
* **matchesPattern**: string: A regular expression that satisfies the RE2 syntax. This condition is satisfied when the name of the object matches the RE2 pattern. Note: This feature is currently in the "Early Access" launch stage and is only available to a whitelisted set of users; that means that this feature may be changed in backward-incompatible ways and that it is not guaranteed to be released.
* **matchesPrefix**: string[]: List of object name prefixes. This condition will be satisfied when at least one of the prefixes exactly matches the beginning of the object name.
* **matchesStorageClass**: string[]: Objects having any of the storage classes specified by this condition will be matched. Values include MULTI_REGIONAL, REGIONAL, NEARLINE, COLDLINE, ARCHIVE, STANDARD, and DURABLE_REDUCED_AVAILABILITY.
* **matchesSuffix**: string[]: List of object name suffixes. This condition will be satisfied when at least one of the suffixes exactly matches the end of the object name.
* **noncurrentTimeBefore**: string: A date in RFC 3339 format with only the date part (for instance, "2013-01-15"). This condition is satisfied when the noncurrent time on an object is before this date in UTC. This condition is relevant only for versioned objects.
* **numNewerVersions**: int: Relevant only for versioned objects. If the value is N, this condition is satisfied when there are at least N versions (including the live version) newer than this version of the object.

## AnonymousModel16
### Properties
* **logBucket**: string: The destination bucket where the current bucket's logs should be placed.
* **logObjectPrefix**: string: A prefix for log object names.

## AnonymousModel17
### Properties
* **mode**: string: The bucket's object retention mode. Can be Enabled.

## AnonymousModel18
### Properties
* **entity**: string: The entity, in the form project-owner-projectId.
* **entityId**: string: The ID for the entity.

## AnonymousModel19
### Properties
* **effectiveTime**: string: Server-determined value that indicates the time from which policy was enforced and effective. This value is in RFC 3339 format.
* **isLocked**: bool: Once locked, an object retention policy cannot be modified.
* **retentionPeriod**: string: The duration in seconds that objects need to be retained. Retention duration must be greater than zero and less than 100 years. Note that enforcement of retention periods less than a day is not guaranteed. Such periods should only be used for testing purposes.

## AnonymousModel2
### Properties
* **enabled**: bool: Whether or not Autoclass is enabled on this bucket
* **terminalStorageClass**: string: The storage class that objects in the bucket eventually transition to if they are not read for a certain length of time. Valid values are NEARLINE and ARCHIVE.
* **terminalStorageClassUpdateTime**: string: A date and time in RFC 3339 format representing the time of the most recent update to "terminalStorageClass"
* **toggleTime**: string: A date and time in RFC 3339 format representing the instant at which "enabled" was last toggled.

## AnonymousModel20
### Properties
* **effectiveTime**: string: Server-determined value that indicates the time from which the policy, or one with a greater retention, was effective. This value is in RFC 3339 format.
* **retentionDurationSeconds**: string: The duration in seconds that soft-deleted objects in the bucket will be retained and cannot be permanently deleted.

## AnonymousModel21
### Properties
* **enabled**: bool: While set to true, versioning is fully enabled for this bucket.

## AnonymousModel22
### Properties
* **mainPageSuffix**: string: If the requested object path is missing, the service will ensure the path has a trailing '/', append this suffix, and attempt to retrieve the resulting object. This allows the creation of index.html objects to represent directory pages.
* **notFoundPage**: string: If the requested object path is missing, and any mainPageSuffix object is missing, if applicable, the service will return the named object from this bucket as the content for a 404 Not Found result.

## AnonymousModel3
### Properties
* **requesterPays**: bool: When set to true, Requester Pays is enabled for this bucket.

## AnonymousModel4
### Properties
* **maxAgeSeconds**: int: The value, in seconds, to return in the  Access-Control-Max-Age header used in preflight responses.
* **method**: string[]: The list of HTTP methods on which to include CORS response headers, (GET, OPTIONS, POST, etc) Note: '*' is permitted in the list of methods, and means 'any method'.
* **origin**: string[]: The list of Origins eligible to receive CORS response headers. Note: '*' is permitted in the list of origins, and means 'any Origin'.
* **responseHeader**: string[]: The list of HTTP headers other than the simple response headers to give permission for the user-agent to share across domains.

## AnonymousModel5
### Properties
* **dataLocations**: string[]: The list of regional locations in which data is placed.

## AnonymousModel6
### Properties
* **projectNumber**: string: The project number.
* **team**: string: The team.

## AnonymousModel7
### Properties
* **defaultKmsKeyName**: string: A Cloud KMS key that will be used to encrypt objects inserted into this bucket, if no encryption method is specified.

## AnonymousModel8
### Properties
* **enabled**: bool: When set to true, hierarchical namespace is enabled for this bucket.

## AnonymousModel9
### Properties
* **bucketPolicyOnly**: [AnonymousModel10](#anonymousmodel10): The bucket's uniform bucket-level access configuration. The feature was formerly known as Bucket Policy Only. For backward compatibility, this field will be populated with identical information as the uniformBucketLevelAccess field. We recommend using the uniformBucketLevelAccess field to enable and disable the feature.
* **publicAccessPrevention**: string: The bucket's Public Access Prevention configuration. Currently, 'inherited' and 'enforced' are supported.
* **uniformBucketLevelAccess**: [AnonymousModel11](#anonymousmodel11): The bucket's uniform bucket-level access configuration.

## AttachedDisk
### Properties
* **architecture**: 'ARCHITECTURE_UNSPECIFIED' | 'ARM64' | 'X86_64' | string: [Output Only] The architecture of the attached disk. Valid values are ARM64 or X86_64.
* **autoDelete**: bool: Specifies whether the disk will be auto-deleted when the instance is deleted (but not when the disk is detached from the instance).
* **boot**: bool: Indicates that this is a boot disk. The virtual machine will use the first partition of the disk for its root filesystem.
* **deviceName**: string: Specifies a unique device name of your choice that is reflected into the /dev/disk/by-id/google-* tree of a Linux operating system running within the instance. This name can be used to reference the device for mounting, resizing, and so on, from within the instance. If not specified, the server chooses a default device name to apply to this disk, in the form persistent-disk-x, where x is a number assigned by Google Compute Engine. This field is only applicable for persistent disks.
* **diskEncryptionKey**: [CustomerEncryptionKey](#customerencryptionkey): Encrypts or decrypts a disk using a customer-supplied encryption key. If you are creating a new disk, this field encrypts the new disk using an encryption key that you provide. If you are attaching an existing disk that is already encrypted, this field decrypts the disk using the customer-supplied encryption key. If you encrypt a disk using a customer-supplied key, you must provide the same key again when you attempt to use this resource at a later time. For example, you must provide the key when you create a snapshot or an image from the disk or when you attach the disk to a virtual machine instance. If you do not provide an encryption key, then the disk will be encrypted using an automatically generated key and you do not need to provide a key to use the disk later. Instance templates do not store customer-supplied encryption keys, so you cannot use your own keys to encrypt disks in a managed instance group.
* **diskSizeGb**: string: The size of the disk in GB.
* **forceAttach**: bool: [Input Only] Whether to force attach the regional disk even if it's currently attached to another instance. If you try to force attach a zonal disk to an instance, you will receive an error.
* **guestOsFeatures**: [GuestOsFeature](#guestosfeature)[]: A list of features to enable on the guest operating system. Applicable only for bootable images. Read Enabling guest operating system features to see a list of available options.
* **index**: int: [Output Only] A zero-based index to this disk, where 0 is reserved for the boot disk. If you have many disks attached to an instance, each disk would have a unique index number.
* **initializeParams**: [AttachedDiskInitializeParams](#attacheddiskinitializeparams): [Input Only] Specifies the parameters for a new disk that will be created alongside the new instance. Use initialization parameters to create boot disks or local SSDs attached to the new instance. This property is mutually exclusive with the source property; you can only define one or the other, but not both.
* **interface**: 'NVME' | 'SCSI' | string: Specifies the disk interface to use for attaching this disk, which is either SCSI or NVME. For most machine types, the default is SCSI. Local SSDs can use either NVME or SCSI. In certain configurations, persistent disks can use NVMe. For more information, see About persistent disks.
* **kind**: string: [Output Only] Type of the resource. Always compute#attachedDisk for attached disks.
* **licenses**: string[]: [Output Only] Any valid publicly visible licenses.
* **mode**: 'READ_ONLY' | 'READ_WRITE' | string: The mode in which to attach this disk, either READ_WRITE or READ_ONLY. If not specified, the default is to attach the disk in READ_WRITE mode.
* **savedState**: 'DISK_SAVED_STATE_UNSPECIFIED' | 'PRESERVED' | string: For LocalSSD disks on VM Instances in STOPPED or SUSPENDED state, this field is set to PRESERVED if the LocalSSD data has been saved to a persistent location by customer request. (see the discard_local_ssd option on Stop/Suspend). Read-only in the api.
* **shieldedInstanceInitialState**: [InitialStateConfig](#initialstateconfig): [Output Only] shielded vm initial state stored on disk
* **source**: string: Specifies a valid partial or full URL to an existing Persistent Disk resource. When creating a new instance, one of initializeParams.sourceImage or initializeParams.sourceSnapshot or disks.source is required except for local SSD. If desired, you can also attach existing non-root persistent disks using this property. This field is only applicable for persistent disks. Note that for InstanceTemplate, specify the disk name for zonal disk, and the URL for regional disk.
* **type**: 'PERSISTENT' | 'SCRATCH' | string: Specifies the type of the disk, either SCRATCH or PERSISTENT. If not specified, the default is PERSISTENT.

## AttachedDiskInitializeParams
### Properties
* **architecture**: 'ARCHITECTURE_UNSPECIFIED' | 'ARM64' | 'X86_64' | string: The architecture of the attached disk. Valid values are arm64 or x86_64.
* **description**: string: An optional description. Provide this property when creating the disk.
* **diskName**: string: Specifies the disk name. If not specified, the default is to use the name of the instance. If a disk with the same name already exists in the given region, the existing disk is attached to the new instance and the new disk is not created.
* **diskSizeGb**: string: Specifies the size of the disk in base-2 GB. The size must be at least 10 GB. If you specify a sourceImage, which is required for boot disks, the default size is the size of the sourceImage. If you do not specify a sourceImage, the default disk size is 500 GB.
* **diskType**: string: Specifies the disk type to use to create the instance. If not specified, the default is pd-standard, specified using the full URL. For example: https://www.googleapis.com/compute/v1/projects/project/zones/zone /diskTypes/pd-standard For a full list of acceptable values, see Persistent disk types. If you specify this field when creating a VM, you can provide either the full or partial URL. For example, the following values are valid: - https://www.googleapis.com/compute/v1/projects/project/zones/zone /diskTypes/diskType - projects/project/zones/zone/diskTypes/diskType - zones/zone/diskTypes/diskType If you specify this field when creating or updating an instance template or all-instances configuration, specify the type of the disk, not the URL. For example: pd-standard.
* **enableConfidentialCompute**: bool: Whether this disk is using confidential compute mode.
* **labels**: [Record](#record): Labels to apply to this disk. These can be later modified by the disks.setLabels method. This field is only applicable for persistent disks.
* **licenses**: string[]: A list of publicly visible licenses. Reserved for Google's use.
* **onUpdateAction**: 'RECREATE_DISK' | 'RECREATE_DISK_IF_SOURCE_CHANGED' | 'USE_EXISTING_DISK' | string: Specifies which action to take on instance update with this disk. Default is to use the existing disk.
* **provisionedIops**: string: Indicates how many IOPS to provision for the disk. This sets the number of I/O operations per second that the disk can handle. Values must be between 10,000 and 120,000. For more details, see the Extreme persistent disk documentation.
* **provisionedThroughput**: string: Indicates how much throughput to provision for the disk. This sets the number of throughput mb per second that the disk can handle. Values must greater than or equal to 1.
* **replicaZones**: string[]: Required for each regional disk associated with the instance. Specify the URLs of the zones where the disk should be replicated to. You must provide exactly two replica zones, and one zone must be the same as the instance zone.
* **resourceManagerTags**: [Record](#record): Resource manager tags to be bound to the disk. Tag keys and values have the same definition as resource manager tags. Keys must be in the format `tagKeys/{tag_key_id}`, and values are in the format `tagValues/456`. The field is ignored (both PUT & PATCH) when empty.
* **resourcePolicies**: string[]: Resource policies applied to this disk for automatic snapshot creations. Specified using the full or partial URL. For instance template, specify only the resource policy name.
* **sourceImage**: string: The source image to create this disk. When creating a new instance, one of initializeParams.sourceImage or initializeParams.sourceSnapshot or disks.source is required except for local SSD. To create a disk with one of the public operating system images, specify the image by its family name. For example, specify family/debian-9 to use the latest Debian 9 image: projects/debian-cloud/global/images/family/debian-9 Alternatively, use a specific version of a public operating system image: projects/debian-cloud/global/images/debian-9-stretch-vYYYYMMDD To create a disk with a custom image that you created, specify the image name in the following format: global/images/my-custom-image You can also specify a custom image by its image family, which returns the latest version of the image in that family. Replace the image name with family/family-name: global/images/family/my-image-family If the source image is deleted later, this field will not be set.
* **sourceImageEncryptionKey**: [CustomerEncryptionKey](#customerencryptionkey): The customer-supplied encryption key of the source image. Required if the source image is protected by a customer-supplied encryption key. InstanceTemplate and InstancePropertiesPatch do not store customer-supplied encryption keys, so you cannot create disks for instances in a managed instance group if the source images are encrypted with your own keys.
* **sourceSnapshot**: string: The source snapshot to create this disk. When creating a new instance, one of initializeParams.sourceSnapshot or initializeParams.sourceImage or disks.source is required except for local SSD. To create a disk with a snapshot that you created, specify the snapshot name in the following format: global/snapshots/my-backup If the source snapshot is deleted later, this field will not be set.
* **sourceSnapshotEncryptionKey**: [CustomerEncryptionKey](#customerencryptionkey): The customer-supplied encryption key of the source snapshot.

## AuthenticatorGroupsConfig
### Properties
* **enabled**: bool: Whether Google Groups for RBAC and IAM are enabled
* **securityGroup**: string: The name of the security group for the cluster

## AutomaticUpdatePolicy
### Properties

## Autopilot
### Properties
* **enabled**: bool: Whether the cluster is an Autopilot cluster

## AutoprovisioningNodePoolDefaults
### Properties
* **bootDiskKmsKey**: string: Boot disk KMS key for NAP created node pools
* **diskSizeGb**: string: Size of the disk attached to each node
* **diskType**: string: Type of the disk attached to each node
* **enableSpotInstances**: bool: Whether the nodes are created as spot VM instances or not
* **imageType**: string: The image type to use for NAP created node pools
* **insecureKubeletReadonlyPortEnabled**: bool: Whether the nodes are preemptible or not
* **management**: [NodeManagement](#nodemanagement): The node management for NAP created node pools
* **minCpuPlatform**: string: Minimum CPU platform for NAP created node pools
* **oauthScopes**: string[]: Scopes that are used by NAP when creating node pools
* **resourceLabels**: [Record](#record): Resource labels for NAP created node pools
* **resourceManagerTags**: [ResourceManagerTags](#resourcemanagertags): Resource manager tags for NAP created node pools
* **serviceAccount**: string: The Google Cloud Platform Service Account to be used by the node VMs
* **shieldedInstanceConfig**: [ShieldedInstanceConfig](#shieldedinstanceconfig): Shielded Instance options for NAP created node pools
* **upgradeSettings**: [UpgradeSettings](#upgradesettings): Upgrade settings for NAP created node pools

## AvailableDatabaseVersion
### Properties
* **supportedEditions**: string[]: List of database editions supported.
* **version**: string: The database engine version.

## BackupConfiguration
### Properties
* **backupRetentionSettings**: [BackupRetentionSettings](#backupretentionsettings): Backup retention settings.
* **enabled**: bool: Whether backup configuration is enabled.
* **kind**: string: This is always sql#backupConfiguration.
* **location**: string: Location of the backup.
* **pointInTimeRecoveryEnabled**: bool: True if Point-in-time recovery is enabled.
* **replicationLogArchivingEnabled**: bool: Reserved for future use.
* **startTime**: string: Start time for the daily backup configuration in UTC timezone.
* **transactionLogRetentionDays**: int: The number of days of transaction logs we retain for point in time restore.

## BackupRetentionSettings
### Properties
* **retainedBackups**: int: Number of backup runs to retain.
* **retentionUnit**: 'COUNT' | 'RETENTION_UNIT_UNSPECIFIED' | string: The unit that 'retainedBackups' represents.

## BestEffortProvisioning
### Properties
* **enabled**: bool: When this is enabled, cluster/node pool creations will ignore non-fatal errors like stockout to best provision as many nodes as possible.
* **minProvisionNodes**: int: Minimum number of nodes to be provisioned.

## BigQueryDatasetProperties
### Properties
* **gcpProjectId**: string: GCP Project Id
* **gcpProjectNumber**: string: GCP Project Number
* **gcpProperties**: [GcpBigQueryDatasetProperties](#gcpbigquerydatasetproperties): GCP Properties
* **gcpRegion**: string: GCP Region
* **gcpSourceSchema**: string: GCP Source Schema
* **gcpTags**: [Record](#record): GCP Tags
* **provisioningState**: 'Accepted' | 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'Provisioning' | 'Updating' | string (ReadOnly): The status of the last operation.
* **publicCloudConnectorsResourceId**: string: Public Cloud Connectors Resource ID
* **publicCloudResourceName**: string: Public Cloud Resource Name
* **resourceName**: string: Fully qualified resource name of the GCP resource

## BigQueryDestination
### Properties
* **datasetId**: string: The BigQuery dataset ID

## BinaryAuthorization
### Properties
* **enabled**: bool: Whether Binary Authorization is enabled for this cluster
* **evaluationMode**: 'DISABLED' | 'EVALUATION_MODE_UNSPECIFIED' | 'PROJECT_SINGLETON_POLICY_ENFORCE' | string: Mode of operation for Binary Authorization policy evaluation

## BlueGreenInfo
### Properties
* **blueInstanceGroupUrls**: string[]: The resource URLs of the managed instance groups associated with blue pool.
* **bluePoolDeletionStartTime**: string: Time to start deleting blue pool to complete blue-green upgrade.
* **greenInstanceGroupUrls**: string[]: The resource URLs of the managed instance groups associated with green pool.
* **greenPoolVersion**: string: The resource name of the green pool.
* **phase**: 'CORDONING_BLUE_POOL' | 'CREATING_GREEN_POOL' | 'DELETING_BLUE_POOL' | 'DRAINING_BLUE_POOL' | 'NODE_POOL_SOAKING' | 'PHASE_UNSPECIFIED' | 'ROLLBACK_STARTED' | 'UPDATE_STARTED' | string: Current blue-green upgrade phase.

## BlueGreenSettings
### Properties
* **nodePoolSoakDuration**: string: Time needed after draining entire blue pool. After this period, blue pool will be cleaned up.
* **standardRolloutPolicy**: [StandardRolloutPolicy](#standardrolloutpolicy): Standard policy for the blue-green upgrade.

## BucketAccessControl
### Properties
* **bucket**: string: The name of the bucket.
* **domain**: string: The domain associated with the entity, if any.
* **email**: string: The email address associated with the entity, if any.
* **entity**: string: The entity holding the permission, in one of the following forms: 
- user-userId 
- user-email 
- group-groupId 
- group-email 
- domain-domain 
- project-team-projectId 
- allUsers 
- allAuthenticatedUsers Examples: 
- The user liz@example.com would be user-liz@example.com. 
- The group example@googlegroups.com would be group-example@googlegroups.com. 
- To refer to all members of the Google Apps for Business domain example.com, the entity would be domain-example.com.
* **entityId**: string: The ID for the entity, if any.
* **etag**: string: HTTP 1.1 Entity tag for the access-control entry.
* **id**: string: The ID of the access-control entry.
* **kind**: string: The kind of item this is. For bucket access control entries, this is always storage#bucketAccessControl.
* **projectTeam**: [AnonymousModel1](#anonymousmodel1): The project team associated with the entity, if any.
* **role**: string: The access permission for the entity.
* **selfLink**: string: The link to this access-control entry.

## BucketProperties
### Properties
* **gcpProjectId**: string: GCP Project Id
* **gcpProjectNumber**: string: GCP Project Number
* **gcpProperties**: [GcpBucketProperties](#gcpbucketproperties): GCP Properties
* **gcpRegion**: string: GCP Region
* **gcpSourceSchema**: string: GCP Source Schema
* **gcpTags**: [Record](#record): GCP Tags
* **provisioningState**: 'Accepted' | 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'Provisioning' | 'Updating' | string (ReadOnly): The status of the last operation.
* **publicCloudConnectorsResourceId**: string: Public Cloud Connectors Resource ID
* **publicCloudResourceName**: string: Public Cloud Resource Name
* **resourceName**: string: Fully qualified resource name of the GCP resource

## BuildConfig
### Properties
* **automaticUpdatePolicy**: [AutomaticUpdatePolicy](#automaticupdatepolicy): AutomaticUpdatePolicy of BuildConfig.
* **build**: string: Output only. The Cloud Build name of the latest successful deployment of the function.
* **dockerRegistry**: 'ARTIFACT_REGISTRY' | 'CONTAINER_REGISTRY' | 'DOCKER_REGISTRY_UNSPECIFIED' | string: Docker Registry to use for this deployment. This configuration is only applicable to 1st Gen functions, 2nd Gen functions can only use Artifact Registry. If `docker_repository` field is specified, this field will be automatically set as `ARTIFACT_REGISTRY`. If unspecified, it currently defaults to `CONTAINER_REGISTRY`. This field may be overridden by the backend for eligible deployments.
* **dockerRepository**: string: Repository in Artifact Registry to which the function docker image will be pushed after it is built by Cloud Build. If specified by user, it is created and managed by user with a customer managed encryption key. Otherwise, GCF will create and use a repository named 'gcf-artifacts' for every deployed region. It must match the pattern `projects/{project}/locations/{location}/repositories/{repository}`. Cross-project repositories are not supported. Cross-location repositories are not supported. Repository format must be 'DOCKER'.
* **entryPoint**: string: The name of the function (as defined in source code) that will be executed. Defaults to the resource name suffix, if not specified. For backward compatibility, if function with given name is not found, then the system will try to use function named "function". For Node.js this is name of a function exported by the module specified in `source_location`.
* **environmentVariables**: [Record](#record): User-provided build-time environment variables for the function
* **onDeployUpdatePolicy**: [OnDeployUpdatePolicy](#ondeployupdatepolicy): OnDeployUpdatePolicy of BuildConfig.
* **runtime**: string: The runtime in which to run the function. Required when deploying a new function, optional when updating an existing function. For a complete list of possible choices, see the [`gcloud` command reference](https://cloud.google.com/sdk/gcloud/reference/functions/deploy#--runtime).
* **serviceAccount**: string: Service account to be used for building the container. The format of this field is `projects/{projectId}/serviceAccounts/{serviceAccountEmail}`.
* **source**: [Source](#source): The location of the function source code.
* **sourceProvenance**: [SourceProvenance](#sourceprovenance): Output only. A permanent fixed identifier for source.
* **sourceToken**: string: An identifier for Firebase function sources. Disclaimer: This field is only supported for Firebase function deployments.
* **workerPool**: string: Name of the Cloud Build Custom Worker Pool that should be used to build the function. The format of this field is `projects/{project}/locations/{region}/workerPools/{workerPool}` where {project} and {region} are the project id and region respectively where the worker pool is defined and {workerPool} is the short name of the worker pool. If the project id is not the same as the function, then the Cloud Functions Service Agent (service-@gcf-admin-robot.iam.gserviceaccount.com) must be granted the role Cloud Build Custom Workers Builder (roles/cloudbuild.customworkers.builder) in the project.

## CidrBlock
### Properties
* **cidrBlock**: string: The CIDR block in IPv4 or IPv6 format
* **displayName**: string: An optional field for users to identify CIDR blocks

## ClientCertificateConfig
### Properties
* **issueClientCertificate**: bool: Issue a client certificate.

## CloudRunConfig
### Properties
* **disabled**: bool: Whether the Cloud Run addon is disabled
* **loadBalancerType**: 'LOAD_BALANCER_TYPE_EXTERNAL' | 'LOAD_BALANCER_TYPE_INTERNAL' | 'LOAD_BALANCER_TYPE_UNSPECIFIED' | string: The load balancer type for Cloud Run

## ClusterAutoscaling
### Properties
* **autoprovisioningLocations**: string[]: The list of Google Compute Engine zones in which the NodePool's nodes can be created by NAP
* **autoprovisioningNodePoolDefaults**: [AutoprovisioningNodePoolDefaults](#autoprovisioningnodepooldefaults): AutoprovisioningNodePoolDefaults contains defaults for a node pool created by NAP
* **autoscalingProfile**: 'BALANCED' | 'OPTIMIZE_UTILIZATION' | 'PROFILE_UNSPECIFIED' | string: Defines the autoscaling behavior
* **defaultComputeClassConfig**: [DefaultComputeClassConfig](#defaultcomputeclassconfig): Default configuration for the Compute Class of the node pool
* **enableNodeAutoprovisioning**: bool: Enables automatic node pool creation and deletion
* **resourceLimits**: [ResourceLimit](#resourcelimit)[]: Contains global constraints regarding minimum and maximum amount of resources in the cluster

## ClusterNetworkPerformanceConfig
### Properties
* **totalEgressBandwidthTier**: 'TIER_1' | 'TIER_UNSPECIFIED' | string: Total egress bandwidth tier for the cluster

## ClusterProperties
### Properties
* **gcpProjectId**: string: GCP Project Id
* **gcpProjectNumber**: string: GCP Project Number
* **gcpProperties**: [GcpContainerClusterProperties](#gcpcontainerclusterproperties): GCP Properties
* **gcpRegion**: string: GCP Region
* **gcpSourceSchema**: string: GCP Source Schema
* **gcpTags**: [Record](#record): GCP Tags
* **provisioningState**: 'Accepted' | 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'Provisioning' | 'Updating' | string (ReadOnly): The status of the last operation.
* **publicCloudConnectorsResourceId**: string: Public Cloud Connectors Resource ID
* **publicCloudResourceName**: string: Public Cloud Resource Name
* **resourceName**: string: Fully qualified resource name of the GCP resource

## ConfidentialInstanceConfig
### Properties
* **enableConfidentialCompute**: bool: Defines whether the instance should have confidential compute enabled.

## ConfidentialNodes
### Properties
* **confidentialInstanceType**: 'CONFIDENTIAL_INSTANCE_TYPE_UNSPECIFIED' | 'SEV' | 'SEV_SNP' | 'TDX' | string: The type of Confidential Compute offering used by the node pool
* **enabled**: bool: Whether Confidential Nodes feature is enabled for this cluster

## ConfigConnectorConfig
### Properties
* **enabled**: bool: Whether the Config Connector addon is enabled

## ConsumptionMeteringConfig
### Properties
* **enabled**: bool: Whether consumption metering is enabled

## CostManagementConfig
### Properties
* **enabled**: bool: Whether the cost management feature is enabled

## CustomerEncryptionKey
### Properties
* **kmsKeyName**: string: The name of the encryption key that is stored in Google Cloud KMS. For example: "kmsKeyName": "projects/kms_project_id/locations/region/keyRings/ key_region/cryptoKeys/key The fully-qualifed key name may be returned for resource GET requests. For example: "kmsKeyName": "projects/kms_project_id/locations/region/keyRings/ key_region/cryptoKeys/key /cryptoKeyVersions/1
* **kmsKeyServiceAccount**: string: The service account being used for the encryption request for the given KMS key. If absent, the Compute Engine default service account is used. For example: "kmsKeyServiceAccount": "name@project_id.iam.gserviceaccount.com/
* **rawKey**: string {sensitive}: Specifies a 256-bit customer-supplied encryption key, encoded in RFC 4648 base64 to either encrypt or decrypt this resource. You can provide either the rawKey or the rsaEncryptedKey. For example: "rawKey": "SGVsbG8gZnJvbSBHb29nbGUgQ2xvdWQgUGxhdGZvcm0="
* **rsaEncryptedKey**: string {sensitive}: Specifies an RFC 4648 base64 encoded, RSA-wrapped 2048-bit customer-supplied encryption key to either encrypt or decrypt this resource. You can provide either the rawKey or the rsaEncryptedKey. For example: "rsaEncryptedKey": "ieCx/NcW06PcT7Ep1X6LUTc/hLvUDYyzSZPPVCVPTVEohpeHASqC8uw5TzyO9U+Fka9JFH z0mBibXUInrC/jEk014kCK/NPjYgEMOyssZ4ZINPKxlUh2zn1bV+MCaTICrdmuSBTWlUUiFoD D6PYznLwh8ZNdaheCeZ8ewEXgFQ8V+sDroLaN3Xs3MDTXQEMMoNUXMCZEIpg9Vtp9x2oe==" The key must meet the following requirements before you can provide it to Compute Engine: 1. The key is wrapped using a RSA public key certificate provided by Google. 2. After being wrapped, the key must be encoded in RFC 4648 base64 encoding. Gets the RSA public key certificate provided by Google at: https://cloud-certs.storage.googleapis.com/google-cloud-csek-ingress.pem
* **sha256**: string {sensitive}: [Output only] The RFC 4648 base64 encoded SHA-256 hash of the customer-supplied encryption key that protects this resource.

## DailyMaintenanceWindow
### Properties
* **duration**: string: Duration of the maintenance window
* **startTime**: string: Time of day the maintenance window starts

## DatabaseEncryption
### Properties
* **currentState**: 'CURRENT_STATE_ALL_OBJECTS_ENCRYPTION_ENABLED' | 'CURRENT_STATE_ALL_OBJECTS_ENCRYPTION_ERROR' | 'CURRENT_STATE_ALL_OBJECTS_ENCRYPTION_PENDING' | 'CURRENT_STATE_DECRYPTED' | 'CURRENT_STATE_DECRYPTION_ERROR' | 'CURRENT_STATE_DECRYPTION_PENDING' | 'CURRENT_STATE_ENCRYPTED' | 'CURRENT_STATE_ENCRYPTION_ERROR' | 'CURRENT_STATE_ENCRYPTION_PENDING' | 'CURRENT_STATE_UNSPECIFIED' | string: Current state of the database encryption
* **decryptionKeys**: string[]: List of decryption keys used for encryption
* **keyName**: string: Name of CloudKMS key to use for the encryption of secrets
* **lastOperationErrors**: [OperationError](#operationerror)[]: Errors that occurred during the last operation
* **state**: 'ALL_OBJECTS_ENCRYPTION_ENABLED' | 'DECRYPTED' | 'ENCRYPTED' | 'UNKNOWN' | string: Encryption state

## DatabaseFlags
### Properties
* **name**: string: The name of the flag.
* **value**: string: The value of the flag.

## DatasetAccess
### Properties
* **condition**: [Expr](#expr): An IAM Condition for this access entry
* **dataset**: [DatasetAccessEntry](#datasetaccessentry): The dataset this entry applies to
* **domain**: string: Domain to grant access to
* **groupByEmail**: string: Group email address to grant access to
* **iamMember**: string: IAM member to grant access to
* **role**: string: Access role granted to the entity
* **routine**: [RoutineReference](#routinereference): The routine this entry applies to
* **specialGroup**: string: Special group to grant access to
* **userByEmail**: string: User email address to grant access to
* **view**: [TableReference](#tablereference): A view defined in a different dataset to grant access to

## DatasetAccessEntry
### Properties
* **dataset**: [DatasetReference](#datasetreference): The dataset this entry applies to
* **targetTypes**: ('ROUTINES' | 'TARGET_TYPE_UNSPECIFIED' | 'VIEWS' | string)[]: Which resources in the dataset this entry applies to. Currently, only views are supported, but additional target types may be added in the future.

## DatasetReference
### Properties
* **datasetId**: string (Required): The ID of the dataset
* **projectId**: string (Required): The ID of the project containing this dataset

## DefaultComputeClassConfig
### Properties
* **computeClass**: 'ARM64' | 'BALANCED' | 'COMPUTE_CLASS_UNSPECIFIED' | 'MEMORY_OPTIMIZED' | 'PERFORMANCE' | string: The compute class to use for NAP created node pools

## DefaultSnatStatus
### Properties
* **disabled**: bool: Whether SNAT is disabled

## DiskEncryptionConfiguration
### Properties
* **kind**: string: This is always sql#diskEncryptionConfiguration.
* **kmsKeyName**: string: KMS key resource name.

## DiskEncryptionStatus
### Properties
* **kind**: string: This is always sql#diskEncryptionStatus.
* **kmsKeyVersionName**: string: KMS key version used to encrypt the Cloud SQL instance.

## DisplayDevice
### Properties
* **enableDisplay**: bool: Defines whether the instance has Display enabled.

## DnsCacheConfig
### Properties
* **enabled**: bool: Whether the DNS Cache addon is enabled

## DnsConfig
### Properties
* **additionalDnsSearchDomains**: string[]: Additional DNS search domains
* **customDnsEndpoint**: string: Custom DNS endpoint for the cluster
* **dnsScope**: 'CLUSTER_SCOPE' | 'DNS_SCOPE_UNSPECIFIED' | 'VPC_SCOPE' | string: DNS scope for the cluster

## DnsNameMapping
### Properties
* **name**: string: The DNS record name.
* **type**: string: The type of DNS record.
* **value**: string: The value of the DNS record.

## Duration
### Properties
* **nanos**: int: Span of time that's a fraction of a second at nanosecond resolution. Durations less than one second are represented with a 0 `seconds` field and a positive `nanos` field. Must be from 0 to 999,999,999 inclusive.
* **seconds**: string: Span of time at a resolution of a second. Must be from 0 to 315,576,000,000 inclusive. Note: these bounds are computed from: 60 sec/min * 60 min/hr * 24 hr/day * 365.25 days/year * 10000 years

## EncryptionConfiguration
### Properties
* **kmsKeyName**: string: Cloud KMS key name used for encryption

## EnterpriseConfig
### Properties
* **enableEnterpriseFeatures**: bool: Whether enterprise features are enabled
* **enterpriseProjectId**: string: The enterprise project ID associated with this cluster
* **enterpriseTier**: 'CLUSTER_TIER_UNSPECIFIED' | 'ENTERPRISE' | 'STANDARD' | string: The enterprise tier level

## EphemeralStorageLocalSsdConfig
### Properties
* **localSsdCount**: int: Number of local SSD disks to use to back ephemeral storage

## EventFilter
### Properties
* **attribute**: string: Required. The name of a CloudEvents attribute.
* **operator**: string: Optional. The operator used for matching the events with the value of the filter. If not specified, only events that have an exact key-value pair specified in the filter are matched. The only allowed value is `match-path-pattern`.
* **value**: string: Required. The value for the attribute.

## EventTrigger
### Properties
* **channel**: string: Optional. The name of the channel associated with the trigger in `projects/{project}/locations/{location}/channels/{channel}` format. You must provide a channel to receive events from Eventarc SaaS partners.
* **eventFilters**: [EventFilter](#eventfilter)[]: Criteria used to filter events.
* **eventType**: string: Required. The type of event to observe. For example: `google.cloud.audit.log.v1.written` or `google.cloud.pubsub.topic.v1.messagePublished`.
* **pubsubTopic**: string: Optional. The name of a Pub/Sub topic in the same project that will be used as the transport topic for the event delivery. Format: `projects/{project}/topics/{topic}`. This is only valid for events of type `google.cloud.pubsub.topic.v1.messagePublished`. The topic provided here will not be deleted at function deletion.
* **retryPolicy**: 'RETRY_POLICY_DO_NOT_RETRY' | 'RETRY_POLICY_RETRY' | 'RETRY_POLICY_UNSPECIFIED' | string: Optional. If unset, then defaults to ignoring failures (i.e. not retrying them).
* **service**: string: Optional. The hostname of the service that 1st Gen function should be observed. If no string is provided, the default service implementing the API will be used. For example, `storage.googleapis.com` is the default for all event types in the `google.storage` namespace. The field is only applicable to 1st Gen functions.
* **serviceAccountEmail**: string: Optional. The email of the trigger's service account. The service account must have permission to invoke Cloud Run services, the permission is `run.routes.invoke`. If empty, defaults to the Compute Engine default service account: `{project_number}-compute@developer.gserviceaccount.com`.
* **trigger**: string: Output only. The resource name of the Eventarc trigger. The format of this field is `projects/{project}/locations/{region}/triggers/{trigger}`.
* **triggerRegion**: string: The region that the trigger will be in. The trigger will only receive events originating in this region. It can be the same region as the function, a different region or multi-region, or the global region. If not provided, defaults to the same region as the function.

## Expr
### Properties
* **description**: string: Optional description of the expression
* **expression**: string: Textual representation of an expression
* **location**: string: Optional location of the expression
* **title**: string: Optional title for the expression

## ExternalCatalogDatasetOptions
### Properties
* **catalog**: string: The catalog name
* **schema**: string: The schema name

## ExternalDatasetReference
### Properties
* **externalSource**: string: External source identifier
* **source**: string: Source of the external dataset

## FastSocket
### Properties
* **enabled**: bool: Whether or not NCCL Fast Socket is enabled

## FileContentBuffer
### Properties
* **content**: string: The raw content in the secure keys file.
* **fileType**: 'BIN' | 'UNDEFINED' | 'X509' | string: The file type of source file.

## Filter
### Properties
* **eventType**: ('EVENT_TYPE_UNSPECIFIED' | 'SECURITY_BULLETIN_EVENT' | 'UPGRADE_AVAILABLE_EVENT' | 'UPGRADE_EVENT' | 'UPGRADE_INFO_EVENT' | string)[]: Event types to include in the filter

## Fleet
### Properties
* **project**: string: The project number for the fleet host project

## FunctionProperties
### Properties
* **gcpProjectId**: string: GCP Project Id
* **gcpProjectNumber**: string: GCP Project Number
* **gcpProperties**: [GcpFunctionProperties](#gcpfunctionproperties): GCP Properties
* **gcpRegion**: string: GCP Region
* **gcpSourceSchema**: string: GCP Source Schema
* **gcpTags**: [Record](#record): GCP Tags
* **provisioningState**: 'Accepted' | 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'Provisioning' | 'Updating' | string (ReadOnly): The status of the last operation.
* **publicCloudConnectorsResourceId**: string: Public Cloud Connectors Resource ID
* **publicCloudResourceName**: string: Public Cloud Resource Name
* **resourceName**: string: Fully qualified resource name of the GCP resource

## GatewayApiConfig
### Properties
* **channel**: 'CHANNEL_DISABLED' | 'CHANNEL_EXPERIMENTAL' | 'CHANNEL_STANDARD' | 'CHANNEL_UNSPECIFIED' | string: The Gateway API release channel to subscribe to

## GcePersistentDiskCsiDriverConfig
### Properties
* **enabled**: bool: Whether the GCE Persistent Disk CSI Driver addon is enabled

## GcfsConfig
### Properties
* **enabled**: bool: Whether to use GCFS or not

## GcpBigQueryDatasetProperties
### Properties
* **access**: [DatasetAccess](#datasetaccess)[]: An array of objects that define dataset access for one or more entities
* **creationTime**: string: The time when this dataset was created
* **datasetReference**: [DatasetReference](#datasetreference) (Required): The reference to the dataset
* **defaultCollation**: string: Default collation for new string fields
* **defaultEncryptionConfiguration**: [EncryptionConfiguration](#encryptionconfiguration): The default encryption configuration for the dataset
* **defaultPartitionExpirationMs**: string: Default partition expiration time in milliseconds
* **defaultRoundingMode**: string: Default rounding mode for decimal fields
* **defaultTableExpirationMs**: string: Default expiration time for tables in milliseconds
* **description**: string: A user-friendly description of the dataset
* **etag**: string: A hash of this resource
* **externalCatalogDatasetOptions**: [ExternalCatalogDatasetOptions](#externalcatalogdatasetoptions): The external catalog dataset options
* **externalDatasetReference**: [ExternalDatasetReference](#externaldatasetreference): The external dataset reference
* **friendlyName**: string: A descriptive name for the dataset
* **id**: string: The fully-qualified, unique ID of the dataset
* **isCaseInsensitive**: bool: Whether this dataset is case insensitive
* **kind**: string: The resource type
* **labels**: [Record](#record): The labels associated with this dataset
* **lastModifiedTime**: string: The time when this dataset was last modified
* **linkedDatasetMetadata**: [LinkedDatasetMetadata](#linkeddatasetmetadata): The linked dataset metadata
* **linkedDatasetSource**: [LinkedDatasetSource](#linkeddatasetsource): The linked dataset source
* **location**: string: The geographic location where the dataset resides
* **maxTimeTravelHours**: string: The maximum time travel hours for this dataset
* **resourceTags**: [Record](#record): The resource tags associated with this dataset
* **satisfiesPzi**: bool: Whether this dataset satisfies Protected Zone Isolated requirements
* **satisfiesPzs**: bool: Whether this dataset satisfies Protected Zone Shared requirements
* **selfLink**: string: A URL that can be used to access this resource again
* **storageBillingModel**: string: The storage billing model for this dataset
* **tags**: [GcpTag](#gcptag)[]: The resource tags associated with this dataset
* **type**: string: The type of the dataset

## GcpBucketProperties
### Properties
* **acl**: [BucketAccessControl](#bucketaccesscontrol)[]: Access controls on the bucket.
* **autoclass**: [AnonymousModel2](#anonymousmodel2): The bucket's Autoclass configuration.
* **billing**: [AnonymousModel3](#anonymousmodel3): The bucket's billing configuration.
* **cors**: [AnonymousModel4](#anonymousmodel4)[]: The bucket's Cross-Origin Resource Sharing (CORS) configuration.
* **customPlacementConfig**: [AnonymousModel5](#anonymousmodel5): The bucket's custom placement configuration for Custom Dual Regions.
* **defaultEventBasedHold**: bool: The default value for event-based hold on newly created objects in this bucket. Event-based hold is a way to retain objects indefinitely until an event occurs, signified by the hold's release. After being released, such objects will be subject to bucket-level retention (if any). One sample use case of this flag is for banks to hold loan documents for at least 3 years after loan is paid in full. Here, bucket-level retention is 3 years and the event is loan being paid in full. In this example, these objects will be held intact for any number of years until the event has occurred (event-based hold on the object is released) and then 3 more years after that. That means retention duration of the objects begins from the moment event-based hold transitioned from true to false. Objects under event-based hold cannot be deleted, overwritten or archived until the hold is removed.
* **defaultObjectAcl**: [ObjectAccessControl](#objectaccesscontrol)[]: Default access controls to apply to new objects when no ACL is provided.
* **encryption**: [AnonymousModel7](#anonymousmodel7): Encryption configuration for a bucket.
* **etag**: string: HTTP 1.1 Entity tag for the bucket.
* **generation**: string: The content generation of this object. Used for object versioning..
* **hierarchicalNamespace**: [AnonymousModel8](#anonymousmodel8): The bucket's hierarchical namespace configuration.
* **iamConfiguration**: [AnonymousModel9](#anonymousmodel9): The bucket's IAM configuration.
* **id**: string: The ID of the bucket. For buckets, the id and name properties are the same.
* **kind**: string: The kind of item this is. For buckets, this is always storage#bucket.
* **labels**: [Record](#record): User-provided labels, in key/value pairs.
* **lifecycle**: [AnonymousModel12](#anonymousmodel12): The bucket's lifecycle configuration. See lifecycle management for more information.
* **location**: string: The location of the bucket. Object data for objects in the bucket resides in physical storage within this region. Defaults to US. See the developer's guide for the authoritative list.
* **locationType**: string: The type of the bucket location.
* **logging**: [AnonymousModel16](#anonymousmodel16): The bucket's logging configuration, which defines the destination bucket and optional name prefix for the current bucket's logs.
* **metageneration**: string: The metadata generation of this bucket.
* **name**: string: The name of the bucket.
* **objectRetention**: [AnonymousModel17](#anonymousmodel17): The bucket's object retention config.
* **owner**: [AnonymousModel18](#anonymousmodel18): The owner of the bucket. This is always the project team's owner group.
* **projectNumber**: string: The project number of the project the bucket belongs to.
* **retentionPolicy**: [AnonymousModel19](#anonymousmodel19): The bucket's retention policy. The retention policy enforces a minimum retention time for all objects contained in the bucket, based on their creation time. Any attempt to overwrite or delete objects younger than the retention period will result in a PERMISSION_DENIED error. An unlocked retention policy can be modified or removed from the bucket via a storage.buckets.update operation. A locked retention policy cannot be removed or shortened in duration for the lifetime of the bucket. Attempting to remove or decrease period of a locked retention policy will result in a PERMISSION_DENIED error.
* **rpo**: string: The Recovery Point Objective (RPO) of this bucket. Set to ASYNC_TURBO to turn on Turbo Replication on a bucket.
* **satisfiesPZS**: bool: Reserved for future use.
* **selfLink**: string: The URI of this bucket.
* **softDeletePolicy**: [AnonymousModel20](#anonymousmodel20): The bucket's soft delete policy, which defines the period of time that soft-deleted objects will be retained, and cannot be permanently deleted.
* **storageClass**: string: The bucket's default storage class, used whenever no storageClass is specified for a newly-created object. This defines how objects in the bucket are stored and determines the SLA and the cost of storage. Values include MULTI_REGIONAL, REGIONAL, STANDARD, NEARLINE, COLDLINE, ARCHIVE, and DURABLE_REDUCED_AVAILABILITY. If this value is not specified when the bucket is created, it will default to STANDARD. For more information, see storage classes.
* **timeCreated**: string: The creation time of the bucket in RFC 3339 format.
* **updated**: string: The modification time of the bucket in RFC 3339 format.
* **versioning**: [AnonymousModel21](#anonymousmodel21): The bucket's versioning configuration.
* **website**: [AnonymousModel22](#anonymousmodel22): The bucket's website configuration, controlling how the service behaves when accessing bucket contents as a web site. See the Static Website Examples for more information.

## GcpComputeInstanceProperties
### Properties
* **advancedMachineFeatures**: [AdvancedMachineFeatures](#advancedmachinefeatures): Controls for advanced machine-related behavior features.
* **canIpForward**: bool: Allows this instance to send and receive packets with non-matching destination or source IPs. This is required if you plan to use this instance to forward routes. For more information, see Enabling IP Forwarding .
* **confidentialInstanceConfig**: [ConfidentialInstanceConfig](#confidentialinstanceconfig): Confidential Instance Config.
* **cpuPlatform**: string: [Output Only] The CPU platform used by this instance.
* **creationTimestamp**: string: [Output Only] Creation timestamp in RFC3339 text format.
* **deletionProtection**: bool: Whether the resource should be protected against deletion.
* **description**: string: An optional description of this resource. Provide this property when you create the resource.
* **disks**: [AttachedDisk](#attacheddisk)[]: Array of disks associated with this instance. Persistent disks must be created before you can assign them.
* **displayDevice**: [DisplayDevice](#displaydevice): Enables display device for the instance.
* **fingerprint**: string: Specifies a fingerprint for this resource, which is essentially a hash of the instance's contents and used for optimistic locking. The fingerprint is initially generated by Compute Engine and changes after every request to modify or update the instance. You must always provide an up-to-date fingerprint hash in order to update the instance. To see the latest fingerprint, make get() request to the instance.
* **guestAccelerators**: [AcceleratorConfig](#acceleratorconfig)[]: A list of the type and count of accelerator cards attached to the instance.
* **hostname**: string: Specifies the hostname of the instance. The specified hostname must be RFC1035 compliant. If hostname is not specified, the default hostname is [INSTANCE_NAME].c.[PROJECT_ID].internal when using the global DNS, and [INSTANCE_NAME].[ZONE].c.[PROJECT_ID].internal when using zonal DNS.
* **id**: string: [Output Only] The unique identifier for the resource. This identifier is defined by the server.
* **instanceEncryptionKey**: [CustomerEncryptionKey](#customerencryptionkey): Encrypts suspended data for an instance with a customer-managed encryption key. If you are creating a new instance, this field will encrypt the local SSD and in-memory contents of the instance during the suspend operation. If you do not provide an encryption key when creating the instance, then the local SSD and in-memory contents will be encrypted using an automatically generated key during the suspend operation.
* **keyRevocationActionType**: 'KEY_REVOCATION_ACTION_TYPE_UNSPECIFIED' | 'NONE' | 'STOP' | string: KeyRevocationActionType of the instance. Supported options are "STOP" and "NONE". The default value is "NONE" if it is not specified.
* **kind**: string: [Output Only] Type of the resource. Always compute#instance for instances.
* **labelFingerprint**: string: A fingerprint for this request, which is essentially a hash of the label's contents and used for optimistic locking. The fingerprint is initially generated by Compute Engine and changes after every request to modify or update labels. You must always provide an up-to-date fingerprint hash in order to update or change labels. To see the latest fingerprint, make get() request to the instance.
* **labels**: [Record](#record): Labels to apply to this instance. These can be later modified by the setLabels method.
* **lastStartTimestamp**: string: [Output Only] Last start timestamp in RFC3339 text format.
* **lastStopTimestamp**: string: [Output Only] Last stop timestamp in RFC3339 text format.
* **lastSuspendedTimestamp**: string: [Output Only] Last suspended timestamp in RFC3339 text format.
* **machineType**: string: Full or partial URL of the machine type resource to use for this instance, in the format: zones/zone/machineTypes/machine-type. This is provided by the client when the instance is created. For example, the following is a valid partial url to a predefined machine type: zones/us-central1-f/machineTypes/n1-standard-1 To create a custom machine type, provide a URL to a machine type in the following format, where CPUS is 1 or an even number up to 32 (2, 4, 6, ... 24, etc), and MEMORY is the total memory for this instance. Memory must be a multiple of 256 MB and must be supplied in MB (e.g. 5 GB of memory is 5120 MB): zones/zone/machineTypes/custom-CPUS-MEMORY For example: zones/us-central1-f/machineTypes/custom-4-5120 For a full list of restrictions, read the Specifications for custom machine types.
* **metadata**: [Metadata](#metadata): The metadata key/value pairs assigned to this instance. This includes custom metadata and predefined keys.
* **minCpuPlatform**: string: Specifies a minimum CPU platform for the VM instance. Applicable values are the friendly names of CPU platforms, such as minCpuPlatform: "Intel Haswell" or minCpuPlatform: "Intel Sandy Bridge".
* **name**: string {pattern: "[a-z](?:[-a-z0-9]{0,61}[a-z0-9])?"}: The name of the resource, provided by the client when initially creating the resource. The resource name must be 1-63 characters long, and comply with RFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash.
* **networkInterfaces**: [NetworkInterface](#networkinterface)[]: An array of network configurations for this instance. These specify how interfaces are configured to interact with other network services, such as connecting to the internet. Multiple interfaces are supported per instance.
* **networkPerformanceConfig**: [NetworkPerformanceConfig](#networkperformanceconfig): The network performance configuration for the instance.
* **params**: [InstanceParams](#instanceparams): Input only. [Input Only] Additional params passed with the request, but not persisted as part of resource payload.
* **privateIpv6GoogleAccess**: 'ENABLE_BIDIRECTIONAL_ACCESS_TO_GOOGLE' | 'ENABLE_OUTBOUND_VM_ACCESS_TO_GOOGLE' | 'INHERIT_FROM_SUBNETWORK' | string: The private IPv6 google access type for the VM. If not specified, use INHERIT_FROM_SUBNETWORK as default.
* **reservationAffinity**: [ReservationAffinity](#reservationaffinity): Specifies the reservations that this instance can consume from.
* **resourcePolicies**: string[]: Resource policies applied to this instance.
* **resourceStatus**: [ResourceStatus](#resourcestatus): [Output Only] Specifies values set for instance attributes as compared to the values requested by user in the corresponding input only field.
* **satisfiesPzi**: bool: [Output Only] Reserved for future use.
* **satisfiesPzs**: bool: [Output Only] Reserved for future use.
* **scheduling**: [Scheduling](#scheduling): Sets the scheduling options for this instance.
* **selfLink**: string: [Output Only] Server-defined URL for this resource.
* **serviceAccounts**: [ServiceAccount](#serviceaccount)[]: A list of service accounts, with their specified scopes, authorized for this instance. Only one service account per VM instance is supported. Service accounts generate access tokens that can be accessed through the metadata server and used to authenticate applications on the instance. See Service Accounts for more information.
* **shieldedInstanceConfig**: [ShieldedInstanceConfig](#shieldedinstanceconfig): Shielded Instance Config.
* **shieldedInstanceIntegrityPolicy**: [ShieldedInstanceIntegrityPolicy](#shieldedinstanceintegritypolicy): ShieldedInstance Integrity Policy.
* **sourceMachineImage**: string: Source machine image
* **sourceMachineImageEncryptionKey**: [CustomerEncryptionKey](#customerencryptionkey): Source machine image encryption key when creating an instance from a machine image.
* **startRestricted**: bool: [Output Only] Whether a VM has been restricted for start because Compute Engine has detected suspicious activity.
* **status**: 'DEPROVISIONING' | 'PENDING' | 'PENDING_STOP' | 'PROVISIONING' | 'REPAIRING' | 'RUNNING' | 'STAGING' | 'STOPPED' | 'STOPPING' | 'SUSPENDED' | 'SUSPENDING' | 'TERMINATED' | string: [Output Only] The status of the instance. One of the following values: PROVISIONING, STAGING, RUNNING, STOPPING, SUSPENDING, SUSPENDED, REPAIRING, and TERMINATED. For more information about the status of the instance, see Instance life cycle.
* **statusMessage**: string: [Output Only] An optional, human-readable explanation of the status.
* **tags**: [Tags](#tags): Tags to apply to this instance. Tags are used to identify valid sources or targets for network firewalls and are specified by the client during instance creation. The tags can be later modified by the setTags method. Each tag within the list must comply with RFC1035. Multiple tags can be specified via the 'tags.items' field.
* **zone**: string: [Output Only] URL of the zone where the instance resides. You must specify this field as part of the HTTP request URL. It is not settable as a field in the request body.

## GcpContainerClusterProperties
### Properties
* **addonsConfig**: [AddonsConfig](#addonsconfig): Configurations for the various addons available to run in the cluster.
* **authenticatorGroupsConfig**: [AuthenticatorGroupsConfig](#authenticatorgroupsconfig): Configuration controlling RBAC group membership information.
* **autopilot**: [Autopilot](#autopilot): Autopilot configuration for the cluster.
* **autoscaling**: [ClusterAutoscaling](#clusterautoscaling): Cluster-level autoscaling configuration.
* **binaryAuthorization**: [BinaryAuthorization](#binaryauthorization): Configuration for Binary Authorization.
* **clusterIpv4Cidr**: string: The IP address range of the container pods in this cluster, in [CIDR](http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `10.96.0.0/14`). Leave blank to have one automatically chosen or specify a `/14` block in `10.0.0.0/8`.
* **conditions**: [StatusCondition](#statuscondition)[]: Which conditions caused the current cluster state.
* **confidentialNodes**: [ConfidentialNodes](#confidentialnodes): Configuration of Confidential Nodes. All the nodes in the cluster will be Confidential VM once enabled.
* **costManagementConfig**: [CostManagementConfig](#costmanagementconfig): Configuration for the fine-grained cost management feature.
* **createTime**: string: [Output only] The time the cluster was created, in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.
* **currentMasterVersion**: string: [Output only] The current software version of the master endpoint.
* **currentNodeCount**: int: [Output only] The number of nodes currently in the cluster. Deprecated. Call Kubernetes API directly to retrieve node information.
* **currentNodeVersion**: string: [Output only] Deprecated, use [NodePools.version](https://cloud.google.com/kubernetes-engine/docs/reference/rest/v1/projects.locations.clusters.nodePools) instead. The current version of the node software components. If they are currently at multiple versions because they're in the process of being upgraded, this reflects the minimum version of all nodes.
* **databaseEncryption**: [DatabaseEncryption](#databaseencryption): Configuration of etcd encryption.
* **defaultMaxPodsConstraint**: [MaxPodsConstraint](#maxpodsconstraint): The default constraint on the maximum number of pods that can be run simultaneously on a node in the node pool of this cluster. Only honored if cluster created with IP Alias support.
* **description**: string: An optional description of this cluster.
* **enableK8sBetaApis**: [K8sBetaApiConfig](#k8sbetaapiconfig): Beta APIs Config
* **enableKubernetesAlpha**: bool: Kubernetes alpha features are enabled on this cluster. This includes alpha API groups (e.g. v1alpha1) and features that may not be production ready in the kubernetes version of the master and nodes. The cluster has no SLA for uptime and master/node upgrades are disabled. Alpha enabled clusters are automatically deleted thirty days after creation.
* **enableTpu**: bool: Enable the ability to use Cloud TPUs in this cluster.
* **endpoint**: string: [Output only] The IP address of this cluster's master endpoint. The endpoint can be accessed from the internet at `https://username:password@endpoint/`. See the `masterAuth` property of this resource for username and password information.
* **enterpriseConfig**: [EnterpriseConfig](#enterpriseconfig): GKE Enterprise Configuration.
* **etag**: string: This checksum is computed by the server based on the value of cluster fields, and may be sent on update requests to ensure the client has an up-to-date value before proceeding.
* **expireTime**: string: [Output only] The time the cluster will be automatically deleted in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.
* **fleet**: [Fleet](#fleet): Fleet information for the cluster.
* **id**: string: Output only. Unique id for the cluster.
* **identityServiceConfig**: [IdentityServiceConfig](#identityserviceconfig): Configuration for Identity Service component.
* **initialClusterVersion**: string: The initial Kubernetes version for this cluster. Valid versions are those found in validMasterVersions returned by getServerConfig. The version can be upgraded over time; such upgrades are reflected in currentMasterVersion and currentNodeVersion. Users may specify either explicit versions offered by Kubernetes Engine or version aliases, which have the following behavior: - "latest": picks the highest valid Kubernetes version - "1.X": picks the highest valid patch+gke.N patch in the 1.X version - "1.X.Y": picks the highest valid gke.N patch in the 1.X.Y version - "1.X.Y-gke.N": picks an explicit Kubernetes version - "","-": picks the default Kubernetes version
* **initialNodeCount**: int: The number of nodes to create in this cluster. You must ensure that your Compute Engine [resource quota](https://cloud.google.com/compute/quotas) is sufficient for this number of instances. You must also have available firewall and routes quota. For requests, this field should only be used in lieu of a "node_pool" object, since this configuration (along with the "node_config") will be used to create a "NodePool" object with an auto-generated name. Do not use this and a node_pool at the same time. This field is deprecated, use node_pool.initial_node_count instead.
* **instanceGroupUrls**: string[]: Deprecated. Use node_pools.instance_group_urls.
* **ipAllocationPolicy**: [IpAllocationPolicy](#ipallocationpolicy): Configuration for cluster IP allocation.
* **labelFingerprint**: string: The fingerprint of the set of labels for this cluster.
* **legacyAbac**: [LegacyAbac](#legacyabac): Configuration for the legacy ABAC authorization mode.
* **location**: string: [Output only] The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/regions-zones/regions-zones#available) or [region](https://cloud.google.com/compute/docs/regions-zones/regions-zones#available) in which the cluster resides.
* **locations**: string[]: The list of Google Compute Engine [zones](https://cloud.google.com/compute/docs/zones#available) in which the cluster's nodes should be located. This field provides a default value if [NodePool.Locations](https://cloud.google.com/kubernetes-engine/docs/reference/rest/v1/projects.locations.clusters.nodePools#NodePool.FIELDS.locations) are not specified during node pool creation. Warning: changing cluster locations will update the [NodePool.Locations](https://cloud.google.com/kubernetes-engine/docs/reference/rest/v1/projects.locations.clusters.nodePools#NodePool.FIELDS.locations) of all node pools and will result in nodes being added and/or removed.
* **loggingConfig**: [LoggingConfig](#loggingconfig): Logging configuration for the cluster.
* **loggingService**: string: The logging service the cluster should use to write logs. Currently available options: * `logging.googleapis.com/kubernetes` - The Cloud Logging service with a Kubernetes-native resource model * `logging.googleapis.com` - The legacy Cloud Logging service (no longer available as of GKE 1.15). * `none` - no logs will be exported from the cluster. If left as an empty string,`logging.googleapis.com/kubernetes` will be used for GKE 1.14+ or `logging.googleapis.com` for earlier versions.
* **maintenancePolicy**: [MaintenancePolicy](#maintenancepolicy): Configure the maintenance policy for this cluster.
* **masterAuth**: [MasterAuth](#masterauth): The authentication information for accessing the master endpoint. If unspecified, the defaults are used: For clusters before v1.12, if master_auth is unspecified, `username` will be set to "admin", a random password will be generated, and a client certificate will be issued.
* **masterAuthorizedNetworksConfig**: [MasterAuthorizedNetworksConfig](#masterauthorizednetworksconfig): The configuration options for master authorized networks feature.
* **meshCertificates**: [MeshCertificates](#meshcertificates): Configuration for issuance of mTLS keys and certificates to Kubernetes pods.
* **monitoringConfig**: [MonitoringConfig](#monitoringconfig): Monitoring configuration for the cluster.
* **monitoringService**: string: The monitoring service the cluster should use to write metrics. Currently available options: * "monitoring.googleapis.com/kubernetes" - The Cloud Monitoring service with a Kubernetes-native resource model * `monitoring.googleapis.com` - The legacy Cloud Monitoring service (no longer available as of GKE 1.15). * `none` - No metrics will be exported from the cluster. If left as an empty string,`monitoring.googleapis.com/kubernetes` will be used for GKE 1.14+ or `monitoring.googleapis.com` for earlier versions.
* **name**: string: The name of this cluster. The name must be unique within this project and location (e.g. zone or region), and can be up to 40 characters with the following restrictions: * Lowercase letters, numbers, and hyphens only. * Must start with a letter. * Must end with a number or a letter.
* **network**: string: The name of the Google Compute Engine [network](https://cloud.google.com/compute/docs/networks-and-firewalls#networks) to which the cluster is connected. If left unspecified, the `default` network will be used.
* **networkConfig**: [NetworkConfig](#networkconfig): Configuration for cluster networking.
* **networkPolicy**: [NetworkPolicy](#networkpolicy): Configuration options for the NetworkPolicy feature.
* **nodeConfig**: [NodeConfig](#nodeconfig): Parameters used in creating the cluster's nodes. For requests, this field should only be used in lieu of a "node_pool" object, since this configuration (along with the "initial_node_count") will be used to create a "NodePool" object with an auto-generated name. Do not use this and a node_pool at the same time. For responses, this field will be populated with the node configuration of the first node pool. (For configuration of each node pool, see `node_pool.config`) If unspecified, the defaults are used. This field is deprecated, use node_pool.config instead.
* **nodeIpv4CidrSize**: int: [Output only] The size of the address space on each node for hosting containers. This is provisioned from within the `container_ipv4_cidr` range. This field will only be set when cluster is in route-based network mode.
* **nodePoolAutoConfig**: [NodePoolAutoConfig](#nodepoolautoconfig): Node pool configs that apply to all auto-provisioned node pools in autopilot clusters and node auto-provisioning enabled clusters.
* **nodePoolDefaults**: [NodePoolDefaults](#nodepooldefaults): Default NodePool settings for the entire cluster. These settings are overridden if specified on the specific NodePool object.
* **nodePools**: [NodePool](#nodepool)[]: The node pools associated with this cluster. This field should not be set if "node_config" or "initial_node_count" are specified.
* **notificationConfig**: [NotificationConfig](#notificationconfig): Notification configuration of the cluster.
* **parentProductConfig**: [ParentProductConfig](#parentproductconfig): The configuration of the parent product of the cluster. This field is used by Google internal products that are built on top of the GKE cluster and take the ownership of the cluster.
* **privateClusterConfig**: [PrivateClusterConfig](#privateclusterconfig): Configuration for private cluster.
* **releaseChannel**: [ReleaseChannel](#releasechannel): Release channel configuration. If left unspecified on cluster creation and a version is specified, the cluster is enrolled in the most mature release channel where the version is available (first checking STABLE, then REGULAR, and finally RAPID). Otherwise, if no release channel configuration and no version is specified, the cluster is enrolled in the REGULAR channel with its default version.
* **resourceLabels**: [Record](#record): The resource labels for the cluster to use to annotate any related Google Compute Engine resources.
* **resourceUsageExportConfig**: [ResourceUsageExportConfig](#resourceusageexportconfig): Configuration for exporting resource usages. Resource usage export is disabled when this config is unspecified.
* **securityPostureConfig**: [SecurityPostureConfig](#securitypostureconfig): Enable/Disable Security Posture API features for the cluster.
* **selfLink**: string: [Output only] Server-defined URL for the resource.
* **servicesIpv4Cidr**: string: [Output only] The IP address range of the Kubernetes services in this cluster, in [CIDR](http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `1.2.3.4/29`). Service addresses are typically put in the last `/16` from the container CIDR.
* **shieldedNodes**: [ShieldedNodes](#shieldednodes): Shielded Nodes configuration.
* **status**: 'DEGRADED' | 'ERROR' | 'PROVISIONING' | 'RECONCILING' | 'RUNNING' | 'STATUS_UNSPECIFIED' | 'STOPPING' | string: [Output only] The current status of this cluster.
* **statusMessage**: string: [Output only] Deprecated. Use conditions instead. Additional information about the current status of this cluster, if available.
* **subnetwork**: string: The name of the Google Compute Engine [subnetwork](https://cloud.google.com/compute/docs/subnetworks) to which the cluster is connected.
* **tpuIpv4CidrBlock**: string: [Output only] The IP address range of the Cloud TPUs in this cluster, in [CIDR](http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `1.2.3.4/29`).
* **verticalPodAutoscaling**: [VerticalPodAutoscaling](#verticalpodautoscaling): Cluster-level Vertical Pod Autoscaling configuration.
* **workloadIdentityConfig**: [WorkloadIdentityConfig](#workloadidentityconfig): Configuration for the use of Kubernetes Service Accounts in GCP IAM policies.
* **zone**: string: [Output only] The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field is deprecated, use location instead.

## GcpFilestoreCsiDriverConfig
### Properties
* **enabled**: bool: Whether the GCP Filestore CSI Driver addon is enabled

## GcpFunctionProperties
### Properties
* **buildConfig**: [BuildConfig](#buildconfig): Describes the Build step of the function that builds a container from the given source.
* **createTime**: string: Output only. The create timestamp of a Cloud Function. This is only applicable to 2nd Gen functions.
* **description**: string: User-provided description of a function.
* **environment**: 'ENVIRONMENT_UNSPECIFIED' | 'GEN_1' | 'GEN_2' | string: Describe whether the function is 1st Gen or 2nd Gen.
* **eventTrigger**: [EventTrigger](#eventtrigger): An Eventarc trigger managed by Google Cloud Functions that fires events in response to a condition in another service.
* **kmsKeyName**: string: Resource name of a KMS crypto key (managed by the user) used to encrypt/decrypt function resources. It must match the pattern `projects/{project}/locations/{location}/keyRings/{key_ring}/cryptoKeys/{crypto_key}`.
* **labels**: [Record](#record): Labels associated with this Cloud Function.
* **name**: string: A user-defined name of the function. Function names must be unique globally and match pattern `projects/*/locations/*/functions/*`
* **satisfiesPzi**: bool: Output only. Reserved for future use.
* **satisfiesPzs**: bool: Output only. Reserved for future use.
* **serviceConfig**: [ServiceConfig](#serviceconfig): Describes the Service being deployed. Currently deploys services to Cloud Run (fully managed).
* **state**: 'ACTIVE' | 'DELETING' | 'DEPLOYING' | 'DETACHING' | 'DETACH_FAILED' | 'FAILED' | 'STATE_UNSPECIFIED' | 'UNKNOWN' | string: Output only. State of the function.
* **stateMessages**: [GoogleCloudFunctionsV2StateMessage](#googlecloudfunctionsv2statemessage)[]: Output only. State Messages for this Cloud Function.
* **updateTime**: string: Output only. The last update timestamp of a Cloud Function.
* **url**: string: Output only. The deployed url for the function.

## GcpSqlAdminInstanceProperties
### Properties
* **availableMaintenanceVersions**: string[]: List of maintenance versions available for this instance.
* **backendType**: string: FIRST_GEN: First Generation instance. V1 is a legacy version and should not be used for new instances.
* **connectionName**: string: Connection name of the Cloud SQL instance used in connection strings.
* **createTime**: string: The time when the instance was created in RFC 3339 format.
* **currentDiskSize**: string: The current disk size of the instance in bytes.
* **databaseInstalledVersion**: string: The database engine version currently installed on the instance.
* **databaseVersion**: string: The database engine type and version.
* **diskEncryptionConfiguration**: [DiskEncryptionConfiguration](#diskencryptionconfiguration): Disk encryption configuration specific to an instance.
* **diskEncryptionStatus**: [DiskEncryptionStatus](#diskencryptionstatus): Disk encryption status specific to an instance.
* **dnsName**: string: DNS name of the instance.
* **dnsNames**: [DnsNameMapping](#dnsnamemapping)[]: List of DNS mappings configured for the instance.
* **etag**: string: This field is deprecated and will be removed from a future version of the API.
* **failoverReplica**: [AnonymousModel1](#anonymousmodel1): The name and status of the failover replica.
* **gceZone**: string: The Compute Engine zone that the instance is serving from.
* **geminiConfig**: [GeminiInstanceConfig](#geminiinstanceconfig): Gemini instance configuration.
* **instanceType**: string: The instance type.
* **ipAddresses**: [IpMapping](#ipmapping)[]: The assigned IP addresses for the instance.
* **ipv6Address**: string: The IPv6 address assigned to the instance.
* **kind**: string: This is always sql#instance.
* **maintenanceVersion**: string: The current software version on the instance.
* **masterInstanceName**: string: The name of the instance which will act as primary in the replication setup.
* **maxDiskSize**: string: The maximum disk size in bytes.
* **name**: string: Name of the Cloud SQL instance.
* **nodeCount**: int: Number of nodes in the instance.
* **nodes**: [PoolNodeConfig](#poolnodeconfig)[]: List of nodes in the instance.
* **onPremisesConfiguration**: [OnPremisesConfiguration](#onpremisesconfiguration): The on-premises instance configuration.
* **outOfDiskReport**: [SqlOutOfDiskReport](#sqloutofdiskreport): Report for out of disk conditions.
* **primaryDnsName**: string: Primary DNS name of the instance.
* **project**: string: The project ID of the project containing the Cloud SQL instance.
* **pscServiceAttachmentLink**: string: PSC service attachment link.
* **region**: string: The geographical region.
* **replicaConfiguration**: [ReplicaConfiguration](#replicaconfiguration): The replica configuration.
* **replicaNames**: string[]: The replicas of the instance.
* **replicationCluster**: [ReplicationCluster](#replicationcluster): Replication cluster configuration.
* **rootPassword**: string {sensitive}: Initial root password.
* **satisfiesPzs**: bool: The status indicating if instance satisfies physical zone separation.
* **scheduledMaintenance**: [SqlScheduledMaintenance](#sqlscheduledmaintenance): The scheduled maintenance for the instance.
* **secondaryGceZone**: string: The Compute Engine zone that the failover instance is currently serving from.
* **selfLink**: string: The URI of this resource.
* **serverCaCert**: [SslCert](#sslcert): The server CA certificate used to connect to the instance via SSL.
* **serviceAccountEmailAddress**: string: The service account email address assigned to the instance.
* **settings**: [Settings](#settings): The settings for the instance.
* **sqlNetworkArchitecture**: string: The network architecture of the instance.
* **state**: string: The current serving state of the Cloud SQL instance.
* **suspensionReason**: string[]: If the instance state is SUSPENDED, the reason for the suspension.
* **switchTransactionLogsToCloudStorageEnabled**: bool: Whether transaction logs switch to cloud storage is enabled.
* **upgradableDatabaseVersions**: [AvailableDatabaseVersion](#availabledatabaseversion)[]: List of database versions to which this instance could be upgraded.
* **writeEndpoint**: string: Write endpoint for the instance.

## GcpTag
### Properties
* **key**: string: Tag key in format tag_key_id/tag_key_name
* **value**: string: Tag value short name

## GcsFuseCsiDriverConfig
### Properties
* **enabled**: bool: Whether the GCS Fuse CSI Driver addon is enabled

## GeminiInstanceConfig
### Properties
* **configVersion**: string: Version of the configuration.
* **tier**: string: The tier of the Gemini instance.

## GkeBackupAgentConfig
### Properties
* **enabled**: bool: Whether the GKE Backup Agent addon is enabled

## GoogleCloudFunctionsV2StateMessage
### Properties
* **message**: string: The message.
* **severity**: 'ERROR' | 'INFO' | 'SEVERITY_UNSPECIFIED' | 'WARNING' | string: Severity of the state message.
* **type**: string: One-word CamelCase type of the state message.

## GpuDriverInstallationConfig
### Properties
* **gpuDriverVersion**: 'DEFAULT' | 'GPU_DRIVER_VERSION_UNSPECIFIED' | 'INSTALLATION_DISABLED' | 'LATEST' | string: Mode for how the GPU driver is installed

## GpuSharingConfig
### Properties
* **gpuSharingStrategy**: 'GPU_SHARING_STRATEGY_UNSPECIFIED' | 'MPS' | 'TIME_SHARING' | string: The type of GPU sharing strategy to enable on the GPU node
* **maxSharedClientsPerGpu**: string: The max number of containers that can share a physical GPU

## GuestOsFeature
### Properties
* **type**: 'BARE_METAL_LINUX_COMPATIBLE' | 'BMSAI_CAPABLE' | 'CCA_CAPABLE' | 'FEATURE_TYPE_UNSPECIFIED' | 'GVNIC' | 'IDPF' | 'MULTI_IP_SUBNET' | 'SECURE_BOOT' | 'SEV_CAPABLE' | 'SEV_LIVE_MIGRATABLE' | 'SEV_LIVE_MIGRATABLE_V2' | 'SEV_SNP_CAPABLE' | 'SNP_SVSM_CAPABLE' | 'SUSPEND_SAFE_FPR' | 'TDX_CAPABLE' | 'UEFI_COMPATIBLE' | 'VIRTIO_SCSI_MULTIQUEUE' | 'WINDOWS' | string: The ID of a supported feature. To add multiple values, use commas to separate values. Set to one or more of the following values: - VIRTIO_SCSI_MULTIQUEUE - WINDOWS - MULTI_IP_SUBNET - UEFI_COMPATIBLE - GVNIC - SEV_CAPABLE - SUSPEND_RESUME_COMPATIBLE - SEV_LIVE_MIGRATABLE - SEV_SNP_CAPABLE - TDX_CAPABLE - IDPF For more information, see Enabling guest operating system features.

## HighScaleCheckpointingConfig
### Properties
* **enabled**: bool: Whether the High Scale Checkpointing addon is enabled

## HorizontalPodAutoscaling
### Properties
* **disabled**: bool: Whether the Horizontal Pod Autoscaling addon is disabled

## HttpLoadBalancing
### Properties
* **disabled**: bool: Whether the HTTP Load Balancing addon is disabled

## IdentityServiceConfig
### Properties
* **enabled**: bool: Whether Identity Service is enabled for this cluster

## InitialStateConfig
### Properties
* **dbs**: [FileContentBuffer](#filecontentbuffer)[]: The Key Database (db).
* **dbxs**: [FileContentBuffer](#filecontentbuffer)[]: The forbidden key database (dbx).
* **keks**: [FileContentBuffer](#filecontentbuffer)[]: The Key Exchange Key (KEK).
* **pk**: [FileContentBuffer](#filecontentbuffer): The Platform Key (PK).

## InstanceParams
### Properties
* **resourceManagerTags**: [Record](#record): Resource manager tags to be bound to the instance. Tag keys and values have the same definition as resource manager tags. Keys must be in the format `tagKeys/{tag_key_id}`, and values are in the format `tagValues/456`. The field is ignored (both PUT & PATCH) when empty.

## InstanceProperties
### Properties
* **gcpProjectId**: string: GCP Project Id
* **gcpProjectNumber**: string: GCP Project Number
* **gcpProperties**: [GcpComputeInstanceProperties](#gcpcomputeinstanceproperties): GCP Properties
* **gcpRegion**: string: GCP Region
* **gcpSourceSchema**: string: GCP Source Schema
* **gcpTags**: [Record](#record): GCP Tags
* **provisioningState**: 'Accepted' | 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'Provisioning' | 'Updating' | string (ReadOnly): The status of the last operation.
* **publicCloudConnectorsResourceId**: string: Public Cloud Connectors Resource ID
* **publicCloudResourceName**: string: Public Cloud Resource Name
* **resourceName**: string: Fully qualified resource name of the GCP resource

## IpAllocationPolicy
### Properties
* **additionalPodRangesConfig**: [AdditionalPodRangesConfig](#additionalpodrangesconfig): Output only. [Output only] The additional pod ranges that are added to the cluster. These pod ranges can be used by new node pools to allocate pod IPs automatically. Once the range is removed it will not show up in IPAllocationPolicy.
* **clusterIpv4Cidr**: string: This field is deprecated, use cluster_ipv4_cidr_block.
* **clusterIpv4CidrBlock**: string: The IP address range for the cluster pod IPs. If this field is set, then `cluster.cluster_ipv4_cidr` must be left blank. This field is only applicable when `use_ip_aliases` is true. Set to blank to have a range chosen with the default size. Set to /netmask (e.g. `/14`) to have a range chosen with a specific netmask. Set to a [CIDR](http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `10.96.0.0/14`) from the RFC-1918 private networks (e.g. `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) to pick a specific range to use.
* **clusterSecondaryRangeName**: string: The name of the secondary range to be used for the cluster CIDR block. The secondary range will be used for pod IP addresses. This must be an existing secondary range associated with the cluster subnetwork. This field is only applicable with use_ip_aliases is true and create_subnetwork is false.
* **createSubnetwork**: bool: Whether a new subnetwork will be created automatically for the cluster. This field is only applicable when `use_ip_aliases` is true.
* **defaultPodIpv4RangeUtilization**: int: Output only. [Output only] The utilization of the cluster default IPv4 range for the pod. The ratio is Usage/[Total number of IPs in the secondary range], Usage=numNodes*numZones*podIPsPerNode.
* **ipv6AccessType**: 'EXTERNAL' | 'INTERNAL' | 'IPV6_ACCESS_TYPE_UNSPECIFIED' | string: The ipv6 access type (internal or external) when create_subnetwork is true
* **nodeIpv4Cidr**: string: This field is deprecated, use node_ipv4_cidr_block.
* **nodeIpv4CidrBlock**: string: The IP address range of the instance IPs in this cluster. This is applicable only if `create_subnetwork` is true. Set to blank to have a range chosen with the default size. Set to /netmask (e.g. `/14`) to have a range chosen with a specific netmask. Set to a [CIDR](http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `10.96.0.0/14`) from the RFC-1918 private networks (e.g. `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) to pick a specific range to use.
* **podCidrOverprovisionConfig**: [PodCidrOverprovisionConfig](#podcidroverprovisionconfig): [PRIVATE FIELD] Pod CIDR size overprovisioning config for the cluster. Pod CIDR size per node depends on max_pods_per_node. By default, the value of max_pods_per_node is doubled and then rounded off to next power of 2 to get the size of pod CIDR block per node. Example: max_pods_per_node of 30 would result in 64 IPs (/26). This config can disable the doubling of IPs (we still round off to next power of 2) Example: max_pods_per_node of 30 will result in 32 IPs (/27) when overprovisioning is disabled.
* **servicesIpv4Cidr**: string: This field is deprecated, use services_ipv4_cidr_block.
* **servicesIpv4CidrBlock**: string: The IP address range of the services IPs in this cluster. If blank, a range will be automatically chosen with the default size. This field is only applicable when `use_ip_aliases` is true. Set to blank to have a range chosen with the default size. Set to /netmask (e.g. `/14`) to have a range chosen with a specific netmask. Set to a [CIDR](http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `10.96.0.0/14`) from the RFC-1918 private networks (e.g. `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) to pick a specific range to use.
* **servicesIpv6CidrBlock**: string: Output only. [Output only] The services IPv6 CIDR block for the cluster.
* **servicesSecondaryRangeName**: string: The name of the secondary range to be used as for the services CIDR block. The secondary range will be used for service ClusterIPs. This must be an existing secondary range associated with the cluster subnetwork. This field is only applicable with use_ip_aliases is true and create_subnetwork is false.
* **stackType**: 'IPV4' | 'IPV4_IPV6' | 'STACK_TYPE_UNSPECIFIED' | string: The IP stack type of the cluster
* **subnetIpv6CidrBlock**: string: Output only. [Output only] The subnet's IPv6 CIDR block used by nodes and pods.
* **subnetworkName**: string: A custom subnetwork name to be used if `create_subnetwork` is true. If this field is empty, then an automatic name will be chosen for the new subnetwork.
* **tpuIpv4CidrBlock**: string: The IP address range of the Cloud TPUs in this cluster. If unspecified, a range will be automatically chosen with the default size. This field is only applicable when `use_ip_aliases` is true. If unspecified, the range will use the default size. Set to /netmask (e.g. `/14`) to have a range chosen with a specific netmask. Set to a [CIDR](http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `10.96.0.0/14`) from the RFC-1918 private networks (e.g. `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) to pick a specific range to use.
* **useIpAliases**: bool: Whether alias IPs will be used for pod IPs in the cluster. This is used in conjunction with use_routes. It cannot be true if use_routes is true. If both use_ip_aliases and use_routes are false, then the server picks the default IP allocation mode
* **useRoutes**: bool: Whether routes will be used for pod IPs in the cluster. This is used in conjunction with use_ip_aliases. It cannot be true if use_ip_aliases is true. If both use_ip_aliases and use_routes are false, then the server picks the default IP allocation mode

## IpConfiguration
### Properties
* **allocatedIpRange**: string: The name of the allocated IP range for the private IP Cloud SQL instance.
* **authorizedNetworks**: [AclEntry](#aclentry)[]: The list of external networks that are allowed to connect to the instance using the IP.
* **ipv4Enabled**: bool: Whether the instance is assigned a public IP address or not.
* **privateNetwork**: string: The resource link for the VPC network from which the Cloud SQL instance is accessible for private IP.
* **requireSsl**: bool: Whether SSL connections over IP are enforced or not.

## IpMapping
### Properties
* **ipAddress**: string: The IP address assigned.
* **timeToRetire**: string: The due time for this IP to be retired in RFC 3339 format.
* **type**: 'MIGRATED_1ST_GEN' | 'OUTGOING' | 'PRIMARY' | 'PRIVATE' | 'SQL_IP_ADDRESS_TYPE_UNSPECIFIED' | string: The type of this IP address.

## K8sBetaApiConfig
### Properties
* **allowedBetaApis**: string[]: List of allowed Beta APIs
* **enableBetaApis**: bool: Whether Beta APIs are enabled

## KubernetesDashboard
### Properties
* **disabled**: bool: Whether the Kubernetes Dashboard addon is disabled

## LegacyAbac
### Properties
* **enabled**: bool: Whether the Legacy Authorization mode is enabled
* **provider**: string: The provider of the legacy ABAC authorization mode

## LinkedDatasetMetadata
### Properties
* **status**: string: Status of the linked dataset

## LinkedDatasetSource
### Properties
* **sourceDataset**: [DatasetReference](#datasetreference): Reference to the source dataset

## LinuxNodeConfig
### Properties
* **cgroupMode**: 'CGROUP_MODE_UNSPECIFIED' | 'CGROUP_MODE_V1' | 'CGROUP_MODE_V2' | string: cgroup_mode specifies the cgroup mode to be used on the node
* **sysctls**: [Record](#record): The Linux kernel parameters to be applied to the nodes and all pods running on the nodes

## LocalNvmeSsdBlockConfig
### Properties
* **localSsdCount**: int: Number of raw-block local NVMe SSD disks to be attached to the node

## LocationPreference
### Properties
* **followGaeApplication**: string: The App Engine application to follow.
* **kind**: string: This is always sql#locationPreference.
* **secondaryZone**: string: The preferred Compute Engine zone for the secondary/failover.
* **zone**: string: The preferred Compute Engine zone for the instance.

## LoggingComponentConfig
### Properties
* **enableComponents**: ('APISERVER' | 'COMPONENT_UNSPECIFIED' | 'CONTROLLER_MANAGER' | 'KCP_CONNECTION' | 'KCP_HPA' | 'KCP_SSHD' | 'KCP_VPA' | 'SCHEDULER' | 'SYSTEM_COMPONENTS' | 'WORKLOADS' | string)[]: Select components to collect logs. An empty set would disable all logging.

## LoggingConfig
### Properties
* **componentConfig**: [LoggingComponentConfig](#loggingcomponentconfig): Logging components configuration

## LoggingVariantConfig
### Properties
* **variant**: 'DEFAULT' | 'MAX_THROUGHPUT' | 'VARIANT_UNSPECIFIED' | string: Logging variant deployed on nodes

## LustreCsiDriverConfig
### Properties
* **enabled**: bool: Whether the Lustre CSI Driver addon is enabled

## MaintenanceExclusion
### Properties
* **exclusionOptions**: [MaintenanceExclusionOptions](#maintenanceexclusionoptions): The scope of the exclusion
* **window**: [TimeWindow](#timewindow): The time window during which maintenance is excluded

## MaintenanceExclusionOptions
### Properties
* **scope**: 'NO_MINOR_OR_NODE_UPGRADES' | 'NO_MINOR_UPGRADES' | 'NO_UPGRADES' | string: The scope of automatic upgrades to restrict

## MaintenancePolicy
### Properties
* **resourceVersion**: string: A hash identifying the version of this policy, so that updates to fields of the policy won't accidentally undo intermediate changes
* **window**: [MaintenanceWindow](#maintenancewindow): Specifies the maintenance window for this cluster

## MaintenanceWindow
### Properties
* **dailyMaintenanceWindow**: [DailyMaintenanceWindow](#dailymaintenancewindow): Daily maintenance window configuration
* **maintenanceExclusions**: [TypeSpec.Record](#typespecrecord): Exceptions to maintenance window
* **recurringWindow**: [RecurringTimeWindow](#recurringtimewindow): Recurring maintenance window configuration

## MaintenanceWindow
### Properties
* **day**: int: Day of week (1-7), starting on Monday.
* **hour**: int: Hour of day (0-23).
* **kind**: string: This is always sql#maintenanceWindow.
* **updateTrack**: 'SQL_UPDATE_TRACK_UNSPECIFIED' | 'canary' | 'stable' | 'week5' | string: Maintenance timing setting.

## MasterAuth
### Properties
* **clientCertificate**: string: Base64-encoded public certificate used by clients to authenticate to the cluster endpoint. Issued only if clientCertificateConfig is set.
* **clientCertificateConfig**: [ClientCertificateConfig](#clientcertificateconfig): Configuration for client certificate authentication on the cluster.
* **clientKey**: string {sensitive}: Base64-encoded private key used by clients to authenticate to the cluster endpoint.
* **clusterCaCertificate**: string: Base64-encoded public certificate used as the root of trust for the cluster.
* **password**: string {sensitive}: The password to use for HTTP basic authentication.
* **username**: string: The username to use for HTTP basic authentication.

## MasterAuthorizedNetworksConfig
### Properties
* **cidrBlocks**: [CidrBlock](#cidrblock)[]: External networks that can access Kubernetes master through HTTPS
* **enabled**: bool: Whether or not master authorized networks is enabled
* **gcpPublicCidrsAccessEnabled**: bool: Whether access from Google Cloud public IP addresses is enabled
* **privateEndpointEnforcementEnabled**: bool: Whether private endpoint enforcement is enabled

## MaxPodsConstraint
### Properties
* **maxPodsPerNode**: string: The maximum number of pods that can run on a node

## MeshCertificates
### Properties
* **enableCertificates**: bool: Whether to enable certificates for service mesh

## Metadata
### Properties
* **fingerprint**: string: Specifies a fingerprint for this request, which is essentially a hash of the metadata's contents and used for optimistic locking. The fingerprint is initially generated by Compute Engine and changes after every request to modify or update metadata. You must always provide an up-to-date fingerprint hash in order to update or change metadata, otherwise the request will fail with error 412 conditionNotMet. To see the latest fingerprint, make a get() request to retrieve the resource.
* **items**: [AnonymousModel1](#anonymousmodel1)[]: Array of key/value pairs. The total size of all keys and values must be less than 512 KB.
* **kind**: string: [Output Only] Type of the resource. Always compute#metadata for metadata.

## MonitoringComponentConfig
### Properties
* **enableComponents**: ('APISERVER' | 'CADVISOR' | 'COMPONENT_UNSPECIFIED' | 'CONTROLLER_MANAGER' | 'DAEMONSET' | 'DCGM' | 'DEPLOYMENT' | 'HPA' | 'JOBSET' | 'KUBELET' | 'POD' | 'SCHEDULER' | 'STATEFULSET' | 'STORAGE' | 'SYSTEM_COMPONENTS' | string)[]: Select components to collect metrics. An empty set would disable all monitoring.

## MonitoringConfig
### Properties
* **componentConfig**: [MonitoringComponentConfig](#monitoringcomponentconfig): Monitoring components configuration

## MySqlReplicaConfiguration
### Properties
* **caCertificate**: string: PEM representation of the trusted CA's x509 certificate.
* **clientCertificate**: string: PEM representation of the replica's x509 certificate.
* **clientKey**: string {sensitive}: PEM representation of the replica's private key.
* **connectRetryInterval**: int: Seconds to wait between connect retries.
* **dumpFilePath**: string: Path to a SQL dump file in Google Cloud Storage.
* **kind**: string: This is always sql#mysqlReplicaConfiguration.
* **masterHeartbeatPeriod**: string: Interval in milliseconds between replication heartbeats.
* **password**: string {sensitive}: The password for the replication connection.
* **sslCipher**: string: A list of permissible ciphers to use for SSL encryption.
* **username**: string: The username for the replication connection.
* **verifyServerCertificate**: bool: Whether or not to check the primary instance's Common Name value.

## NetworkConfig
### Properties
* **datapathProvider**: 'ADVANCED_DATAPATH' | 'DATAPATH_PROVIDER_UNSPECIFIED' | 'LEGACY_DATAPATH' | string: The datapath provider for this cluster
* **defaultEnablePrivateNodes**: bool: Whether private nodes are enabled by default
* **defaultSnatStatus**: [DefaultSnatStatus](#defaultsnatstatus): Configuration for default SNAT status
* **disableL4LbFirewallReconciliation**: bool: Whether to disable L4 load balancer firewall reconciliation
* **dnsConfig**: [DnsConfig](#dnsconfig): DNS configuration for the cluster
* **enableCiliumClusterwideNetworkPolicy**: bool: Whether Cilium cluster-wide network policy is enabled
* **enableFqdnNetworkPolicy**: bool: Whether FQDN network policy is enabled
* **enableIntraNodeVisibility**: bool: Whether Intra-node visibility is enabled for this cluster
* **enableL4ilbSubsetting**: bool: Whether L4ILB Subsetting is enabled for this cluster
* **enableMultiNetworking**: bool: Whether multi-networking is enabled for this cluster
* **gatewayApiConfig**: [GatewayApiConfig](#gatewayapiconfig): Gateway API configuration
* **inTransitEncryptionConfig**: 'IN_TRANSIT_ENCRYPTION_CONFIG_UNSPECIFIED' | 'IN_TRANSIT_ENCRYPTION_DISABLED' | 'IN_TRANSIT_ENCRYPTION_INTER_NODE_TRANSPARENT' | string: In-transit encryption configuration
* **network**: string: Name of the Google Compute Engine network
* **networkPerformanceConfig**: [ClusterNetworkPerformanceConfig](#clusternetworkperformanceconfig): Network performance configuration for the cluster
* **privateIpv6GoogleAccess**: 'PRIVATE_IPV6_GOOGLE_ACCESS_BIDIRECTIONAL' | 'PRIVATE_IPV6_GOOGLE_ACCESS_DISABLED' | 'PRIVATE_IPV6_GOOGLE_ACCESS_TO_GOOGLE' | 'PRIVATE_IPV6_GOOGLE_ACCESS_UNSPECIFIED' | string: Private IPv6 Google Access configuration
* **serviceExternalIpsConfig**: [ServiceExternalIpsConfig](#serviceexternalipsconfig): Configuration for external IPs on services
* **subnetwork**: string: Name of the Google Compute Engine subnetwork

## NetworkInterface
### Properties
* **accessConfigs**: [AccessConfig](#accessconfig)[]: An array of configurations for this interface. Currently, only one access config, ONE_TO_ONE_NAT, is supported. If there are no accessConfigs specified, then this instance will have no external internet access.
* **aliasIpRanges**: [AliasIpRange](#aliasiprange)[]: An array of alias IP ranges for this network interface. You can only specify this field for network interfaces in VPC networks.
* **fingerprint**: string: Fingerprint hash of contents stored in this network interface. This field will be ignored when inserting an Instance or adding a NetworkInterface. An up-to-date fingerprint must be provided in order to update the NetworkInterface. The request will fail with error 400 Bad Request if the fingerprint is not provided, or 412 Precondition Failed if the fingerprint is out of date.
* **internalIpv6PrefixLength**: int: The prefix length of the primary internal IPv6 range.
* **ipv6AccessConfigs**: [AccessConfig](#accessconfig)[]: An array of IPv6 access configurations for this interface. Currently, only one IPv6 access config, DIRECT_IPV6, is supported. If there is no ipv6AccessConfig specified, then this instance will have no external IPv6 Internet access.
* **ipv6AccessType**: 'EXTERNAL' | 'INTERNAL' | string: [Output Only] One of EXTERNAL, INTERNAL to indicate whether the IP can be accessed from the Internet. This field is always inherited from its subnetwork. Valid only if stackType is IPV4_IPV6.
* **ipv6Address**: string: An IPv6 internal network address for this network interface. To use a static internal IP address, it must be unused and in the same region as the instance's zone. If not specified, Google Cloud will automatically assign an internal IPv6 address from the instance's subnetwork.
* **kind**: string: [Output Only] Type of the resource. Always compute#networkInterface for network interfaces.
* **name**: string: [Output Only] The name of the network interface, which is generated by the server. For a VM, the network interface uses the nicN naming format. Where N is a value between 0 and 7. The default interface value is nic0.
* **network**: string: URL of the VPC network resource for this instance. When creating an instance, if neither the network nor the subnetwork is specified, the default network global/networks/default is used. If the selected project doesn't have the default network, you must specify a network or subnet. If the network is not specified but the subnetwork is specified, the network is inferred. If you specify this property, you can specify the network as a full or partial URL. For example, the following are all valid URLs: - https://www.googleapis.com/compute/v1/projects/project/global/networks/ network - projects/project/global/networks/network - global/networks/default
* **networkAttachment**: string: The URL of the network attachment that this interface should connect to in the following format: projects/{project_number}/regions/{region_name}/networkAttachments/{network_attachment_name}.
* **networkIP**: string: An IPv4 internal IP address to assign to the instance for this network interface. If not specified by the user, an unused internal IP is assigned by the system.
* **nicType**: 'GVNIC' | 'IDPF' | 'IRDMA' | 'MRDMA' | 'UNSPECIFIED_NIC_TYPE' | 'VIRTIO_NET' | string: The type of vNIC to be used on this interface. This may be gVNIC or VirtioNet.
* **queueCount**: int: The networking queue count that's specified by users for the network interface. Both Rx and Tx queues will be set to this number. It'll be empty if not specified by the users.
* **stackType**: 'IPV4_IPV6' | 'IPV4_ONLY' | 'IPV6_ONLY' | string: The stack type for this network interface. To assign only IPv4 addresses, use IPV4_ONLY. To assign both IPv4 and IPv6 addresses, use IPV4_IPV6. If not specified, IPV4_ONLY is used. This field can be both set at instance creation and update network interface operations.
* **subnetwork**: string: The URL of the Subnetwork resource for this instance. If the network resource is in legacy mode, do not specify this field. If the network is in auto subnet mode, specifying the subnetwork is optional. If the network is in custom subnet mode, specifying the subnetwork is required. If you specify this field, you can specify the subnetwork as a full or partial URL. For example, the following are all valid URLs: - https://www.googleapis.com/compute/v1/projects/project/regions/region /subnetworks/subnetwork - regions/region/subnetworks/subnetwork

## NetworkPerformanceConfig
### Properties
* **totalEgressBandwidthTier**: 'DEFAULT' | 'TIER_1' | string: Total Egress Bandwidth Tier.

## NetworkPolicy
### Properties
* **enabled**: bool: Whether network policy is enabled on the cluster
* **provider**: 'CALICO' | 'PROVIDER_UNSPECIFIED' | string: The selected network policy provider

## NetworkPolicyConfig
### Properties
* **disabled**: bool: Whether the Network Policy addon is disabled

## NetworkTags
### Properties
* **tags**: string[]: List of network tags

## NodeAffinity
### Properties
* **key**: string: Key for NodeAffinity
* **operator**: 'IN' | 'NOT_IN' | 'OPERATOR_UNSPECIFIED' | string: Operator for NodeAffinity
* **values**: string[]: Values for NodeAffinity

## NodeConfig
### Properties
* **accelerators**: [AcceleratorConfig](#acceleratorconfig)[]: A list of hardware accelerators to be attached to each node. See https://cloud.google.com/compute/docs/gpus for more information about support for GPUs.
* **advancedMachineFeatures**: [AdvancedMachineFeatures](#advancedmachinefeatures): Advanced features for the Compute Engine VM.
* **bootDiskKmsKey**: string: The Customer Managed Encryption Key used to encrypt the boot disk attached to each node in the node pool. This should be of the form projects/[KEY_PROJECT_ID]/locations/[LOCATION]/keyRings/[RING_NAME]/cryptoKeys/[KEY_NAME]. For more information about protecting resources with Cloud KMS Keys please see: https://cloud.google.com/compute/docs/disks/customer-managed-encryption
* **confidentialNodes**: [ConfidentialNodes](#confidentialnodes): Confidential nodes config. All the nodes in the node pool will be Confidential VM once enabled.
* **diskSizeGb**: int: Size of the disk attached to each node, specified in GB. The smallest allowed disk size is 10GB. If unspecified, the default disk size is 100GB.
* **diskType**: string: Type of the disk attached to each node (e.g. 'pd-standard', 'pd-ssd' or 'pd-balanced') If unspecified, the default disk type is 'pd-standard'
* **enableConfidentialStorage**: bool: Optional. Reserved for future use.
* **ephemeralStorageLocalSsdConfig**: [EphemeralStorageLocalSsdConfig](#ephemeralstoragelocalssdconfig): Parameters for the node ephemeral storage using Local SSDs. If unspecified, ephemeral storage is backed by the boot disk.
* **fastSocket**: [FastSocket](#fastsocket): Enable or disable NCCL fast socket for the node pool.
* **gcfsConfig**: [GcfsConfig](#gcfsconfig): Google Container File System (image streaming) configs.
* **gvnic**: [VirtualNic](#virtualnic): Enable or disable gvnic in the node pool.
* **imageType**: string: The image type to use for this node. Note that for a given image type, the latest version of it will be used. Please see https://cloud.google.com/kubernetes-engine/docs/concepts/node-images for available image types.
* **kubeletConfig**: [NodeKubeletConfig](#nodekubeletconfig): Node kubelet configs.
* **labels**: [Record](#record): The map of Kubernetes labels (key/value pairs) to be applied to each node. These will added in addition to any default label(s) that Kubernetes may apply to the node. In case of conflict in label keys, the applied set may differ depending on the Kubernetes version -- it's best to assume the behavior is undefined and conflicts should be avoided. For more information, including usage and the valid values, see: https://kubernetes.io/docs/concepts/overview/working-with-objects/labels/
* **linuxNodeConfig**: [LinuxNodeConfig](#linuxnodeconfig): Parameters that can be configured on Linux nodes.
* **localNvmeSsdBlockConfig**: [LocalNvmeSsdBlockConfig](#localnvmessdblockconfig): Parameters for using raw-block Local NVMe SSDs.
* **localSsdCount**: int: The number of local SSD disks to be attached to the node. The limit for this value is dependent upon the maximum number of disks available on a machine per zone. See: https://cloud.google.com/compute/docs/disks/local-ssd for more information.
* **loggingConfig**: [NodePoolLoggingConfig](#nodepoolloggingconfig): Logging configuration.
* **machineType**: string: The name of a Google Compute Engine [machine type](https://cloud.google.com/compute/docs/machine-types) If unspecified, the default machine type is `e2-medium`.
* **metadata**: [Record](#record): The metadata key/value pairs assigned to instances in the cluster. Keys must conform to the regexp `[a-zA-Z0-9-_]+` and be less than 128 bytes in length. These are reflected as part of a URL in the metadata server. Additionally, to avoid ambiguity, keys must not conflict with any other metadata keys for the project or be one of the reserved keys: - "cluster-location" - "cluster-name" - "cluster-uid" - "configure-sh" - "containerd-configure-sh" - "enable-os-login" - "gci-ensure-gke-docker" - "gci-metrics-enabled" - "gci-update-strategy" - "instance-template" - "kube-env" - "startup-script" - "user-data" - "disable-address-manager" - "windows-startup-script-ps1" - "common-psm1" - "k8s-node-setup-psm1" - "install-ssh-psm1" - "user-profile-psm1" Values are free-form strings, and only have meaning as interpreted by the image running in the instance. The only restriction placed on them is that each value's size must be less than or equal to 32 KB. The total size of all keys and values must be less than 512 KB.
* **minCpuPlatform**: string: Minimum CPU platform to be used by this instance. The instance may be scheduled on the specified or newer CPU platform. Applicable values are the friendly names of CPU platforms, such as `minCpuPlatform: "Intel Haswell"` or `minCpuPlatform: "Intel Sandy Bridge"`. For more information, read [how to specify min CPU platform](https://cloud.google.com/compute/docs/instances/specify-min-cpu-platform)
* **nodeGroup**: string: Setting this field will assign instances of this pool to run on the specified node group. This is useful for running workloads on [sole tenant nodes](https://cloud.google.com/compute/docs/nodes/sole-tenant-nodes).
* **oauthScopes**: string[]: The set of Google API scopes to be made available on all of the node VMs under the "default" service account. The following scopes are recommended, but not required, and by default are not included: * `https://www.googleapis.com/auth/compute` is required for mounting persistent storage on your nodes. * `https://www.googleapis.com/auth/devstorage.read_only` is required for communicating with **gcr.io** (the [Google Container Registry](https://cloud.google.com/container-registry/)). If unspecified, no scopes are added, unless Cloud Logging or Cloud Monitoring are enabled, in which case their required scopes will be added.
* **preemptible**: bool: Whether the nodes are created as preemptible VM instances. See: https://cloud.google.com/compute/docs/instances/preemptible for more information about preemptible VM instances.
* **reservationAffinity**: [ReservationAffinity](#reservationaffinity): The optional reservation affinity. Setting this field will apply the specified [Zonal Compute Reservation](https://cloud.google.com/compute/docs/instances/reserving-zonal-resources) to this node pool.
* **resourceLabels**: [Record](#record): The resource labels for the node pool to use to annotate any related Google Compute Engine resources.
* **resourceManagerTags**: [ResourceManagerTags](#resourcemanagertags): A map of resource manager tag keys and values to be attached to the nodes.
* **sandboxConfig**: [SandboxConfig](#sandboxconfig): Sandbox configuration for this node.
* **secondaryBootDisks**: [SecondaryBootDisk](#secondarybootdisk)[]: List of secondary boot disks attached to the nodes.
* **serviceAccount**: string: The Google Cloud Platform Service Account to be used by the node VMs. Specify the email address of the Service Account; otherwise, if no Service Account is specified, the "default" service account is used.
* **shieldedInstanceConfig**: [ShieldedInstanceConfig](#shieldedinstanceconfig): Shielded Instance options.
* **soleTenantConfig**: [SoleTenantConfig](#soletenantconfig): Parameters for node pools to be backed by shared sole tenant node groups.
* **spot**: bool: Spot flag for enabling Spot VM, which is a rebrand of the existing preemptible flag.
* **tags**: string[]: The list of instance tags applied to all nodes. Tags are used to identify valid sources or targets for network firewalls and are specified by the client during cluster or node pool creation. Each tag within the list must comply with RFC1035.
* **taints**: [NodeTaint](#nodetaint)[]: List of kubernetes taints to be applied to each node. For more information, including usage and the valid values, see: https://kubernetes.io/docs/concepts/configuration/taint-and-toleration/
* **windowsNodeConfig**: [WindowsNodeConfig](#windowsnodeconfig): Parameters that can be configured on Windows nodes.
* **workloadMetadataConfig**: [WorkloadMetadataConfig](#workloadmetadataconfig): The workload metadata configuration for this node.

## NodeConfigDefaults
### Properties
* **gcfsConfig**: [GcfsConfig](#gcfsconfig): GCFS (Google Container File System, also known as Riptide) options.

## NodeKubeletConfig
### Properties
* **cpuCfsQuota**: bool: Enable CPU CFS quota enforcement for containers that specify CPU limits
* **cpuCfsQuotaPeriod**: string: Set the CPU CFS quota period value 'cpu.cfs_period_us'
* **cpuManagerPolicy**: string: Control the CPU management policy on the node
* **insecureKubeletReadonlyPortEnabled**: bool: Set flag to enable/disable the logs verbosity for the node
* **podPidsLimit**: string: Set the verbosity level of the kubelet logs

## NodeManagement
### Properties
* **autoRepair**: bool: A flag that specifies whether the node auto-repair is enabled.
* **autoUpgrade**: bool: A flag that specifies whether node auto-upgrade is enabled.

## NodeNetworkConfig
### Properties
* **additionalNodeNetworkConfigs**: [AdditionalNodeNetworkConfig](#additionalnodenetworkconfig)[]: Configuration of additional node network interfaces.
* **additionalPodNetworkConfigs**: [AdditionalPodNetworkConfig](#additionalpodnetworkconfig)[]: Configuration of additional pod network interfaces.
* **createPodRange**: bool: Whether to create a pod range for this node pool.
* **enablePrivateNodes**: bool: Whether to enable private nodes.
* **podCidrOverprovisionConfig**: [PodCidrOverprovisionConfig](#podcidroverprovisionconfig): List of pod CIDR ranges to be used for the node pool.
* **podIpv4CidrBlock**: string: The IP address range for pods in this node pool.
* **podRange**: string: The ID of the secondary range for pod IPs.

## NodePool
### Properties
* **autoscaling**: [NodePoolAutoscaling](#nodepoolautoscaling): Autoscaler configuration for this NodePool. Autoscaler is enabled only if a valid configuration is present.
* **bestEffortProvisioning**: [BestEffortProvisioning](#besteffortprovisioning): Enable best effort provisioning for nodes
* **conditions**: [StatusCondition](#statuscondition)[]: Which conditions caused the current node pool state.
* **config**: [NodeConfig](#nodeconfig): The node configuration of the pool.
* **etag**: string: This checksum is computed by the server based on the value of node pool fields, and may be sent on update requests to ensure the client has an up-to-date value before proceeding.
* **initialNodeCount**: int: The initial node count for the pool. You must ensure that your Compute Engine [resource quota](https://cloud.google.com/compute/quotas) is sufficient for this number of instances. You must also have available firewall and routes quota.
* **instanceGroupUrls**: string[]: [Output only] The resource URLs of the [managed instance groups](https://cloud.google.com/compute/docs/instance-groups/creating-groups-of-managed-instances) associated with this node pool. During the node pool blue-green upgrade operation, the URLs contain both blue and green resources.
* **locations**: string[]: The list of Google Compute Engine [zones](https://cloud.google.com/compute/docs/zones#available) in which the NodePool's nodes should be located. If this value is unspecified during node pool creation, the [Cluster.Locations](https://cloud.google.com/kubernetes-engine/docs/reference/rest/v1/projects.locations.clusters#Cluster.FIELDS.locations) value will be used, instead. Warning: changing node pool locations will result in nodes being added and/or removed.
* **management**: [NodeManagement](#nodemanagement): NodeManagement configuration for this NodePool.
* **maxPodsConstraint**: [MaxPodsConstraint](#maxpodsconstraint): The constraint on the maximum number of pods that can be run simultaneously on a node in the node pool.
* **name**: string: The name of the node pool.
* **networkConfig**: [NodeNetworkConfig](#nodenetworkconfig): Networking configuration for this NodePool. If specified, it overrides the cluster-level defaults.
* **placementPolicy**: [PlacementPolicy](#placementpolicy): Specifies the node placement policy.
* **podIpv4CidrSize**: int: [Output only] The pod CIDR block size per node in this node pool.
* **queuedProvisioning**: [QueuedProvisioning](#queuedprovisioning): Specifies the configuration of queued provisioning.
* **selfLink**: string: [Output only] Server-defined URL for the resource.
* **status**: 'ERROR' | 'PROVISIONING' | 'RECONCILING' | 'RUNNING' | 'RUNNING_WITH_ERROR' | 'STATUS_UNSPECIFIED' | 'STOPPING' | string: [Output only] The status of the nodes in this pool instance.
* **statusMessage**: string: [Output only] Deprecated. Use conditions instead. Additional information about the current status of this node pool instance, if available.
* **updateInfo**: [UpdateInfo](#updateinfo): Output only. [Output only] Update info contains relevant information during a node pool update.
* **upgradeSettings**: [UpgradeSettings](#upgradesettings): Upgrade settings control disruption and speed of the upgrade.
* **version**: string: The version of Kubernetes running on this NodePool's nodes. If unspecified, it defaults as described [here](https://cloud.google.com/kubernetes-engine/versioning#specifying_node_version).

## NodePoolAutoConfig
### Properties
* **networkTags**: [NetworkTags](#networktags): The list of instance tags applied to all nodes. Tags are used to identify valid sources or targets for network firewalls and are specified by the client during cluster creation. Each tag within the list must comply with RFC1035.
* **resourceManagerTags**: [ResourceManagerTags](#resourcemanagertags): Resource manager tag keys and values to be attached to the nodes for managing Compute Engine firewalls using Network Firewall Policies.

## NodePoolAutoscaling
### Properties
* **autoprovisioned**: bool: Can this node pool be deleted automatically.
* **enabled**: bool: Is autoscaling enabled for this node pool.
* **locationPolicy**: 'ANY' | 'BALANCED' | 'LOCATION_POLICY_UNSPECIFIED' | string: Location policy used when scaling up a nodepool.
* **maxNodeCount**: int: Maximum number of nodes for one location in the NodePool. Must be >= min_node_count. There has to be enough quota to scale up the cluster.
* **minNodeCount**: int: Minimum number of nodes for one location in the NodePool. Must be >= 1 and <= max_node_count.
* **totalMaxNodeCount**: int: Maximum number of nodes in the node pool. Must be greater than total_min_node_count. There has to be enough quota to scale up the cluster. The total_*_node_count fields are mutually exclusive with the *_node_count fields.
* **totalMinNodeCount**: int: Minimum number of nodes in the node pool. Must be greater than 1 less than total_max_node_count. The total_*_node_count fields are mutually exclusive with the *_node_count fields.

## NodePoolDefaults
### Properties
* **nodeConfigDefaults**: [NodeConfigDefaults](#nodeconfigdefaults): Subset of NodeConfig message that has defaults.

## NodePoolLoggingConfig
### Properties
* **variantConfig**: [LoggingVariantConfig](#loggingvariantconfig): Logging variant configuration

## NodeTaint
### Properties
* **effect**: 'EFFECT_UNSPECIFIED' | 'NO_EXECUTE' | 'NO_SCHEDULE' | 'PREFER_NO_SCHEDULE' | string: Effect for taint
* **key**: string: Key for taint
* **value**: string: Value for taint

## NotificationConfig
### Properties
* **pubsub**: [PubSub](#pubsub): Configuration for Pub/Sub notifications

## ObjectAccessControl
### Properties
* **bucket**: string: The name of the bucket.
* **domain**: string: The domain associated with the entity, if any.
* **email**: string: The email address associated with the entity, if any.
* **entity**: string: The entity holding the permission, in one of the following forms: 
- user-userId 
- user-email 
- group-groupId 
- group-email 
- domain-domain 
- project-team-projectId 
- allUsers 
- allAuthenticatedUsers Examples: 
- The user liz@example.com would be user-liz@example.com. 
- The group example@googlegroups.com would be group-example@googlegroups.com. 
- To refer to all members of the Google Apps for Business domain example.com, the entity would be domain-example.com.
* **entityId**: string: The ID for the entity, if any.
* **etag**: string: HTTP 1.1 Entity tag for the access-control entry.
* **generation**: string: The content generation of the object, if applied to an object.
* **id**: string: The ID of the access-control entry.
* **kind**: string: The kind of item this is. For object access control entries, this is always storage#objectAccessControl.
* **object**: string: The name of the object, if applied to an object.
* **projectTeam**: [AnonymousModel6](#anonymousmodel6): The project team associated with the entity, if any.
* **role**: string: The access permission for the entity.
* **selfLink**: string: The link to this access-control entry.

## OnDeployUpdatePolicy
### Properties
* **runtimeVersion**: string: Output only. contains the runtime version which was used during latest function deployment.

## OnPremisesConfiguration
### Properties
* **caCertificate**: string: PEM representation of the trusted CA's x509 certificate.
* **clientCertificate**: string: PEM representation of the replica's x509 certificate.
* **clientKey**: string {sensitive}: PEM representation of the replica's private key.
* **dumpFilePath**: string: The dump file to create the Cloud SQL replica.
* **hostPort**: string: The host and port of the on-premises instance in host:port format.
* **kind**: string: This is always sql#onPremisesConfiguration.
* **password**: string {sensitive}: The password for connecting to on-premises instance.
* **username**: string: The username for connecting to on-premises instance.

## OperationError
### Properties
* **code**: string: Error code
* **details**: [Record](#record): Additional details about the error
* **message**: string: Error message
* **timestamp**: string: Timestamp when the error occurred

## ParallelstoreCsiDriverConfig
### Properties
* **enabled**: bool: Whether the Parallelstore CSI Driver addon is enabled

## ParentProductConfig
### Properties
* **productId**: string: The ID of the parent product
* **projectId**: string: The project ID where the parent product is deployed

## PlacementPolicy
### Properties
* **policyName**: string: If set, refers to the name of a custom resource policy supplied by the user.
* **tpuTopology**: string: TPU placement topology for pod slice node pool.
* **type**: 'COMPACT' | 'TYPE_UNSPECIFIED' | string: The type of placement.

## PodCidrOverprovisionConfig
### Properties
* **disable**: bool: Whether to disable pod CIDR overprovision.

## PoolNodeConfig
### Properties
* **id**: string: The ID of the node.
* **ipAddress**: string: IP address of the node.
* **name**: string: The name of the node.
* **state**: 'FAILED' | 'MAINTENANCE' | 'ONLINE_MAINTENANCE' | 'PENDING_CREATE' | 'PENDING_DELETE' | 'REPAIRING' | 'RUNNABLE' | 'SQL_INSTANCE_STATE_UNSPECIFIED' | 'SUSPENDED' | string: Current state of the node.
* **zone**: string: The zone where the node is located.

## PrivateClusterConfig
### Properties
* **enablePrivateEndpoint**: bool: Whether the master's internal IP address is used as the cluster endpoint
* **enablePrivateNodes**: bool: Whether nodes have internal IP addresses only
* **masterGlobalAccessConfig**: [PrivateClusterMasterGlobalAccessConfig](#privateclustermasterglobalaccessconfig): Controls master global access settings
* **masterIpv4CidrBlock**: string: The IP range in CIDR notation to use for the hosted master network
* **peeringName**: string: The name of the VPC Network peering connection
* **privateEndpoint**: string: The internal IP address of this cluster's master endpoint
* **privateEndpointSubnetwork**: string: Subnet to provision the master's private endpoint during cluster creation
* **publicEndpoint**: string: The external IP address of this cluster's master endpoint

## PrivateClusterMasterGlobalAccessConfig
### Properties
* **enabled**: bool: Whether the cluster master is accessible globally or not

## PubSub
### Properties
* **enabled**: bool: Whether notifications are enabled
* **filter**: [Filter](#filter): Filter configuration for notifications
* **topic**: string: The Pub/Sub topic for notifications

## QueuedProvisioning
### Properties
* **enabled**: bool: Denotes that this nodepool is QRM specific.

## RangeInfo
### Properties
* **rangeName**: string: The name of the range.
* **utilization**: int: The utilization of the range.

## RayClusterLoggingConfig
### Properties
* **enabled**: bool: Whether Ray cluster logging is enabled

## RayClusterMonitoringConfig
### Properties
* **enabled**: bool: Whether Ray cluster monitoring is enabled

## RayOperatorConfig
### Properties
* **enabled**: bool: Whether the Ray Operator addon is enabled
* **rayClusterLoggingConfig**: [RayClusterLoggingConfig](#rayclusterloggingconfig): Configuration for Ray logging
* **rayClusterMonitoringConfig**: [RayClusterMonitoringConfig](#rayclustermonitoringconfig): Configuration for Ray monitoring

## Record
### Properties
### Additional Properties
* **Additional Properties Type**: string

## Record
### Properties
### Additional Properties
* **Additional Properties Type**: string

## Record
### Properties
### Additional Properties
* **Additional Properties Type**: string

## Record
### Properties
### Additional Properties
* **Additional Properties Type**: string

## Record
### Properties
### Additional Properties
* **Additional Properties Type**: string

## Record
### Properties
### Additional Properties
* **Additional Properties Type**: string

## RecurringTimeWindow
### Properties
* **recurrence**: string: An RRULE for how this window recurs
* **window**: [TimeWindow](#timewindow): The window of the first recurrence

## ReleaseChannel
### Properties
* **channel**: 'EXTENDED' | 'RAPID' | 'REGULAR' | 'STABLE' | 'UNSPECIFIED' | string: The release channel the cluster is subscribed to

## ReplicaConfiguration
### Properties
* **failoverTarget**: bool: Whether this replica can be used as a failover target.
* **kind**: string: This is always sql#replicaConfiguration.
* **mysqlReplicaConfiguration**: [MySqlReplicaConfiguration](#mysqlreplicaconfiguration): MySQL specific configuration when replicating from a MySQL primary instance.

## ReplicationCluster
### Properties
* **clusterId**: string: ID of the replication cluster.
* **leaderInstanceName**: string: Name of the leader instance.
* **status**: string: Status of the replication cluster.

## RepoSource
### Properties
* **branchName**: string: Regex matching branches to build. The syntax of the regular expressions accepted is the syntax accepted by RE2 and described at https://github.com/google/re2/wiki/Syntax
* **commitSha**: string: Explicit commit SHA to build.
* **dir**: string: Directory, relative to the source root, in which to run the build. This must be a relative path. If a step's `dir` is specified and is an absolute path, this value is ignored for that step's execution. eg. helloworld (no leading slash allowed)
* **projectId**: string: ID of the project that owns the Cloud Source Repository. If omitted, the project ID requesting the build is assumed.
* **repoName**: string: Name of the Cloud Source Repository.
* **tagName**: string: Regex matching tags to build. The syntax of the regular expressions accepted is the syntax accepted by RE2 and described at https://github.com/google/re2/wiki/Syntax

## ReservationAffinity
### Properties
* **consumeReservationType**: 'ANY_RESERVATION' | 'NO_RESERVATION' | 'SPECIFIC_RESERVATION' | 'UNSPECIFIED' | string: Specifies the type of reservation from which this instance can consume resources: ANY_RESERVATION (default), SPECIFIC_RESERVATION, or NO_RESERVATION. See Consuming reserved instances for examples.
* **key**: string: Corresponds to the label key of a reservation resource. To target a SPECIFIC_RESERVATION by name, specify googleapis.com/reservation-name as the key and specify the name of your reservation as its value.
* **values**: string[]: Corresponds to the label values of a reservation resource. This can be either a name to a reservation in the same project or "projects/different-project/reservations/some-reservation-name" to target a shared reservation in the same zone but in a different project.

## ReservationAffinity
### Properties
* **consumeReservationType**: 'ANY_RESERVATION' | 'ANY_RESERVATION_THEN_FAIL' | 'NO_RESERVATION' | 'SPECIFIC_RESERVATION' | 'UNSPECIFIED' | string: Corresponds to the type of reservation consumption
* **key**: string: Corresponds to the label key of a reservation resource
* **values**: string[]: Corresponds to the label value(s) of reservation resource(s)

## ResourceLimit
### Properties
* **maximum**: string: Maximum amount of the resource in the cluster
* **minimum**: string: Minimum amount of the resource in the cluster
* **resourceType**: string: The type of the resource

## ResourceManagerTags
### Properties
* **tags**: [Record](#record): TagKeyId is the namespaced and unique ID of the tag key

## ResourceStatus
### Properties
* **physicalHost**: string: [Output Only] An opaque ID of the host on which the VM is running.
* **upcomingMaintenance**: [UpcomingMaintenance](#upcomingmaintenance): Upcoming Maintenance.

## ResourceUsageExportConfig
### Properties
* **bigqueryDestination**: [BigQueryDestination](#bigquerydestination): Configuration to use BigQuery as destination of resource usage export
* **consumptionMeteringConfig**: [ConsumptionMeteringConfig](#consumptionmeteringconfig): Configuration to enable resource consumption metering
* **enableNetworkEgressMetering**: bool: Whether to enable network egress metering for this cluster

## RoutineReference
### Properties
* **datasetId**: string (Required): The ID of the dataset containing this routine
* **projectId**: string (Required): The ID of the project containing this routine
* **routineId**: string (Required): The ID of the routine

## SandboxConfig
### Properties
* **type**: 'GVISOR' | 'UNSPECIFIED' | string: Type of the sandbox to use for the node

## Scheduling
### Properties
* **automaticRestart**: bool: Specifies whether the instance should be automatically restarted if it is terminated by Compute Engine (not terminated by a user). You can only set the automatic restart option for standard instances. Preemptible instances cannot be automatically restarted. By default, this is set to true so an instance is automatically restarted if it is terminated by Compute Engine.
* **instanceTerminationAction**: 'DELETE' | 'INSTANCE_TERMINATION_ACTION_UNSPECIFIED' | 'STOP' | string: Specifies the termination action for the instance.
* **localSsdRecoveryTimeout**: [Duration](#duration): Specifies the maximum amount of time a Local Ssd Vm should wait while recovery of the Local Ssd state is attempted. Its value should be in between 0 and 168 hours with hour granularity and the default value being 1 hour.
* **locationHint**: string: An opaque location hint used to place the instance close to other resources. This field is for use by internal tools that use the public API.
* **minNodeCpus**: int: The minimum number of virtual CPUs this instance will consume when running on a sole-tenant node.
* **nodeAffinities**: [SchedulingNodeAffinity](#schedulingnodeaffinity)[]: A set of node affinity and anti-affinity configurations. Refer to Configuring node affinity for more information. Overrides reservationAffinity.
* **onHostMaintenance**: 'MIGRATE' | 'TERMINATE' | string: Defines the maintenance behavior for this instance. For standard instances, the default behavior is MIGRATE. For preemptible instances, the default and only possible behavior is TERMINATE. For more information, see Set VM host maintenance policy.
* **preemptible**: bool: Defines whether the instance is preemptible. This can only be set during instance creation or while the instance is stopped and therefore, in a `TERMINATED` state. See Instance Life Cycle for more information on the possible instance states.
* **provisioningModel**: 'FLEX_START' | 'RESERVATION_BOUND' | 'SPOT' | 'STANDARD' | string: Specifies the provisioning model of the instance.

## SchedulingNodeAffinity
### Properties
* **key**: string: Corresponds to the label key of Node resource.
* **operator**: 'IN' | 'NOT_IN' | 'OPERATOR_UNSPECIFIED' | string: Defines the operation of node selection. Valid operators are IN for affinity and NOT_IN for anti-affinity.
* **values**: string[]: Corresponds to the label values of Node resource.

## SecondaryBootDisk
### Properties
* **diskImage**: string: Fully-qualified resource ID for an existing disk image
* **mode**: 'CONTAINER_IMAGE_CACHE' | 'MODE_UNSPECIFIED' | string: Disk boot mode

## SecretEnvVar
### Properties
* **key**: string: Name of the environment variable.
* **projectId**: string: Project identifier (preferably project number but can also be the project ID) of the project that contains the secret. If not set, it is assumed that the secret is in the same project as the function.
* **secret**: string: Name of the secret in secret manager (not the full resource name).
* **version**: string: Version of the secret (version number or the string 'latest'). It is recommended to use a numeric version for secret environment variables as any updates to the secret value is not reflected until new instances start.

## SecretVersion
### Properties
* **path**: string: Relative path of the file under the mount path where the secret value for this version will be fetched and made available. For example, setting the mount_path as '/etc/secrets' and path as `secret_foo` would mount the secret value file at `/etc/secrets/secret_foo`.
* **version**: string: Version of the secret (version number or the string 'latest'). It is preferable to use `latest` version with secret volumes as secret value changes are reflected immediately.

## SecretVolume
### Properties
* **mountPath**: string: The path within the container to mount the secret volume. For example, setting the mount_path as `/etc/secrets` would mount the secret value files under the `/etc/secrets` directory. This directory will also be completely shadowed and unavailable to mount any other secrets. Recommended mount path: /etc/secrets
* **projectId**: string: Project identifier (preferably project number but can also be the project ID) of the project that contains the secret. If not set, it is assumed that the secret is in the same project as the function.
* **secret**: string: Name of the secret in secret manager (not the full resource name).
* **versions**: [SecretVersion](#secretversion)[]: List of secret versions to mount for this secret. If empty, the `latest` version of the secret will be made available in a file named after the secret under the mount point.

## SecurityPostureConfig
### Properties
* **mode**: 'BASIC' | 'DISABLED' | 'ENTERPRISE' | 'MODE_UNSPECIFIED' | string: Mode of the security posture

## ServiceAccount
### Properties
* **email**: string: Email address of the service account.
* **scopes**: string[]: The list of scopes to be made available for this service account.

## ServiceConfig
### Properties
* **allTrafficOnLatestRevision**: bool: Whether 100% of traffic is routed to the latest revision. On CreateFunction and UpdateFunction, when set to true, the revision being deployed will serve 100% of traffic, ignoring any traffic split settings, if any. On GetFunction, true will be returned if the latest revision is serving 100% of traffic.
* **availableCpu**: string: The number of CPUs used in a single container instance. Default value is calculated from available memory. Supports the same values as Cloud Run, see https://cloud.google.com/run/docs/reference/rest/v1/Container#resourcerequirements Example: "1" indicates 1 vCPU
* **availableMemory**: string: The amount of memory available for a function. Defaults to 256M. Supported units are k, M, G, Mi, Gi. If no unit is supplied the value is interpreted as bytes. See https://github.com/kubernetes/kubernetes/blob/master/staging/src/k8s.io/apimachinery/pkg/api/resource/quantity.go a full description.
* **environmentVariables**: [Record](#record): Environment variables that shall be available during function execution.
* **ingressSettings**: 'ALLOW_ALL' | 'ALLOW_INTERNAL_AND_GCLB' | 'ALLOW_INTERNAL_ONLY' | 'INGRESS_SETTINGS_UNSPECIFIED' | string: The ingress settings for the function, controlling what traffic can reach it.
* **maxInstanceCount**: int: The limit on the maximum number of function instances that may coexist at a given time. In some cases, such as rapid traffic surges, Cloud Functions may, for a short period of time, create more instances than the specified max instances limit. If your function cannot tolerate this temporary behavior, you may want to factor in a safety margin and set a lower max instances value than your function can tolerate. See the [Max Instances](https://cloud.google.com/functions/docs/max-instances) Guide for more details.
* **maxInstanceRequestConcurrency**: int: Sets the maximum number of concurrent requests that each instance can receive. Defaults to 1.
* **minInstanceCount**: int: The limit on the minimum number of function instances that may coexist at a given time. Function instances are kept in idle state for a short period after they finished executing the request to reduce cold start time for subsequent requests. Setting a minimum instance count will ensure that the given number of instances are kept running in idle state always. This can help with cold start times when jump in incoming request count occurs after the idle instance would have been stopped in the default case.
* **revision**: string: Output only. The name of service revision.
* **secretEnvironmentVariables**: [SecretEnvVar](#secretenvvar)[]: Secret environment variables configuration.
* **secretVolumes**: [SecretVolume](#secretvolume)[]: Secret volumes configuration.
* **securityLevel**: 'SECURE_ALWAYS' | 'SECURE_OPTIONAL' | 'SECURITY_LEVEL_UNSPECIFIED' | string: Security level configure whether the function only accepts https. This configuration is only applicable to 1st Gen functions with Http trigger. By default https is optional for 1st Gen functions; 2nd Gen functions are https ONLY.
* **service**: string: Output only. Name of the service associated with a Function. The format of this field is `projects/{project}/locations/{region}/services/{service}`
* **serviceAccountEmail**: string: The email of the service's service account. If empty, defaults to `{project_number}-compute@developer.gserviceaccount.com`.
* **timeoutSeconds**: int: The function execution timeout. Execution is considered failed and can be terminated if the function is not completed at the end of the timeout period. Defaults to 60 seconds.
* **uri**: string: Output only. URI of the Service deployed.
* **vpcConnector**: string: The Serverless VPC Access connector that this cloud function can connect to. The format of this field is `projects/*/locations/*/connectors/*`.
* **vpcConnectorEgressSettings**: 'ALL_TRAFFIC' | 'PRIVATE_RANGES_ONLY' | 'VPC_CONNECTOR_EGRESS_SETTINGS_UNSPECIFIED' | string: The egress settings for the connector, controlling what traffic is diverted through it.

## ServiceExternalIpsConfig
### Properties
* **enabled**: bool: Whether Services with ExternalIPs field are allowed or not.

## Settings
### Properties
* **activationPolicy**: 'ALWAYS' | 'NEVER' | 'ON_DEMAND' | 'SQL_ACTIVATION_POLICY_UNSPECIFIED' | string: The activation policy specifies when the instance is activated.
* **activeDirectoryConfig**: [SqlActiveDirectoryConfig](#sqlactivedirectoryconfig): Active Directory configuration.
* **authorizedGaeApplications**: string[]: The App Engine app IDs that can access this instance.
* **availabilityType**: 'REGIONAL' | 'SQL_AVAILABILITY_TYPE_UNSPECIFIED' | 'ZONAL' | string: Availability type.
* **backupConfiguration**: [BackupConfiguration](#backupconfiguration): Database instance backup configuration.
* **collation**: string: The name of server Instance collation.
* **crashSafeReplicationEnabled**: bool: Configuration specific to read replicas replication.
* **databaseFlags**: [DatabaseFlags](#databaseflags)[]: The database flags passed to the instance at startup.
* **dataDiskSizeGb**: string: The size of data disk, in GB.
* **dataDiskType**: 'HYPERDISK_BALANCED' | 'OBSOLETE_LOCAL_SSD' | 'PD_HDD' | 'PD_SSD' | 'SQL_DATA_DISK_TYPE_UNSPECIFIED' | string: The type of data disk.
* **ipConfiguration**: [IpConfiguration](#ipconfiguration): The default IAM policy for new databases created in the instance.
* **kind**: string: This is always sql#settings.
* **locationPreference**: [LocationPreference](#locationpreference): The location preference for the instance.
* **maintenanceWindow**: [MaintenanceWindow](#maintenancewindow): Maintenance window for the instance.
* **pricingPlan**: 'PACKAGE' | 'PER_USE' | 'SQL_PRICING_PLAN_UNSPECIFIED' | string: The pricing plan for this instance.
* **replicationType**: 'ASYNCHRONOUS' | 'SQL_REPLICATION_TYPE_UNSPECIFIED' | 'SYNCHRONOUS' | string: The type of replication this instance uses.
* **settingsVersion**: string: The version of instance settings.
* **storageAutoResize**: bool: Configuration to increase storage size automatically.
* **storageAutoResizeLimit**: string: The maximum size to which storage capacity can be automatically increased.
* **tier**: string: The tier of service for this instance.
* **userLabels**: [Record](#record): User-provided labels, represented as a dictionary.
* **version**: int: The version of instance settings.

## ShieldedInstanceConfig
### Properties
* **enableIntegrityMonitoring**: bool: Defines whether the instance has integrity monitoring enabled. Enabled by default.
* **enableSecureBoot**: bool: Defines whether the instance has Secure Boot enabled. Disabled by default.
* **enableVtpm**: bool: Defines whether the instance has the vTPM enabled. Enabled by default.

## ShieldedInstanceConfig
### Properties
* **enableIntegrityMonitoring**: bool: Defines whether the instance has integrity monitoring enabled
* **enableSecureBoot**: bool: Defines whether the instance has Secure Boot enabled

## ShieldedInstanceIntegrityPolicy
### Properties
* **updateAutoLearnPolicy**: bool: Updates the integrity policy baseline using the measurements from the VM instance's most recent boot.

## ShieldedNodes
### Properties
* **enabled**: bool: Whether Shielded Nodes features are enabled on all nodes in this cluster

## SoleTenantConfig
### Properties
* **nodeAffinities**: [NodeAffinity](#nodeaffinity)[]: List of node affinities associated with the sole tenant node pool

## Source
### Properties
* **gitUri**: string: If provided, get the source from GitHub repository. This option is valid only for GCF 1st Gen function. Example: https://github.com///blob//
* **repoSource**: [RepoSource](#reposource): If provided, get the source from this location in a Cloud Source Repository.
* **storageSource**: [StorageSource](#storagesource): If provided, get the source from this location in Google Cloud Storage.

## SourceProvenance
### Properties
* **gitUri**: string: A copy of the build's `source.git_uri`, if exists, with any commits resolved.
* **resolvedRepoSource**: [RepoSource](#reposource): A copy of the build's `source.repo_source`, if exists, with any revisions resolved.
* **resolvedStorageSource**: [StorageSource](#storagesource): A copy of the build's `source.storage_source`, if exists, with any generations resolved.

## SqlActiveDirectoryConfig
### Properties
* **domain**: string: The name of the domain directory.
* **kind**: string: This is always sql#activeDirectoryConfig.

## SQLAdminInstanceProperties
### Properties
* **gcpProjectId**: string: GCP Project Id
* **gcpProjectNumber**: string: GCP Project Number
* **gcpProperties**: [GcpSqlAdminInstanceProperties](#gcpsqladmininstanceproperties): GCP Properties
* **gcpRegion**: string: GCP Region
* **gcpSourceSchema**: string: GCP Source Schema
* **gcpTags**: [Record](#record): GCP Tags
* **provisioningState**: 'Accepted' | 'Canceled' | 'Failed' | 'Succeeded' | string | 'Deleting' | 'Provisioning' | 'Updating' | string (ReadOnly): The status of the last operation.
* **publicCloudConnectorsResourceId**: string: Public Cloud Connectors Resource ID
* **publicCloudResourceName**: string: Public Cloud Resource Name
* **resourceName**: string: Fully qualified resource name of the GCP resource

## SqlOutOfDiskReport
### Properties
* **sqlMinRecommendedIncreaseSizeGb**: int: Minimum recommended increase size in GB.
* **sqlOutOfDiskState**: 'NORMAL' | 'SOFT_SHUTDOWN' | 'SQL_OUT_OF_DISK_STATE_UNSPECIFIED' | string: Current out of disk state.

## SqlScheduledMaintenance
### Properties
* **canDefer**: bool: If the scheduled maintenance can be deferred.
* **canReschedule**: bool: If the scheduled maintenance can be rescheduled.
* **startTime**: string: The start time of any upcoming scheduled maintenance for this instance.

## SslCert
### Properties
* **cert**: string: PEM representation of the X.509 certificate.
* **certSerialNumber**: string: Serial number, as extracted from the certificate.
* **commonName**: string: User supplied name. Constrained to [a-zA-Z.-_ ]+.
* **createTime**: string: The time when the certificate was created in RFC 3339 format.
* **expirationTime**: string: The time when the certificate expires in RFC 3339 format.
* **instance**: string: Name of the database instance.
* **kind**: string: This is always sql#sslCert.
* **selfLink**: string: The URI of this resource.
* **sha1Fingerprint**: string: SHA-1 fingerprint of the certificate.

## StandardRolloutPolicy
### Properties
* **batchNodeCount**: int: Number of blue nodes to drain in a batch.
* **batchPercentage**: int: Percentage of the blue pool nodes to drain in a batch.
* **batchSoakDuration**: string: Soak time after each batch gets drained.

## StatefulHaConfig
### Properties
* **enabled**: bool: Whether the Stateful HA addon is enabled

## StatusCondition
### Properties
* **canonicalCode**: 'ABORTED' | 'ALREADY_EXISTS' | 'CANCELLED' | 'DATA_LOSS' | 'DEADLINE_EXCEEDED' | 'FAILED_PRECONDITION' | 'INTERNAL' | 'INVALID_ARGUMENT' | 'NOT_FOUND' | 'OK' | 'OUT_OF_RANGE' | 'PERMISSION_DENIED' | 'RESOURCE_EXHAUSTED' | 'UNAUTHENTICATED' | 'UNAVAILABLE' | 'UNIMPLEMENTED' | 'UNKNOWN' | string: Canonical code of the condition.
* **code**: 'CA_EXPIRING' | 'CLOUD_KMS_KEY_DESTROYED' | 'CLOUD_KMS_KEY_ERROR' | 'GCE_QUOTA_EXCEEDED' | 'GCE_STOCKOUT' | 'GKE_SERVICE_ACCOUNT_DELETED' | 'NODE_SERVICE_ACCOUNT_MISSING_PERMISSIONS' | 'SET_BY_OPERATOR' | 'UNKNOWN' | string: Machine-readable code indicating the condition state
* **message**: string: Human-readable message indicating details about the condition

## StorageSource
### Properties
* **bucket**: string: Google Cloud Storage bucket containing the source (see [Bucket Name Requirements](https://cloud.google.com/storage/docs/bucket-naming#requirements)).
* **generation**: string: Google Cloud Storage generation for the object. If the generation is omitted, the latest generation will be used.
* **object**: string: Google Cloud Storage object containing the source. This object must be a gzipped archive file (`.tar.gz`) containing source to build.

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

## TableReference
### Properties
* **datasetId**: string (Required): The ID of the dataset containing this table
* **projectId**: string (Required): The ID of the project containing this table
* **tableId**: string (Required): The ID of the table

## Tags
### Properties
* **fingerprint**: string: Specifies a fingerprint for this request, which is essentially a hash of the tags' contents and used for optimistic locking. The fingerprint is initially generated by Compute Engine and changes after every request to modify or update tags. You must always provide an up-to-date fingerprint hash in order to update or change tags. To see the latest fingerprint, make get() request to the instance.
* **items**: string[]: An array of tags. Each tag must be 1-63 characters long, and comply with RFC1035.

## TimeWindow
### Properties
* **endTime**: string: The end time of the time window
* **startTime**: string: The start time of the time window

## TypeSpec.Record
### Properties
### Additional Properties
* **Additional Properties Type**: [MaintenanceExclusion](#maintenanceexclusion)

## UpcomingMaintenance
### Properties
* **canReschedule**: bool: Indicates if the maintenance can be customer triggered.
* **latestWindowStartTime**: string: The latest time for the planned maintenance window to start. This timestamp value is in RFC3339 text format.
* **maintenanceStatus**: 'ONGOING' | 'PENDING' | 'UNKNOWN' | string: Maintenance Status.
* **type**: 'MULTIPLE' | 'SCHEDULED' | 'UNKNOWN_TYPE' | 'UNSCHEDULED' | string: Defines the type of maintenance.
* **windowEndTime**: string: The time by which the maintenance disruption will be completed. This timestamp value is in RFC3339 text format.
* **windowStartTime**: string: The current start time of the maintenance window. This timestamp value is in RFC3339 text format.

## UpdateInfo
### Properties
* **blueGreenInfo**: [BlueGreenInfo](#bluegreeninfo): Information about a blue-green upgrade.

## UpgradeSettings
### Properties
* **blueGreenSettings**: [BlueGreenSettings](#bluegreensettings): Settings for blue-green upgrade.
* **maxSurge**: int: The maximum number of nodes that can be created beyond the current size of the node pool during the upgrade process.
* **maxUnavailable**: int: The maximum number of nodes that can be simultaneously unavailable during the upgrade process.
* **strategy**: 'BLUE_GREEN' | 'NODE_POOL_UPDATE_STRATEGY_UNSPECIFIED' | 'SHORT_LIVED' | 'SURGE' | string: Update strategy of the node pool.

## VerticalPodAutoscaling
### Properties
* **enabled**: bool: Enables vertical pod autoscaling

## VirtualNic
### Properties
* **enabled**: bool: Whether gVNIC features are enabled in the node pool

## WindowsNodeConfig
### Properties
* **osVersion**: 'OS_VERSION_LTSC2019' | 'OS_VERSION_LTSC2022' | 'OS_VERSION_UNSPECIFIED' | string: OSVersion specifies the Windows node config to be used on the node

## WorkloadIdentityConfig
### Properties
* **workloadPool**: string: The workload pool to attach all Kubernetes service accounts to

## WorkloadMetadataConfig
### Properties
* **mode**: 'GCE_METADATA' | 'GKE_METADATA' | 'MODE_UNSPECIFIED' | string: Mode is the configuration for how to expose metadata to workloads running on the node pool

