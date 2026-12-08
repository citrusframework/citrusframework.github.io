# Hamcrest Validation

Use Hamcrest matchers for flexible validation via `@assertThat()@` expressions. Apply matchers to headers, body content, and JsonPath or XPath values for range checks, pattern matching, and collection assertions. Module: `citrus-validation-hamcrest`.

## Maven dependency

pom.xml

```xml
<dependency>
  <groupId>org.citrusframework</groupId>
  <artifactId>citrus-validation-hamcrest</artifactId>
  <version>${citrus.version}</version>
  <scope>test</scope>
</dependency>
```

## Header validation with matchers

Use `@assertThat()@` in header values to apply Hamcrest matchers.

hamcrest-headers.citrus.it.yaml

```yaml
actions:
  - receive:
      endpoint: myEndpoint
      message:
        type: plaintext
        headers:
          - name: Operation
            value: "@assertThat(anyOf(is(sayHello), is(sayHi)))@"
        body:
          data: |
            Hello Citrus!
```

## JsonPath with Hamcrest matchers

Combine JsonPath expressions with Hamcrest matchers for powerful JSON validation.

hamcrest-jsonpath.citrus.it.yaml

```yaml
actions:
  - receive:
      endpoint: jsonEndpoint
      message:
        type: json
      validate:
        - jsonPath:
            - expression: "$.text"
              value: "@assertThat(allOf(startsWith(Hello), endsWith(Citrus!)))@"
            - expression: "$.greetings"
              value: "@assertThat(hasItems(Hello, Hi))@"
            - expression: "$.index"
              value: "@assertThat(not(is(42)))@"
```

## Further reading

-   [Hamcrest matcher sample](https://citrusframework.org/samples/hamcrest/index.md)
-   [Reference documentation](/citrus/reference/html/)
-   [All validators](https://citrusframework.org/validators/index.md)

Are you missing something? Please reach out and get involved!