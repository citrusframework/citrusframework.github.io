# GrpcClient

Invokes gRPC service methods and receives responses.

citrus-grpc gRPC 5.2.1

* * *

## Configuration Properties

### Common

| Property | Type | Description |
| --- | --- | --- |
| `deadline` | `integer` | Default deadline in milliseconds applied to every call. |
| `descriptors` | `array[string]` | Protobuf descriptor sources (.proto, descriptor set or generated class name). |
| `maxBufferedMessages` | `integer` | Maximum number of buffered stream messages per call. |
| `name` | `string` | The name of the endpoint |
| `omitDefaultValues` | `boolean` | Omits default-valued fields when printing received messages as JSON. |
| `protoPaths` | `array[string]` | Additional import paths for .proto descriptor sources. |
| `target` | `string` | The gRPC service target, e.g. host:port. |
| `timeout` | `integer` | Receive timeout in milliseconds. |
| `tls` | `boolean` | Enables TLS on the client channel. |
| `trustCertificate` | `string` | Certificate resource used to trust the server certificate. |

### Advanced

| Property | Type | Description |
| --- | --- | --- |
| `correlator` | `string` | Bean reference to a message correlator. |