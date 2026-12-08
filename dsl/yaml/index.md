# YAML DSL

Write Citrus tests in pure YAML. The YAML DSL provides a declarative syntax for defining integration tests without any Java code. It fits naturally with Kubernetes custom resources and [Kaoto](https://kaoto.io) visual test design.

Run YAML tests with the Citrus CLI (`citrus run`), the Apache Camel CLI (`camel test`), or as part of a Maven build.

## Schema validation

Add the following schema line at the top of every YAML test file to enable validation and auto-completion in your editor:

Schema line

```yaml
# yaml-language-server: $schema=https://citrusframework.org/schema/json/testcase/citrus-testcase.json
```

## Hello World

hello-world.citrus.it.yaml

```yaml
name: HelloWorldTest
variables:
  - name: user
    value: Citrus
actions:
  - echo:
      message: "Hello from ${user}!"
```

## Send and receive via a direct endpoint

direct-message.citrus.it.yaml

```yaml
# yaml-language-server: $schema=https://citrusframework.org/schema/json/testcase/citrus-testcase.json
name: DirectMessageTest
endpoints:
  - direct:
      name: greets
      autoCreateQueue: true
      queue: greetings
actions:
  - send:
      endpoint: greets
      message:
        body:
          data: "Hello from Citrus!"
  - receive:
      endpoint: greets
      message:
        body:
          data: "Hello from Citrus!"
```

## HTTP GET request with JSON response validation

http-get-json.citrus.it.yaml

```yaml
# yaml-language-server: $schema=https://citrusframework.org/schema/json/testcase/citrus-testcase.json
name: HttpGetJsonTest
endpoints:
  - http:
      client:
        name: helloClient
        uri: "http://localhost:8080/test"
actions:
  - http:
      client: "helloClient"
      sendRequest:
        GET: {}
  - http:
      client: "helloClient"
      receiveResponse:
        response:
          status: "200"
          body:
            data: '{"message": "Hello World!"}'
```

## Running with JBang

 [![](/img/icons/jbang.png) JBang support](https://citrusframework.org/samples/jbang/index.md)

The easiest way to run a Citrus test is to use the Citrus JBang CLI tooling. This requires no project setup and no dependency management because everything is handled by JBang out of the box.

Run with JBang

```shell
jbang citrus@citrusframework/citrus run hello-world.citrus.it.yaml
```

**TIP:** You can install Citrus as a JBang app on your machine. This makes using the Citrus CLI even more comfortable because you can just call `citrus run` for instance.

Install Citrus JBang app

```shell
jbang trust add https://github.com/citrusframework/citrus/
jbang app install citrus@citrusframework/citrus
```

**TIP:** The `init`\> command creates a sample test in the chosen language for you.

Init and run test

```shell
citrus init hello-world.citrus.it.yaml
```

  

```shell
citrus run hello-world.citrus.it.yaml
```

The Citrus JBang support is fantastic to do fast prototyping. You just focus on writing the Citrus test code with fast and easy test execution via JBang. Once you are happy with the test you may want to move on to use one of the supported runtimes in Citrus in order to integrate the test into your project build lifecycle (e.g. via Maven and JUnit).

## Further reading

-   [Reference documentation](/citrus/reference/html/)
-   [Endpoint catalog](https://citrusframework.org/endpoints/catalog/index.md)
-   [All supported DSLs](https://citrusframework.org/dsl/index.md)

Are you missing something? Please reach out and get involved!