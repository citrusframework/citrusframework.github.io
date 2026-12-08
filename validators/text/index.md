# Text Validation

Validate plain text message content with exact string comparison. Use `@ignore@` expressions to skip dynamic parts such as timestamps or generated IDs. Module: `citrus-validation-text`.

## Maven dependency

pom.xml

```xml
<dependency>
  <groupId>org.citrusframework</groupId>
  <artifactId>citrus-validation-text</artifactId>
  <version>${citrus.version}</version>
  <scope>test</scope>
</dependency>
```

## Exact text validation

The validator compares the full message payload as plain text.

text-validation.citrus.it.yaml

```yaml
actions:
  - receive:
      endpoint: myEndpoint
      message:
        type: PLAINTEXT
        body:
          data: "Hello World!"
```

## Ignore expressions

Use `@ignore@` to skip parts of the message that vary between runs. You can also use `@ignore(n)@` to match exactly _n_ characters.

text-ignore.citrus.it.yaml

```yaml
actions:
  - receive:
      endpoint: myEndpoint
      message:
        type: PLAINTEXT
        body:
          data: "Hello World, time is @ignore@!"
```

## Further reading

-   [Reference documentation](/citrus/reference/html/)
-   [All validators](https://citrusframework.org/validators/index.md)

Are you missing something? Please reach out and get involved!