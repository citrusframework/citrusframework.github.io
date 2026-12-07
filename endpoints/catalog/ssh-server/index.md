# ![](/img/icons/ssh.png) SshServer

Simulates an SSH server for testing client command execution.

citrus-ssh SSH 5.2.1

* * *

## Configuration Properties

### Common

| Property | Type | Description |
| --- | --- | --- |
| `allowedKeyPath` | `string` | Sets the allowed key path. |
| `autoStart` | `boolean` | When enabled the server is automatically started after creation. |
| `hostKeyPath` | `string` | Sets the host key path |
| `marshaller` | `string` | Sets the marshaller as a bean reference. |
| `messageConverter` | `string` | Sets the message converter. |
| `name` | `string` | The name of the endpoint |
| `password` | `string` | Sets the password. |
| `pollingInterval` | `integer` | Sets the polling interval. |
| `port` | `integer` | Sets the port. |
| `timeout` | `integer` | The server timeout. |
| `user` | `string` | Sets the username. |
| `userHomePath` | `string` | Sets the user home path |

### Advanced

| Property | Type | Description |
| --- | --- | --- |
| `debugLogging` | `boolean` | When enabled the server prints debug logging output. |
| `endpointAdapter` | `string` | Sets a custom endpoint adapter to handle requests. |