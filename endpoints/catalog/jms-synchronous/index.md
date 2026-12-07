# ![](/img/icons/activemq.png) JmsSynchronous

Exchanges synchronous request-reply messages through a JMS destination.

citrus-jms JMS 5.2.1

* * *

## Configuration Properties

### Common

| Property | Type | Description |
| --- | --- | --- |
| `connectionFactory` | `string` | The JMS connection factory. |
| `destination` | `string` | The JMS destination name. |
| `name` | `string` | The name of the endpoint |
| `replyDestination` | `string` | Sets the reply destination name. |
| `timeout` | `integer` | Sets the receive timeout when the consumer waits for messages to arrive. |

### Advanced

| Property | Type | Description |
| --- | --- | --- |
| `correlator` | `string` | Sets the message correlator. |
| `destinationNameResolver` | `string` | Sets the destination name resolver. |
| `destinationResolver` | `string` | Sets the destination resolver. |
| `filterInternalHeaders` | `boolean` | Filter internal headers. |
| `jmsTemplate` | `string` | Sets the JMS template. |
| `messageConverter` | `string` | Sets the message converter bean reference. |
| `pollingInterval` | `integer` | Sets the polling interval. |
| `useObjectMessages` | `boolean` | When enabled the endpoint uses object messages. |

### Publishsubscribe

| Property | Type | Description |
| --- | --- | --- |
| `pubSubDomain` | `boolean` | When enabled the endpoint uses publish/subscribe mode. |