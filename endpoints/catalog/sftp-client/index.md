# SftpClient

Performs secure file transfer operations on an SFTP server.

citrus-ftp SFTP 5.2.1

* * *

## Configuration Properties

### Common

| Property | Type | Description |
| --- | --- | --- |
| `autoReadFiles` | `boolean` | When enabled the client automatically reads new files. |
| `host` | `string` | The Ftp server host. |
| `localPassiveMode` | `boolean` | SEnables the local passive mode. |
| `name` | `string` | The name of the endpoint |
| `pollingInterval` | `integer` | Sets the polling interval when consuming messages. |
| `port` | `integer` | The Ftp server port. |
| `sessionConfigs` | `object` | The session configuration. |
| `timeout` | `integer` | The endpoint timeout when waiting for messages. |

### Security

| Property | Type | Description |
| --- | --- | --- |
| `knownHosts` | `string` | List of known hosts. |
| `password` | `string` | Sets the user password. |
| `preferredAuthentications` | `string` | Sets the preferred authentication mechanism. |
| `privateKeyPassword` | `string` | Sets the private key password. |
| `privateKeyPath` | `string` | Sets the private key path. |
| `strictHostChecking` | `boolean` | Enable strict host checking. |
| `username` | `string` | Sets the user name. |

### Advanced

| Property | Type | Description |
| --- | --- | --- |
| `correlator` | `string` | Sets the message correlator. |

### Errorhandler

| Property | Type | Description |
| --- | --- | --- |
| `errorHandlingStrategy` | `string` | Sets the error handling strategy. |