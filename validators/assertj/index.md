# AssertJ Validation

Use AssertJ fluent assertion chains for validation via `@assertj()@` expressions. Apply type-safe assertions to headers, body content, and JsonPath values with readable, chainable matchers. Module: `citrus-validation-assertj`.

## Maven dependency

pom.xml

```xml
<dependency>
  <groupId>org.citrusframework</groupId>
  <artifactId>citrus-validation-assertj</artifactId>
  <version>${citrus.version}</version>
  <scope>test</scope>
</dependency>
```

## Header and JsonPath validation

Use `@assertj()@` in header or JsonPath values to apply fluent AssertJ assertion chains. Type conversions like `asInt()` and `asList()` make numeric and collection assertions straightforward.

assertj-validation.citrus.it.yaml

```yaml
actions:
  - receive:
      endpoint: orders
      message:
        type: json
        headers:
          - name: status
            value: "@assertj(startsWith('pending').endsWith('1'))@"
          - name: count
            value: "@assertj(asInt().isBetween(40, 50))@"
      validate:
        - jsonPath:
            - expression: "$.qty"
              value: "@assertj(asInt().isBetween(1, 10))@"
            - expression: "$.tags"
              value: "@assertj(asList().containsExactly('a', 'b'))@"
```

## Further reading

-   [Reference documentation](/citrus/reference/html/)
-   [All validators](https://citrusframework.org/validators/index.md)

Are you missing something? Please reach out and get involved!