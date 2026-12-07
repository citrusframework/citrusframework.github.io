# SftpServer

Simulates an SFTP or SCP server for testing secure file transfer operations.

citrus-ftp SFTP 5.2.1

* * *

## Configuration Properties

### Common

| Property | Type | Description |
| --- | --- | --- |
| `autoConnect` | `boolean` | When enabled the server uses automatic connect mode. |
| `autoLogin` | `boolean` | When enabled the server uses automatic login mode. |
| `autoStart` | `boolean` | When enabled the server is automatically started after creation. |
| `name` | `string` | The name of the endpoint |
| `pollingInterval` | `integer` | Sets the polling interval when consuming messages. |
| `port` | `integer` | The Ftp server port. |
| `sessionConfigs` | `object` | The session configuration. |
| `timeout` | `integer` | The server timeout. |
| `userHomePath` | `string` | Sets the user home path directory. |

### Security

| Property | Type | Description |
| --- | --- | --- |
| `allowedKeyPath` | `string` | Sets the allowed key certificate path. |
| `hostKeyPath` | `string` | Sets the host key certificate path. |
| `knownHosts` | `string` | List of known hosts. |
| `password` | `string` | Sets the allowed user password. |
| `preferredAuthentications` | `string` | Sets the preferred authentication mechanism. |
| `privateKeyPassword` | `string` | Sets the private key password. |
| `privateKeyPath` | `string` | Sets the private key certificate path. |
| `strictHostChecking` | `boolean` | Enable strict host checking. |
| `user` | `string` | Sets the allowed user name. |

### Advanced

| Property | Type | Description |
| --- | --- | --- |
| `debugLogging` | `boolean` | When enabled the server prints debug logging output. |
| `endpointAdapter` | `string` | Sets a custom endpoint adapter to handle requests. |