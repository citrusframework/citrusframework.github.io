# Java DSL

The Java DSL is the most powerful way to write Citrus tests. It provides a fluent builder pattern API with full IDE support including auto-completion, refactoring, and type safety. Runs with JUnit 5 (Jupiter), TestNG, Quarkus, or Spring Boot.

## Maven setup

Import the Citrus BOM and add the modules you need:

pom.xml

```xml
<dependencyManagement>
  <dependencies>
    <dependency>
      <groupId>org.citrusframework</groupId>
      <artifactId>citrus-bom</artifactId>
      <version>\${citrus.version}</version>
      <type>pom</type>
      <scope>import</scope>
    </dependency>
  </dependencies>
</dependencyManagement>
```

## Hello World

HelloWorldTest.java

```java
@CitrusTest
public void helloWorldTest() {
    variable("user", "Citrus");

    $(echo().message("Hello from ${user}!"));
}
```

## HTTP request and response

HttpTest.java

```java
@CitrusTest
void testHttpEndpoint(@CitrusResource TestCaseRunner t) {
    t.variable("id", "citrus:randomNumber(4)");

    t.when(http().client("httpClient")
        .send()
        .post("/api/orders")
        .message()
        .contentType("application/json")
        .body("{\"id\": \"${id}\", \"item\": \"Widget\"}"));

    t.then(http().client("httpClient")
        .receive()
        .response(HttpStatus.OK)
        .message()
        .body("{\"status\": \"created\", \"id\": \"${id}\"}"));
}
```

## Kafka eventing

KafkaEventingTest.java

```java
@CitrusTest
void testKafkaEventing(@CitrusResource TestCaseRunner t) {
    t.given(createVariables()
        .variable("id", "citrus:randomNumber(4)")
        .variable("amount", 100));

    t.when(send()
        .endpoint("kafka:eip.orders.placed")
        .fork(true)
        .message()
        .body(Resources.create("templates/order.json"))
        .header(KafkaMessageHeaders.MESSAGE_KEY, "${id}"));

    t.then(receive()
        .endpoint("kafka:eip.orders.placed.typed?consumerGroup=citrus-group")
        .message()
        .body(Resources.create("templates/order.json"))
        .header(KafkaMessageHeaders.MESSAGE_KEY, "${id}"));
}
```

## Further reading

-   [Quarkus sample](https://citrusframework.org/samples/quarkus/index.md) — full walkthrough of a Citrus + Quarkus integration test
-   [Reference documentation](/citrus/reference/html/)
-   [Endpoint catalog](https://citrusframework.org/endpoints/catalog/index.md)
-   [All supported DSLs](https://citrusframework.org/dsl/index.md)

Are you missing something? Please reach out and get involved!