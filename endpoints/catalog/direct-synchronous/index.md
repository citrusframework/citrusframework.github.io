# DirectSynchronous

Exchanges synchronous request-reply messages through an in-memory queue.

citrus-base Direct 5.2.1

* * *

## Configuration Properties

### Common

| Property | Type | Description |
| --- | --- | --- |
| `autoCreateQueue` | `boolean` | When set the queue is automatically created when it does not exist in bean registry. |
| `name` | `string` | The name of the endpoint |
| `pollingInterval` | `integer` | Sets the polling interval when consuming messages. |
| `queue` | `string` | The queue name. |
| `timeout` | `integer` | The timeout when receiving messages from the queue. |

### Advanced

| Property | Type | Description |
| --- | --- | --- |
| `correlator` | `string` | Sets the message correlator. |