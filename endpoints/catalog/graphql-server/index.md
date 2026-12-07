# GraphqlServer

Receives GraphQL requests over HTTP and sends responses through an embedded server.

citrus-graphql GraphQL 5.2.1

* * *

## Configuration Properties

### Common

| Property | Type | Description |
| --- | --- | --- |
| `autoStart` | `boolean` | When enabled the server is automatically started after creation. |
| `name` | `string` | The name of the endpoint |
| `path` | `string` | The GraphQL path. |
| `port` | `integer` | The Http server port. |
| `schema` | `array[string]` | The SDL schema resources used to validate incoming GraphQL documents. |
| `strict` | `boolean` | Enables or disables GraphQL document and reply checks. |
| `timeout` | `integer` | Sets the server timeout while waiting for incoming requests. |

### Security

| Property | Type | Description |
| --- | --- | --- |
| `authentication` | `string` | Use given authentication mechanism for all request paths. |
| `securedConnection` | `string` | Secure the connections on given secured port with given security mechanism. |
| `securePort` | `integer` | The secured port. |
| `securityHandler` | `string` | Sets the security handler as a bean reference. |

### Interceptors

| Property | Type | Description |
| --- | --- | --- |
| `interceptor` | `string` | Sets a handler interceptor. |
| `interceptors` | `array[string]` | Sets the list of handler interceptor bean references. |

### Advanced

| Property | Type | Description |
| --- | --- | --- |
| `binaryMediaTypes` | `array[string]` | List of supported media types on this server. |
| `contextConfigLocation` | `string` | Sets the Spring context configuration loaded for this Http server. |
| `debugLogging` | `boolean` | When enabled the server prints debug logging output. |
| `defaultStatus` | `string` | Sets the default status returned by the server. |
| `endpointAdapter` | `string` | Sets a custom endpoint adapter to handle requests. |
| `handleAttributeHeaders` | `boolean` | When enabled the server handles attribute headers. |
| `handleCookies` | `boolean` | When enabled the server handles cookies. |
| `messageConverter` | `string` | Sets the Http message converter bean reference. |
| `removeSemicolonPathContent` | `boolean` | When enabled the server removes semicolon path content from headers. |
| `resourceBase` | `string` | The server resource base path where resources get loaded from. |
| `responseCacheSize` | `integer` | Sets the response cache size. |
| `rootParentContext` | `boolean` | When enabled the server uses the root Spring application context. |

### Servlet

| Property | Type | Description |
| --- | --- | --- |
| `connector` | `string` | Add a connector to this server. |
| `connectors` | `array[string]` | Sets a list of connectors for this server. |
| `contextPath` | `string` | Sets the context path on this server. |
| `servletHandler` | `string` | Sets a custom servlet handler as a bean reference. |
| `servletMappingPath` | `string` | Sets the servlet mapping path. |
| `servletName` | `string` | Sets the servlet name. |

### Filter

| Property | Type | Description |
| --- | --- | --- |
| `filterMappings` | `object` | Filter mapping used on this server. |
| `filters` | `object` | Map of Http filters used on this server. |
| `useDefaultFilters` | `boolean` | When enabled the server uses the default set of Http servlet filters. |