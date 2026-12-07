# RmiServer

Exposes remote Java interfaces through RMI and handles incoming method invocations.

citrus-rmi RMI 5.2.1

* * *

## Configuration Properties

### Common

| Property | Type | Description |
| --- | --- | --- |
| `autoStart` | `boolean` | When enabled the server is automatically started after creation. |
| `binding` | `string` | Sets the service binding name in the RMI registry. |
| `correlator` | `string` | Sets the message correlator. |
| `createRegistry` | `boolean` | Controls whether the RMI server creates a local registry when none is provided. |
| `host` | `string` | Sets the RMI service registry host. |
| `marshaller` | `string` | Sets the RMI message marshaller as a bean reference. |
| `messageConverter` | `string` | Sets the message converter. |
| `method` | `string` | Sets the remote method name. |
| `name` | `string` | The name of the endpoint |
| `pollingInterval` | `integer` | Sets the polling interval. |
| `port` | `integer` | Sets the RMI service registry port. |
| `registry` | `string` | Sets the RMI service registry as a bean reference. |
| `remoteInterfaces` | `string` | List of remote interfaces as fully qualified class names, separated by commas. |
| `serverUrl` | `string` | Sets the RMI server URL, including host, port, and service binding. |
| `timeout` | `integer` | The server timeout. |

### Advanced

| Property | Type | Description |
| --- | --- | --- |
| `debugLogging` | `boolean` | When enabled the server prints debug logging output. |
| `endpointAdapter` | `string` | Sets a custom endpoint adapter to handle requests. |