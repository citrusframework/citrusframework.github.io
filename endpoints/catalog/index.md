# Endpoint Catalog

Complete catalog of all Citrus endpoint components. Each endpoint can act as a client or server to connect with different messaging transports and services. **Version 5.2.1**

_No endpoints match your search._

##  HTTP

[

### HttpClient

Sends HTTP requests and receives HTTP responses.

citrus-http 23 properties

](https://citrusframework.org/endpoints/catalog/http-client/index.md)

[

### HttpServer

Receives HTTP requests and sends responses through an embedded server. Sets test variables {serverName}.port and {serverName}.url when auto-started.

citrus-http 31 properties

](https://citrusframework.org/endpoints/catalog/http-server/index.md)

## ![](/img/icons/kafka.png)  Kafka

[

### KafkaAsynchronous

Exchanges messages with Apache Kafka topics, supporting asynchronous and synchronous communication.

citrus-kafka 20 properties

](https://citrusframework.org/endpoints/catalog/kafka-asynchronous/index.md)

[

### KafkaSynchronous

Exchanges messages with Apache Kafka topics, supporting asynchronous and synchronous communication.

citrus-kafka 20 properties

](https://citrusframework.org/endpoints/catalog/kafka-synchronous/index.md)

## ![](/img/icons/activemq.png)  JMS

[

### JmsAsynchronous

Sends messages to and receives messages from a JMS destination asynchronously.

citrus-jms 14 properties

](https://citrusframework.org/endpoints/catalog/jms-asynchronous/index.md)

[

### JmsSynchronous

Exchanges synchronous request-reply messages through a JMS destination.

citrus-jms 14 properties

](https://citrusframework.org/endpoints/catalog/jms-synchronous/index.md)

## ![](/img/icons/camel.png)  Apache Camel

[

### CamelAsynchronous

Exchanges asynchronous one-way messages through an Apache Camel endpoint.

citrus-camel 5 properties

](https://citrusframework.org/endpoints/catalog/camel-asynchronous/index.md)

[

### CamelInOnly

Exchanges asynchronous one-way messages through an Apache Camel endpoint.

citrus-camel 5 properties

](https://citrusframework.org/endpoints/catalog/camel-inOnly/index.md)

[

### CamelInOut

Exchanges synchronous request-reply messages through an Apache Camel endpoint.

citrus-camel 7 properties

](https://citrusframework.org/endpoints/catalog/camel-inOut/index.md)

[

### CamelSynchronous

Exchanges synchronous request-reply messages through an Apache Camel endpoint.

citrus-camel 7 properties

](https://citrusframework.org/endpoints/catalog/camel-synchronous/index.md)

##  Mail

[

### MailClient

Sends email messages to a mail server.

citrus-mail 11 properties

](https://citrusframework.org/endpoints/catalog/mail-client/index.md)

[

### MailServer

Simulates a mail server for receiving and validating email messages.

citrus-mail 15 properties

](https://citrusframework.org/endpoints/catalog/mail-server/index.md)

##  FTP

[

### FtpClient

Performs file transfer operations on an FTP server.

citrus-ftp 11 properties

](https://citrusframework.org/endpoints/catalog/ftp-client/index.md)

[

### FtpServer

Simulates an FTP server for testing client file transfer operations.

citrus-ftp 21 properties

](https://citrusframework.org/endpoints/catalog/ftp-server/index.md)

## ![](/img/icons/openapi.png)  OpenAPI

[

### OpenAPI Client

Generates client request/response messages from OpenAPI specifications.

citrus-openapi

](https://citrusframework.org/endpoints/catalog/openapi-client/index.md)

[

### OpenAPI Server

Validates incoming requests and generates server responses based on OpenAPI specifications.

citrus-openapi

](https://citrusframework.org/endpoints/catalog/openapi-server/index.md)

## ![](/img/icons/testcontainers.png)  Testcontainers

[

### Testcontainers

Manages Testcontainers container instances as part of the test lifecycle.

citrus-testcontainers

](https://citrusframework.org/endpoints/catalog/testcontainers/index.md)

## ![](/img/icons/vertx.png)  Vert.x

[

### VertxAsynchronous

Exchanges asynchronous messages through the Vert.x event bus.

citrus-vertx 9 properties

](https://citrusframework.org/endpoints/catalog/vertx-asynchronous/index.md)

[

### VertxSynchronous

Exchanges synchronous request-reply messages through the Vert.x event bus.

citrus-vertx 10 properties

](https://citrusframework.org/endpoints/catalog/vertx-synchronous/index.md)

##  SOAP

[

### SoapClient

Sends SOAP web service requests and receives responses.

citrus-ws 14 properties

](https://citrusframework.org/endpoints/catalog/soap-client/index.md)

[

### SoapServer

Receives SOAP web service requests and sends responses through an embedded server.

citrus-ws 25 properties

](https://citrusframework.org/endpoints/catalog/soap-server/index.md)

## ![](/img/icons/spring.png)  Spring Integration

[

### ChannelAsynchronous

Exchanges asynchronous messages through a Spring Integration message channel.

citrus-spring-integration 8 properties

](https://citrusframework.org/endpoints/catalog/channel-asynchronous/index.md)

[

### ChannelSynchronous

Exchanges synchronous request-reply messages through a Spring Integration message channel.

citrus-spring-integration 10 properties

](https://citrusframework.org/endpoints/catalog/channel-synchronous/index.md)

## ![](/img/icons/docker.png)  Docker

[

### DockerClient

Executes Docker commands on a Docker daemon and returns command results.

citrus-docker 10 properties

](https://citrusframework.org/endpoints/catalog/docker-client/index.md)

## ![](/img/icons/kubernetes.png)  Kubernetes

[

### KubernetesClient

Executes Kubernetes resource operations and returns command results.

citrus-kubernetes 11 properties

](https://citrusframework.org/endpoints/catalog/kubernetes-client/index.md)

## ![](/img/icons/selenium.png)  Selenium

[

### SeleniumBrowser

Automates browser interactions through Selenium WebDriver.

citrus-selenium 15 properties

](https://citrusframework.org/endpoints/catalog/selenium-browser/index.md)

## ![](/img/icons/jbang.png)  JBang

[

### JBang

Runs JBang scripts and verifies process output and exit code.

citrus-jbang

](https://citrusframework.org/endpoints/catalog/jbang/index.md)

## ![](/img/icons/ssh.png)  SSH

[

### SshClient

Executes commands on a remote host through SSH and receives command results.

citrus-ssh 16 properties

](https://citrusframework.org/endpoints/catalog/ssh-client/index.md)

[

### SshServer

Simulates an SSH server for testing client command execution.

citrus-ssh 14 properties

](https://citrusframework.org/endpoints/catalog/ssh-server/index.md)

##  SFTP

[

### SftpClient

Performs secure file transfer operations on an SFTP server.

citrus-ftp 17 properties

](https://citrusframework.org/endpoints/catalog/sftp-client/index.md)

[

### SftpServer

Simulates an SFTP or SCP server for testing secure file transfer operations.

citrus-ftp 20 properties

](https://citrusframework.org/endpoints/catalog/sftp-server/index.md)

##  Context

[

### ContextMessageStore

Stores and retrieves named messages in the local test context message store.

citrus-base 3 properties

](https://citrusframework.org/endpoints/catalog/context-messageStore/index.md)

##  Direct

[

### DirectAsynchronous

Exchanges asynchronous messages through an in-memory queue.

citrus-base 4 properties

](https://citrusframework.org/endpoints/catalog/direct-asynchronous/index.md)

[

### DirectSynchronous

Exchanges synchronous request-reply messages through an in-memory queue.

citrus-base 6 properties

](https://citrusframework.org/endpoints/catalog/direct-synchronous/index.md)

##  GraphQL

[

### GraphqlClient

Sends GraphQL queries and mutations over HTTP and receives responses.

citrus-graphql 26 properties

](https://citrusframework.org/endpoints/catalog/graphql-client/index.md)

[

### GraphqlServer

Receives GraphQL requests over HTTP and sends responses through an embedded server.

citrus-graphql 34 properties

](https://citrusframework.org/endpoints/catalog/graphql-server/index.md)

##  gRPC

[

### GrpcClient

Invokes gRPC service methods and receives responses.

citrus-grpc 11 properties

](https://citrusframework.org/endpoints/catalog/grpc-client/index.md)

[

### GrpcServer

Receives gRPC requests and sends responses through an embedded server.

citrus-grpc 15 properties

](https://citrusframework.org/endpoints/catalog/grpc-server/index.md)

##  JMX

[

### JmxClient

Sends JMX managed bean requests and receives operation results and notifications.

citrus-jmx 11 properties

](https://citrusframework.org/endpoints/catalog/jmx-client/index.md)

[

### JmxServer

Exposes managed beans through a JMX server for testing remote JMX invocations.

citrus-jmx 22 properties

](https://citrusframework.org/endpoints/catalog/jmx-server/index.md)

## ![](/img/icons/kubernetes.png)  Kubernetes (K8s)

[

### K8sClient

Executes Kubernetes resource operations and returns command results.

citrus-kubernetes 11 properties

](https://citrusframework.org/endpoints/catalog/k8s-client/index.md)

##  Playwright

[

### PlaywrightApi-client

Creates a Playwright-backed HTTP API client endpoint.

citrus-playwright 1 properties

](https://citrusframework.org/endpoints/catalog/playwright-api-client/index.md)

[

### PlaywrightBrowser

Controls a Playwright browser endpoint for UI automation actions.

citrus-playwright 1 properties

](https://citrusframework.org/endpoints/catalog/playwright-browser/index.md)

##  RMI

[

### RmiClient

Invokes methods on remote Java objects through RMI and receives invocation results.

citrus-rmi 10 properties

](https://citrusframework.org/endpoints/catalog/rmi-client/index.md)

[

### RmiServer

Exposes remote Java interfaces through RMI and handles incoming method invocations.

citrus-rmi 17 properties

](https://citrusframework.org/endpoints/catalog/rmi-server/index.md)

##  SCP

[

### ScpClient

Transfers files to and from a remote host through SCP.

citrus-ftp 16 properties

](https://citrusframework.org/endpoints/catalog/scp-client/index.md)

[

### ScpServer

Simulates an SFTP or SCP server for testing secure file transfer operations.

citrus-ftp 20 properties

](https://citrusframework.org/endpoints/catalog/scp-server/index.md)

##  WebSocket

[

### WebsocketClient

Exchanges messages with a WebSocket server.

citrus-websocket 7 properties

](https://citrusframework.org/endpoints/catalog/websocket-client/index.md)

[

### WebsocketServer

Accepts WebSocket connections and exchanges messages with connected clients.

citrus-websocket 32 properties

](https://citrusframework.org/endpoints/catalog/websocket-server/index.md)