# SoapServer

Receives SOAP web service requests and sends responses through an embedded server.

citrus-ws SOAP 5.2.1

* * *

## Configuration Properties

### Common

| Property | Type | Description |
| --- | --- | --- |
| `autoStart` | `boolean` | When enabled the server is automatically started after creation. |
| `name` | `string` | The name of the endpoint |
| `port` | `integer` | The SOAP WebService server port. |
| `timeout` | `integer` | Sets the server timeout while waiting for incoming requests. |

### Security

| Property | Type | Description |
| --- | --- | --- |
| `securityHandler` | `string` | Sets the security handler as a bean reference. |

### Interceptors

| Property | Type | Description |
| --- | --- | --- |
| `interceptor` | `string` | Sets a endpoint interceptor. |
| `interceptors` | `array[string]` | Sets the list of endpoint interceptor bean references. |

### Advanced

| Property | Type | Description |
| --- | --- | --- |
| `contextConfigLocation` | `string` | Sets the path to the Spring context configuration for this server. |
| `debugLogging` | `boolean` | When enabled the server prints debug logging output. |
| `endpointAdapter` | `string` | Sets a custom endpoint adapter to handle requests. |
| `handleAttributeHeaders` | `boolean` | When enabled the server handles attribute headers. |
| `handleMimeHeaders` | `boolean` | When enabled the server handles mime headers. |
| `keepSoapEnvelope` | `boolean` | When enabled the server does not remove the SOAP envelope before processing messages. |
| `messageConverter` | `string` | Sets the Http message converter bean reference. |
| `messageFactory` | `string` | Sets a custom message factory. |
| `resourceBase` | `string` | Sets the resource base path where the server reads resources from. |
| `rootParentContext` | `boolean` | When enabled the server uses the root Spring application context. |
| `soapHeaderNamespace` | `string` | Sets the SOAP header namespace. |
| `soapHeaderPrefix` | `string` | Sets the SOAP header namespace prefix. |

### Servlet

| Property | Type | Description |
| --- | --- | --- |
| `connector` | `string` | Add a connector to this server. |
| `connectors` | `array[string]` | Sets a list of connectors for this server. |
| `contextPath` | `string` | Sets the context path on this server. |
| `servletHandler` | `string` | Sets a custom servlet handler as a bean reference. |
| `servletMappingPath` | `string` | Sets the servlet mapping path. |
| `servletName` | `string` | Sets the servlet name. |