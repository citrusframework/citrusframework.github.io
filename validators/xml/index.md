# XML Validation

Validate XML messages by comparing DOM trees, verifying individual elements with XPath expressions, or enforcing structure with XSD schema validation. Use `@ignore@` placeholders to skip dynamic values during comparison. Module: `citrus-validation-xml`.

## Maven dependency

pom.xml

```xml
<dependency>
  <groupId>org.citrusframework</groupId>
  <artifactId>citrus-validation-xml</artifactId>
  <version>${citrus.version}</version>
  <scope>test</scope>
</dependency>
```

## XML body validation

Provide the expected XML payload in the receive action. Citrus compares the full DOM tree, ignoring attribute order and insignificant whitespace.

xml-body-validation.citrus.it.yaml

```yaml
actions:
  - receive:
      endpoint: todoClient
      message:
        body:
          data: '<todo xmlns="http://citrusframework.org/samples/todolist"><id>${todoId}</id><title>${todoName}</title><description>${todoDescription}</description><done>false</done></todo>'
```

## XPath validation

Validate individual elements without comparing the full tree. Register namespace prefixes so XPath expressions can reach namespaced elements.

xpath-validation.citrus.it.yaml

```yaml
actions:
  - receive:
      endpoint: todoClient
      message:
        type: XML
      validate:
        - xpath:
            - expression: /t:todo/t:id
              value: ${todoId}
            - expression: /t:todo/t:title
              value: ${todoName}
            - expression: /t:todo/t:done
              value: "false"
```

## File resource validation

Keep expected payloads in external files for readability and reuse.

file-resource-validation.citrus.it.yaml

```yaml
actions:
  - receive:
      endpoint: todoClient
      message:
        body:
          resource:
            file: "classpath:templates/todo.xml"
```

## Further reading

-   [XML validation samples](https://citrusframework.org/samples/overview/xml/index.md)
-   [Reference documentation](/citrus/reference/html/)
-   [All validators](https://citrusframework.org/validators/index.md)

Are you missing something? Please reach out and get involved!