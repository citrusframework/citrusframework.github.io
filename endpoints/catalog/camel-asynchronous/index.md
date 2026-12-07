# ![](/img/icons/camel.png) CamelAsynchronous

Exchanges asynchronous one-way messages through an Apache Camel endpoint.

citrus-camel Apache Camel 5.2.1

* * *

## Configuration Properties

### Common

| Property | Type | Description |
| --- | --- | --- |
| `camelContext` | `string` | The Camel context to use. |
| `endpointUri` | `string` | The Camel endpoint uri. |
| `name` | `string` | The name of the endpoint |
| `timeout` | `integer` | The endpoint timeout when waiting for messages. |

### Advanced

| Property | Type | Description |
| --- | --- | --- |
| `messageConverter` | `string` | Sets the message converter as a bean reference. |