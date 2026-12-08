## ![](/img/icons/cucumber.png) Cucumber sample

 [View source code](https://github.com/citrusframework/citrus-samples/tree/main/runtimes/cucumber)

The sample uses Cucumber behavior driven development (BDD) library. The tests combine BDD feature stories with the famous Gherkin syntax and Citrus integration test capabilities. Read about this feature in [reference guide](https://citrusframework.org/citrus/reference/html#cucumber)

## Objectives

This sample application shows the usage of both Cucumber and Citrus in combination. Step definitions are able to use _CitrusResource_ annotations for injecting a TestDesigner instance. The test designer is then used in steps to build a Citrus integration test.

At the end the Citrus test is automatically executed. We can use normal step definition classes that use Gherkin annotations ([@Given](https://github.com/Given), [@When](https://github.com/When), [@Then](https://github.com/Then)) provided by Cucumber.

## Get started

We start with a feature test using JUnit and Cucumber runner.

```
@RunWith(Cucumber.class)
@CucumberOptions(
        plugin = { "com.consol.citrus.cucumber.CitrusReporter" } )
public class TodoFeatureIT {
}
```

The test feature is described in a story using Gherkin syntax.

```
Feature: Todo app

  Scenario: Add todo entry
    Given Todo list is empty
    When I add entry "Code something"
    Then the number of todo entries should be 1

  Scenario: Remove todo entry
    Given Todo list is empty
    When I add entry "Remove me"
    Then the number of todo entries should be 1
    When I remove entry "Remove me"
    Then the todo list should be empty
```

The steps executed are defined in a separate class where a Citrus test designer is used to build integration test logic.

```
public class TodoSteps {

    @CitrusResource
    private TestDesigner designer;

    @Given("^Todo list is empty$")
    public void empty_todos() {
        designer.http()
            .client("todoListClient")
            .send()
            .delete("/api/todolist");

        designer.http()
            .client("todoListClient")
            .receive()
            .response(HttpStatus.OK);
    }

    @When("^I add entry \"([^\"]*)\"$")
    public void add_entry(String todoName) {
        designer.http()
            .client("todoListClient")
            .send()
            .post("/todolist")
            .contentType("application/x-www-form-urlencoded")
            .payload("title=" + todoName);

        designer.http()
            .client("todoListClient")
            .receive()
            .response(HttpStatus.FOUND);
    }
    
    [...]
}    
```

## Configuration

In order to enable Citrus Cucumber support we need to specify a special object factory in _cucumber.properties_.

```
cucumber.api.java.ObjectFactory=cucumber.runtime.java.CitrusObjectFactory
```

The object factory takes care on creating all step definition instances. The object factory is able to inject _[@CitrusResource](https://github.com/CitrusResource)_ annotated fields in step classes.

The usage of this special object factory is mandatory in order to combine Citrus and Cucumber capabilities.

We also have the usual _citrus-context.xml_ Citrus Spring configuration that is automatically loaded within the object factory. So you can define and use Citrus components as usual within your test. In this sample we use a Http client component to call some REST API on the [todo-list](https://citrusframework.org/samples/todo-app/index.md) application.

## Run

You can run the sample on your localhost in order to see Citrus in action. Read the instructions [how to run](/samples/run/) the sample.