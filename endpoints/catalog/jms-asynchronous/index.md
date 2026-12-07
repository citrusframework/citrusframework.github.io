# ![](/img/icons/activemq.png) JmsAsynchronous

Sends messages to and receives messages from a JMS destination asynchronously.

citrus-jms JMS 5.2.1

* * *

## Configuration Properties

### Common

| Property | Type | Description |
| --- | --- | --- |
| `connectionFactory` | `string` | The JMS connection factory. |
| `destination` | `string` | The JMS destination name. |
| `name` | `string` | The name of the endpoint |
| `timeout` | `integer` | Sets the receive timeout when the consumer waits for messages to arrive. |

### Advanced

| Property | Type | Description |
| --- | --- | --- |
| `destinationNameResolver` | `string` | Sets the destination name resolver. |
| `destinationResolver` | `string` | Sets the destination resolver. |
| `filterInternalHeaders` | `boolean` | Filter internal headers. |
| `jmsTemplate` | `string` | Sets the JMS template. |
| `messageConverter` | `string` | Sets the message converter bean reference. |
| `useObjectMessages` | `boolean` | When enabled the endpoint uses object messages. |

### Publishsubscribe

| Property | Type | Description |
| --- | --- | --- |
| `autoStart` | `boolean` | When enabled the JMS consumer is started right after the endpoint is created. |
| `durableSubscriberName` | `string` | Sets the durable subscriber name. |
| `durableSubscription` | `boolean` | Enables/disables durable subscription mode. |
| `pubSubDomain` | `boolean` | When enabled the endpoint uses publish/subscribe mode. |