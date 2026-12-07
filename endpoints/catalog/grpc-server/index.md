# GrpcServer

Receives gRPC requests and sends responses through an embedded server.

citrus-grpc gRPC 5.2.1

* * *

## Configuration Properties

### Common

| Property | Type | Description |
| --- | --- | --- |
| `autoStart` | `boolean` | Starts the simulator automatically. |
| `certificateChain` | `string` | Certificate chain resource used by the TLS server. |
| `descriptors` | `array[string]` | Protobuf descriptor sources (.proto, descriptor set or generated class name). |
| `maxBufferedMessages` | `integer` | Maximum number of buffered request messages per call. |
| `name` | `string` | The name of the endpoint |
| `omitDefaultValues` | `boolean` | Omits default-valued fields when printing received messages as JSON. |
| `pollingInterval` | `integer` | Polling interval in milliseconds used when waiting for incoming calls. |
| `port` | `integer` | The local port the simulator binds to. |
| `privateKey` | `string` | Private key resource used by the TLS server. |
| `protoPaths` | `array[string]` | Additional import paths for .proto descriptor sources. |
| `responseTimeout` | `integer` | Server side response deadline in milliseconds before the simulator answers INTERNAL. |
| `services` | `array[string]` | Full service names served by the simulator. Defaults to all services in the descriptors. |
| `timeout` | `integer` | Timeout in milliseconds when waiting for incoming calls. |
| `tls` | `boolean` | Enables TLS on the simulator server. |

### Advanced

| Property | Type | Description |
| --- | --- | --- |
| `endpointAdapter` | `string` | Bean reference to a custom endpoint adapter. |