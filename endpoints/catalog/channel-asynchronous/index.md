# ![](/img/icons/spring.png) ChannelAsynchronous

Exchanges asynchronous messages through a Spring Integration message channel.

citrus-spring-integration Spring Integration 5.2.1

* * *

## Configuration Properties

### Common

| Property | Type | Description |
| --- | --- | --- |
| `channel` | `string` | The Spring message channel name. |
| `name` | `string` | The name of the endpoint |
| `timeout` | `integer` | Sets the receive timeout when waiting for messages. |

### Advanced

| Property | Type | Description |
| --- | --- | --- |
| `channelResolver` | `string` | The channel destination resolver. |
| `filterInternalHeaders` | `boolean` | When enabled the endpoint removes all internal headers before sending a message. |
| `messageConverter` | `string` | Sets the message converter as a bean reference. |
| `messagingTemplate` | `string` | Sets a custom messaging template. |
| `useObjectMessages` | `boolean` | When enabled the endpoint uses object messages. |