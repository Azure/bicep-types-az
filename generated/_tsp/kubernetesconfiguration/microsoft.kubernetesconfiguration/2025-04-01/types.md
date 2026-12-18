# Microsoft.KubernetesConfiguration @ 2025-04-01

## Resource Microsoft.KubernetesConfiguration/fluxConfigurations@2025-04-01
* **Readable Scope(s)**: Extension
* **Writable Scope(s)**: Extension
### Properties
* **apiVersion**: '2025-04-01' (ReadOnly, DeployTimeConstant): The resource api version
* **id**: string (ReadOnly, DeployTimeConstant): The resource id
* **name**: string (Required, DeployTimeConstant): The resource name
* **properties**: [FluxConfigurationProperties](#fluxconfigurationproperties): Properties to create a Flux Configuration resource
* **systemData**: [SystemData](#systemdata) (ReadOnly): Azure Resource Manager metadata containing createdBy and modifiedBy information.
* **type**: 'Microsoft.KubernetesConfiguration/fluxConfigurations' (ReadOnly, DeployTimeConstant): The resource type

## AzureBlobDefinition
### Properties
* **accountKey**: null | string {sensitive}: The account key (shared key) to access the storage account
* **containerName**: null | string: The Azure Blob container name to sync from the url endpoint for the flux configuration.
* **localAuthRef**: null | string: Name of a local secret on the Kubernetes cluster to use as the authentication secret rather than the managed or user-provided configuration secrets.
* **managedIdentity**: [ManagedIdentityDefinition](#managedidentitydefinition): Parameters to authenticate using a Managed Identity.
* **sasToken**: null | string {sensitive}: The Shared Access token to access the storage container
* **servicePrincipal**: [ServicePrincipalDefinition](#serviceprincipaldefinition): Parameters to authenticate using Service Principal.
* **syncIntervalInSeconds**: int | null: The interval at which to re-reconcile the cluster Azure Blob source with the remote.
* **timeoutInSeconds**: int | null: The maximum time to attempt to reconcile the cluster Azure Blob source with the remote.
* **url**: null | string: The URL to sync for the flux configuration Azure Blob storage account.

## BucketDefinition
### Properties
* **accessKey**: null | string: Plaintext access key used to securely access the S3 bucket
* **bucketName**: string: The bucket name to sync from the url endpoint for the flux configuration.
* **insecure**: bool: Specify whether to use insecure communication when puling data from the S3 bucket.
* **localAuthRef**: null | string: Name of a local secret on the Kubernetes cluster to use as the authentication secret rather than the managed or user-provided configuration secrets.
* **syncIntervalInSeconds**: int | null: The interval at which to re-reconcile the cluster bucket source with the remote.
* **timeoutInSeconds**: int | null: The maximum time to attempt to reconcile the cluster bucket source with the remote.
* **url**: string: The URL to sync for the flux configuration S3 bucket.

## FluxConfigurationProperties
### Properties
* **azureBlob**: [AzureBlobDefinition](#azureblobdefinition): Parameters to reconcile to the AzureBlob source kind type.
* **bucket**: [BucketDefinition](#bucketdefinition): Parameters to reconcile to the Bucket source kind type.
* **complianceState**: 'Compliant' | 'Non-Compliant' | 'Pending' | 'Suspended' | 'Unknown' | string (ReadOnly): Combined status of the Flux Kubernetes resources created by the fluxConfiguration or created by the managed objects.
* **configurationProtectedSettings**: [Record](#record) | null: Key-value pairs of protected configuration settings for the configuration
* **errorMessage**: null | string (ReadOnly): Error message returned to the user in the case of provisioning failure.
* **gitRepository**: [GitRepositoryDefinition](#gitrepositorydefinition): Parameters to reconcile to the GitRepository source kind type.
* **kustomizations**: [TypeSpec.Record](#typespecrecord) | null: Array of kustomizations used to reconcile the artifact pulled by the source type on the cluster.
* **namespace**: string: The namespace to which this configuration is installed to. Maximum of 253 lower case alphanumeric characters, hyphen and period only.
* **ociRepository**: [OCIRepositoryDefinition](#ocirepositorydefinition): Parameters to reconcile to the OCIRepository source kind type.
* **provisioningState**: 'Canceled' | 'Creating' | 'Deleting' | 'Failed' | 'Succeeded' | 'Updating' | string (ReadOnly): Status of the creation of the fluxConfiguration.
* **reconciliationWaitDuration**: null | string: Maximum duration to wait for flux configuration reconciliation. E.g PT1H, PT5M, P1D
* **repositoryPublicKey**: null | string (ReadOnly): Public Key associated with this fluxConfiguration (either generated within the cluster or provided by the user).
* **scope**: 'cluster' | 'namespace' | string: Scope at which the operator will be installed.
* **sourceKind**: 'AzureBlob' | 'Bucket' | 'GitRepository' | 'OCIRepository' | string: Source Kind to pull the configuration data from.
* **sourceSyncedCommitId**: null | string (ReadOnly): Branch and/or SHA of the source commit synced with the cluster.
* **sourceUpdatedAt**: null | string (ReadOnly): Datetime the fluxConfiguration synced its source on the cluster.
* **statuses**: [ObjectStatusDefinition](#objectstatusdefinition)[] | null (ReadOnly): Statuses of the Flux Kubernetes resources created by the fluxConfiguration or created by the managed objects provisioned by the fluxConfiguration.
* **statusUpdatedAt**: null | string (ReadOnly): Datetime the fluxConfiguration synced its status on the cluster with Azure.
* **suspend**: bool: Whether this configuration should suspend its reconciliation of its kustomizations and sources.
* **waitForReconciliation**: bool | null: Whether flux configuration deployment should wait for cluster to reconcile the kustomizations.

## GitRepositoryDefinition
### Properties
* **httpsCACert**: null | string: Base64-encoded HTTPS certificate authority contents used to access git private git repositories over HTTPS
* **httpsUser**: null | string: Plaintext HTTPS username used to access private git repositories over HTTPS
* **localAuthRef**: null | string: Name of a local secret on the Kubernetes cluster to use as the authentication secret rather than the managed or user-provided configuration secrets.
* **provider**: 'Azure' | 'Generic' | 'GitHub' | string | null: Name of the provider used for authentication.
* **repositoryRef**: [RepositoryRefDefinition](#repositoryrefdefinition): The source reference for the GitRepository object.
* **sshKnownHosts**: null | string: Base64-encoded known_hosts value containing public SSH keys required to access private git repositories over SSH
* **syncIntervalInSeconds**: int | null: The interval at which to re-reconcile the cluster git repository source with the remote.
* **timeoutInSeconds**: int | null: The maximum time to attempt to reconcile the cluster git repository source with the remote.
* **url**: null | string: The URL to sync for the flux configuration git repository.

## LayerSelectorDefinition
### Properties
* **mediaType**: null | string: The first layer matching the specified media type will be used.
* **operation**: 'copy' | 'extract' | string | null: The operation to be performed on the selected layer. The default value is 'extract', but it can be set to 'copy'.

## ManagedIdentityDefinition
### Properties
* **clientId**: null | string: The client Id for authenticating a Managed Identity.

## OCIRepositoryDefinition
### Properties
* **insecure**: bool: Specify whether to allow connecting to a non-TLS HTTP container registry.
* **layerSelector**: [LayerSelectorDefinition](#layerselectordefinition): The layer to be pulled from the OCI artifact.
* **localAuthRef**: null | string: Name of a local secret on the Kubernetes cluster to use as the authentication secret rather than the managed or user-provided configuration secrets.
* **repositoryRef**: [OCIRepositoryRefDefinition](#ocirepositoryrefdefinition): The source reference for the OCIRepository object.
* **serviceAccountName**: null | string: The service account name to authenticate with the OCI repository.
* **syncIntervalInSeconds**: int | null: The interval at which to re-reconcile the cluster OCI repository source with the remote.
* **timeoutInSeconds**: int | null: The maximum time to attempt to reconcile the cluster OCI repository source with the remote.
* **tlsConfig**: [TlsConfigDefinition](#tlsconfigdefinition): Parameters to authenticate using TLS config for OCI repository.
* **url**: null | string: The URL to sync for the flux configuration OCI repository.
* **useWorkloadIdentity**: bool: Specifies whether to use Workload Identity to authenticate with the OCI repository.
* **verify**: [VerifyDefinition](#verifydefinition): Verification of the authenticity of an OCI Artifact.

## OCIRepositoryRefDefinition
### Properties
* **digest**: null | string: The image digest to pull from OCI repository, the value should be in the format ‘sha256:’. This takes precedence over semver.
* **semver**: null | string: The semver range used to match against OCI repository tags. This takes precedence over tag.
* **tag**: null | string: The OCI repository image tag name to pull. This defaults to 'latest'.

## RepositoryRefDefinition
### Properties
* **branch**: null | string: The git repository branch name to checkout.
* **commit**: null | string: The commit SHA to checkout. This value must be combined with the branch name to be valid. This takes precedence over semver.
* **semver**: null | string: The semver range used to match against git repository tags. This takes precedence over tag.
* **tag**: null | string: The git repository tag name to checkout. This takes precedence over branch.

## ServicePrincipalDefinition
### Properties
* **clientCertificate**: null | string {sensitive}: Base64-encoded certificate used to authenticate a Service Principal
* **clientCertificatePassword**: null | string {sensitive}: The password for the certificate used to authenticate a Service Principal
* **clientCertificateSendChain**: bool: Specifies whether to include x5c header in client claims when acquiring a token to enable subject name / issuer based authentication for the Client Certificate
* **clientId**: null | string: The client Id for authenticating a Service Principal.
* **clientSecret**: null | string {sensitive}: The client secret for authenticating a Service Principal
* **tenantId**: null | string: The tenant Id for authenticating a Service Principal

## SystemData
### Properties
* **createdAt**: string: The timestamp of resource creation (UTC).
* **createdBy**: string: The identity that created the resource.
* **createdByType**: 'Application' | 'Key' | 'ManagedIdentity' | 'User' | string: The type of identity that created the resource.
* **lastModifiedAt**: string: The timestamp of resource last modification (UTC)
* **lastModifiedBy**: string: The identity that last modified the resource.
* **lastModifiedByType**: 'Application' | 'Key' | 'ManagedIdentity' | 'User' | string: The type of identity that last modified the resource.

## TlsConfigDefinition
### Properties
* **caCertificate**: null | string {sensitive}: Base64-encoded CA certificate used to verify the server.
* **clientCertificate**: null | string {sensitive}: Base64-encoded certificate used to authenticate a client with the OCI repository.
* **privateKey**: null | string {sensitive}: Base64-encoded private key used to authenticate a client with the OCI repository.

## VerifyDefinition
### Properties
* **matchOidcIdentity**: [MatchOidcIdentityDefinition](#matchoidcidentitydefinition)[] | null: Array defining the criteria for matching the identity while verifying an OCI artifact.
* **provider**: string: Verification provider name.
* **verificationConfig**: [Record](#record) | null: An object containing trusted public keys of trusted authors.

