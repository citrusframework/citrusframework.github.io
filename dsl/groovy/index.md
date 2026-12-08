# Groovy DSL

Write Citrus tests in Groovy with less boilerplate code and Groovy syntactical sugar. The Groovy DSL supports both a standard `actions` block and a Gherkin-style `given`/`when`/`then` structure. Module: `citrus-groovy`.

## Hello World

helloWorld.groovy

```groovy
name "HelloWorldTest"

variables {
   user="Citrus"
}

actions {
    $(echo().message('Hello from ${user}!'))
}
```

## Send and receive via a direct endpoint

SendReceiveTest.groovy

```groovy
name "SendReceiveTest"
author "Citrus"
status "FINAL"
description "Send and receive with the Groovy DSL"

configuration {
    queues {
        queue('say-hello')
    }

    endpoints {
        direct('hello') {
            asynchronous()
                .queue('say-hello')
        }
    }
}

actions {
    $(send()
        .endpoint(hello)
        .message()
        .body("Hello from Citrus!")
        .header("operation", "sayHello")
    )

    $(receive()
        .endpoint(hello)
        .message()
        .body("Hello from Citrus!")
        .header("operation", "sayHello")
    )
}
```

## Gherkin-style: Given-When-Then

Groovy tests can define endpoints, queues, and variables inline and use a `given`/`when`/`then` structure:

sample.citrus.it.groovy

```groovy
variables {
    greeting = "Hello Citrus!"
}

given {
    $(echo("Starting test"))
}

when {
    $(send().endpoint(hello)
            .message()
            .body('${greeting}')
    )
}

then {
    $(receive().endpoint(hello)
            .message()
            .body("Hello Citrus!")
    )
}
```

## Running with JBang

 [![](/img/icons/jbang.png) JBang support](https://citrusframework.org/samples/jbang/index.md)

The easiest way to run a Citrus test is to use the Citrus JBang CLI tooling. This requires no project setup and no dependency management because everything is handled by JBang out of the box.

Run with JBang

```shell
jbang citrus@citrusframework/citrus run hello-world.citrus.it.groovy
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
citrus init hello-world.citrus.it.groovy
```

  

```shell
citrus run hello-world.citrus.it.groovy
```

The Citrus JBang support is fantastic to do fast prototyping. You just focus on writing the Citrus test code with fast and easy test execution via JBang. Once you are happy with the test you may want to move on to use one of the supported runtimes in Citrus in order to integrate the test into your project build lifecycle (e.g. via Maven and JUnit).

## Further reading

-   [Reference documentation](/citrus/reference/html/)
-   [Endpoint catalog](https://citrusframework.org/endpoints/catalog/index.md)
-   [All supported DSLs](https://citrusframework.org/dsl/index.md)

Are you missing something? Please reach out and get involved!