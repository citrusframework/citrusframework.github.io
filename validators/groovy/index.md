# Groovy Validation

Validate message content with Groovy scripts. The validator provides context-aware variables depending on the message type: `root` with GPath for XML, `json` from JsonSlurper for JSON, and `payload` plus `headers` for plain text. Module: `citrus-validation-groovy`.

## Maven dependency

pom.xml

```xml
<dependency>
  <groupId>org.citrusframework</groupId>
  <artifactId>citrus-validation-groovy</artifactId>
  <version>${citrus.version}</version>
  <scope>test</scope>
</dependency>
```

## Plain text validation

The script receives the raw `payload` string and the `headers` map.

Groovy script

```groovy
assert headers.operation == 'unitTesting'
assert payload == 'This is plain text!'
assert payload.contains('!')
```

## XML validation with GPath

For XML messages the script receives `root`, a parsed GPath node. Navigate the tree with Groovy's concise property syntax.

Groovy script

```groovy
assert root.children().size() == 3
assert root.CorrelationId.text() == 'Kx1R123456789'
assert root.BookingId.text() == 'Bx1G987654321'
assert root.Text.text() == 'Hello TestFramework'
```

## JSON validation with JsonSlurper

For JSON messages the script receives `json`, the parsed object from Groovy's JsonSlurper.

Groovy script

```groovy
assert json.person.name == 'Christoph'
assert json.person.age == 31
assert json.person.pets.size() == 2
assert json.person.pets[0] == 'dog'
```

## Further reading

-   [Reference documentation](/citrus/reference/html/)
-   [All validators](https://citrusframework.org/validators/index.md)

Are you missing something? Please reach out and get involved!