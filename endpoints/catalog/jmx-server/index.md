# JmxServer

Exposes managed beans through a JMX server for testing remote JMX invocations.

citrus-jmx JMX 5.2.1

* * *

## Configuration Properties

### Common

| Property | Type | Description |
| --- | --- | --- |
| `autoReconnect` | `boolean` | Sets the auto reconnect property. |
| `autoStart` | `boolean` | When enabled the server is automatically started after creation. |
| `binding` | `string` | Sets the binding property. |
| `correlator` | `string` | Sets the message correlator. |
| `createRegistry` | `boolean` | Sets the create registry property. |
| `delayOnReconnect` | `integer` | Sets the delay on reconnect property. |
| `environmentProperties` | `object` | Sets the environment properties. |
| `host` | `string` | Sets the host property. |
| `marshaller` | `string` | Sets the JMX message marshaller as a bean reference. |
| `mbeans` | `string` | Sets the Mbean definitions as bean references |
| `messageConverter` | `string` | Sets the message converter. |
| `name` | `string` | The name of the endpoint |
| `notificationFilter` | `string` | Sets the notification filter as a bean reference. |
| `notificationHandback` | `string` | Sets the notification handback. |
| `password` | `string` | Sets the user password property. |
| `port` | `integer` | Sets the port property. |
| `protocol` | `string` | Sets the protocol. |
| `serverUrl` | `string` | Sets the serverUrl property. |
| `timeout` | `integer` | The server timeout. |
| `username` | `string` | Sets the username property. |

### Advanced

| Property | Type | Description |
| --- | --- | --- |
| `debugLogging` | `boolean` | When enabled the server prints debug logging output. |
| `endpointAdapter` | `string` | Sets a custom endpoint adapter to handle requests. |