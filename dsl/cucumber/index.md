# Cucumber BDD

Write Citrus tests with Gherkin Given-When-Then syntax as Cucumber BDD feature files. Citrus provides a set of predefined step definitions, and you can add your own. Module: `citrus-cucumber`.

## Hello World

hello-world.citrus.it.feature

```gherkin
Feature: HelloWorldTest

  Background:
    Given variables
      | user | Citrus |

  Scenario: Should Say Hello
    Then print "Hello from ${user}!"
```

## HTTP GET with JSON response validation

http-get-json.citrus.it.feature

```gherkin
Feature: Http client

  Background:
    Given URL: http://localhost:8080/test

  Scenario: GET with JSON response
    When send GET /
    Then verify HTTP response body: {"message": "Hello World!"}
    And receive HTTP 200 OK
```

## Custom step definitions

You can also write your own step definitions that use Citrus test actions. The feature file uses your custom Given/When/Then steps:

todo.feature

```gherkin
Feature: Todo app

  Scenario: Add todo entry
    Given Todo list is empty
    When I add entry "Code something"
    Then the number of todo entries should be 1
```

The step definition class injects a Citrus `TestCaseRunner` to build integration test logic:

TodoSteps.java

```java
public class TodoSteps {

    @CitrusResource
    private TestCaseRunner t;

    @Given("^Todo list is empty$")
    public void empty_todos() {
        t.when(http().client("todoListClient")
            .send()
            .delete("/api/todolist"));

        t.then(http().client("todoListClient")
            .receive()
            .response(HttpStatus.OK));
    }

    @When("^I add entry \"([^\"]*)\"$")
    public void add_entry(String todoName) {
        t.when(http().client("todoListClient")
            .send()
            .post("/todolist")
            .message()
            .contentType("application/x-www-form-urlencoded")
            .body("title=" + todoName));

        t.then(http().client("todoListClient")
            .receive()
            .response(HttpStatus.FOUND));
    }
}
```

## Configuration

Enable Citrus Cucumber support by specifying the object factory in `cucumber.properties`:

cucumber.properties

```properties
cucumber.api.java.ObjectFactory=cucumber.runtime.java.CitrusObjectFactory
```

The object factory injects `@CitrusResource` annotated fields in step classes and executes the Citrus test after each scenario.

## Running with JBang

 [![](/img/icons/jbang.png) JBang support](https://citrusframework.org/samples/jbang/index.md)

The easiest way to run a Citrus test is to use the Citrus JBang CLI tooling. This requires no project setup and no dependency management because everything is handled by JBang out of the box.

Run with JBang

```shell
jbang citrus@citrusframework/citrus run hello-world.citrus.it.feature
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
citrus init hello-world.citrus.it.feature
```

  

```shell
citrus run hello-world.citrus.it.feature
```

The Citrus JBang support is fantastic to do fast prototyping. You just focus on writing the Citrus test code with fast and easy test execution via JBang. Once you are happy with the test you may want to move on to use one of the supported runtimes in Citrus in order to integrate the test into your project build lifecycle (e.g. via Maven and JUnit).

## Further reading

-   [Cucumber sample](https://citrusframework.org/samples/cucumber/index.md) — complete BDD integration testing example
-   [Reference documentation — Cucumber](/citrus/reference/html/#cucumber)
-   [Endpoint catalog](https://citrusframework.org/endpoints/catalog/index.md)
-   [All supported DSLs](https://citrusframework.org/dsl/index.md)

Are you missing something? Please reach out and get involved!