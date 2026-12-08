## Release 2.6.2

13 Nov 2016 — Christoph Deppisch

Citrus 2.6.2 comes with a set of improvements and features. A big **THANK YOU** to all people out there using Citrus framework every day making it better with feedback and new ideas. We have lots of improvements that are based on user input. Please keep that great contribution work and have a look at the following change set delivered with version 2.6.2.

## Gzip compression

Citrus now supports Gzip message compression. For Http client server endpoints we introduced special compression filters that automatically tak care on compression when the http header **Accept-Encoding=gzip** or **Content-Encoding=gzip** is set. For other endpoints we introduced the message type **gzip** and the message validator **gzip-base64** which automatically compresses and decompresses message payloads and enables base64 String comparison for validation purpose. The new compression features are described in [http](https://citrusframework.org/reference/2.6.2/html/http.md#http-gzip-compression) and [validation-gzip](https://citrusframework.org/reference/2.6.2/html/validation-gzip.md#gzip-message-validation).

## Custom servlet filters

The Citrus http server component now accepts custom servlet filter implementations. This is useful for implementing custom logic on request/response processing such as automatic message compression or caching. You can set one or many custom filter implementations and map those to request paths for the server. Read about this in chapter [http](https://citrusframework.org/reference/2.6.2/html/http.md).

## Escape test variable syntax

Citrus uses test variables and looks for the expressions of type **${variable-name}**. Now when this same syntax is part of a message content we run into errors as Citrus wants to find a test variable. At the end Citrus complains about the unknown variable. Therefore we introduced an escape syntax for variables so you can skip the Citrus variable expression evaluation. You can do this by using **${//escaped//}** syntax. Read more about this in [test-variables](https://citrusframework.org/reference/2.6.2/html/test-variables.md#escaping-variables-expression).

## Configurable XML serializer

We often deal with XML message format and therefore need to parse and serialize XML data. The default XML serializer uses **pretty print** format and **cdata section** support. Now sometimes it is mandatory to customize these settings which is possible with the new version. You can add a custom XML serializer in the Spring application context and Citrus will automatically use this implementation and configuration. You can see how it works in chapter [validation-xml](https://citrusframework.org/reference/2.6.2/html/validation-xml.md#customize-xml-parser-and-serializer).

## Local message store

We introduced a local message store that automatically saves all exchanged messages (inbound and outbound). This message store can be used to get exchanged messages during and after the test. Test actions as well as test listeners can access the local message store. Read more about this in chapters [endpoints](https://citrusframework.org/reference/2.6.2/html/endpoints.md#local-message-store), [actions-send](https://citrusframework.org/reference/2.6.2/html/actions-send.md) and [actions-receive](https://citrusframework.org/reference/2.6.2/html/actions-receive.md).

## Wait message condition

The wait test action has a new condition. Besides waiting for files to exist and http requests to be responded you can now wait for messages in the local message store. This way you can wait for a certain message to arrive. This is described in chapter [actions-wait](https://citrusframework.org/reference/2.6.2/html/actions-wait.md).

## Xpath and JsonPath Function

There are new functions available to evaluate some Xpath or JsonPath expression on a XML/Json source. The source can be a static structure coming from an external file or a message payload stored in the local storage. See how to use this functions in chapters [functions jsonpath](https://citrusframework.org/reference/2.6.2/html/functions.md#citrusjsonpath) and [functions xpath](https://citrusframework.org/reference/2.6.2/html/functions.md#citrusxpath).

## Static response adapter variables support

Server components can use static response adapters that automatically send response messages to any calling client. The response adapter is now able to use test variables and functions. In addition to that you can map values from the actual request message that has triggered the response adapter by using the local message store in combination with Xpath or JsonPath. Read about this in [endpoint-adapter](https://citrusframework.org/reference/2.6.2/html/endpoint-adapter.md).