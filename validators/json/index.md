# JSON Validation

Validate JSON messages by comparing payloads, checking individual values with JsonPath expressions, or enforcing structure with JSON schema validation. Use `@ignore@` placeholders to skip dynamic values during comparison. Module: `citrus-validation-json`.

## Maven dependency

pom.xml

```xml
<dependency>
  <groupId>org.citrusframework</groupId>
  <artifactId>citrus-validation-json</artifactId>
  <version>${citrus.version}</version>
  <scope>test</scope>
</dependency>
```

## JSON body validation

Provide the expected JSON payload in the receive action. Citrus compares the full structure, ignoring property order.

json-body-validation.citrus.it.yaml

```yaml
actions:
  - receive:
      endpoint: todoClient
      message:
        type: JSON
        body:
          data: |
            { "id": "${todoId}", "title": "${todoName}", "description": "${todoDescription}", "done": false }
```

## JsonPath validation

Validate individual values without comparing the full payload.

jsonpath-validation.citrus.it.yaml

```yaml
actions:
  - receive:
      endpoint: todoClient
      message:
        type: JSON
      validate:
        - jsonPath:
            - expression: "$.id"
              value: "${todoId}"
            - expression: "$.title"
              value: "${todoName}"
            - expression: "$.done"
              value: "false"
```

## Ignore expressions

Use `@ignore@` to skip values that change between test runs, such as generated IDs or timestamps.

json-ignore.citrus.it.yaml

```yaml
actions:
  - receive:
      endpoint: todoClient
      message:
        type: JSON
        body:
          data: |
            { "id": "@ignore@", "title": "${todoName}", "timestamp": "@ignore@" }
```

## Further reading

-   [JSON validation sample](https://citrusframework.org/samples/json/index.md)
-   [Reference documentation](/citrus/reference/html/)
-   [All validators](https://citrusframework.org/validators/index.md)

Are you missing something? Please reach out and get involved!