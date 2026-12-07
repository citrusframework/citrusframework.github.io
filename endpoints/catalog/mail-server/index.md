# MailServer

Simulates a mail server for receiving and validating email messages.

citrus-mail Mail 5.2.1

* * *

## Configuration Properties

### Common

| Property | Type | Description |
| --- | --- | --- |
| `autoStart` | `boolean` | When enabled the server is automatically started after creation. |
| `marshallerType` | `string` | The mail message data format (XML or JSON). |
| `name` | `string` | The name of the endpoint |
| `port` | `integer` | The mail server port. |
| `timeout` | `integer` | The server timeout. |

### Security

| Property | Type | Description |
| --- | --- | --- |
| `authRequired` | `boolean` | When enabled users must authenticate with the server. |
| `autoAccept` | `boolean` | When enabled server will auto accept client connections. |
| `knownUsers` | `array[string]` | Sets a list of known users that will be accepted when establishing a connection. |

### Advanced

| Property | Type | Description |
| --- | --- | --- |
| `debugLogging` | `boolean` | When enabled the server prints debug logging output. |
| `endpointAdapter` | `string` | Sets a custom endpoint adapter to handle requests. |
| `javaMailProperties` | `object` | Custom properties passed to the java mail implementation. |
| `marshaller` | `string` | Sets a custom mail message marshaller. |
| `messageConverter` | `string` | Sets custom message converter. |
| `smtp` | `string` | Sets the SMTP implementation. |
| `splitMultipart` | `boolean` | When enabled the server splits multipart messages into individual parts. |