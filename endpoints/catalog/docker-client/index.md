# ![](/img/icons/docker.png) DockerClient

Executes Docker commands on a Docker daemon and returns command results.

citrus-docker Docker 5.2.1

* * *

## Configuration Properties

### Common

| Property | Type | Description |
| --- | --- | --- |
| `name` | `string` | The name of the endpoint |
| `registry` | `string` | The Docker registry URL. |
| `url` | `string` | The Docker host engine URL. |
| `version` | `string` | The Docker client version. |

### Security

| Property | Type | Description |
| --- | --- | --- |
| `certPath` | `string` | Sets the path to the client certificate. |
| `email` | `string` | The Docker client email. |
| `password` | `string` | The Docker client password. |
| `username` | `string` | The Docker client username. |
| `verifyTls` | `boolean` | When enabled the client verifies the Docker host TLS. |

### Advanced

| Property | Type | Description |
| --- | --- | --- |
| `configPath` | `string` | Sets the path to the client configuration file. |