# XHTML Validation

Validate HTML pages by converting them to XHTML and applying XML validation. Supports XPath expressions with the `xh:` namespace prefix for XHTML elements and `@ignore@` placeholders for dynamic content. Part of `citrus-validation-xml`.

## Maven dependency

XHTML validation is part of the XML validation module.

pom.xml

```xml
<dependency>
  <groupId>org.citrusframework</groupId>
  <artifactId>citrus-validation-xml</artifactId>
  <version>${citrus.version}</version>
  <scope>test</scope>
</dependency>
```

## XHTML with XPath validation

Use XPath expressions with the `xh:` namespace prefix to validate specific elements on the HTML page.

xhtml-xpath.citrus.it.yaml

```yaml
actions:
  - receive:
      endpoint: todoClient
      message:
        type: XHTML
      validate:
        - xpath:
            - expression: "(//xh:li[@class='list-group-item']/xh:span)[last()]"
              value: ${todoName}
```

## XHTML DOM tree with ignore

Compare the full HTML document as XHTML. Use `@ignore@` to skip sections that change between requests (e.g. head scripts, dynamic body content).

xhtml-ignore.citrus.it.yaml

```yaml
actions:
  - receive:
      endpoint: todoClient
      message:
        type: XHTML
        body:
          data: '<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "org/w3/xhtml/xhtml1-transitional.dtd"><html xmlns="http://www.w3.org/1999/xhtml"><head>@ignore@</head><body>@ignore@</body></html>'
      validate:
        - xpath:
            - expression: //xh:h1
              value: TODO list
```

## Further reading

-   [XHTML validation sample](https://citrusframework.org/samples/xhtml/index.md)
-   [Reference documentation](/citrus/reference/html/)
-   [All validators](https://citrusframework.org/validators/index.md)

Are you missing something? Please reach out and get involved!