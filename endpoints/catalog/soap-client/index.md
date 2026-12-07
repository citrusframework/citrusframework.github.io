# SoapClient

Sends SOAP web service requests and receives responses.

citrus-ws SOAP 5.2.1

* * *

## Configuration Properties

### Common

| Property | Type | Description |
| --- | --- | --- |
| `defaultUri` | `string` | Sets the SOAP Web Service server url. |
| `name` | `string` | The name of the endpoint |
| `pollingInterval` | `integer` | Sets the polling interval when consuming messages. |
| `timeout` | `integer` | Sets the receive timeout when the client waits for response messages. |

### Interceptors

| Property | Type | Description |
| --- | --- | --- |
| `interceptor` | `string` | Sets a custom client interceptor. |
| `interceptors` | `array[string]` | Sets client interceptors. |

### Advanced

| Property | Type | Description |
| --- | --- | --- |
| `correlator` | `string` | Sets the message correlator. |
| `endpointResolver` | `string` | Sets the endpoint resolver. |
| `keepSoapEnvelope` | `boolean` | When enabled the client does not remove the SOAP envelope before processing the message. |
| `messageConverter` | `string` | Sets a custom message converter implementation. |
| `messageFactory` | `string` | Sets a custom message factory. |
| `messageSender` | `string` | Sets a custom message sender implementation. |
| `webServiceTemplate` | `string` | Sets custom web service template reference. |

### Errorhandler

| Property | Type | Description |
| --- | --- | --- |
| `faultStrategy` | `string` | Sets the error handling strategy. |