# FtpClient

Performs file transfer operations on an FTP server.

citrus-ftp FTP 5.2.1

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
| `timeout` | `integer` | The endpoint timeout when waiting for messages. |

### Security

| Property | Type | Description |
| --- | --- | --- |
| `password` | `string` | Sets the user password. |
| `username` | `string` | Sets the user name. |

### Advanced

| Property | Type | Description |
| --- | --- | --- |
| `correlator` | `string` | Sets the message correlator. |

### Errorhandler

| Property | Type | Description |
| --- | --- | --- |
| `errorHandlingStrategy` | `string` | Sets the error handling strategy. |