## Samples & Quickstarts

We try to give you example projects as a good starting point for your very own Citrus testing project.

The Citrus sample applications try to demonstrate how Citrus works in different integration test scenarios. The projects are executable with Maven and should give you a detailed picture how Citrus testing works.

## ![](/img/icons/camel.png) EIP

Samples using Citrus to test Camel Enterprise Integration Patterns  
[→ samples-camel-eip](https://citrusframework.org/samples/overview/camel-eip/index.md)

## ![](/img/icons/spring.png) SPRING

Samples using Citrus to test Spring applications  
[→ samples-spring](https://citrusframework.org/samples/overview/spring/index.md)

## ![](/img/icons/quarkus.png) QUARKUS

Samples using Citrus to test Quarkus applications  
[→ samples-quarkus](https://citrusframework.org/samples/overview/quarkus/index.md)

## ![](/img/icons/json.png) JSON

Samples using Json validation capabilities  
[→ samples-json](https://citrusframework.org/samples/overview/json/index.md)

##  DEMO

Demo projects using Citrus for integration testing  
[→ samples-demo](https://citrusframework.org/samples/overview/demo/index.md)

## ![](/img/icons/camel.png) CAMEL

Samples using Citrus to test Camel Quarkus applications  
[→ samples-camel-quarkus](https://citrusframework.org/samples/overview/camel-quarkus/index.md)

##  XML

Samples using XML validation capabilities  
[→ samples-xml](https://citrusframework.org/samples/overview/xml/index.md)

##  SOAP

Samples with SOAP WebServices client and server  
[→ samples-soap](https://citrusframework.org/samples/overview/soap/index.md)

##  HTTP

Samples regarding Http protocol support  
[→ samples-http](https://citrusframework.org/samples/overview/http/index.md)

##  FTP

Samples regarding Ftp protocol support  
[→ samples-ftp](https://citrusframework.org/samples/overview/ftp/index.md)

Please have a look at the following code repositories that provide Citrus examples:

-   [citrus-samples](https://github.com/citrusframework/citrus-samples)
-   [citrus-quarkus-examples](https://github.com/citrusframework/citrus-quarkus-examples)
-   [citrus-camel-eip-examples](https://github.com/citrusframework/citrus-camel-eip-examples)
-   [citrus-camel-jbang-demo](https://github.com/christophd/citrus-camel-jbang-demo)
-   [camel-jbang-examples](https://github.com/apache/camel-jbang-examples)

Each sample demonstrates a special aspect of how to use Citrus. Most of the samples use a simple system under test as an application, like the **[todo-list](todo-app)** application. Explore the following categories of sample projects. We hope this helps to find the right sample project for your needs.

You can explore many more sample projects in the following section. The samples should help you to learn about the capabilities of Citrus. Please find following list of samples and their primary objective

| CAMEL | Description | Sources |
| --- | --- | --- |
| [drools-rules](https://citrusframework.org/samples/camel-drools-rules/index.md) | Testing Apache Camel routes that use Drools 10 business rules for externalized order routing — with Citrus across Quarkus and Spring Boot | [](https://github.com/citrusframework/citrus-camel-eip-examples/tree/main/examples/24-drools-rules) |
| [redis-integration](https://citrusframework.org/samples/camel-redis-integration/index.md) | Testing Redis-backed Apache Camel routes — caching, idempotent deduplication, and distributed locking — with Citrus across Quarkus and Spring Boot | [](https://github.com/citrusframework/citrus-camel-eip-examples/tree/main/examples/22-redis-integration) |
| [pulsar-deep-dive](https://citrusframework.org/samples/camel-pulsar-deep-dive/index.md) | Testing Pulsar-backed Camel routes — shared subscriptions, key-shared ordering, and dead-letter topics — with Citrus on Quarkus and Spring Boot | [](https://github.com/citrusframework/citrus-camel-eip-examples/tree/main/examples/21-pulsar-deep-dive) |
| [camel-knative-ssl](https://citrusframework.org/samples/camel-quarkus-knative-ssl/index.md) | Testing TLS-secured Knative eventing in a Camel Quarkus application using Citrus | [](https://github.com/citrusframework/citrus-quarkus-examples/tree/main/apache-camel/camel-knative-ssl) |
| [camel-knative](https://citrusframework.org/samples/camel-quarkus-knative/index.md) | Testing Apache Camel Knative eventing and CloudEvents in Quarkus using Citrus | [](https://github.com/citrusframework/citrus-quarkus-examples/tree/main/apache-camel/camel-knative) |
| [camel-postgresql](https://citrusframework.org/samples/camel-quarkus-postgresql/index.md) | Testing a Camel HTTP-to-PostgreSQL route in Quarkus with Citrus HTTP client and SQL validation | [](https://github.com/citrusframework/citrus-quarkus-examples/tree/main/apache-camel/camel-postgresql) |
| [camel-rest-to-soap](https://citrusframework.org/samples/camel-quarkus-rest-to-soap/index.md) | Testing a Camel REST-to-SOAP protocol bridge in Quarkus with Citrus HTTP client and SOAP server | [](https://github.com/citrusframework/citrus-quarkus-examples/tree/main/apache-camel/camel-rest-to-soap) |
| [camel-rest-dsl](https://citrusframework.org/samples/camel-quarkus-rest-dsl/index.md) | Testing Apache Camel REST DSL endpoints in Quarkus with Citrus HTTP client | [](https://github.com/citrusframework/citrus-quarkus-examples/tree/main/apache-camel/camel-rest-dsl) |
| [camel-openapi-server](https://citrusframework.org/samples/camel-quarkus-openapi-server/index.md) | Testing Apache Camel OpenAPI REST services in Quarkus with specification-driven Citrus test actions | [](https://github.com/citrusframework/citrus-quarkus-examples/tree/main/apache-camel/camel-openapi-server) |
| [camel-mqtt](https://citrusframework.org/samples/camel-quarkus-mqtt/index.md) | Testing Apache Camel MQTT-to-Kafka routing with Content Based Router in Quarkus using Citrus | [](https://github.com/citrusframework/citrus-quarkus-examples/tree/main/apache-camel/camel-mqtt) |
| [camel-jms](https://citrusframework.org/samples/camel-quarkus-jms/index.md) | Testing Apache Camel JMS routes in Quarkus with Citrus and ActiveMQ Artemis | [](https://github.com/citrusframework/citrus-quarkus-examples/tree/main/apache-camel/camel-jms) |
| [camel-file-outbox](https://citrusframework.org/samples/camel-quarkus-file-outbox/index.md) | Testing Apache Camel Aggregator EIP with file output in Quarkus using Citrus | [](https://github.com/citrusframework/citrus-quarkus-examples/tree/main/apache-camel/camel-file-outbox) |
| [camel-file-inbox](https://citrusframework.org/samples/camel-quarkus-file-inbox/index.md) | Testing Apache Camel file processing with ZIP data formats and Splitter EIP in Quarkus using Citrus | [](https://github.com/citrusframework/citrus-quarkus-examples/tree/main/apache-camel/camel-file-inbox) |
| [camel-direct](https://citrusframework.org/samples/camel-quarkus-direct/index.md) | Testing Apache Camel routes with direct and mock endpoints in Quarkus using Citrus | [](https://github.com/citrusframework/citrus-quarkus-examples/tree/main/apache-camel/camel-direct) |
| [camel-direct-http](https://citrusframework.org/samples/camel-quarkus-direct-http/index.md) | Testing Apache Camel routes with external HTTP dependencies using Citrus service virtualization | [](https://github.com/citrusframework/citrus-quarkus-examples/tree/main/apache-camel/camel-direct-http) |
| [camel-cxf-soap](https://citrusframework.org/samples/camel-quarkus-cxf-soap/index.md) | Testing Apache Camel CXF SOAP WebServices in Quarkus with Citrus SOAP client and JAXB marshalling | [](https://github.com/citrusframework/citrus-quarkus-examples/tree/main/apache-camel/camel-cxf-soap) |
| [camel-cxf-soap-client](https://citrusframework.org/samples/camel-quarkus-cxf-soap-client/index.md) | Testing Apache Camel CXF SOAP client routes in Quarkus with Citrus service virtualization | [](https://github.com/citrusframework/citrus-quarkus-examples/tree/main/apache-camel/camel-cxf-soap-client) |
| [camel-aws-s3-kafka](https://citrusframework.org/samples/camel-quarkus-aws-s3-kafka/index.md) | Testing Apache Camel S3-to-Kafka routes in Quarkus with Citrus, LocalStack, Kamelet property binding, and Testcontainers | [](https://github.com/citrusframework/citrus-quarkus-examples/tree/main/apache-camel/camel-aws-s3-kafka) |
| [camel-kafka](https://citrusframework.org/samples/camel-quarkus-kafka/index.md) | Testing Apache Camel Kafka routes in Quarkus with Citrus and Testcontainers | [](https://github.com/citrusframework/citrus-quarkus-examples/tree/main/apache-camel/camel-kafka) |

| CONFIGURATION | Description | Sources |
| --- | --- | --- |
| [sample-annotation-config](https://citrusframework.org/samples/annotation-config/index.md) | Use Java annotation configuration | [](https://github.com/citrusframework/citrus-samples/tree/main/core/annotation-config) |
| [sample-reporting](https://citrusframework.org/samples/reporting/index.md) | Add custom test reporting | [](https://github.com/citrusframework/citrus-samples/tree/main/core/reporting) |
| [sample-javaconfig](https://citrusframework.org/samples/javaconfig/index.md) | Uses pure Java POJOs for configuration | [](https://github.com/citrusframework/citrus-samples/tree/main/core/java-config) |

| CONNECTORS | Description | Sources |
| --- | --- | --- |
| [sample-kubernetes](https://citrusframework.org/samples/kubernetes/index.md) | Run tests in Kubernetes | [](https://github.com/citrusframework/citrus-samples/tree/main/connectors/kubernetes) |
| [sample-docker](https://citrusframework.org/samples/docker/index.md) | Shows how to use Citrus within Docker | [](https://github.com/citrusframework/citrus-samples/tree/main/connectors/docker) |

| DEMO | Description | Sources |
| --- | --- | --- |
| [sample-jbang](https://citrusframework.org/samples/jbang/index.md) | Prototype Citrus tests in minutes with JBang | [](https://github.com/citrusframework/citrus/tree/main/connectors/citrus-jbang-connector) |
| [sample-quarkus](https://citrusframework.org/samples/quarkus/index.md) | How to verify Quarkus applications with Citrus | [](https://github.com/citrusframework/citrus-samples/tree/main/showcases/quarkus) |
| [sample-selenium](https://citrusframework.org/samples/selenium/index.md) | Use Selenium for UI testing | [](https://github.com/citrusframework/citrus-samples/tree/main/connectors/selenium) |
| [sample-cucumber](https://citrusframework.org/samples/cucumber/index.md) | Shows BDD integration with Cucumber | [](https://github.com/citrusframework/citrus-samples/tree/main/runtimes/cucumber) |
| [sample-camel-context](https://citrusframework.org/samples/apache-camel/index.md) | Interact with Apache Camel | [](https://github.com/citrusframework/citrus-samples/tree/main/endpoints/camel) |

| EIP | Description | Sources |
| --- | --- | --- |
| [outbox-pattern](https://citrusframework.org/samples/camel-eip/outbox-pattern/index.md) | Testing the Transactional Outbox Pattern in Apache Camel with Citrus across Quarkus and Spring Boot | [](https://github.com/citrusframework/citrus-camel-eip-examples/tree/main/examples/15-endpoints) |
| [idempotent-receiver](https://citrusframework.org/samples/camel-eip/idempotent-receiver/index.md) | Testing the Idempotent Receiver EIP in Apache Camel with Citrus across Quarkus, Spring Boot and YAML DSL | [](https://github.com/citrusframework/citrus-camel-eip-examples/tree/main/examples/15-endpoints) |
| [polling-consumer](https://citrusframework.org/samples/camel-eip/polling-consumer/index.md) | Testing the Polling Consumer EIP in Apache Camel with Citrus across Quarkus, Spring Boot and YAML DSL | [](https://github.com/citrusframework/citrus-camel-eip-examples/tree/main/examples/14-consumer-patterns) |
| [message-dispatcher](https://citrusframework.org/samples/camel-eip/message-dispatcher/index.md) | Testing the Message Dispatcher EIP in Apache Camel with Citrus across Quarkus and Spring Boot | [](https://github.com/citrusframework/citrus-camel-eip-examples/tree/main/examples/14-consumer-patterns) |
| [normalizer](https://citrusframework.org/samples/camel-eip/normalizer/index.md) | Testing the Normalizer EIP in Apache Camel with Citrus across Quarkus and Spring Boot | [](https://github.com/citrusframework/citrus-camel-eip-examples/tree/main/examples/13-aggregator) |
| [aggregator](https://citrusframework.org/samples/camel-eip/aggregator/index.md) | Testing the Aggregator EIP in Apache Camel with Citrus across Quarkus and Spring Boot | [](https://github.com/citrusframework/citrus-camel-eip-examples/tree/main/examples/13-aggregator) |
| [resequencer](https://citrusframework.org/samples/camel-eip/resequencer/index.md) | Testing the Resequencer EIP in Apache Camel with Citrus across Quarkus, Spring Boot, and YAML DSL | [](https://github.com/citrusframework/citrus-camel-eip-examples/tree/main/examples/11-advanced-routing) |
| [message-translator](https://citrusframework.org/samples/camel-eip/message-translator/index.md) | Testing the Message Translator EIP in Apache Camel with Citrus across Quarkus and Spring Boot | [](https://github.com/citrusframework/citrus-camel-eip-examples/tree/main/examples/12-transformation) |
| [content-filter](https://citrusframework.org/samples/camel-eip/content-filter/index.md) | Testing the Content Filter EIP in Apache Camel with Citrus across Quarkus and Spring Boot | [](https://github.com/citrusframework/citrus-camel-eip-examples/tree/main/examples/12-transformation) |
| [content-enricher](https://citrusframework.org/samples/camel-eip/content-enricher/index.md) | Testing the Content Enricher EIP in Apache Camel with Citrus across Quarkus and Spring Boot | [](https://github.com/citrusframework/citrus-camel-eip-examples/tree/main/examples/12-transformation) |
| [wire-tap](https://citrusframework.org/samples/camel-eip/wire-tap/index.md) | Testing the Wire Tap EIP in Apache Camel with Citrus across Quarkus and Spring Boot | [](https://github.com/citrusframework/citrus-camel-eip-examples/tree/main/examples/11-advanced-routing) |
| [routing-slip](https://citrusframework.org/samples/camel-eip/routing-slip/index.md) | Testing the Routing Slip EIP in Apache Camel with Citrus across Quarkus and Spring Boot | [](https://github.com/citrusframework/citrus-camel-eip-examples/tree/main/examples/10-composed-routing) |
| [load-balancer](https://citrusframework.org/samples/camel-eip/load-balancer/index.md) | Testing the Load Balancer EIP in Apache Camel with Citrus across Quarkus and Spring Boot | [](https://github.com/citrusframework/citrus-camel-eip-examples/tree/main/examples/11-advanced-routing) |
| [splitter](https://citrusframework.org/samples/camel-eip/splitter/index.md) | Testing the Splitter EIP in Apache Camel with Citrus across Quarkus, Spring Boot and YAML DSL | [](https://github.com/citrusframework/citrus-camel-eip-examples/tree/main/examples/09-routing-fundamentals) |
| [messaging-bridge](https://citrusframework.org/samples/camel-eip/messaging-bridge/index.md) | Testing the Messaging Bridge EIP in Apache Camel with Citrus across Quarkus, Spring Boot and YAML DSL | [](https://github.com/citrusframework/citrus-camel-eip-examples/tree/main/examples/06-channel-infra) |
| [message-reliability](https://citrusframework.org/samples/camel-eip/message-reliability/index.md) | Testing Dead Letter Queue patterns in Apache Camel with Citrus across Quarkus and Spring Boot | [](https://github.com/citrusframework/citrus-camel-eip-examples/tree/main/examples/05-reliability) |
| [message-filter](https://citrusframework.org/samples/camel-eip/message-filter/index.md) | Testing the Message Filter EIP in Apache Camel with Citrus across Quarkus, Spring Boot and YAML DSL | [](https://github.com/citrusframework/citrus-camel-eip-examples/tree/main/examples/09-routing-fundamentals) |
| [content-based-router](https://citrusframework.org/samples/camel-eip/content-based-router/index.md) | Testing the Content-Based Router EIP in Apache Camel with Citrus across Quarkus, Spring Boot and YAML DSL | [](https://github.com/citrusframework/citrus-camel-eip-examples/tree/main/examples/09-routing-fundamentals) |

| ENDPOINTS | Description | Sources |
| --- | --- | --- |
| [sample-kafka](https://citrusframework.org/samples/kafka/index.md) | Shows Kafka integration | [](https://github.com/citrusframework/citrus-samples/tree/main/endpoints/kafka) |
| [sample-sftp](https://citrusframework.org/samples/sftp/index.md) | SFTP client and server interaction in Citrus | [](https://github.com/citrusframework/citrus-samples/tree/main/endpoints/ftp/sftp) |
| [sample-scp](https://citrusframework.org/samples/scp/index.md) | SCP client and server interaction in Citrus | [](https://github.com/citrusframework/citrus-samples/tree/main/endpoints/ftp/scp) |
| [sample-ftp](https://citrusframework.org/samples/ftp/index.md) | FTP client and server interaction in Citrus | [](https://github.com/citrusframework/citrus-samples/tree/main/endpoints/ftp/ftp) |
| [sample-rmi](https://citrusframework.org/samples/rmi/index.md) | Shows Remote Method Invocation support | [](https://github.com/citrusframework/citrus-samples/tree/main/endpoints/rmi) |
| [sample-mail](https://citrusframework.org/samples/mail/index.md) | Shows mail server activities in Citrus | [](https://github.com/citrusframework/citrus-samples/tree/main/endpoints/mail) |
| [sample-jms](https://citrusframework.org/samples/jms/index.md) | Shows JMS message broker connectivity | [](https://github.com/citrusframework/citrus-samples/tree/main/endpoints/jms) |
| [sample-jdbc](https://citrusframework.org/samples/jdbc/index.md) | Validates stored data in relational database | [](https://github.com/citrusframework/citrus-samples/tree/main/connectors/sql) |
| [sample-dynamic-endpoints](https://citrusframework.org/samples/dynamic-endpoints/index.md) | Shows dynamic endpoint component usage | [](https://github.com/citrusframework/citrus-samples/tree/main/core/dynamic-endpoints) |

| HTTP | Description | Sources |
| --- | --- | --- |
| [sample-swagger](https://citrusframework.org/samples/openapi/index.md) | Auto generate tests from Open API | [](https://github.com/citrusframework/citrus-samples/tree/main/connectors/openapi) |
| [sample-http-form-data](https://citrusframework.org/samples/http-form-data/index.md) | Exchange form data via Http GET/POST | [](https://github.com/citrusframework/citrus-samples/tree/main/endpoints/http/form-data) |
| [sample-http-basic-auth](https://citrusframework.org/samples/http-basic-auth/index.md) | Basic authentication on client and server components | [](https://github.com/citrusframework/citrus-samples/tree/main/endpoints/http/basic-auth) |
| [sample-http-loadtest](https://citrusframework.org/samples/http-loadtest/index.md) | Calls REST API on Http server with multiple threads for load testing | [](https://github.com/citrusframework/citrus-samples/tree/main/endpoints/http/load-test) |
| [sample-https](https://citrusframework.org/samples/https/index.md) | Shows how to use SSL connectivity as a client and server | [](https://github.com/citrusframework/citrus-samples/tree/main/endpoints/http/https) |
| [sample-http](https://citrusframework.org/samples/http/index.md) | Shows REST API calls as a client | [](https://github.com/citrusframework/citrus-samples/tree/main/endpoints/http/basic) |

| MISCELLANEOUS | Description | Sources |
| --- | --- | --- |
| [sample-message-store](https://citrusframework.org/samples/message-store/index.md) | Use the local message store | [](https://github.com/citrusframework/citrus-samples/tree/main/core/message-store) |
| [sample-dictionaries](https://citrusframework.org/samples/dictionaries/index.md) | Add data dictionaries | [](https://github.com/citrusframework/citrus-samples/tree/main/core/data-dictionaries) |
| [sample-behavior](https://citrusframework.org/samples/behavior/index.md) | Add custom test behavior | [](https://github.com/citrusframework/citrus-samples/tree/main/core/behaviors) |
| [sample-gradle](https://citrusframework.org/samples/gradle/index.md) | Uses Gradle build to execute tests | [](https://github.com/citrusframework/citrus-samples/tree/main/build-tools/gradle) |

| QUARKUS | Description | Sources |
| --- | --- | --- |
| [event-driven-jms](https://citrusframework.org/samples/quarkus-event-driven-jms/index.md) | How Citrus helps to verify event driven JMS messaging in a Quarkus application | [](https://github.com/citrusframework/citrus-quarkus-examples/tree/main/event-driven-jms) |
| [event-driven-kafka](https://citrusframework.org/samples/quarkus-event-driven-kafka/index.md) | How Citrus helps to verify event driven Kafka messaging in a Quarkus application | [](https://github.com/citrusframework/citrus-quarkus-examples/tree/main/event-driven-kafka) |

| RUNTIMES | Description | Sources |
| --- | --- | --- |
| [sample-testng](https://citrusframework.org/samples/testng/index.md) | Use TestNG test framework | [](https://github.com/citrusframework/citrus-samples/tree/main/runtimes/testng) |
| [sample-junit5](https://citrusframework.org/samples/junit5/index.md) | Use JUnit5 test framework | [](https://github.com/citrusframework/citrus-samples/tree/main/runtimes/junit-jupiter) |
| [sample-junit](https://citrusframework.org/samples/junit/index.md) | Use JUnit test framework | [](https://github.com/citrusframework/citrus-samples/tree/main/runtimes/junit4) |
| [sample-dataprovider](https://citrusframework.org/samples/dataprovider/index.md) | Shows TestNG data provider usage in Citrus | [](https://github.com/citrusframework/citrus-samples/tree/main/runtimes/testng-dataprovider) |

| SOAP | Description | Sources |
| --- | --- | --- |
| [sample-wsdl](https://citrusframework.org/samples/wsdl/index.md) | Auto generate tests from WSDL | [](https://github.com/citrusframework/citrus-samples/tree/main/endpoints/ws/wsdl) |
| [sample-soap-mtom](https://citrusframework.org/samples/soap-mtom/index.md) | Handle MTOM enabled SOAP attachments | [](https://github.com/citrusframework/citrus-samples/tree/main/endpoints/ws/mtom) |
| [sample-soap-attachment](https://citrusframework.org/samples/soap-attachment/index.md) | How to send SOAP attachments to server | [](https://github.com/citrusframework/citrus-samples/tree/main/endpoints/ws/attachment) |
| [sample-soap-ssl](https://citrusframework.org/samples/soap-ssl/index.md) | Shows SOAP secure web service support | [](https://github.com/citrusframework/citrus-samples/tree/main/endpoints/ws/ssl) |
| [sample-soap-wsaddressing](https://citrusframework.org/samples/soap-wsaddressing/index.md) | Configure SOAP web service client and server with WSSecurity | [](https://github.com/citrusframework/citrus-samples/tree/main/endpoints/ws/ws-addressing) |
| [sample-soap-static-response](https://citrusframework.org/samples/soap-static-response/index.md) | Shows how to setup a static response generating SOAP web service server component | [](https://github.com/citrusframework/citrus-samples/tree/main/endpoints/ws/static-response) |
| [sample-http-static-response](https://citrusframework.org/samples/http-static-response/index.md) | Shows how to setup a static response generating Http server component | [](https://github.com/citrusframework/citrus-samples/tree/main/endpoints/http/static-response) |
| [sample-soap-wssecurity](https://citrusframework.org/samples/soap-wssecurity/index.md) | Configure SOAP web service client and server with WSSecurity | [](https://github.com/citrusframework/citrus-samples/tree/main/endpoints/ws/ws-security) |
| [sample-soap](https://citrusframework.org/samples/soap/index.md) | Shows SOAP web service support | [](https://github.com/citrusframework/citrus-samples/tree/main/endpoints/ws/basic) |

| VALIDATION | Description | Sources |
| --- | --- | --- |
| [sample-sql](https://citrusframework.org/samples/sql/index.md) | Execute SQL statements in Citrus | [](https://github.com/citrusframework/citrus-samples/tree/main/connectors/sql) |
| [sample-hamcrest](https://citrusframework.org/samples/hamcrest/index.md) | Use Hamcrest matchers | [](https://github.com/citrusframework/citrus-samples/tree/main/validation/hamcrest) |
| [sample-xml](https://citrusframework.org/samples/xml/index.md) | Shows XML validation feature with schema and Xpath validation | [](https://github.com/citrusframework/citrus-samples/tree/main/validation/xml/xml) |
| [sample-xhtml](https://citrusframework.org/samples/xhtml/index.md) | Shows XHTML validation feature | [](https://github.com/citrusframework/citrus-samples/tree/main/validation/xml/xhtml) |
| [sample-oxm](https://citrusframework.org/samples/oxm/index.md) | Shows XML object marshalling feature when sending and receiving messages | [](https://github.com/citrusframework/citrus-samples/tree/main/validation/xml/oxm) |
| [sample-json](https://citrusframework.org/samples/json/index.md) | Shows Json payload validation feature with JsonPath validation | [](https://github.com/citrusframework/citrus-samples/tree/main/validation/json/json) |
| [sample-databind](https://citrusframework.org/samples/databind/index.md) | Shows JSON object mapping feature when sending and receiving messages | [](https://github.com/citrusframework/citrus-samples/tree/main/validation/json/databind) |
| [sample-binary](https://citrusframework.org/samples/binary/index.md) | Shows binary message content handling in Citrus | [](https://github.com/citrusframework/citrus-samples/tree/main/validation/binary) |

Pick your sample application for try out and got to the respective folder. Each sample is executable on your host. You just need Maven, Java and a git client. Refer to the detailed instructions in the sample **[README](https://github.com/citrusframework/citrus-samples/blob/main/README.md)**.

Of course, we appreciate any kind of help that you can give us in order to make things easy for Citrus users. So if you have a sample worth reading for others please let us know. Also, if you are missing a sample because you do not know how to accomplish the Citrus use case please do not hesitate to contact us. You may also open a new issue in the **[Citrus samples](https://github.com/citrusframework/citrus-samples/issues)** repository.