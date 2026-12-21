# Microsoft.GuestConfiguration @ 2026-03-19-preview

## Resource Microsoft.GuestConfiguration/applications@2026-03-19-preview
* **Readable Scope(s)**: Extension
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-03-19-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {maxLength: 128, pattern: "^[a-zA-Z0-9][-a-zA-Z0-9_.]*[a-zA-Z0-9]$"} (Required, DeployTimeConstant): The resource name
* **properties**: [ApplicationProperties](#applicationproperties) (ReadOnly): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.GuestConfiguration/applications' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.GuestConfiguration/certificates@2026-03-19-preview
* **Readable Scope(s)**: Extension
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-03-19-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {maxLength: 128, pattern: "^[a-zA-Z0-9][-a-zA-Z0-9_.]*[a-zA-Z0-9]$"} (Required, DeployTimeConstant): The resource name
* **properties**: [CertificateProperties](#certificateproperties) (ReadOnly): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.GuestConfiguration/certificates' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.GuestConfiguration/deviceInfos@2026-03-19-preview
* **Readable Scope(s)**: Extension
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-03-19-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {maxLength: 128, pattern: "^[a-zA-Z0-9][-a-zA-Z0-9_.]*[a-zA-Z0-9]$"} (Required, DeployTimeConstant): The resource name
* **properties**: [DeviceInfoProperties](#deviceinfoproperties) (ReadOnly): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.GuestConfiguration/deviceInfos' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.GuestConfiguration/firmwareResources@2026-03-19-preview
* **Readable Scope(s)**: Extension
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-03-19-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {maxLength: 128, pattern: "^[a-zA-Z0-9][-a-zA-Z0-9_.]*[a-zA-Z0-9]$"} (Required, DeployTimeConstant): The resource name
* **properties**: [FirmwareResourceProperties](#firmwareresourceproperties) (ReadOnly): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.GuestConfiguration/firmwareResources' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.GuestConfiguration/groups@2026-03-19-preview
* **Readable Scope(s)**: Extension
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-03-19-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {maxLength: 128, pattern: "^[a-zA-Z0-9][-a-zA-Z0-9_.]*[a-zA-Z0-9]$"} (Required, DeployTimeConstant): The resource name
* **properties**: [GroupProperties](#groupproperties) (ReadOnly): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.GuestConfiguration/groups' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.GuestConfiguration/services@2026-03-19-preview
* **Readable Scope(s)**: Extension
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-03-19-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {maxLength: 128, pattern: "^[a-zA-Z0-9][-a-zA-Z0-9_.]*[a-zA-Z0-9]$"} (Required, DeployTimeConstant): The resource name
* **properties**: [ServiceProperties](#serviceproperties) (ReadOnly): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.GuestConfiguration/services' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.GuestConfiguration/users@2026-03-19-preview
* **Readable Scope(s)**: Extension
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-03-19-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {maxLength: 128, pattern: "^[a-zA-Z0-9][-a-zA-Z0-9_.]*[a-zA-Z0-9]$"} (Required, DeployTimeConstant): The resource name
* **properties**: [UserProperties](#userproperties) (ReadOnly): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.GuestConfiguration/users' (ReadOnly, DeployTimeConstant): The resource type

## Resource Microsoft.GuestConfiguration/windowsRoles@2026-03-19-preview
* **Readable Scope(s)**: Extension
* **Writable Scope(s)**: None
### Properties
* **apiVersion**: '2026-03-19-preview' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string {maxLength: 128, pattern: "^[a-zA-Z0-9][-a-zA-Z0-9_.]*[a-zA-Z0-9]$"} (Required, DeployTimeConstant): The resource name
* **properties**: [WindowsRoleProperties](#windowsroleproperties) (ReadOnly): The resource-specific properties for this resource.
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.GuestConfiguration/windowsRoles' (ReadOnly, DeployTimeConstant): The resource type

## ApplicationProperties
### Properties
* **applicationType**: string (ReadOnly): Application type classification.
* **architecture**: string (ReadOnly): CPU architecture of the installed package.
* **description**: string (ReadOnly): Free-text description of the application.
* **displayName**: string (ReadOnly): Human-readable display name of the application.
* **installDate**: string (ReadOnly): Date and time the application was installed.
* **installLocation**: string (ReadOnly): Filesystem path where the application is installed.
* **installSource**: string (ReadOnly): Original media path or URL the installer was run from.
* **lastObservedAt**: string (ReadOnly): The date and time when the inventory item was last observed on the machine.
* **packageCode**: string (ReadOnly): Package code that identifies the installed package.
* **packageSource**: string (ReadOnly): Source from which the application package was installed.
* **productCode**: string (ReadOnly): Product code that identifies the installed application.
* **publisher**: string (ReadOnly): Vendor or publisher of the application.
* **uninstallString**: string (ReadOnly): Registry-derived command to remove the application.
* **url**: string (ReadOnly): URL associated with the installed application.
* **version**: string (ReadOnly): Installed version string.

## CertificateProperties
### Properties
* **eku**: string[] (ReadOnly): Extended key usage purposes (Server Auth, Client Auth, Code Signing, etc.).
* **hasPrivateKey**: bool (ReadOnly): Whether the certificate has an associated private key.
* **issuer**: string (ReadOnly): Distinguished name of the certificate authority that issued the certificate.
* **keyAlgorithm**: string (ReadOnly): Public key algorithm type.
* **keySize**: int (ReadOnly): Length of the public key in bits.
* **keyUsage**: string[] (ReadOnly): Key usage flags defining permitted cryptographic operations.
* **lastObservedAt**: string (ReadOnly): The date and time when the inventory item was last observed on the machine.
* **notAfter**: string (ReadOnly): Expiration date of the certificate.
* **notBefore**: string (ReadOnly): Start date of the certificate validity period.
* **san**: string[] (ReadOnly): Subject alternative names (SANs) from the certificate.
* **serialNumber**: string (ReadOnly): Serial number assigned to the certificate by its issuer.
* **subject**: string (ReadOnly): Subject distinguished name of the certificate.
* **thumbprint**: string (ReadOnly): SHA-1 hash of the certificate (legacy thumbprint).

## DeviceInfoProperties
### Properties
* **biosReleaseDate**: string (ReadOnly): The BIOS release date reported by the system.
* **biosVersion**: string (ReadOnly): The BIOS version reported by the system.
* **lastObservedAt**: string (ReadOnly): The date and time when the inventory item was last observed on the machine.
* **systemManufacturer**: string (ReadOnly): The system manufacturer name.
* **systemProductName**: string (ReadOnly): The system product name.

## FirmwareResourceProperties
### Properties
* **firmwareClasses**: string[] (ReadOnly): The list of firmware class identifiers (typically GUIDs).
* **lastObservedAt**: string (ReadOnly): The date and time when the inventory item was last observed on the machine.

## GroupProperties
### Properties
* **comment**: string (ReadOnly): Free-text comment describing the group's purpose.
* **groupId**: string (ReadOnly): Unique identifier for the group.
* **lastObservedAt**: string (ReadOnly): The date and time when the inventory item was last observed on the machine.
* **localAccount**: bool (ReadOnly): Whether this group is a local account.
* **members**: string[] (ReadOnly): List of user accounts and/or nested groups that are members of this group.

## ServiceProperties
### Properties
* **acceptPause**: bool (ReadOnly): Whether the service can be paused and resumed.
* **acceptStop**: bool (ReadOnly): Whether the service can be stopped.
* **checkPoint**: int (ReadOnly): The checkpoint value from the last service state update.
* **delayedAutoStart**: bool (ReadOnly): Whether automatic startup is delayed.
* **description**: string (ReadOnly): Free-text summary of what the service does.
* **desktopInteract**: bool (ReadOnly): Whether the service can interact with the desktop.
* **displayName**: string (ReadOnly): Human-readable name shown in the Services console.
* **errorControl**: string (ReadOnly): Severity of the error if this service fails to start during startup.
* **exitCode**: int (ReadOnly): The exit code from the last service termination.
* **lastObservedAt**: string (ReadOnly): The date and time when the inventory item was last observed on the machine.
* **pathName**: string (ReadOnly): Fully qualified path to the service binary.
* **processId**: int (ReadOnly): The OS process ID (PID) of the running service instance.
* **serviceType**: string (ReadOnly): Classification of the service (own process, shared, kernel driver, etc.).
* **started**: bool (ReadOnly): Whether the service has started.
* **startType**: string (ReadOnly): How the service is configured to launch (Auto, Manual, Disabled).
* **state**: string (ReadOnly): Detailed runtime state including transitional states.
* **status**: string (ReadOnly): Current runtime state: Running, Stopped, Paused.
* **userName**: string (ReadOnly): The account name under which the service runs.

## SystemData
### Properties
* **createdAt**: string: The timestamp of resource creation (UTC).
* **createdBy**: string: The identity that created the resource.
* **createdByType**: 'Application' | 'Key' | 'ManagedIdentity' | 'User' | string: The type of identity that created the resource.
* **lastModifiedAt**: string: The timestamp of resource last modification (UTC)
* **lastModifiedBy**: string: The identity that last modified the resource.
* **lastModifiedByType**: 'Application' | 'Key' | 'ManagedIdentity' | 'User' | string: The type of identity that last modified the resource.

## UserProperties
### Properties
* **accountExpires**: string (ReadOnly): The date when the entire account expires.
* **description**: string (ReadOnly): Free-text description of the account's purpose.
* **domain**: string (ReadOnly): The domain or machine name the account belongs to.
* **enabled**: bool (ReadOnly): Whether the account is currently active and can log in.
* **fullName**: string (ReadOnly): The full display name of the user.
* **lastObservedAt**: string (ReadOnly): The date and time when the inventory item was last observed on the machine.
* **lockout**: bool (ReadOnly): Whether the account is currently locked out.
* **passwordExpires**: bool (ReadOnly): Whether the account's password has an expiration date set.
* **passwordExpiresInUTC**: string (ReadOnly): Password expiration time in UTC.
* **passwordLastSet**: string (ReadOnly): The date and time when the password was last changed.
* **passwordRequired**: bool (ReadOnly): Whether a password is required to log in.
* **sid**: string (ReadOnly): The Security Identifier — unique, immutable ID.
* **userPasswordChangePermission**: bool (ReadOnly): Whether the user is allowed to change their own password.

## WindowsRoleProperties
### Properties
* **dependsOn**: string[] (ReadOnly): Roles or features that this Windows role depends on.
* **description**: string (ReadOnly): Free-text description of the feature's purpose.
* **displayName**: string (ReadOnly): Human-readable display name of the feature.
* **installedState**: string (ReadOnly): Current installation state of the feature on this machine.
* **lastObservedAt**: string (ReadOnly): The date and time when the inventory item was last observed on the machine.
* **parentRole**: string (ReadOnly): Parent role of this Windows role.
* **path**: string (ReadOnly): Installation path of the Windows role.
* **subFeatures**: string[] (ReadOnly): Child features included in this Windows role.

