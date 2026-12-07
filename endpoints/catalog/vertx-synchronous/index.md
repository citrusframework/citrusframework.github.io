# ![](/img/icons/vertx.png) VertxSynchronous

Exchanges synchronous request-reply messages through the Vert.x event bus.

citrus-vertx Vert.x 5.2.1

* * *

## Configuration Properties

### Common

| Property | Type | Description |
| --- | --- | --- |
| `address` | `string` | The event bus address. |
| `host` | `string` | The Vert.x event bus host. |
| `name` | `string` | The name of the endpoint |
| `pollingInterval` | `integer` | Sets the polling interval when consuming messages. |
| `port` | `integer` | The Vert.x event bus port. |
| `timeout` | `integer` | The endpoint timeout when waiting for messages. |

### Advanced

| Property | Type | Description |
| --- | --- | --- |
| `correlator` | `string` | Sets the message correlator. |
| `messageConverter` | `string` | Sets the message converter as a bean reference. |
| `pubSubDomain` | `boolean` | When enabled the endpoint uses publish/subscribe mode. |
| `vertxFactory` | `string` | Sets a custom Vert.x factory. |