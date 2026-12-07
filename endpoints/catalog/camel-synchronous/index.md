# ![](/img/icons/camel.png) CamelSynchronous

Exchanges synchronous request-reply messages through an Apache Camel endpoint.

citrus-camel Apache Camel 5.2.1

* * *

## Configuration Properties

### Common

| Property | Type | Description |
| --- | --- | --- |
| `camelContext` | `string` | The Camel context to use. |
| `endpointUri` | `string` | The Camel endpoint uri. |
| `name` | `string` | The name of the endpoint |
| `pollingInterval` | `integer` | Sets the polling interval when consuming messages. |
| `timeout` | `integer` | The endpoint timeout when waiting for messages. |

### Advanced

| Property | Type | Description |
| --- | --- | --- |
| `correlator` | `string` | Sets the message correlator. |
| `messageConverter` | `string` | Sets the message converter as a bean reference. |