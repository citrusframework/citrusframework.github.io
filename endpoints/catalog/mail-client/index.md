# MailClient

Sends email messages to a mail server.

citrus-mail Mail 5.2.1

* * *

## Configuration Properties

### Common

| Property | Type | Description |
| --- | --- | --- |
| `host` | `string` | The mail server host to connect to. |
| `marshallerType` | `string` | The mail message data format (XML or JSON). |
| `name` | `string` | The name of the endpoint |
| `port` | `integer` | The mail server port. |
| `protocol` | `string` | The mail protocol. |
| `timeout` | `integer` | Mail client timeout when waiting for a response. |

### Security

| Property | Type | Description |
| --- | --- | --- |
| `password` | `string` | The client user password. |
| `username` | `string` | The client user name. |

### Advanced

| Property | Type | Description |
| --- | --- | --- |
| `javaMailProperties` | `object` | Custom properties passed to the java mail implementation. |
| `marshaller` | `string` | Sets a custom mail message marshaller. |
| `messageConverter` | `string` | Sets custom message converter. |