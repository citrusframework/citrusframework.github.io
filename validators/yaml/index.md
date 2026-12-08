# YAML Validation

Validate YAML message content by comparing YAML documents. Supports exact property matching (order-independent), arrays, multiple YAML documents separated by `---`, and `@ignore@` expressions. Module: `citrus-validation-yaml`.

## Maven dependency

pom.xml

```xml
<dependency>
  <groupId>org.citrusframework</groupId>
  <artifactId>citrus-validation-yaml</artifactId>
  <version>${citrus.version}</version>
  <scope>test</scope>
</dependency>
```

## YAML body validation

Provide the expected YAML content in the receive action. Properties are compared regardless of order.

yaml-validation.citrus.it.yaml

```yaml
actions:
  - receive:
      endpoint: myEndpoint
      message:
        type: YAML
        body:
          data: |
            text: "Hello World!"
            index: 5
            id: "x123456789x"
```

## Ignore expressions

Use `@ignore@` to skip values that change between test runs.

yaml-ignore.citrus.it.yaml

```yaml
actions:
  - receive:
      endpoint: myEndpoint
      message:
        type: YAML
        body:
          data: |
            text: "Hello World!"
            index: "@ignore@"
            id: "@ignore@"
```

## Further reading

-   [Reference documentation](/citrus/reference/html/)
-   [All validators](https://citrusframework.org/validators/index.md)

Are you missing something? Please reach out and get involved!