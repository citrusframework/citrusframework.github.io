# FtpServer

Simulates an FTP server for testing client file transfer operations.

citrus-ftp FTP 5.2.1

* * *

## Configuration Properties

### Common

| Property | Type | Description |
| --- | --- | --- |
| `autoConnect` | `boolean` | When enabled the server uses automatic connect mode. |
| `autoHandleCommands` | `string` | Enables the auto handle commands mode. |
| `autoLogin` | `boolean` | When enabled the server uses automatic login mode. |
| `autoReadFiles` | `boolean` | When enabled the client automatically reads new files. |
| `autoStart` | `boolean` | When enabled the server is automatically started after creation. |
| `host` | `string` | The Ftp server host. |
| `localPassiveMode` | `boolean` | Enables the local passive mode. |
| `name` | `string` | The name of the endpoint |
| `port` | `integer` | The Ftp server port. |
| `timeout` | `integer` | The server timeout. |
| `user` | `string` | Sets the allowed user name. |

### Security

| Property | Type | Description |
| --- | --- | --- |
| `password` | `string` | Sets the allowed user password. |

### Advanced

| Property | Type | Description |
| --- | --- | --- |
| `correlator` | `string` | Sets the message correlator. |
| `debugLogging` | `boolean` | When enabled the server prints debug logging output. |
| `endpointAdapter` | `string` | Sets a custom endpoint adapter to handle requests. |
| `listenerFactory` | `string` | Sets a custom listener factory implementation. |
| `marshaller` | `string` | Sets a custom Ftp message marshaller. |
| `server` | `string` | Sets the Ftp server implementation. |
| `userManager` | `string` | Sets a custom user manager implementation. |
| `userManagerProperties` | `string` | Loads user manage properties from a file resource. |

### Errorhandler

| Property | Type | Description |
| --- | --- | --- |
| `errorHandlingStrategy` | `string` | Sets the error handling strategy. |