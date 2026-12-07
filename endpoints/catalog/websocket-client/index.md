# WebsocketClient

Exchanges messages with a WebSocket server.

citrus-websocket WebSocket 5.2.1

* * *

## Configuration Properties

### Common

| Property | Type | Description |
| --- | --- | --- |
| `name` | `string` | The name of the endpoint |
| `requestUrl` | `string` | Sets the client request URL. |
| `timeout` | `integer` | The Http request timeout while waiting for a response |

### Advanced

| Property | Type | Description |
| --- | --- | --- |
| `endpointResolver` | `string` | Sets the endpoint URI resolver. |
| `httpHeaders` | `string` | Sets the Websocket Http headers. |
| `messageConverter` | `string` | Bean reference to a message converter. |
| `pollingInterval` | `integer` | Sets the polling interval when consuming messages. |