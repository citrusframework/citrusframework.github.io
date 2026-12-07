# ![](/img/icons/kubernetes.png) KubernetesClient

Executes Kubernetes resource operations and returns command results.

citrus-kubernetes Kubernetes 5.2.1

* * *

## Configuration Properties

### Common

| Property | Type | Description |
| --- | --- | --- |
| `name` | `string` | The name of the endpoint |
| `namespace` | `string` | Sets the namespace on the cluster. |

### Security

| Property | Type | Description |
| --- | --- | --- |
| `certFile` | `string` | Sets the client certificate. |
| `oAuthToken` | `string` | Sets the OAuth token used to connect to the Kubernetes cluster. |
| `password` | `string` | Sets the user password used to connect to the Kubernetes cluster. |
| `username` | `string` | Sets the user name used to connect to the Kubernetes cluster. |

### Advanced

| Property | Type | Description |
| --- | --- | --- |
| `client` | `string` | Sets the reference to the Kubernetes client implementation. |
| `jsonMapper` | `string` | Sets the JSON mapper. |
| `messageConverter` | `string` | Sets the message converter as a bean reference. |
| `url` | `string` | Sets the master URL in the client configuration. |
| `version` | `string` | Sets the Kubernetes client version. |