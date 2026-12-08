# XML DSL

Write Citrus tests in XML with full XSD schema support. The XML DSL provides schema validation and auto-completion in any XML editor. Module: `citrus-xml`.

## Schema declaration

Add the namespace and schema location to the root `<test>` element for editor validation:

Schema declaration

```xml
<test name="MyTest"
      xmlns="http://citrusframework.org/schema/xml/testcase"
      xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
      xsi:schemaLocation="http://citrusframework.org/schema/xml/testcase
        http://citrusframework.org/schema/xml/testcase/citrus-testcase.xsd">
  ...
</test>
```

## Hello World

hello-world.citrus.it.xml

```xml
<test name="HelloWorldTest" xmlns="http://citrusframework.org/schema/xml/testcase">
    <variables>
      <variable name="user" value="Citrus"/>
    </variables>
    <actions>
      <echo message="Hello from ${user}!"/>
    </actions>
</test>
```

## Send and receive via a direct endpoint

direct-message.citrus.it.xml

```xml
<test name="DirectMessageTest"
      xmlns="http://citrusframework.org/schema/xml/testcase"
      xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
      xsi:schemaLocation="http://citrusframework.org/schema/xml/testcase
        http://citrusframework.org/schema/xml/testcase/citrus-testcase.xsd">
  <endpoints>
    <endpoint type="direct" name="greetings">
      <properties>
        <property name="queueName" value="greetings"/>
      </properties>
    </endpoint>
  </endpoints>
  <actions>
    <send endpoint="greetings">
      <message>
        <body>
          <data>Hello from Citrus!</data>
        </body>
      </message>
    </send>
    <receive endpoint="greetings">
      <message>
        <body>
          <data>Hello from Citrus!</data>
        </body>
      </message>
    </receive>
  </actions>
</test>
```

## HTTP GET request with JSON response validation

http-get-json.citrus.it.xml

```xml
<test name="HttpGetJsonTest"
      xmlns="http://citrusframework.org/schema/xml/testcase"
      xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
      xsi:schemaLocation="http://citrusframework.org/schema/xml/testcase
        http://citrusframework.org/schema/xml/testcase/citrus-testcase.xsd">
  <endpoints>
    <endpoint type="http" subtype="client" name="httpClient">
      <properties>
        <property name="requestUrl" value="http://localhost:8080/test"/>
      </properties>
    </endpoint>
  </endpoints>
  <actions>
    <http client="httpClient">
      <send-request>
        <GET/>
      </send-request>
    </http>
    <http client="httpClient">
      <receive-response>
        <response status="200">
          <body>
            <data>{"message": "Hello World!"}</data>
          </body>
        </response>
      </receive-response>
    </http>
  </actions>
</test>
```

## Running with JBang

 [![](/img/icons/jbang.png) JBang support](https://citrusframework.org/samples/jbang/index.md)

The easiest way to run a Citrus test is to use the Citrus JBang CLI tooling. This requires no project setup and no dependency management because everything is handled by JBang out of the box.

Run with JBang

```shell
jbang citrus@citrusframework/citrus run hello-world.citrus.it.xml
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
citrus init hello-world.citrus.it.xml
```

  

```shell
citrus run hello-world.citrus.it.xml
```

The Citrus JBang support is fantastic to do fast prototyping. You just focus on writing the Citrus test code with fast and easy test execution via JBang. Once you are happy with the test you may want to move on to use one of the supported runtimes in Citrus in order to integrate the test into your project build lifecycle (e.g. via Maven and JUnit).

## Further reading

-   [Reference documentation](/citrus/reference/html/)
-   [Endpoint catalog](https://citrusframework.org/endpoints/catalog/index.md)
-   [All supported DSLs](https://citrusframework.org/dsl/index.md)

Are you missing something? Please reach out and get involved!