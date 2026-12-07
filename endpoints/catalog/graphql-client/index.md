# GraphqlClient

Sends GraphQL queries and mutations over HTTP and receives responses.

citrus-graphql GraphQL 5.2.1

* * *

## Configuration Properties

### Common

| Property | Type | Description |
| --- | --- | --- |
| `name` | `string` | The name of the endpoint |
| `path` | `string` | The GraphQL path appended to the request URL. Defaults to /graphql unless the request URL has a path. |
| `requestMethod` | `string` | The default request method to use |
| `requestUrl` | `string` | Sets the Http client request URL. |
| `schema` | `array[string]` | The SDL schema resources used to validate GraphQL documents. |
| `strict` | `boolean` | Enables or disables GraphQL document and response checks. |
| `timeout` | `integer` | The Http request timeout while waiting for a response |

### Security

| Property | Type | Description |
| --- | --- | --- |
| `authentication` | `string` | Use given authentication mechanism. |
| `securedConnection` | `string` | Secure the connection with given security mechanism. |

### Error Handling

| Property | Type | Description |
| --- | --- | --- |
| `errorHandler` | `string` | Sets a custom error handler. |
| `errorHandlingStrategy` | `string` | Sets the error handling strategy. |

### Interceptors

| Property | Type | Description |
| --- | --- | --- |
| `interceptor` | `string` | Sets a client interceptor. |
| `interceptors` | `array[string]` | Sets the list of client interceptor bean references. |

### Advanced

| Property | Type | Description |
| --- | --- | --- |
| `binaryMediaTypes` | `array[string]` | Sets the list of binary media types. |
| `charset` | `string` | The default charset. |
| `contentType` | `string` | Sets the default content type header set for each request. |
| `correlator` | `string` | Sets the message correlator. |
| `defaultAcceptHeader` | `boolean` | When enabled the client adds the default accept header to requests. |
| `disableRedirectHandling` | `boolean` | Disables the redirect handling for this client. |
| `endpointResolver` | `string` | Sets the endpoint URI resolver. |
| `handleCookies` | `boolean` | When enabled the client handles cookies. |
| `headerMapper` | `string` | Sets a custom header mapper bean reference. |
| `messageConverter` | `string` | Bean reference to a message converter. |
| `pollingInterval` | `integer` | Sets the polling interval when consuming messages. |
| `requestFactory` | `string` | Reference to a request factory. |
| `restTemplate` | `string` | The reference to a REST template bean. |