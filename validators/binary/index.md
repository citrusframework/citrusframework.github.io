# Binary Validation

Validate binary message content. Citrus supports raw byte-level comparison as well as Base64-encoded validation for binary payloads. Module: `citrus-validation-binary`.

## Maven dependency

pom.xml

```xml
<dependency>
  <groupId>org.citrusframework</groupId>
  <artifactId>citrus-validation-binary</artifactId>
  <version>${citrus.version}</version>
  <scope>test</scope>
</dependency>
```

## Binary message validation

Set the message type to `BINARY` to compare raw binary content.

binary-validation.citrus.it.yaml

```yaml
actions:
  - receive:
      endpoint: todoEndpoint
      message:
        type: BINARY
        body:
          data: '{ "title": "${todoName}", "description": "${todoDescription}", "done": ${done}}'
```

## Base64 validation

Use `BINARY_BASE64` message type to validate Base64-encoded binary content.

base64-validation.citrus.it.yaml

```yaml
actions:
  - receive:
      endpoint: todoEndpoint
      message:
        type: BINARY_BASE64
        body:
          data: |
            citrus:encodeBase64('{ "title": "${todoName}", "description": "${todoDescription}", "done": ${done}}')
```

## Further reading

-   [Binary validation sample](https://citrusframework.org/samples/binary/index.md)
-   [Reference documentation](/citrus/reference/html/)
-   [All validators](https://citrusframework.org/validators/index.md)

Are you missing something? Please reach out and get involved!