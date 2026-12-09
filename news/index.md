## Citrus 5.2.1

30 Nov 2026 — Christoph Deppisch

The Citrus community is happy to announce the release of **Citrus 5.2.1**! This patch release delivers a broad set of new features alongside important stability and correctness fixes.

The release contains **18 new features and enhancements**, **24 bug fixes** and several **dependency and migration updates**. Here is a look at the highlights.

## Spring Boot test starter

A new `citrus-spring-boot-test-starter` module makes it easier than ever to bootstrap Citrus tests in Spring Boot projects ([#1943](https://github.com/citrusframework/citrus/issues/1943)). Just add the starter dependency and Spring Boot auto-configuration takes care of wiring up the Citrus context, endpoints and test infrastructure — no manual bean definitions required.

## Modern JUnit Jupiter test generation

The `citrus init` command now generates **JUnit Jupiter** test classes by default ([#2004](https://github.com/citrusframework/citrus/issues/2004)). Previously generated tests used the older JUnit 4 style. New projects start with idiomatic JUnit 5 code out of the box, and the init command also fails early when the target file already exists ([#2043](https://github.com/citrusframework/citrus/issues/2043)) to prevent accidental overwrites.

## XSLT-based Spring XML migration tool

A new XSLT-based migration tool converts legacy Spring bean XML tests to the native Citrus XML DSL ([#2047](https://github.com/citrusframework/citrus/issues/2047)). This tool is also available through the Citrus MCP server ([#2121](https://github.com/citrusframework/citrus/issues/2121)), making it easy to integrate into AI-assisted migration workflows.

## Extended YAML/XML DSL coverage

Citrus 5.2.1 continues to close the gap between the Java DSL and the YAML/XML DSL with support for several additional transports and actions:

-   **Docker actions** — build, start, stop and inspect containers directly from YAML and XML tests ([#2045](https://github.com/citrusframework/citrus/issues/2045))
-   **Kubernetes actions** — delete pods and execute commands on running containers ([#2048](https://github.com/citrusframework/citrus/issues/2048))
-   **Zookeeper actions** — create, get, set and delete znodes from YAML and XML tests
-   **FTP, SFTP, RMI and Hamcrest** — full YAML/XML support for FTP/SFTP transfers, RMI invocations and Hamcrest matchers ([#2058](https://github.com/citrusframework/citrus/issues/2058))
-   **Server port and URL as test variables** — dynamically allocated server ports and URLs are now automatically exposed as test variables in the YAML DSL ([#2115](https://github.com/citrusframework/citrus/issues/2115))

## Playwright enhancements

The Playwright browser testing module gains several new capabilities:

-   **Ref locators, `within` scoping and AI ARIA snapshots** — locate elements by ref attribute, scope actions within a parent element, and capture accessibility snapshots for AI-driven test generation ([#2074](https://github.com/citrusframework/citrus/issues/2074))
-   **Screencast options, WebAuthn `signCount` and shadow DOM page-source** — record screencasts during test execution, configure WebAuthn authenticator counters, and extract page source from shadow DOM elements ([#2079](https://github.com/citrusframework/citrus/issues/2079))

## CLI improvements

The `citrus run` command gains a new `--clear` option to explicitly clean the work directory, while the default behavior now preserves it between runs ([#2044](https://github.com/citrusframework/citrus/issues/2044)). This makes it easier to inspect intermediate outputs and debug test failures.

## AI and tooling support

YAML schemas and action catalogs are now structured so that AI agents and MCP-compatible tools can discover and navigate them automatically ([#2119](https://github.com/citrusframework/citrus/issues/2119)). Combined with the Spring XML migration tool exposed through the MCP server, this makes Citrus a first-class citizen in AI-assisted testing workflows.

## Notable fixes

-   **Thread safety** — `TestFlowReporter` and `JBangSupport.trust` are now safe for concurrent test execution ([#1999](https://github.com/citrusframework/citrus/issues/1999), [#2011](https://github.com/citrusframework/citrus/issues/2011))
-   **Parameterized tests** — remaining invocations continue to run after a failure, and parameterized arguments are correctly passed to file-based tests ([#2024](https://github.com/citrusframework/citrus/issues/2024), [#2041](https://github.com/citrusframework/citrus/issues/2041))
-   **Test variable resolution in endpoints** — endpoint initialization now resolves test variables, enabling dynamic endpoint configuration ([#2077](https://github.com/citrusframework/citrus/issues/2077))
-   **Error reporting** — improved error messages for operators and unknown variables ([#2118](https://github.com/citrusframework/citrus/issues/2118)), validation of unbalanced function calls ([#2039](https://github.com/citrusframework/citrus/issues/2039), [#2100](https://github.com/citrusframework/citrus/issues/2100)), and rejection of multiple operations in a single HTTP action ([#2108](https://github.com/citrusframework/citrus/issues/2108))
-   **Finally block reliability** — the original test failure is preserved when finally actions also fail ([#2112](https://github.com/citrusframework/citrus/issues/2112)), and the reference resolver is properly injected into finally block action builders ([#2087](https://github.com/citrusframework/citrus/issues/2087))

## Migration updates

-   Citrus test suite migrated from TestNG to JUnit Jupiter ([#1873](https://github.com/citrusframework/citrus/issues/1873))
-   Spring bean XML integration tests migrated to plain XML DSL ([#2123](https://github.com/citrusframework/citrus/issues/2123))
-   Deprecated Cucumber and Kafka APIs replaced ([#2106](https://github.com/citrusframework/citrus/issues/2106))
-   Playwright module aligned with Playwright 1.65 semantics ([#2022](https://github.com/citrusframework/citrus/issues/2022))

For the full list of changes see the [release changelog](https://citrusframework.org/docs/history/index.md#v5.2.1).

## Update

Update the Citrus BOM in your `pom.xml`:

```
<dependency>
    <groupId>org.citrusframework</groupId>
    <artifactId>citrus-bom</artifactId>
    <version>5.2.1</version>
    <type>pom</type>
    <scope>import</scope>
</dependency>
```

Thank you to everyone who contributed to this release!

---

## Citrus 5.2.0

16 Nov 2026 — Christoph Deppisch

The Citrus community is happy to announce the release of **Citrus 5.2.0**! This release brings significant improvements to the Cucumber integration, the JBang CLI, test reporting and YAML/XML DSL completeness.

The release contains **22 new features and enhancements**, **13 bug fixes** and several **dependency and migration updates**. Here is a look at the highlights.

## Java 21 required

As announced with the 5.1.0 release, Citrus 5.2.0 **requires Java 21** as the minimum version. Java 17 is no longer supported. If you have not migrated yet, please update your runtime before upgrading to Citrus 5.2.0.

## JBang CLI ported to Aesh

The Citrus JBang CLI has been ported from Picocli to [Aesh](https://github.com/aeshell/aesh) ([#1574](https://github.com/citrusframework/citrus/issues/1574)), the same command-line framework used by Apache Camel and Quarkus. Aesh provides interactive shell capabilities, command completion and a consistent user experience across the Camel ecosystem. If you use the Citrus JBang commands, the switch is transparent — all existing commands continue to work, and you benefit from improved tab completion and interactive mode support.

## Cucumber 8 improvements

Citrus 5.2.0 brings a substantial overhaul of the Cucumber integration:

-   **Suite hooks, DocString/DataTable steps and parallel scenarios** — Cucumber tests can now use `@BeforeAll`/`@AfterAll` suite hooks, DocString and DataTable step definitions, and run scenarios in parallel ([#1889](https://github.com/citrusframework/citrus/issues/1889))
-   **Glue selection, package-private glue and named hooks** — leverages Cucumber 8’s improved glue class scanning, supports package-private step definitions, and enables named hooks for better traceability ([#1874](https://github.com/citrusframework/citrus/issues/1874))
-   **JUnit Platform engine migration** — the Cucumber runtime and all cucumber-steps modules have been migrated from the legacy runner to the JUnit Platform engine, aligning with modern JUnit 5 test execution ([#1858](https://github.com/citrusframework/citrus/issues/1858), [#1860](https://github.com/citrusframework/citrus/issues/1860))

## Complete HTTP YAML/XML DSL parity

The HTTP module now has full DSL parity across Java, YAML and XML ([#1919](https://github.com/citrusframework/citrus/issues/1919)). Every HTTP test action that was previously only available in the Java DSL can now be expressed in YAML and XML as well. This is part of a broader effort to ensure that all Citrus capabilities are available in every DSL flavor.

## Simplified messaging endpoint definitions

Messaging endpoint definitions in YAML and XML have been streamlined ([#1888](https://github.com/citrusframework/citrus/issues/1888)). The new simplified syntax reduces boilerplate when declaring endpoints, making test definitions cleaner and easier to read.

## Test reporting improvements

Test reporting has been enhanced in several areas:

-   **Nested action reporting** — test action containers now report the execution of their nested actions, giving better visibility into what happens inside iterating, conditional and parallel containers ([#1938](https://github.com/citrusframework/citrus/issues/1938))
-   **Container lifecycle callbacks** — a new container listener allows hooking into lifecycle events of action containers for custom reporting or monitoring ([#1936](https://github.com/citrusframework/citrus/issues/1936))
-   **Dedicated finally section** — final (cleanup) actions are now reported in their own section, clearly separated from the main test flow ([#1851](https://github.com/citrusframework/citrus/issues/1851))
-   **Skipped tests in JUnit XML** — the JUnit XML report now correctly includes skipped tests, improving compatibility with CI dashboards and test aggregation tools ([#1319](https://github.com/citrusframework/citrus/issues/1319))

## YAML/XML DSL and catalog improvements

-   **Catalog metadata and unknown action rejection** — the YAML action catalog now carries rich metadata descriptions and rejects unknown action names with helpful error messages instead of silently ignoring them ([#1918](https://github.com/citrusframework/citrus/issues/1918))
-   **Colon-delimited action names** — schema aggregate catalogs now use colon delimiters for test action names, providing a cleaner namespace hierarchy ([#1850](https://github.com/citrusframework/citrus/issues/1850))
-   **Test variable metadata in schemas** — `@SchemaType` annotations now include test variable metadata, and the generated JSON schemas carry this information for tooling support ([#1973](https://github.com/citrusframework/citrus/issues/1973))
-   **Minified JSON schemas** — generated JSON schema files are now minified, reducing artifact size ([#1981](https://github.com/citrusframework/citrus/issues/1981))
-   **Endpoint dependency detection** — Citrus now detects endpoint dependencies from `createEndpoint` test actions, improving dependency tracking and validation ([#1852](https://github.com/citrusframework/citrus/issues/1852))

## Camel integration improvements

-   **Verify running integrations by name** — the Camel verify action can now find already-running Camel integrations by name, useful when testing against long-lived integration routes ([#1970](https://github.com/citrusframework/citrus/issues/1970))
-   **Skip plugins option** — `CamelRunIntegrationAction` supports a new `--skip-plugins` option for faster startup when plugins are not needed ([#1957](https://github.com/citrusframework/citrus/issues/1957))
-   **EndpointProducerBuilder support** — `CamelExchangeActionBuilder` now accepts Camel’s `EndpointProducerBuilder` for type-safe endpoint URIs
-   **Auto-set properties** — a new `autoSetProperties` option on the Camel CLI run action simplifies property configuration ([#1882](https://github.com/citrusframework/citrus/issues/1882))

## Notable fixes

-   **Thread safety** — static lookup caches are now thread-safe on first use, and header validator resolution avoids the lookup lock to prevent deadlocks ([#1878](https://github.com/citrusframework/citrus/issues/1878), [#1884](https://github.com/citrusframework/citrus/issues/1884))
-   **SQL script resolution** — SQL scripts are now resolved by prefix (`classpath:`, `file:`, URL) and execute in declaration order ([#1174](https://github.com/citrusframework/citrus/issues/1174), [#701](https://github.com/citrusframework/citrus/issues/701))
-   **Dynamic HTTP server ports** — the actual bound server port is now correctly resolved when using dynamic port allocation ([#1960](https://github.com/citrusframework/citrus/issues/1960))
-   **Deterministic ZipMessage serialization** — zip message payload serialization is now deterministic, eliminating flaky assertions caused by non-deterministic entry ordering ([#1976](https://github.com/citrusframework/citrus/issues/1976))
-   **HTTP binary body logging** — HTTP logging interceptors now summarize binary bodies instead of dumping raw bytes ([#896](https://github.com/citrusframework/citrus/issues/896))

## Migration updates

-   Cucumber runtime and step modules migrated to JUnit Platform engine ([#1858](https://github.com/citrusframework/citrus/issues/1858), [#1860](https://github.com/citrusframework/citrus/issues/1860))
-   Tests migrated from TestNG to JUnit Jupiter ([#1873](https://github.com/citrusframework/citrus/issues/1873))
-   Date functions migrated from legacy `Calendar` to `java.time` API ([#1864](https://github.com/citrusframework/citrus/issues/1864))

For the full list of changes see the [release changelog](https://citrusframework.org/docs/history/index.md#v5.2.0).

## Major library versions

Citrus 5.2.0 ships with the following major dependency versions:

| Library | Version |
| --- | --- |
| Apache Camel | 4.23.0 |
| Quarkus | 3.40.1.2 |
| Spring Framework | 7.0.10 |
| Spring Boot | 4.1.2 |
| Kafka | 4.4.0 |
| Selenium | 4.52.0 |
| Playwright | 1.65.0 |
| Cucumber | 8.0.4 |
| JUnit Jupiter | 6.1.3 |
| TestNG | 7.12.0 |
| Testcontainers | 2.0.5 |
| Kubernetes Client | 8.0.0 |
| Apache ActiveMQ Artemis | 2.57.0 |
| Vert.x | 5.2.3 |
| Jetty | 12.1.15 |
| Netty | 4.2.20.Final |

## Update

Update the Citrus BOM in your `pom.xml`:

```
<dependency>
    <groupId>org.citrusframework</groupId>
    <artifactId>citrus-bom</artifactId>
    <version>5.2.1</version>
    <type>pom</type>
    <scope>import</scope>
</dependency>
```

Thank you to everyone who contributed to this release!

---

## Citrus 5.1.0

19 Oct 2026 — Christoph Deppisch

The Citrus community is happy to announce the release of **Citrus 5.1.0**! This release brings three new modules, major improvements to browser-based testing with Selenium and a fresh set of validation capabilities with AssertJ.

The release is packed with **21 new features and enhancements**, **13 bug fixes** and many **dependency version updates**. Here is a look at the highlights.

## GraphQL support

Citrus 5.1.0 introduces a brand-new **citrus-graphql** module ([#1797](https://github.com/citrusframework/citrus/issues/1797), [docs](https://citrusframework.org/citrus/reference/html#graphql)) that adds first-class support for testing GraphQL APIs. You can send queries, mutations and subscriptions through a typed `graphql()` test action API, validate responses against SDL schemas, and simulate a GraphQL server for contract testing. The module builds on Spring GraphQL and supports Java, XML and YAML DSL out of the box.

```
given(graphql().client(graphqlClient)
    .send()
    .query("{ user(id: 1) { name email } }"));

then(graphql().client(graphqlClient)
    .receive()
    .validate("$.data.user.name", "John"));
```

## AssertJ validation

The new **citrus-validation-assertj** module ([#1782](https://github.com/citrusframework/citrus/issues/1782), [docs](https://citrusframework.org/citrus/reference/html#assertj-message-validation)) lets you use AssertJ assertion chains directly in your Citrus validation. You can write `@assertj()@` expressions in expected message payloads or use the Java DSL with `satisfies()` factories. The module covers value assertions, header validation, container conditions and coexists seamlessly with existing Hamcrest matchers.

In the Java DSL, use `satisfies()` with AssertJ’s fluent API to validate JsonPath and XPath values or message headers:

```
$(receive(endpoint)
    .message()
    .type(MessageType.JSON)
    .header("count", satisfies(Integer.class,
            c -> assertThat(c).isBetween(40, 50)))
    .validate(validation().jsonPath()
            .expression("$.qty", satisfies(Integer.class,
                    q -> assertThat(q).isGreaterThan(5)))
            .expression("$.status", satisfies(
                    s -> assertThat(s).asString().startsWith("OK")))));
```

In XML or YAML DSL, the `@assertj()@` validation matcher lets you chain assertions directly in the expected value:

```
<receive endpoint="myEndpoint">
  <message type="json">
    <validate>
      <json-path expression="$.qty"
                 value="@assertj(asInt().isBetween(1, 10))@"/>
      <json-path expression="$.tags"
                 value="@assertj(asList().containsExactly('a', 'b'))@"/>
    </validate>
  </message>
  <header>
    <element name="Operation"
             value="@assertj(isIn('sayHello', 'sayHi'))@"/>
  </header>
</receive>
```

## Playwright browser automation

Citrus 5.1.0 introduces **citrus-playwright** ([#1714](https://github.com/citrusframework/citrus/issues/1714), [docs](https://citrusframework.org/citrus/reference/html#playwright)), a new module for browser automation built on [Playwright](https://playwright.dev/). Playwright offers fast, reliable cross-browser testing with auto-waiting, network interception and multi-context isolation — and Citrus now wraps it in a familiar endpoint and action API that integrates naturally with your integration test scenarios.

The module ships with Playwright 1.63.0 and a rich set of capabilities out of the box:

-   **Typed `playwright()` test actions** for navigation, clicks, form fills, screenshots, tracing, aria snapshots, WebAuthn passkeys, screencast recording and more ([#1737](https://github.com/citrusframework/citrus/issues/1737))
-   **XML and YAML DSL** elements for all Playwright actions ([#1745](https://github.com/citrusframework/citrus/issues/1745))
-   **Browser-session HTTP client** that sends API requests carrying the browser’s cookies and auth state, bridging UI and API testing in a single scenario ([#1751](https://github.com/citrusframework/citrus/issues/1751))
-   **Cucumber steps** via a companion citrus-cucumber-playwright module for BDD-style browser tests ([#1803](https://github.com/citrusframework/citrus/issues/1803))
-   **Endpoint catalog** integration so AI-assisted coding and IDE completion discover the Playwright endpoint ([#1775](https://github.com/citrusframework/citrus/issues/1775))

## Selenium improvements

Selenium-based browser testing ([docs](https://citrusframework.org/citrus/reference/html#selenium)) has been modernized with a wave of new actions and quality-of-life fixes:

-   **Interaction actions** — double click, right click, drag and drop, press keys and extended dropdown select ([#1819](https://github.com/citrusframework/citrus/issues/1819))
-   **Verify and extract actions** with variable-aware XML/YAML locators to check page URL, title, element state and store values as test variables ([#1821](https://github.com/citrusframework/citrus/issues/1821))
-   **Frame navigation, cookie management** and JavaScript result variable support ([#1830](https://github.com/citrusframework/citrus/issues/1830))
-   **Browser options** — headless mode, arguments, window size and timeouts configurable on the endpoint ([#1833](https://github.com/citrusframework/citrus/issues/1833))
-   Several **bug fixes** covering start-page resolution, element lookup error handling, JS error collection and cache clearing ([#1812](https://github.com/citrusframework/citrus/issues/1812))

## Test behavior and validation improvements

-   **Named and composable test behaviors** — behaviors can now carry a name, be nested and scoped, so they compose cleanly and appear with meaningful labels in reports ([#1752](https://github.com/citrusframework/citrus/issues/1752))
-   **Typed test results** — ask a question in a test behavior and receive a typed answer back for downstream assertions ([#1757](https://github.com/citrusframework/citrus/issues/1757))
-   **Combinator validation matchers** — `@allOf()@`, `@anyOf()@` and `@not()@` let you compose multiple validation matchers into a single expression ([#1768](https://github.com/citrusframework/citrus/issues/1768), [docs](https://citrusframework.org/citrus/reference/html#matcher-allof))
-   **Comparison validation matchers** — `@greaterThanOrEqualTo()@` and `@lowerThanOrEqualTo()@` complement the existing comparison set ([#1767](https://github.com/citrusframework/citrus/issues/1767), [docs](https://citrusframework.org/citrus/reference/html#matcher-greaterthanorequalto))
-   **Plain-Java SQL result set validation** — validate SQL query results with a typed `SqlResultSetValidator` callback and POJO row mapping instead of scripts ([#619](https://github.com/citrusframework/citrus/issues/619), [docs](https://citrusframework.org/citrus/reference/html#actions-sql))

## Notable fixes

-   **TestContext isolation** — each dynamic test in `JUnitCitrusTest` now receives its own context, preventing final-action side effects across tests ([#1816](https://github.com/citrusframework/citrus/issues/1816))
-   **Content-Type on bodyless requests** — HTTP client no longer sends `Content-Type: text/plain` on GET and other bodyless requests ([#1826](https://github.com/citrusframework/citrus/issues/1826))
-   **CitrusSettings refactoring** — static final fields replaced with dynamic accessor methods so settings changes take effect at runtime ([#1771](https://github.com/citrusframework/citrus/issues/1771))
-   **Send action error handling** — send actions inside `assertException` no longer hang when message creation fails ([#1798](https://github.com/citrusframework/citrus/issues/1798))

For the full list of changes see the [release changelog](https://citrusframework.org/docs/history/index.md#v5.1.0).

## Major library versions

Citrus 5.1.0 ships with the following major dependency versions:

| Library | Version |
| --- | --- |
| Apache Camel | 4.23.0 |
| Quarkus | 3.40.1 |
| Spring Framework | 7.0.9 |
| Spring Boot | 4.1.1 |
| Kafka | 4.4.0 |
| Selenium | 4.51.0 |
| Playwright | 1.63.0 |
| Cucumber | 8.0.4 |
| JUnit Jupiter | 6.1.3 |
| TestNG | 7.12.0 |
| Testcontainers | 2.0.5 |
| Kubernetes Client | 7.9.0 |
| Apache ActiveMQ Artemis | 2.57.0 |
| Vert.x | 4.5.35 |
| Jetty | 12.1.14 |
| Netty | 4.2.19.Final |

## Java 17 — last supported release

Citrus 5.1.0 is the **last release to support Java 17**. Starting with **Citrus 5.2.x**, the minimum required Java version will be **Java 21**. If you are still on Java 17, please plan your migration accordingly before upgrading to the next release line.

## Update

Update the Citrus BOM in your `pom.xml`:

```
<dependency>
    <groupId>org.citrusframework</groupId>
    <artifactId>citrus-bom</artifactId>
    <version>5.2.1</version>
    <type>pom</type>
    <scope>import</scope>
</dependency>
```

Thank you to everyone who contributed to this release!

---

## Camel Testing Strategies - From Unit to Integration Tests

18 Sep 2026 — Christoph Deppisch

Every [Apache Camel](https://camel.apache.org) project needs tests, but which kind? A unit test with `AdviceWith` and `MockEndpoint` runs in milliseconds and tells you whether the filter predicate is correct. But it never touches a Kafka broker, never serializes a message to JSON bytes, never deals with consumer group offsets. An integration test with [Citrus](https://citrusframework.org) starts real infrastructure, sends through real transports, and catches the bugs that in-memory mocking cannot see — but it takes seconds, not milliseconds, and requires Docker.

The answer is not one or the other. A well-tested Camel project uses both. Unit tests provide fast feedback on routing logic during development. Integration tests provide confidence that the full pipeline works end-to-end before deployment. They test different things, and the bugs they catch barely overlap.

This post walks through both approaches side by side, using the same routes as examples. We start with Camel’s built-in unit testing tools, then show how Citrus integration tests cover the gaps that have been missed. Along the way, we build a clear guidance for deciding which tool to use when.

# Unit testing with AdviceWith and MockEndpoint

Camel’s built-in test support lets you replace a route’s real endpoints with in-memory stubs. The key tools are `AdviceWith` — which modifies a route’s definition before it starts — and `MockEndpoint` — which captures messages for assertion.

## A route designed for both testing levels

Here is an `OrderFilterRoute` that filters high-value orders. Notice the design: the Kafka consumer delegates to a `direct:filter-order` endpoint, and the filter’s output goes to a `direct:high-value-orders` endpoint:

```
@ApplicationScoped
public class OrderFilterRoute extends RouteBuilder {

    @Override
    public void configure() {
        from("direct:filter-order")
            .routeId("order-filter")
            .unmarshal().json(java.util.Map.class)
            .filter().simple("${body[amount]} >= 100")
                .log("High-value order ${body[order_id]}: $${body[amount]}")
                .to("direct:high-value-orders")
            .end();

        from("direct:high-value-orders")
            .routeId("high-value-handler")
            .log("High-value order received for priority processing");

        from("kafka:eip.orders.placed?brokers=&groupId=filter-service")
            .routeId("kafka-order-filter")
            .to("direct:filter-order");
    }
}
```

This layered design is intentional. The core logic lives in `direct:filter-order`, which can be tested without Kafka. The Kafka consumer is a thin adapter that feeds into the same `direct:` endpoint. Unit tests target the logic layer; integration tests target the full Kafka path.

## The unit test

```
@QuarkusTest
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class OrderFilterRouteTest {

    @Inject
    CamelContext camelContext;

    @Inject
    ProducerTemplate producer;

    @BeforeAll
    void adviceRoutes() throws Exception {
        AdviceWith.adviceWith(camelContext, "kafka-order-filter", route -> {
            route.replaceFromWith("direct:test-kafka-input");
        });
        AdviceWith.adviceWith(camelContext, "high-value-handler", route -> {
            route.weaveAddLast().to("mock:high-value");
        });
    }

    @BeforeEach
    void resetMocks() {
        MockEndpoint.resetMocks(camelContext);
    }

    @Test
    void highValueOrderPassesFilter() throws Exception {
        MockEndpoint mock = camelContext.getEndpoint("mock:high-value", MockEndpoint.class);
        mock.expectedMessageCount(1);

        String order = """
            {"order_id": 2001, "amount": 250.00, "customer_id": "C-100"}
            """;
        producer.sendBody("direct:filter-order", order);

        mock.assertIsSatisfied();
    }

    @Test
    void lowValueOrderIsFiltered() throws Exception {
        MockEndpoint mock = camelContext.getEndpoint("mock:high-value", MockEndpoint.class);
        mock.expectedMessageCount(0);

        String order = """
            {"order_id": 2002, "amount": 49.99, "customer_id": "C-101"}
            """;
        producer.sendBody("direct:filter-order", order);

        mock.assertIsSatisfied();
    }

    @Test
    void borderlineOrderPassesFilter() throws Exception {
        MockEndpoint mock = camelContext.getEndpoint("mock:high-value", MockEndpoint.class);
        mock.expectedMessageCount(1);

        String order = """
            {"order_id": 2003, "amount": 100.00, "customer_id": "C-102"}
            """;
        producer.sendBody("direct:filter-order", order);

        mock.assertIsSatisfied();
    }
}
```

The `@BeforeAll` method does two things. First, it replaces the Kafka consumer route’s `from:` with a `direct:` endpoint, so no Kafka broker is needed. Second, it appends a `mock:high-value` endpoint to the `high-value-handler` route, capturing any message that passes the filter.

Each test sends a JSON string to `direct:filter-order` via `ProducerTemplate` and checks whether `mock:high-value` received the expected number of messages. The boundary test with `amount: 100.00` catches off-by-one errors in the `>= 100` predicate.

## What unit tests catch

This approach is excellent for testing **routing logic in isolation**:

-   Filter predicates — does the `simple("${body[amount]} >= 100")` expression evaluate correctly?
-   Content-Based Router conditions — does each `when()` branch fire for the right input?
-   Bean method results — does the enrichment service return the expected data?
-   Boundary conditions — what happens at exactly 100.00?

The tests run fast because they operate entirely in memory. No Docker, no network calls, no serialization overhead.

## What unit tests miss

The test sends a JSON _string_ and receives a Java _object_. It never tests whether the route correctly marshals the output back to JSON before sending to Kafka. A route that does `unmarshal().json()` → filter → `to("kafka:...")` without a `marshal().json()` call would produce `{order_id=2001, amount=250.0, customer_id=C-100}` on the Kafka topic — Java `Map.toString()` output, not valid JSON. The unit test would never notice because `MockEndpoint` captures the in-memory Java object, not the serialized bytes.

Unit tests also cannot verify:

-   **Kafka consumer group behavior** — offset management, rebalancing, partition assignment.
-   **Header propagation** — whether Kafka message keys and custom headers survive the transport.
-   **Multi-hop async flows** — where a message passes through multiple Kafka topics and routes.
-   **Infrastructure configuration** — broker connection strings, topic auto-creation, timeouts.

# Testing routes with multiple branches

The same `AdviceWith` pattern scales to Content-Based Routers. Here is a route that classifies orders by destination:

```
@ApplicationScoped
public class OrderValidationRoute extends RouteBuilder {

    @Override
    public void configure() {
        from("direct:validate-order")
            .routeId("order-validation")
            .unmarshal().json(java.util.Map.class)
            .choice()
                .when().simple("${body[shipping_type]} == 'HAZMAT'")
                    .to("direct:hazmat")
                .when().simple("${body[country]} != 'US'")
                    .to("direct:international")
                .otherwise()
                    .to("direct:domestic")
            .end();
    }
}
```

The unit test adds mock endpoints to all three branches and verifies each one independently:

```
@QuarkusTest
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class OrderValidationRouteTest {

    @Inject
    CamelContext camelContext;

    @Inject
    ProducerTemplate producer;

    @BeforeAll
    void adviceRoutes() throws Exception {
        AdviceWith.adviceWith(camelContext, "domestic-handler", route -> {
            route.weaveAddLast().to("mock:domestic");
        });
        AdviceWith.adviceWith(camelContext, "international-handler", route -> {
            route.weaveAddLast().to("mock:international");
        });
        AdviceWith.adviceWith(camelContext, "hazmat-handler", route -> {
            route.weaveAddLast().to("mock:hazmat");
        });
    }

    @BeforeEach
    void resetMocks() {
        MockEndpoint.resetMocks(camelContext);
    }

    @Test
    void domesticOrderRoutesToDomestic() throws Exception {
        MockEndpoint domestic = camelContext.getEndpoint("mock:domestic", MockEndpoint.class);
        MockEndpoint international = camelContext.getEndpoint("mock:international", MockEndpoint.class);
        MockEndpoint hazmat = camelContext.getEndpoint("mock:hazmat", MockEndpoint.class);

        domestic.expectedMessageCount(1);
        international.expectedMessageCount(0);
        hazmat.expectedMessageCount(0);

        String order = """
            {"order_id": 1001, "country": "US", "shipping_type": "STANDARD", "amount": 59.99}
            """;
        producer.sendBody("direct:validate-order", order);

        domestic.assertIsSatisfied();
        international.assertIsSatisfied();
        hazmat.assertIsSatisfied();
    }
}
```

Notice how the test asserts that the _other_ mocks received zero messages. This is the unit-test equivalent of negative testing — proving that the domestic order did _not_ go to the international or hazmat handlers. Each branch gets its own test method with appropriate assertions on all three mocks.

# Mocking external services

When a route calls an external service, `@InjectMock` (from Quarkus) or `@MockBean` (from Spring Boot) lets you stub it:

```
@QuarkusTest
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class OrderEnrichmentRouteTest {

    @Inject
    CamelContext camelContext;

    @Inject
    ProducerTemplate producer;

    @InjectMock
    InventoryService inventoryService;

    @BeforeEach
    void setup() {
        MockEndpoint.resetMocks(camelContext);

        when(inventoryService.checkStock(any())).thenReturn(Map.of(
            "order_id", 3001,
            "item_sku", "ELEC-TV-55",
            "warehouse", "WAREHOUSE-MOCK",
            "stock_available", 99,
            "weight_kg", 15.0
        ));
    }

    @Test
    void orderIsEnrichedWithInventoryData() throws Exception {
        MockEndpoint mock = camelContext.getEndpoint("mock:enriched", MockEndpoint.class);
        mock.expectedMessageCount(1);

        String order = """
            {"order_id": 3001, "item_sku": "ELEC-TV-55", "amount": 599.99}
            """;
        producer.sendBody("direct:enrich-order", order);

        mock.assertIsSatisfied();

        String body = mock.getReceivedExchanges().get(0).getIn().getBody(String.class);
        assertTrue(body.contains("WAREHOUSE-MOCK"));
    }
}
```

The Mockito stub replaces the real `InventoryService` with a predictable response. The test verifies that the route correctly calls the service and includes the enrichment data in the output. This is useful for services that are expensive, slow, or unavailable in the test environment.

# Integration testing with Citrus

Citrus integration tests operate at a different level. They start real infrastructure, send messages through real Kafka brokers, and validate the output on real topics. Here is what the filter route test looks like with Citrus (from the [Routing Fundamentals example](https://github.com/citrusframework/citrus-camel-eip-examples/tree/main/examples/09-routing-fundamentals/quarkus)):

```
@QuarkusTest
@CitrusSupport
class EipTests implements EipTestSupport {

    @CitrusResource
    TestCaseRunner t;

    @Inject
    @BindToRegistry
    CamelContext camelContext;

    @Nested
    class MessageFilterTest {

        @Test
        public void shouldPassHighValueOrder() {
            t.given(
                createVariables()
                    .variable("id", "citrus:randomNumber(4)")
                    .variable("amount", 250.00)
                    .variable("country", "US")
                    .variable("hazmat", false)
            );

            t.given(waitForCamelRouteStarted("message-filter", camelContext));

            t.when(
                send()
                    .endpoint("kafka:eip.orders.placed")
                    .message()
                    .body(Resources.create("templates/order.json"))
                    .header("kafka.KEY", "org.citrusframework:citrus-website:pom:1.1.0")
            );

            t.then(
                receive()
                    .endpoint("kafka:eip.orders.high-value?consumerGroup=citrus-high-value-group")
                    .message()
                    .body(Resources.create("templates/order.json"))
            );
        }

        @Test
        public void shouldFilterLowValueOrder() {
            t.given(
                createVariables()
                    .variable("id", "citrus:randomNumber(4)")
                    .variable("amount", 50.00)
                    .variable("country", "US")
                    .variable("hazmat", false)
            );

            t.given(waitForCamelRouteStarted("message-filter", camelContext));

            t.when(
                send()
                    .endpoint("kafka:eip.orders.placed")
                    .message()
                    .body(Resources.create("templates/order.json"))
                    .header("kafka.KEY", "org.citrusframework:citrus-website:pom:1.1.0")
            );

            t.then(
                expectTimeout()
                    .endpoint("kafka:eip.orders.high-value?consumerGroup=citrus-filter-reject-group")
                    .timeout(5000)
            );
        }
    }
}
```

The Citrus test sends a JSON message to the real `eip.orders.placed` Kafka topic. The Camel route — running inside the Quarkus application — consumes from that topic, applies the filter, and publishes to `eip.orders.high-value`. The test then reads from `eip.orders.high-value` and validates the entire message body against the template.

The negative test uses `expectTimeout()` — it sends a low-value order and verifies that nothing arrives on the output topic within 5 seconds. This is a stronger guarantee than `mock.expectedMessageCount(0)` because it tests the full pipeline, including Kafka serialization and consumer group behavior.

## What Citrus catches that unit tests miss

The Citrus test exercises the entire transport layer. Consider these failure modes:

-   **Missing `marshal().json()`** — the route unmarshals JSON into a Java Map for filtering but forgets to marshal it back to JSON before sending to Kafka. The Kafka topic receives `{order_id=2001, amount=250.0}` instead of valid JSON. The unit test with `MockEndpoint` passes because it captures the Java object. The Citrus test fails because it reads the actual bytes off the topic and validates them as JSON.
    
-   **Kafka header loss** — the route strips or overwrites Kafka headers during processing. The unit test never sees headers because `ProducerTemplate` doesn’t simulate Kafka header behavior. The Citrus test validates headers explicitly with `.header("kafka.KEY", "org.citrusframework:citrus-website:pom:1.1.0")`.
    
-   **Consumer group misconfiguration** — the route uses a consumer group that conflicts with another route, causing messages to be split between consumers. This is invisible in unit tests because there is no real consumer group. Citrus tests with unique consumer groups detect this immediately.
    

# When to use which

Here is a practical decision framework:

| Concern | Unit Test (AdviceWith) | Citrus Integration Test |
| --- | --- | --- |
| Routing logic (choice, filter) | Yes | Yes |
| Transformation correctness | Yes | Yes |
| Bean/service method behavior | Yes (with mocks) | Yes (with real services) |
| Serialization format on wire | No | Yes |
| Kafka header propagation | No | Yes |
| Consumer group behavior | No | Yes |
| Multi-hop async flows | No | Yes |
| REST endpoint HTTP behavior | Partial (via RestAssured) | Yes (via HTTP actions) |
| Execution speed | Fast (milliseconds) | Slower (seconds, Docker startup) |
| Infrastructure needed | None | Docker, Testcontainers |
| Failure isolation | Precise (single route) | Broader (full pipeline) |

**Start with unit tests** for every route’s core logic. They run fast, give precise failure messages, and catch most predicate and transformation bugs during development.

**Add Citrus integration tests** for end-to-end flows that cross transport boundaries. If a message goes from Kafka to your route to another Kafka topic — or from a REST endpoint through internal processing to a database — that flow needs an integration test. The transport layer is where the most painful production bugs hide.

# Combining both in a single project

The [Testing Strategies example](https://github.com/citrusframework/citrus-camel-eip-examples/tree/main/examples/37-testing-strategies/quarkus) demonstrates this layering of unit and integration tests in one Maven project.

The separation of test categories is not just organizational. Maven’s surefire plugin runs the unit tests (`*Test.java`) during the `test` phase, while the failsafe plugin runs the integration tests (`*IT.java`) during the `integration-test` phase. This means `mvn test` gives fast feedback during development, and `mvn verify` runs the full suite including integration tests.

The `IntegrationTestProfile` is critical for the Quarkus integration tests. It disables Kafka Dev Services (since the integration tests manage their own infrastructure or use AdviceWith to bypass Kafka) and sets the payment gateway to mock mode:

```
public class IntegrationTestProfile implements QuarkusTestProfile {

    @Override
    public Map<String, String> getConfigOverrides() {
        return Map.of(
            "payment.gateway.mode", "mock",
            "quarkus.kafka.devservices.enabled", "false",
            "quarkus.http.test-port", "0"
        );
    }
}
```

# Designing routes for testability at both levels

The `OrderFilterRoute` shown earlier illustrates an important design principle: separate the transport layer from the business logic. The core filter logic lives in `direct:filter-order` — a `direct:` endpoint that can be called from a unit test without any transport infrastructure. The Kafka consumer is a thin adapter that delegates to the same `direct:` endpoint.

This pattern makes the route testable at both levels:

-   **Unit test**: call `direct:filter-order` with `ProducerTemplate`, assert with `MockEndpoint` — no Kafka needed.
-   **Integration test**: send to the real Kafka topic, the Kafka consumer route calls `direct:filter-order`, and the output appears on the output topic.

Both tests exercise the same filter predicate, but they do so through different entry points. The unit test is fast and precise. The integration test is slower but covers the full transport chain.

# Where to find the examples

The complete source code for all tests shown in this post is available in the [EIP with Camel](https://github.com/citrusframework/citrus-camel-eip-examples/tree/main) repository:

-   **Testing Strategies example**: [Unit tests](https://github.com/citrusframework/citrus-camel-eip-examples/tree/main/examples/37-testing-strategies/quarkus/src/test/java/com/example/eip/testing/unit) and [integration tests](https://github.com/citrusframework/citrus-camel-eip-examples/tree/main/examples/37-testing-strategies/quarkus/src/test/java/com/example/eip/testing/integration) side by side.
-   **Routes under test**: [OrderFilterRoute](https://github.com/citrusframework/citrus-camel-eip-examples/blob/main/examples/37-testing-strategies/quarkus/src/main/java/com/example/eip/testing/OrderFilterRoute.java), [OrderValidationRoute](https://github.com/citrusframework/citrus-camel-eip-examples/blob/main/examples/37-testing-strategies/quarkus/src/main/java/com/example/eip/testing/OrderValidationRoute.java), [PaymentGatewayRoute](https://github.com/citrusframework/citrus-camel-eip-examples/blob/main/examples/37-testing-strategies/quarkus/src/main/java/com/example/eip/testing/PaymentGatewayRoute.java).
-   **Citrus integration test examples**: [Routing Fundamentals](https://github.com/citrusframework/citrus-camel-eip-examples/tree/main/examples/09-routing-fundamentals/quarkus/src/test/java/com/example/eip/routing) for the full Citrus approach with real Kafka infrastructure.

Use unit tests for fast iteration on routing logic. Add Citrus integration tests for end-to-end confidence across transport boundaries. Together they cover the full spectrum — from predicate correctness to wire-format fidelity.

Give it a try, and let us know what you think!

---

## Database Testing - SQL Polling Consumers and Data Verification

17 Sep 2026 — Christoph Deppisch

Many [Apache Camel](https://camel.apache.org) routes don’t just shuttle messages between Kafka topics. They read from databases, write to databases, and use database state to drive routing decisions. SQL Polling Consumers pull new rows from a table on a schedule. Transactional Outbox patterns write both the business record and a publication event in a single transaction. Enrichment routes look up reference data before forwarding a message.

Testing these flows with a mocked persistence layer is dangerous. A mock returns whatever you tell it to — it never catches a broken SQL query, a missing column, or a transaction that commits the payment but fails the outbox insert. Real database testing requires inserting test data, waiting for the route to process it, verifying the output message, and then checking that the database state changed correctly.

[Citrus](https://citrusframework.org) provides a `citrus-sql` module with first-class SQL test actions: insert rows, execute queries, validate column values, and capture auto-generated keys — all integrated with the same `given`/`when`/`then` flow used for Kafka and HTTP testing. Combined with `citrus-testcontainers` for PostgreSQL infrastructure, you get a complete database testing toolkit that works with real databases, not mocks.

# Setting up database infrastructure

Database tests need a real database. Docker Compose with PostgreSQL is a simple way to get one running for tests.

## The Docker Compose service

Add a PostgreSQL service to your `compose.yaml` under `src/test/resources/_infra/`:

```
  postgres:
    image: docker.io/library/postgres:16-alpine
    ports:
      - "5432:5432"
    environment:
      - POSTGRES_DB=eipdb
      - POSTGRES_USER=eipuser
      - POSTGRES_PASSWORD=eippass
      - POSTGRES_INITDB_ARGS=--encoding=UTF8 --locale=C
    volumes:
      - postgres-data:/var/lib/postgresql/data:Z
      - ./postgres/init-schemas.sql:/docker-entrypoint-initdb.d/01-init-schemas.sql:Z
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U eipuser -d eipdb"]
      interval: 5s
      timeout: 5s
      retries: 10
      start_period: 15s
```

The key detail is the init script mount. The `init-schemas.sql` file is placed in PostgreSQL’s `docker-entrypoint-initdb.d/` directory, which means it runs automatically on first startup — creating schemas and tables before any test touches the database.

## The schema initialization script

Place `init-schemas.sql` under `src/test/resources/_infra/postgres/`:

```
CREATE SCHEMA IF NOT EXISTS orders;

CREATE TABLE orders.orders (
    id          SERIAL PRIMARY KEY,
    customer_id VARCHAR(64)    NOT NULL,
    item_sku    VARCHAR(64)    NOT NULL,
    quantity    INTEGER        NOT NULL,
    amount      DECIMAL(12,2)  NOT NULL,
    status      VARCHAR(20)    NOT NULL DEFAULT 'PLACED',
    created_at  TIMESTAMP      NOT NULL DEFAULT NOW()
);
```

The `id` column uses `SERIAL` — PostgreSQL auto-generates it on insert. This is important for testing because we need to capture this value from the route’s output to use in subsequent database queries.

## DataSource injection

In Quarkus, inject the application’s `DataSource` and register it with Citrus:

```
@QuarkusTest
@CitrusSupport
class EipTests implements EipTestSupport {

    @CitrusResource
    TestCaseRunner t;

    @Inject
    @BindToRegistry
    DataSource dataSource;

    @Inject
    @BindToRegistry
    CamelContext camelContext;

    // ... test methods
}
```

Both annotations are needed: `@Inject` for CDI injection and `@BindToRegistry` so Citrus’s `sql()` actions can find the DataSource by name. In Spring Boot, the equivalent is `@Autowired DataSource dataSource` — no `@BindToRegistry` needed because Spring’s application context serves as the Citrus registry.

# Testing a SQL Polling Consumer — the full flow

The SQL Polling Consumer is a Camel route that polls a database table for new rows, publishes them to Kafka, and updates their status to prevent reprocessing. Here is the route:

```
@ApplicationScoped
public class SqlPollingConsumerRoute extends RouteBuilder {

    @Override
    public void configure() {
        from("sql:SELECT * FROM orders.orders WHERE status = 'PLACED' "
                + "ORDER BY created_at LIMIT 10"
                + "?delay=30000"
                + "&onConsume=UPDATE orders.orders SET status = 'PROCESSING' WHERE id = :#id")
            .routeId("polling-consumer-sql")
            .log("SQL Polling Consumer — processing order from DB: "
                + "id=${body[id]}, customer=${body[customer_id]}, sku=${body[item_sku]}")
            .marshal().json()
            .to("kafka:eip.orders.placed?brokers=");
    }
}
```

The route does three things:

1.  **SELECT** — queries for rows with status `PLACED`, ordered by creation time, limited to 10 per poll.
2.  **Publish** — marshals each row to JSON and sends it to the `eip.orders.placed` Kafka topic.
3.  **onConsume** — after successfully publishing, updates the row’s status to `PROCESSING` so it won’t be picked up again.

Testing this flow requires inserting a row, waiting for the route to poll it, verifying the Kafka message, and then checking that the database status changed.

Here is the complete test:

```
@Nested
class SqlPollingConsumerTest {

    @Test
    public void shouldHandleSqlPollingConsumer() {
        t.given(
            createVariables()
                .variable("id", "citrus:randomNumber(4)")
                .variable("amount", 40)
        );

        t.given(waitForCamelRouteStarted("polling-consumer-sql", camelContext));

        t.when(
            sql(dataSource)
                .statement("INSERT INTO orders.orders "
                    + "(customer_id, item_sku, quantity, amount) "
                    + "VALUES ('CUST-00org.citrusframework:citrus-website:pom:1.1.0', 'SKU-org.citrusframework:citrus-website:pom:1.1.0', '1', '${amount}')")
        );

        t.then(
            repeatOnError()
                .times(15)
                .actions(
                    receive()
                        .endpoint("kafka:eip.orders.placed?consumerGroup=citrus-placed-group")
                        .message()
                        .body("""
                        {
                          "id": "@variable(order_id)@",
                          "customer_id": "CUST-00org.citrusframework:citrus-website:pom:1.1.0",
                          "status": "PLACED",
                          "amount": ${amount}.0,
                          "item_sku": "SKU-org.citrusframework:citrus-website:pom:1.1.0",
                          "quantity": 1,
                          "created_at": "@ignore@"
                        }
                        """)
                )
        );

        t.then(
            sql(dataSource)
                .query()
                .statement("SELECT status FROM orders.orders WHERE id = '${order_id}'")
                .validate("status", "PROCESSING")
        );
    }
}
```

Let’s walk through each step.

## Step 1: Insert test data

```
t.when(
    sql(dataSource)
        .statement("INSERT INTO orders.orders "
            + "(customer_id, item_sku, quantity, amount) "
            + "VALUES ('CUST-00org.citrusframework:citrus-website:pom:1.1.0', 'SKU-org.citrusframework:citrus-website:pom:1.1.0', '1', '${amount}')")
);
```

The `sql(dataSource).statement(...)` action executes a SQL INSERT using the injected DataSource. Citrus variables (`org.citrusframework:citrus-website:pom:1.1.0`, `${amount}`) are resolved before execution, producing unique test data for each run. The `id` column is not specified — PostgreSQL generates it with the `SERIAL` auto-increment.

## Step 2: Receive the Kafka message and capture the generated ID

```
t.then(
    repeatOnError()
        .times(15)
        .actions(
            receive()
                .endpoint("kafka:eip.orders.placed?consumerGroup=citrus-placed-group")
                .message()
                .body("""
                {
                  "id": "@variable(order_id)@",
                  "customer_id": "CUST-00org.citrusframework:citrus-website:pom:1.1.0",
                  "status": "PLACED",
                  "amount": ${amount}.0,
                  "item_sku": "SKU-org.citrusframework:citrus-website:pom:1.1.0",
                  "quantity": 1,
                  "created_at": "@ignore@"
                }
                """)
        )
);
```

The `receive`action is wrapped in `repeatOnError()` because the SQL Polling Consumer runs on a timer — the route might not have polled the new row yet when the test first tries to read from Kafka. The retry loop gives the route up to 15 seconds to pick up and publish the row.

The body template contains three types of field references:

-   **`org.citrusframework:citrus-website:pom:1.1.0`** and **`${amount}`** — standard Citrus variables, resolved to the values set in `createVariables`. These validate that the route preserved the original data.
-   **`@variable(order_id)@`** — captures the actual value of the `id` field from the received message and stores it in a new variable named `order_id`. This is the auto-generated database primary key that we need for the next step.
-   **`@ignore@`** — accepts any value for the `created_at` field. Timestamps are non-deterministic, so we skip validation.

## Step 3: Verify the database state changed

```
t.then(
    sql(dataSource)
        .query()
        .statement("SELECT status FROM orders.orders WHERE id = '${order_id}'")
        .validate("status", "PROCESSING")
);
```

The `sql(dataSource).query()` action executes a SELECT and validates the result. The `${order_id}` variable — captured from the Kafka message in step 2 — identifies the exact row to check. The `.validate("status", "PROCESSING")` assertion confirms that the route’s `onConsume` callback updated the status from `PLACED` to `PROCESSING`.

This is the critical verification that many tests skip. The route might successfully publish to Kafka but fail the `onConsume` update — a bug that causes the same row to be published again on the next poll cycle. Only a database assertion catches this.

# Capturing auto-generated values with [@variable](https://github.com/variable)()@

The `@variable(name)@` notation is one of Citrus’s most useful features for database testing. When it appears in a received message body, Citrus extracts the actual value at that position and stores it in a test variable. After extraction, the variable is available for all subsequent actions.

Compare `@variable()@` with `@ignore@`:

| Marker | Behavior | Use when |
| --- | --- | --- |
| `@variable(name)@` | Accepts any value, **captures** it as a named variable | You need the value later (database IDs, transaction IDs, correlation keys) |
| `@ignore@` | Accepts any value, **discards** it | You don’t need the value (timestamps, UUIDs you won’t reference again) |

In the SQL Polling Consumer test, `@variable(order_id)@` captures the auto-generated primary key so it can be used in the subsequent `SELECT` query. Without this mechanism, you would need to query the database first to find the generated ID, adding complexity and a race condition.

# Database testing in YAML DSL

One of the most significant features in Citrus is that it supports multiple test domain specific languages. In the sections before we have been using Java DSL that can be combined with arbitrary JUnit Jupiter tests on top of Quarkus or Spring Boot.

The same SQL Polling Consumer test can be written in pure YAML with a zero code approach (e.g. for Camel CLI projects):

```
# deps: org.postgresql:postgresql:42.7.5
name: sql-polling-consumer-test
description: Test SQL Polling Consumer — polls PostgreSQL and publishes to Kafka
variables:
  - name: kafka.broker
    value: localhost:9092
  - name: id
    value: "citrus:randomNumber(4)"
  - name: amount
    value: 40
configuration:
  beans:
    - name: dataSource
      type: org.postgresql.ds.PGSimpleDataSource
      properties:
        url: "jdbc:postgresql://localhost:5432/eip"
        user: "eip"
        password: "eip"
actions:
  - testcontainers:
      compose:
        up:
          file: "_infra/compose.yaml"
  - waitFor:
      timeout: "25000"
      http:
        url: http://localhost:8090
  - camel:
      jbang:
        run:
          integration:
            name: "sql-polling-consumer"
            file: "../sql-polling-consumer.yaml"
            systemProperties:
              file: "../application.properties"
  - camel:
      jbang:
        verify:
          integration: "sql-polling-consumer"
          logMessage: "Routes startup"

  # Insert test data
  - sql:
      dataSource: "dataSource"
      statements:
        - statement: >-
            INSERT INTO orders.orders (customer_id, item_sku, quantity, amount)
            VALUES ('CUST-00org.citrusframework:citrus-website:pom:1.1.0', 'SKU-org.citrusframework:citrus-website:pom:1.1.0', 1, ${amount})

  # Receive from Kafka and capture the generated ID
  - repeatOnError:
      times: 15
      actions:
      - receive:
          endpoint: >-
            kafka:eip.orders.placed?server=${kafka.broker}&consumerGroup=citrus-placed-group
          timeout: 60000
          message:
            body:
              data: |
                {
                  "id": "@variable(order_id)@",
                  "customer_id": "CUST-00org.citrusframework:citrus-website:pom:1.1.0",
                  "status": "PLACED",
                  "amount": ${amount}.0,
                  "item_sku": "SKU-org.citrusframework:citrus-website:pom:1.1.0",
                  "quantity": 1,
                  "created_at": "@ignore@"
                }

  # Verify the database status changed
  - sql:
      dataSource: "dataSource"
      statements:
        - statement: "SELECT status FROM orders WHERE id = '${order_id}'"
      validate:
        - column: "status"
          value: "PROCESSING"
```

A few YAML-specific details:

-   The `# deps:` comment at the top declares the PostgreSQL JDBC driver as a Maven dependency. Camel JBang resolves it automatically — no `pom.xml` needed.
-   The `configuration.beans` section declares a `PGSimpleDataSource` bean. In Java tests, the DataSource comes from the application’s CDI or Spring context. In YAML tests, you declare it explicitly.
-   SQL validation uses `column`/`value` pairs in the `validate` block, compared to Java’s `.validate("column", "value")` chained calls.

# Transactional Outbox Pattern

The SQL Polling Consumer test follows a DB → Kafka → DB flow. The reverse is equally common: Kafka → route → DB. When a route consumes from Kafka, processes the message, and writes to the database, the test needs to verify that the database write happened. But the write operation is asynchronous — the message might still be in-flight when the test queries the database.

The transactional outbox pattern demonstrates this scenario. The route consumes a payment request from Kafka, writes a payment record and an outbox event in a single transaction, and a second route polls the outbox and publishes to Kafka:

```
from("kafka:eip.payments.required?brokers=&groupId=payment-outbox")
    .routeId("transactional-client")
    .unmarshal().json()
    .transacted()
    .to("sql:INSERT INTO payments.payments (order_id, amount, status) "
        + "VALUES (:#${body[order_id]}, :#${body[amount]}, 'PROCESSED')")
    // ... build outbox event ...
    .to("sql:INSERT INTO payments.outbox (event_id, event_type, aggregate_id, payload) "
        + "VALUES (:#${body[event_id]}, :#${body[event_type]}, "
        + ":#${body[aggregate_id]}, :#${body[payload]})");

from("sql:SELECT * FROM payments.outbox WHERE published = false "
        + "ORDER BY created_at LIMIT 100"
        + "?delay=5000"
        + "&onConsume=UPDATE payments.outbox SET published = true "
        + "WHERE event_id = :#event_id")
    .routeId("outbox-publisher")
    .setBody(simple("${body[payload]}"))
    .to("kafka:eip.payments.processed?brokers=");
```

The test sends a payment request to Kafka and then needs to verify three things: the payment row exists in the database, the payment event was published to Kafka, and the outbox row was marked as published. Each check wraps its assertion in `repeatOnError()`:

```
@Nested
class TransactionalOutboxTest {

    @Test
    public void shouldProcessPaymentAndPublishViaOutbox() {
        t.given(
            createVariables()
                .variable("id", "citrus:randomNumber(4)")
                .variable("amount", 500)
        );

        t.given(waitForCamelRouteStarted("transactional-client", camelContext));
        t.given(waitForCamelRouteStarted("outbox-publisher", camelContext));

        t.when(
            send()
                .endpoint("kafka:eip.payments.required")
                .message()
                .body(Resources.create("templates/order.json"))
                .header(KafkaMessageHeaders.MESSAGE_KEY, "org.citrusframework:citrus-website:pom:1.1.0")
        );

        // Verify the payment row was written
        t.then(
            repeatOnError()
                .times(15)
                .actions(
                    sql(dataSource)
                        .query()
                        .statement("SELECT order_id, status FROM payments.payments "
                            + "WHERE order_id = 'org.citrusframework:citrus-website:pom:1.1.0'")
                        .validate("order_id", "org.citrusframework:citrus-website:pom:1.1.0")
                        .validate("status", "PROCESSED")
                )
        );

        // Verify the outbox event was published to Kafka
        t.then(
            repeatOnError()
                .times(20)
                .autoSleep(Duration.ofSeconds(2))
                .actions(
                    receive()
                        .endpoint("kafka:eip.payments.processed?consumerGroup=citrus-payments-group")
                        .message()
                        .body("""
                        {
                          "order_id": org.citrusframework:citrus-website:pom:1.1.0,
                          "amount": ${amount},
                          "status": "PROCESSED"
                        }
                        """)
                )
        );

        // Verify the outbox row was marked as published
        t.then(
            repeatOnError()
                .times(15)
                .actions(
                    sql(dataSource)
                        .query()
                        .statement("SELECT published FROM payments.outbox "
                            + "WHERE aggregate_id = 'org.citrusframework:citrus-website:pom:1.1.0'")
                        .validate("published", "true")
                )
        );
    }
}
```

The pattern is the same each time: wrap the assertion in `repeatOnError()` with a retry loop. The first SQL query retries up to 15 times with 1-second intervals, giving the route 15 seconds to process the Kafka message and write to the database. The Kafka receive retries with 2-second intervals because the outbox publisher polls on a 5-second delay. The final SQL query verifies the outbox cleanup.

Without the retry wrapper, these assertions would fail intermittently — the test queries the database before the route finishes writing. This is the most common cause of flaky database tests, and `repeatOnError()` eliminates it.

# Best practices for database testing

After working through these examples, a few patterns emerge that keep database tests reliable:

**Use unique test data.** Generate random IDs with `citrus:randomNumber()` so each test run operates on its own rows. This prevents cross-test interference when tests run in sequence without a database reset.

**Always verify the database state change.** Don’t just check the Kafka output — verify that the database update happened too. A route that publishes to Kafka but fails the `onConsume` UPDATE will reprocess the same row on the next poll cycle. Only a database assertion catches this.

**Wrap async queries in repeatOnError.** When a route writes to the database asynchronously (after consuming from Kafka), the INSERT may not have landed when the test queries. The `repeatOnError()` retry loop eliminates this race condition.

**Use [@ignore](https://github.com/ignore)@ for timestamps, [@variable](https://github.com/variable)()@ for generated keys.** Timestamps are non-deterministic — skip them. Auto-generated IDs are non-deterministic but needed downstream — capture them.

**Define schemas in init scripts, not application auto-DDL.** The `init-schemas.sql` script in `docker-entrypoint-initdb.d/` runs before any test. This is more reliable than relying on the application’s auto-DDL, which might create schemas in a different order or skip tables the test needs.

# Where to find the examples

The complete source code is available in the [EIP with Camel](https://github.com/citrusframework/citrus-camel-eip-examples/tree/main) repository:

-   **SQL Polling Consumer test**: [EipTests.java](https://github.com/citrusframework/citrus-camel-eip-examples/blob/main/examples/14-consumer-patterns/quarkus/src/test/java/com/example/eip/consumers/EipTests.java) (`SqlPollingConsumerTest` nested class) and the [route definition](https://github.com/citrusframework/citrus-camel-eip-examples/blob/main/examples/14-consumer-patterns/quarkus/src/main/java/com/example/eip/consumers/SqlPollingConsumerRoute.java).
-   **Transactional Outbox test**: [EipTests.java](https://github.com/citrusframework/citrus-camel-eip-examples/blob/main/examples/15-endpoints/quarkus/src/test/java/com/example/eip/endpoints/EipTests.java) (`TransactionalOutboxTest` nested class) and the [Outbox route](https://github.com/citrusframework/citrus-camel-eip-examples/blob/main/examples/15-endpoints/quarkus/src/main/java/com/example/eip/endpoints/OutboxPatternRoute.java).
-   **Database infrastructure**: [compose.yaml](https://github.com/citrusframework/citrus-camel-eip-examples/blob/main/examples/14-consumer-patterns/quarkus/src/test/resources/_infra/compose.yaml) with PostgreSQL and the [init-schemas.sql](https://github.com/citrusframework/citrus-camel-eip-examples/blob/main/examples/14-consumer-patterns/quarkus/src/test/resources/_infra/postgres/init-schemas.sql) script.
-   **YAML DSL database test**: [sql-polling-consumer.citrus.it.yaml](https://github.com/citrusframework/citrus-camel-eip-examples/blob/main/examples/14-consumer-patterns/yaml-dsl/test/sql-polling-consumer.citrus.it.yaml) with DataSource bean configuration.
-   **EipTestSupport**: [EipTestSupport.java](https://github.com/citrusframework/citrus-camel-eip-examples/blob/main/examples/14-consumer-patterns/quarkus/src/test/java/com/example/eip/consumers/EipTestSupport.java) with `waitForCamelRouteStarted` helpers.

Give it a try, and let us know what you think!

---

## Multi-Runtime Testing — One Test Pattern, Three Different Runtimes

16 Sep 2026 — Christoph Deppisch

[Apache Camel](https://camel.apache.org) runs on multiple runtimes like Quarkus, Spring Boot, and standalone with YAML DSL via JBang. Your routes might be identical across runtimes — the same Kafka consumer, the same content-based router, the same message filtering or database enrichment. Depending on the underlying framework our tests need runtime-specific wiring: different annotations, different dependency injection, different lifecycle management. The good news is that the core [Citrus](https://citrusframework.org) testing patterns are the same everywhere. Only the scaffolding changes.

In this post, we walk through the same test scenario — send an order to Kafka, verify that events get produced on the correct output topic — implemented on all three runtimes Quarkus, Spring Boot and plain YAML. We highlight exactly what changes between Quarkus, Spring Boot, and YAML DSL, and what stays constant. By the end, you will know how to apply proper Citrus integration testing to the runtime that matches your project.

![Featured](/img/assets/multi-runtime-testing/featured.png) _AI generated with Google Gemini_

# The common test pattern

Regardless of runtime, every Citrus integration test for Camel follows the same pattern:

1.  Wait for the Camel route to start.
2.  Send a message to the route’s input endpoint.
3.  Receive and verify the message on the route’s output endpoint.

Here is what that looks like in Java — this code is identical across Quarkus and Spring Boot runtimes:

```
t.given(
    createVariables()
        .variable("id", "citrus:randomNumber(4)")
        .variable("amount", 100)
        .variable("status", "placed")
        .variable("priority", "STANDARD")
);

t.given(waitForCamelRouteStarted("datatype-channel-router", camelContext));

t.when(
    send()
        .endpoint("kafka:eip.orders.placed")
        .fork(true)
        .message()
        .body(Resources.create("templates/order.json"))
        .header(KafkaMessageHeaders.MESSAGE_KEY, "org.citrusframework:citrus-website:pom:1.1.0")
);

t.then(
    receive()
        .endpoint("kafka:eip.orders.placed.typed?consumerGroup=citrus-placed-group-group")
        .message()
        .body(Resources.create("templates/order.json"))
        .header(KafkaMessageHeaders.MESSAGE_KEY, "org.citrusframework:citrus-website:pom:1.1.0")
);
```

The test actions — `send()`, `receive()`, `repeatOnError()`, `waitForCamelRouteStarted()`, `createVariables()` — are runtime-agnostic. They come from the `TestActionSupport` interface, which both Quarkus and Spring Boot test classes can implement in the exact same way. Both test classes in the different runtimes may implement the exact same base interface `EipTestSupport` that we explore next.

## The message template

Place an `order.json` template under `src/test/resources/templates/`:

```
{
  "order_id": org.citrusframework:citrus-website:pom:1.1.0,
  "customer_id": "CUST-00org.citrusframework:citrus-website:pom:1.1.0",
  "item_sku": "SKU-SHIP-org.citrusframework:citrus-website:pom:1.1.0",
  "quantity": 1,
  "amount": ${amount},
  "status": "${status}",
  "shipping_priority": "${priority}"
}
```

Citrus resolves the `MavenProject: org.citrusframework:citrus-website:1.1.0 @ /Users/cdeppisc/Projects/Citrus/citrus-website/pom.xml` placeholders at runtime. The same template is used for both sending and receiving — the test sends an order with specific values and expects to receive it back with the same values after processing. This ensures the route preserved the message content faithfully.

Test variable support is runtime agnostic and the same template can be used across all different runtimes Quarkus, Spring Boot and YAML DSL.

## Shared test actions - Waiting for Camel routes to start

Test classes in all runtimes can implement the base interface `TestActionSupport` with all its basic Citrus test actions like `send()` and `receive()`. In fact, we can use a custom base interface `EipTestSupport` that extends the Citrus base interface. This is the place to provide default shared test action methods that can be used in all tests, like the `waitForCamelRouteStarted()` helper method that makes use of the normal Citrus `repeatOnError()` to poll the Camel control bus until a given route reaches `Started` status. The helper method only depends on the `CamelContext`, which both runtimes provide — just through different injection mechanisms.

```
public interface EipTestSupport extends TestActionSupport {

    default TestActionBuilder<?> waitForCamelRouteStarted(
            String routeId, CamelContext camelContext) {
        return repeatOnError()
                .times(20)
                .actions(
                    camel().camelContext(camelContext)
                            .controlBus()
                            .route(routeId)
                            .status()
                            .result(ServiceStatus.Started)
                            .description("Waiting for Camel route '%s' to be started ..."
                                .formatted(routeId)),
                    sleep().seconds(5)
                );
    }
}
```

This uses Camel’s **ControlBus** component to query the route’s status. The ControlBus is a management interface built into Camel that lets you inspect and control routes at runtime. The method polls the route status in a retry loop — if the route hasn’t started yet (because the Kafka broker is still initializing, for example), it retries up to 20 times with 1-second intervals.

The test class implements this interface (`class EipTests implements EipTestSupport`), which makes the method available in all test methods. This interface is identical across chapters and can be copied as-is into any Citrus test package.

# Quarkus runtime

The Quarkus runtime uses `@QuarkusTest` for the test lifecycle and `@CitrusSupport` (coming from the Citrus Quarkus extension) to activate Citrus. Here is the full test class structure:

```
@QuarkusTest
@CitrusSupport
class EipTests implements EipTestSupport {

    @CitrusResource
    TestCaseRunner t;

    @Inject
    @BindToRegistry
    CamelContext camelContext;

    @Nested
    class DatatypeChannelRouteTest {

        @Test
        public void shouldHandlePlacedOrders() {
            t.given(
                createVariables()
                    .variable("id", "citrus:randomNumber(4)")
                    .variable("status", "placed")
            );
            
            t.given(waitForCamelRouteStarted("datatype-channel-router", camelContext));

            t.when(
                send()
                    .endpoint("kafka:eip.orders.placed")
                    .fork(true)
                    .message()
                    .body(Resources.create("templates/order.json"))
                    .header(KafkaMessageHeaders.MESSAGE_KEY, "org.citrusframework:citrus-website:pom:1.1.0")
            );

            t.then(
                receive()
                    .endpoint("kafka:eip.orders.placed.typed?consumerGroup=citrus-placed-group-group")
                    .message()
                    .body(Resources.create("templates/order.json"))
                    .header(KafkaMessageHeaders.MESSAGE_KEY, "org.citrusframework:citrus-website:pom:1.1.0")
            );
        }
    }
}
```

Three things to notice:

## TestCaseRunner placement

The `@CitrusResource TestCaseRunner t` field is declared on the **outer class**, not inside each `@Nested` class. Quarkus injects the runner at the top level, and nested test classes inherit it. This is the opposite of Spring Boot, where the runner must be declared inside each nested class.

## CamelContext injection

The `CamelContext` requires **both** `@Inject` and `@BindToRegistry`:

```
@Inject
@BindToRegistry
CamelContext camelContext;
```

`@Inject` is the standard CDI injection. `@BindToRegistry` registers the context in the Citrus bean registry so that Citrus test actions can find it. Without `@BindToRegistry`, actions like `camel().camelContext(camelContext)` would fail to resolve the context.

## Infrastructure setup with [@CitrusConfiguration](https://github.com/CitrusConfiguration)

Quarkus uses Citrus-native annotations for infrastructure setup:

```
@CitrusConfiguration
public class EipInfraSetup implements TestActionSupport {

    @BindToRegistry
    public BeforeSuite startInfra() {
        return beforeSuite().actions(
                    testcontainers().compose()
                            .up("_infra/compose.yaml")
                            .containerName("eip-infra")
                            .autoRemove(false),
                    waitFor()
                            .http()
                            .url("http://localhost:8090")
                            .seconds(25)
                ).build();
    }

    @BindToRegistry
    public AfterSuite stopInfra() {
        return afterSuite().actions(
                    camel().camelContext().stop(),
                    testcontainers().compose()
                            .down()
                            .containerName("eip-infra")
                ).build();
    }
}
```

The class uses `@CitrusConfiguration` (not Spring’s `@Configuration`) and `@BindToRegistry` (not Spring’s `@Bean`). Citrus discovers this configuration class through a properties file.

## Configuration discovery

Quarkus requires a `citrus-application.properties` file in `src/test/resources/` to tell Citrus where to find the configuration:

```
citrus.java.config=com.example.eip.channels.config.EipInfraSetup
```

Without this file, Citrus will not discover the `EipInfraSetup` class and the Docker Compose infrastructure will not start.

## Dependencies

The Quarkus test module requires these Citrus dependencies:

```
<dependency>
    <groupId>org.citrusframework</groupId>
    <artifactId>citrus-quarkus</artifactId>
    <version>5.2.1</version>
    <scope>test</scope>
</dependency>
<dependency>
    <groupId>org.citrusframework</groupId>
    <artifactId>citrus-camel</artifactId>
    <version>5.2.1</version>
    <scope>test</scope>
</dependency>
<dependency>
    <groupId>org.citrusframework</groupId>
    <artifactId>citrus-junit-jupiter</artifactId>
    <version>5.2.1</version>
    <scope>test</scope>
</dependency>
<dependency>
    <groupId>org.citrusframework</groupId>
    <artifactId>citrus-kafka</artifactId>
    <version>5.2.1</version>
    <scope>test</scope>
</dependency>
<dependency>
    <groupId>org.citrusframework</groupId>
    <artifactId>citrus-testcontainers</artifactId>
    <version>5.2.1</version>
    <scope>test</scope>
</dependency>
<dependency>
    <groupId>org.citrusframework</groupId>
    <artifactId>citrus-validation-json</artifactId>
    <version>5.2.1</version>
    <scope>test</scope>
</dependency>
```

The key module is `citrus-quarkus` — it provides the `@CitrusSupport` annotation and the Quarkus-specific test lifecycle integration.

You can find the complete Quarkus test in the [04-channel-types/quarkus example](https://github.com/citrusframework/citrus-camel-eip-examples/tree/main/examples/04-channel-types/quarkus).

# Spring Boot runtime

The Spring Boot runtime uses a different set of annotations but the same core test logic. Here is the test class structure:

```
@SpringBootTest(classes = ChannelTypesApplication.class)
@CamelSpringBootTest
@CitrusSpringSupport
@ContextConfiguration(classes = { EipInfraSetup.class, CitrusSpringConfig.class })
class EipTests implements EipTestSupport {

    @Autowired
    CamelContext camelContext;

    @Nested
    class DatatypeChannelRouteTest {

        @CitrusResource
        TestCaseRunner t;

        @Test
        public void shouldHandlePlacedOrders() {
            t.given(
                createVariables()
                    .variable("id", "citrus:randomNumber(4)")
                    .variable("status", "placed")
            );
            
            t.given(waitForCamelRouteStarted("datatype-channel-router", camelContext));

            t.when(
                send()
                    .endpoint("kafka:eip.orders.placed")
                    .fork(true)
                    .message()
                    .body(Resources.create("templates/order.json"))
                    .header(KafkaMessageHeaders.MESSAGE_KEY, "org.citrusframework:citrus-website:pom:1.1.0")
            );

            t.then(
                receive()
                    .endpoint("kafka:eip.orders.placed.typed?consumerGroup=citrus-placed-group-group")
                    .message()
                    .body(Resources.create("templates/order.json"))
                    .header(KafkaMessageHeaders.MESSAGE_KEY, "org.citrusframework:citrus-website:pom:1.1.0")
            );
        }
    }
}
```

The test body inside `shouldHandlePlacedOrders` is identical to the Quarkus version. Everything that differs is in the class-level annotations and field declarations.

## Class-level annotations in Spring Boot

Spring Boot requires four class-level annotations to combine Spring, Apache Camel and Citrus:

-   `@SpringBootTest(classes = ChannelTypesApplication.class)` — boots the Spring application context.
-   `@CamelSpringBootTest` — integrates the Camel test lifecycle with Spring Boot.
-   `@CitrusSpringSupport` — activates Citrus with Spring-aware dependency injection.
-   `@ContextConfiguration(classes = { EipInfraSetup.class, CitrusSpringConfig.class })` — loads the infrastructure setup and Citrus Spring configuration.

The `@ContextConfiguration` is how Spring Boot discovers the infrastructure setup class — no `citrus-application.properties` needed.

## TestCaseRunner placement — the key difference

In Spring Boot, `@CitrusResource TestCaseRunner t` must be declared inside **each `@Nested` class**, not on the outer class:

```
@Nested
class DatatypeChannelRouteTest {

    @CitrusResource
    TestCaseRunner t;

    // tests use t here
}

@Nested
class PointToPointRouteTest {

    @CitrusResource
    TestCaseRunner t;

    // tests use t here
}
```

This is the single most common source of confusion when moving tests between runtimes. In Quarkus, declaring `t` on the outer class works because the CDI-based injection flows into nested classes. In Spring Boot, each nested class gets its own Citrus test context, so each needs its own runner.

## CamelContext injection — simpler

Spring Boot uses standard `@Autowired` without any registry annotation:

```
@Autowired
CamelContext camelContext;
```

No `@BindToRegistry` is needed because Spring Boot’s application context already makes the `CamelContext` available to Citrus through Spring’s dependency injection.

## Infrastructure setup with [@Configuration](https://github.com/Configuration)

Spring Boot uses Spring-native annotations:

```
@Configuration
public class EipInfraSetup implements TestActionSupport {

    @Bean
    public BeforeSuite startInfra() {
        return beforeSuite().actions(
                    testcontainers().compose()
                            .up("_infra/compose.yaml")
                            .containerName("eip-infra")
                            .autoRemove(false),
                    waitFor()
                            .http()
                            .url("http://localhost:8090")
                            .seconds(25)
                ).build();
    }

    @Bean
    public AfterSuite stopInfra() {
        return afterSuite().actions(
                    camel().camelContext().stop(),
                    testcontainers().compose()
                            .down()
                            .containerName("eip-infra")
                ).build();
    }
}
```

Compare this to the Quarkus version: `@Configuration` replaces `@CitrusConfiguration`, and `@Bean` replaces `@BindToRegistry`. The method bodies are identical — only the annotations differ.

## Dependencies

The Spring Boot module swaps `citrus-quarkus` for `citrus-spring`:

```
<dependency>
    <groupId>org.citrusframework</groupId>
    <artifactId>citrus-spring</artifactId>
    <version>5.2.1</version>
    <scope>test</scope>
</dependency>
```

All other Citrus dependencies (`citrus-camel`, `citrus-junit-jupiter`, `citrus-kafka`, `citrus-testcontainers`, `citrus-validation-json`) are the same.

You can find the complete Spring Boot test in the [04-channel-types/spring-boot example](https://github.com/citrusframework/citrus-camel-eip-examples/tree/main/examples/04-channel-types/spring-boot).

# YAML DSL runtime

The YAML DSL runtime takes a completely different approach. There are no Java classes, no annotations, and no POM dependencies. Tests are written as `.citrus.it.yaml` files and executed by the Camel JBang test runner.

Here is a YAML DSL test for the same datatype channel scenario:

```
name: datatype-channel-test
description: Test verifying the Datatype Channel route
variables:
  - name: kafka.broker
    value: localhost:9092
actions:
  - testcontainers:
      compose:
        up:
          file: "_infra/compose.yaml"
  - camel:
      jbang:
        run:
          integration:
            name: "datatype-channel"
            file: "../datatype-channel.yaml"
            systemProperties:
              file: "../application.properties"
  - createVariables:
      variables:
        - name: id
          value: "citrus:randomNumber(4)"
        - name: status
          value: "placed"
  - send:
      endpoint: >-
        kafka:eip.orders.placed?server=${kafka.broker}
      message:
        body:
          resource:
            file: "templates/order.json"
  - camel:
      jbang:
        verify:
          integration: "datatype-channel"
          logMessage: "→ eip.orders.placed.typed"
```

## Structure

A YAML DSL test file has three top-level keys:

-   `name` and `description` — test metadata.
-   `variables` — test-scoped variables, equivalent to `createVariables()` in Java.
-   `actions` — the test steps, executed in order.

## Starting infrastructure and routes

The first two actions handle what the `EipInfraSetup` class does in Java:

1.  `testcontainers.compose.up` starts Docker Compose infrastructure.
2.  `camel.jbang.run` starts the Camel route as a JBang integration, loading its properties file.

There is no equivalent of `BeforeSuite`/`AfterSuite` — the infrastructure starts inline as the first test actions.

## Verification with log messages

Instead of receiving messages from Kafka output topics, YAML DSL tests use `camel.jbang.verify` to check route log output:

```
- camel:
    jbang:
      verify:
        integration: "datatype-channel"
        logMessage: "→ eip.orders.placed.typed"
```

This asserts that the running Camel integration logged a message containing the specified text. It is a lighter-weight verification than consuming from the output topic, and it works well for routes where the log statement confirms the routing decision.

## Configuration

YAML DSL tests has a `citrus-application.properties` in the test directory with some properties specific to the JBang runtime:

```
citrus.camel.jbang.dump.integration.output=true
citrus.camel.jbang.version=4.21.0
```

The `dump.integration.output=true` setting enables log capture so that `camel.jbang.verify` can match against route log output. The `version` setting pins the JBang Camel version.

You can find the complete YAML DSL tests in the [04-channel-types/yaml-dsl example](https://github.com/citrusframework/citrus-camel-eip-examples/tree/main/examples/04-channel-types/yaml-dsl).

# Side-by-side comparison

Here is the full comparison of what changes across runtimes:

| Aspect | Quarkus | Spring Boot | YAML DSL |
| --- | --- | --- | --- |
| Test annotations | `@QuarkusTest`, `@CitrusSupport` | `@SpringBootTest`, `@CamelSpringBootTest`, `@CitrusSpringSupport`, `@ContextConfig` | N/A |
| TestCaseRunner injection | Outer class | Each `@Nested` class | N/A (implicit) |
| CamelContext injection | `@Inject`, `@BindToRegistry` | `@Autowired` | N/A |
| Infrastructure setup | `@CitrusConfiguration`, `@BindToRegistry` | `@Configuration`, `@Bean` | `testcontainers` action |
| Config discovery | `citrus-application` properties | Automatic via `@ContextConfig` | `citrus-application` properties |
| Runtime module | `citrus-quarkus` | `citrus-spring` | Built into JBang CLI tooling |
| Verification | Kafka event receive | Kafka event receive | Kafka event + Log message |

The key takeaway: the test actions — `send()`, `receive()`, `repeatOnError()`, `waitForCamelRouteStarted()` — are identical in Quarkus and Spring Boot. The YAML DSL uses its own action syntax but expresses the same concepts. What changes is the wiring: how you start the test, how you inject dependencies, and how you discover configuration.

# Infrastructure setup — what is shared

Despite the annotation differences, the infrastructure setup logic is identical across runtimes.

## Docker Compose files

The `compose.yaml` file under `_infra/` is the same for all three runtimes. It defines the Kafka broker, schema registry, PostgreSQL, or whatever services the routes need. The only difference is how the test references it:

-   **Quarkus/Spring Boot**: `testcontainers().compose().up("_infra/compose.yaml")` in the `EipInfraSetup` class.
-   **YAML DSL**: `testcontainers.compose.up.file: "_infra/compose.yaml"` as the first test action.

## Readiness checks

The `waitFor().http()` pattern is the same in both Java runtimes:

```
waitFor()
    .http()
    .url("http://localhost:8090")
    .seconds(25)
```

In YAML DSL, the route startup is handled by `camel.jbang.run`, which waits for the integration to be ready before proceeding.

## Template files

JSON template files (like `order.json`) live under `src/test/resources/templates/` in Java runtimes and under `test/templates/` in YAML DSL. The file structure is the same — only the variable placeholder style differs (`org.citrusframework:citrus-website:pom:1.1.0` vs `${order.id}`).

# Choosing a runtime

Pick the runtime that matches your project:

-   **Quarkus** if you are building a Quarkus application. The test annotations are minimal (`@QuarkusTest @CitrusSupport`), and CDI injection keeps the wiring lean.
-   **Spring Boot** if you are building a Spring Boot application. The additional annotations (`@CamelSpringBootTest`, `@ContextConfiguration`) are verbose but integrate naturally with Spring’s test infrastructure.
-   **YAML DSL** if you are prototyping with Camel JBang or writing standalone routes without a Java framework. No POM, no annotations, no compiled code.

The testing patterns transfer across all three. Once you learn `send()`, `receive()`, `repeatOnError()`, and `waitForCamelRouteStarted()` in one runtime, you can apply the same patterns in any other. The EipTestSupport interface, the infrastructure lifecycle, and the assertion strategies are portable — only the annotations and injection mechanisms are runtime-specific.

You can explore all three runtime variants side by side in the [eip-with-camel repository](https://github.com/citrusframework/citrus-camel-eip-examples/tree/main). Every example under `examples/` has `quarkus/`, `spring-boot/`, and `yaml-dsl/` subdirectories implementing the same routes and tests.

Give it a try, and let us know what you think!

---

## Camel CLI test plugin - Zero-Code Integration Tests

15 Sep 2026 — Christoph Deppisch

[Apache Camel](https://camel.apache.org)’s YAML DSL lets you define integration routes without writing Java. [Camel JBang](https://camel.apache.org/manual/camel-jbang.html) lets you run them without a build tool. But how do you test them? Writing a Java test class with JUnit, `@QuarkusTest`, and Maven feels like overkill when the route itself is a single 20-line YAML file.

[Citrus](https://citrusframework.org) supports a YAML test DSL that mirrors this philosophy. You define your tests in `*.citrus.it.yaml` files alongside your YAML routes and run them with `camel test`. The test files follow the same declarative style as the routes — no Java, no Maven, no build configuration. Infrastructure starts with Docker Compose, messages flow through real Kafka topics, REST endpoints receive real HTTP requests, and database rows get inserted and verified — all in YAML.

This post walks through the full range of YAML DSL testing: Kafka message validation, REST endpoint testing, database interactions, and the infrastructure lifecycle that ties it all together.

# The YAML test file structure

A Citrus YAML test file has four parts: a name, a description, optional variables, and a list of actions that execute sequentially:

```
name: OrderValidationTest
description: "Verify order validation route correctly routes valid and invalid orders"
actions:
  - send:
      endpoint: "kafka:eip.orders.incoming"
      message:
        body: |
          {"orderId":"ORD-001","customerId":"C-101","item":"Shipping Container","quantity":2}
  - receive:
      endpoint: "kafka:eip.orders.validated"
      timeout: 10000
      message:
        body: |
          {"orderId":"ORD-001","customerId":"C-101","item":"Shipping Container","quantity":2}
```

The file uses the naming convention `<name>.citrus.it.yaml` — the `.citrus.it.yaml` suffix tells the Camel test runner to treat it as a Citrus integration test. Actions run top to bottom: each action must complete before the next one starts. If any action fails, the test stops immediately with a validation error.

You run the test with the Camel CLI:

```
camel test run test/order-validation-test.yaml
```

No `pom.xml`, no `mvn verify`, no JUnit runner. The Camel test plugin handles dependency resolution, Citrus initialization, and test execution.

# An example - Testing Kafka routes

## The Camel route under test

Here is an order validation route written in YAML DSL. It consumes orders from Kafka, checks for required fields, and routes valid orders to `eip.orders.validated` and invalid ones to `eip.orders.rejected`:

```
- route:
    id: order-validation
    from:
      uri: kafka:eip.orders.incoming
      steps:
        - unmarshal:
            json:
              unmarshalType: java.util.Map
        - choice:
            when:
              - simple: "${body[orderId]} == null"
                steps:
                  - setHeader:
                      name: rejectionReason
                      constant: "orderId must not be null"
                  - marshal:
                      json: {}
                  - to:
                      uri: kafka:eip.orders.rejected
              - simple: "${body[customerId]} == null"
                steps:
                  - setHeader:
                      name: rejectionReason
                      constant: "customerId must not be null"
                  - marshal:
                      json: {}
                  - to:
                      uri: kafka:eip.orders.rejected
              - simple: "${body[item]} == null"
                steps:
                  - setHeader:
                      name: rejectionReason
                      constant: "item must not be null"
                  - marshal:
                      json: {}
                  - to:
                      uri: kafka:eip.orders.rejected
              - simple: "${body[quantity]} == null || ${body[quantity]} <= 0"
                steps:
                  - setHeader:
                      name: rejectionReason
                      constant: "quantity must be greater than zero"
                  - marshal:
                      json: {}
                  - to:
                      uri: kafka:eip.orders.rejected
            otherwise:
              steps:
                - setHeader:
                    name: validatedAt
                    simple: "${date:now:yyyy-MM-dd'T'HH:mm:ss.SSSZ}"
                - marshal:
                    json: {}
                - to:
                    uri: kafka:eip.orders.validated
```

The route has five branches: four rejection cases (missing `orderId`, `customerId`, `item`, or zero/missing `quantity`) and one success path. A thorough test covers all of them.

With the Camel CLI tooling you can just run this single file with no further project setup. This is a perfect scene for fast prototyping and experimenting.

```
camel run order-validation.yaml
```

## The Citrus YAML test

Citrus can use pure YAML test definitions in the same approach for fast prototyping and declarative testing without any further project setup.

The Citrus YAML test can use the full capabilities of the framework with test actions and validation steps as we know it from the Java DSL.

```
name: OrderValidationTest
description: "Verify order validation route correctly routes valid and invalid orders"
actions:
  # --- Scenario 1: valid order ---
  - send:
      endpoint: "kafka:eip.orders.incoming"
      message:
        body: |
          {"orderId":"ORD-001","customerId":"C-101","item":"Shipping Container","quantity":2}
  - receive:
      endpoint: "kafka:eip.orders.validated"
      timeout: 10000
      message:
        body: |
          {"orderId":"ORD-001","customerId":"C-101","item":"Shipping Container","quantity":2}

  # --- Scenario 2: missing customerId ---
  - send:
      endpoint: "kafka:eip.orders.incoming"
      message:
        body: |
          {"orderId":"ORD-002","item":"Pallet Jack","quantity":1}
  - receive:
      endpoint: "kafka:eip.orders.rejected"
      timeout: 10000
      message:
        body: |
          {"orderId":"ORD-002","item":"Pallet Jack","quantity":1}

  # --- Scenario 3: zero quantity ---
  - send:
      endpoint: "kafka:eip.orders.incoming"
      message:
        body: |
          {"orderId":"ORD-003","customerId":"C-102","item":"Cargo Net","quantity":0}
  - receive:
      endpoint: "kafka:eip.orders.rejected"
      timeout: 10000
      message:
        body: |
          {"orderId":"ORD-003","customerId":"C-102","item":"Cargo Net","quantity":0}

  # --- Scenario 4: missing item ---
  - send:
      endpoint: "kafka:eip.orders.incoming"
      message:
        body: |
          {"orderId":"ORD-004","customerId":"C-103","quantity":5}
  - receive:
      endpoint: "kafka:eip.orders.rejected"
      timeout: 10000
      message:
        body: |
          {"orderId":"ORD-004","customerId":"C-103","quantity":5}
```

Each scenario follows the same pattern: `send` a message to the input topic, `receive` from the expected output topic. The `timeout: 10000` gives the route up to 10 seconds to process the message — if no message arrives on the expected topic within that window, the test fails.

The body validation is an exact JSON match. Citrus parses both the expected and actual JSON, compares every field, and reports any found mismatch. If the route changed a field value or dropped a field during processing, the validation catches it.

# Starting test infrastructure

The route under test connects to a Kafka message broker. We need to prepare this test infrastructure locally before starting the Camel route and the test. Or even more comfortable we let the Citrus test care about the test infrastructure provisioning.

When the test needs real infrastructure — a Kafka broker, a database, a Pulsar cluster — you can start it with the `testcontainers` action and wait for its readiness:

```
actions:
  - testcontainers:
      compose:
        up:
          file: "_infra/compose.yaml"
  - waitFor:
      timeout: "25000"
      http:
        url: http://localhost:8090
```

The `testcontainers.compose.up` action starts the Docker Compose stack defined in `_infra/compose.yaml`. The `waitFor.http` action polls the given URL — in this case kafka-ui on port 8090 — for up to 25 seconds. Once kafka-ui responds, we know Kafka is ready.

The compose file lives in the `_infra/` directory relative to the test file. This keeps infrastructure definitions separate from test logic and makes them reusable across multiple test files.

Here is the compose file that starts a Kafka broker in KRaft mode (no ZooKeeper) together with a kafka-ui instance for health checking:

```
services:
  kafka:
    image: docker.io/apache/kafka:latest
    ports:
      - "9092:9092"
    environment:
      - KAFKA_NODE_ID=1
      - KAFKA_PROCESS_ROLES=broker,controller
      - KAFKA_CONTROLLER_QUORUM_VOTERS=1@kafka:9093
      - KAFKA_LISTENERS=PLAINTEXT://0.0.0.0:9092,CONTROLLER://0.0.0.0:9093,DOCKER://0.0.0.0:9094
      - KAFKA_ADVERTISED_LISTENERS=PLAINTEXT://localhost:9092,DOCKER://kafka:9094
      - KAFKA_LISTENER_SECURITY_PROTOCOL_MAP=PLAINTEXT:PLAINTEXT,CONTROLLER:PLAINTEXT,DOCKER:PLAINTEXT
      - KAFKA_CONTROLLER_LISTENER_NAMES=CONTROLLER
      - KAFKA_INTER_BROKER_LISTENER_NAME=PLAINTEXT
      - KAFKA_AUTO_CREATE_TOPICS_ENABLE=true
      - CLUSTER_ID=RUlQQ2FtZWxQYXR0ZXJucw
    healthcheck:
      test: ["CMD-SHELL", "nc -z localhost 9092"]
      interval: 5s
      timeout: 5s
      retries: 12
      start_period: 30s

  kafka-ui:
    image: docker.io/provectuslabs/kafka-ui:latest
    ports:
      - "8090:8080"
    environment:
      - KAFKA_CLUSTERS_0_NAME=eip-local
      - KAFKA_CLUSTERS_0_BOOTSTRAPSERVERS=kafka:9094
    depends_on:
      kafka:
        condition: service_healthy
```

The kafka-ui service depends on a healthy Kafka broker and exposes port 8090. That is why the `waitFor.http` action in the test polls `http://localhost:8090` — once kafka-ui responds, the entire Kafka stack is ready for the test to send and receive messages.

# Launching Camel route integrations

If you are running your tests as part of a full Quarkus or Spring Boot project you are used to leverage the fact that these frameworks automatically start the application under test with each test.

When prototyping with the YAML DSL the Citrus tests take care of launching the Camel route explicitly

You can use the Camel CLI test actions to run an integration as part of the test:

```
  - camel:
      cli:
        run:
          integration:
            name: "order-validation"
            file: "../order-validation.yaml"
            systemProperties:
              file: "../application.properties"
```

The `camel.cli.run` action starts a Camel JBang integration as a subprocess managed by Citrus. The `name` identifies the integration for later verification. The `file` points to the YAML route definition, and `systemProperties.file` loads configuration (Kafka broker addresses, REST ports, etc.) from an application properties file.

This makes sure to start the Camel integration as part of the test. It also configures the Camel integration with the local Kafka message broker and other connection properties from the previous Testcontainers infrastructure setup.

# Verifying Camel integration logs

An advantage of starting the Camel integration as part of the Citrus YAML test is that we can access the log output of the sub-process. This means you can verify that the route processed the message data correctly by checking its log output:

```
  - camel:
      cli:
        verify:
          integration: "order-validation"
          logMessage: "Order validation successful"
```

The `camel.cli.verify` action scans the integration’s log for the specified message. If the route logged `Order validation successful` during processing, the verification passes. This is a quick way to confirm the route received and processed a message without needing a separate `receive` action on the output topic.

To see the full integration output during test runs, add this setting to `citrus-application.properties` in your test directory:

```
citrus.camel.jbang.dump.integration.output=true
```

This is also a great way to inspect the Camel integration log output after the test for the sake of proper debugging and failure analysis.

# Testing REST endpoints

For routes that expose REST endpoints, Citrus provides HTTP client actions. Here is a test that validates a REST API for order processing:

```
name: OrderHttpValidationTest
description: "Verify order validation via REST endpoint"
actions:
  # --- Scenario 1: valid order via POST ---
  - http:
      client: "orderApi"
      send:
        method: POST
        url: "http://localhost:8088/api/orders"
        message:
          headers:
            Content-Type: application/json
          body: |
            {"orderId":"ORD-010","customerId":"C-110","item":"Cargo Net","quantity":5}
  - http:
      client: "orderApi"
      receive:
        status: 200
        message:
          body: |
            {"status":"accepted","orderId":"ORD-010"}

  # --- Scenario 2: invalid order (missing item) ---
  - http:
      client: "orderApi"
      send:
        method: POST
        url: "http://localhost:8088/api/orders"
        message:
          headers:
            Content-Type: application/json
          body: |
            {"orderId":"ORD-011","customerId":"C-111","quantity":3}
  - http:
      client: "orderApi"
      receive:
        status: 400
        message:
          body: |
            {"status":"rejected","orderId":"ORD-011","reason":"item must not be null"}
```

The `http.client.send` action sends a POST request with a JSON body. The `http.client.receive` action waits for the response and validates both the HTTP status code and the response body. The `client: "orderApi"` parameter names a logical HTTP client — Citrus manages the connection and reuses it across send/receive pairs.

The test covers both the happy path (valid order, 200 response) and the error path (missing field, 400 response). The response body is validated as an exact JSON match, ensuring the API returns the expected structure and values.

The REST port is configured in the route’s `application.properties`:

```
camel.rest.port=8088
```

# Database testing

YAML DSL tests can interact with databases directly. This is powerful for testing SQL Polling Consumer routes — routes that poll a database table for new rows and publish them to Kafka.

```
# deps: org.postgresql:postgresql:42.7.5
name: sql-polling-consumer-test
description: Test SQL Polling Consumer — polls PostgreSQL rows and publishes to Kafka
variables:
  - name: kafka.broker
    value: localhost:9092
  - name: order.id
    value: "citrus:randomNumber(4)"
  - name: order.amount
    value: 40
configuration:
  beans:
    - name: dataSource
      type: org.postgresql.ds.PGSimpleDataSource
      properties:
        url: "jdbc:postgresql://localhost:5432/eip"
        user: "eip"
        password: "eip"
actions:
  - testcontainers:
      compose:
        up:
          file: "_infra/compose.yaml"
  - waitFor:
      timeout: "25000"
      http:
        url: http://localhost:8090
  - camel:
      cli:
        run:
          integration:
            name: "sql-polling-consumer"
            file: "../sql-polling-consumer.yaml"
            systemProperties:
              file: "../application.properties"
  - camel:
      cli:
        verify:
          integration: "sql-polling-consumer"
          logMessage: "Routes startup"

  # Insert a test order into PostgreSQL
  - sql:
      dataSource: "dataSource"
      statements:
        - statement: >-
            INSERT INTO orders.orders (customer_id, item_sku, quantity, amount)
            VALUES ('CUST-00${order.id}', 'SKU-${order.id}', 1, ${order.amount})

  # Verify the route picks up the row and publishes to Kafka
  - receive:
      endpoint: >-
        kafka:eip.orders.placed?server=${kafka.broker}&consumerGroup=citrus-placed-group
      timeout: 60000
      message:
        body:
          data: |
            {
              "id": "@variable(order.dbId)@",
              "customer_id": "CUST-00${order.id}",
              "status": "PLACED",
              "amount": ${order.amount}.0,
              "item_sku": "SKU-${order.id}",
              "quantity": 1,
              "created_at": "@ignore@"
            }

  # Verify the route's onConsume updated the status to PROCESSING
  - sql:
      dataSource: "dataSource"
      statements:
        - statement: "SELECT status FROM orders.orders WHERE id = '${order.dbId}'"
      validate:
        - column: "status"
          value: "PROCESSING"
```

This test does several interesting things.

## Declaring dependencies and beans

The `# deps:` comment at the top declares a Maven dependency — the PostgreSQL JDBC driver. Camel JBang resolves this dependency automatically when running the test. No `pom.xml` needed.

The `configuration.beans` section declares a `PGSimpleDataSource` bean named `dataSource`. This bean is registered in the Citrus context and referenced by name in `sql` actions. The connection properties match the PostgreSQL service defined in the Docker Compose file.

## SQL insert and validation

The first `sql` action inserts a test order into the database. Variables like `${order.id}` are resolved at runtime, creating a unique row for each test run.

After the route polls the row and publishes it to Kafka, the `receive` action validates the Kafka message. Two special markers appear in the body:

-   **`@variable(order.dbId)@`** — extracts the `id` field value from the actual message and stores it in a variable named `order.dbId`. This captures the database-generated primary key so it can be used in subsequent assertions.
-   **`@ignore@`** — accepts any value for the `created_at` field. Timestamps are non-deterministic, so we skip their validation.

The final `sql` action queries the database to verify that the route’s `onConsume` callback updated the order status from `PLACED` to `PROCESSING`. The `validate` block compares the `status` column against the expected value.

This test covers the full pipeline: database → Camel route → Kafka topic → database update. All in YAML.

# Negative testing with expectTimeout

Proving that a message was _not_ routed somewhere works the same way in YAML as in Java. Here is a Message Filter test that verifies low-value orders are dropped:

```
  # --- Send a low-value order (amount=50) → should be filtered out ---
  - createVariables:
      variables:
        - name: id
          value: "citrus:randomNumber(4)"
        - name: amount
          value: "50.00"
        - name: country
          value: "US"
        - name: hazmat
          value: "false"
  - send:
      endpoint: >-
        kafka:eip.orders.placed?server=${kafka.broker}
      message:
        body:
          resource:
            file: "templates/order.json"
  - expectTimeout:
      endpoint: >-
        kafka:eip.orders.high-value?server=${kafka.broker}&consumerGroup=citrus-filter-reject-group
      wait: 5000
```

The `expectTimeout` action tries to consume from `eip.orders.high-value` for 5 seconds. If nothing arrives, the test passes — proving the filter correctly dropped the low-value order. If a message does arrive, the test fails.

This is the YAML equivalent of Java’s `expectTimeout().endpoint(...).timeout(5000)`. The keyword mapping is straightforward: `wait` in YAML corresponds to `timeout` in Java.

# When to use YAML tests

YAML DSL tests are a natural fit for:

-   **Camel CLI projects** — the route is YAML, the test is YAML, no build tool required.
-   **Quick prototyping** — validate a route idea in minutes without setting up a Maven project.
-   **Teams without Java expertise** — operations or DevOps teams maintaining integration routes.
-   **Simple send/receive/validate flows** — the declarative syntax handles the most common test patterns cleanly.

Java tests are the better choice when you need:

-   **Complex assertion logic** — custom predicates, programmatic validation, computed expected values.
-   **Shared test utilities** — interfaces like `EipTestSupport` with reusable helper methods.
-   **Camel context access** — ControlBus commands, access to MBean route statistics, Camel mock endpoints.

Both approaches use the same Citrus engine underneath. The YAML DSL is a frontend that maps to the same action classes as the Java API. You can start with YAML tests for a JBang prototype and migrate to Java tests when the project grows into a Quarkus or Spring Boot application — the testing patterns transfer directly.

# Designing tests visually with Kaoto

Writing YAML by hand works well for simple tests, but as test files grow — multiple scenarios, infrastructure setup, database interactions, nested validation — a graphical view can make the structure easier to understand and edit.

![Kaoto Logo](/img/assets/kaoto-citrus-integration/kaoto-logo.png)

[Kaoto](https://kaoto.io) is a visual designer for Apache Camel integrations. It renders YAML DSL definitions as interactive flow diagrams where you can add, configure, and reorder steps by clicking instead of typing. Since Kaoto has added the Citrus YAML DSL schemas to its catalog the visual designer is able to handle Citrus YAML test files, too. Kaoto is able to visualize and edit the declarative structure of a Citrus test with full support f all test actions, action containers, functions and validation matcher.

![Citrus in Kaoto](/img/assets/kaoto-citrus-integration/test-icons.png)

In Kaoto, a Citrus YAML test renders as a sequence of actions — `send`, `receive`, `http`, `sql`, `testcontainers` — each represented as a configurable node. You can:

-   **Add test actions** from a palette — drag a `send` or `receive` action into the flow and configure endpoint URIs, message bodies, and headers through form fields instead of editing raw YAML.
-   **Reorder actions** by moving action nodes up or down in the flow.
-   **Configure validation** — set expected HTTP status codes, JSON response bodies, SQL column assertions, and timeout values through the action’s property panel.
-   **See the full test structure at a glance** — the flow diagram shows the complete test lifecycle from infrastructure startup through message exchange to final assertions.

This is especially useful for teams that are new to Citrus or prefer visual tooling. The graphical editor produces the same `*.citrus.it.yaml` files shown throughout this post — you can switch between the visual editor and the YAML source at any time. There is no lock-in: the file on disk is always standard Citrus YAML DSL.

Kaoto runs as an [online editor in your browser](https://kaotoio.github.io/kaoto/#/) or as a [VS Code extension](https://marketplace.visualstudio.com/items?itemName=redhat.vscode-kaoto) — install it, open a `.citrus.it.yaml` file, and the visual editor loads automatically.

# Where to find the examples

The complete source code for all tests shown in this post is available in the [EIP with Camel](https://github.com/citrusframework/citrus-camel-eip-examples/tree/main) repository:

-   **Order validation example**: [order-validation-test.yaml](https://github.com/citrusframework/citrus-camel-eip-examples/blob/main/examples/41-citrus-testing/test/order-validation-test.yaml), [order-http-test.yaml](https://github.com/citrusframework/citrus-camel-eip-examples/blob/main/examples/41-citrus-testing/test/order-http-test.yaml), and the [route under test](https://github.com/citrusframework/citrus-camel-eip-examples/blob/main/examples/41-citrus-testing/order-validation-route.yaml).
-   **SQL Polling Consumer YAML test**: [Consumer Patterns example](https://github.com/citrusframework/citrus-camel-eip-examples/blob/main/examples/14-consumer-patterns/yaml-dsl/test/sql-polling-consumer.citrus.it.yaml) with PostgreSQL database interactions.
-   **Message Filter negative test**: [Routing Fundamentals example](https://github.com/citrusframework/citrus-camel-eip-examples/blob/main/examples/09-routing-fundamentals/yaml-dsl/test/message-filter.citrus.it.yaml) with `expectTimeout` in YAML.

Install the Camel test plugin with `camel plugin add test`, then run any test with `camel test run <file>`.

Give it a try, and let us know what you think!

---

## Kafka Testing Pitfalls in Camel Integration Tests

14 Sep 2026 — Christoph Deppisch

Kafka adds a unique set of challenges to integration testing. Offsets, consumer groups, header serialization, and shared topics introduce failure modes that do not exist with simpler transports like direct or SEDA endpoints.

This post covers Kafka-specific testing pitfalls collected from real-world [Apache Camel](https://camel.apache.org) integration projects, each with a concrete fix. For general Camel testing pitfalls — route testability, missing marshal steps, timer interference, and more — see the companion post [Camel Integration Testing Pitfalls](https://citrusframework.org/news/2026/09/14/camel-testing-pitfalls/index.md).

![Citrus](/img/assets/camel-testing-pitfalls/featured.png) _AI generated with Google Gemini_

# Pitfall: Kafka offset and racing conditions

Multi-hop flows are common in Camel: route1 consumes messages from topic A, processes the message and produces an outcome to topic B. The test sends to topic A and expects to receive the output from topic B. But there is a timing problem.

## The problem

When the test sends the initial message to topic A the consumer on topic B may not have established its offset yet. So the Camel route processing and the verifying test consumer enter a racing condition. Racing conditions are always bad in terms of unstable tests because the success or failure is dependent on the performance of the machine that runs the tests. By the time Camel produces the message on topic B and the message has already been committed at an offset the consumer may skip this message because `auto.offset.reset=latest` is the default for new consumer groups in Citrus.

The test passes sometimes and fails sometimes (with message timeout error), depending on how fast the Camel route processes the events and how fast the test consumers initialize.

```
@Test
public void shouldProcessOrderSuccessfully() {
    t.given(
        createVariables()
            .variable("id", 1001)
            .variable("amount", 100)
            .variable("status", "placed")
            .variable("priority", "STANDARD")
    );

    t.given(waitForCamelRouteStarted("order-processing", camelContext));

    t.when(
        send()
            .endpoint("kafka:eip.orders.placed")
            .message()
            .body(Resources.create("templates/order.json"))
            .header(KafkaMessageHeaders.MESSAGE_KEY, "org.citrusframework:citrus-website:pom:1.1.0")
    );

    t.then(
        receive()
            .endpoint("kafka:eip.orders.processed?consumerGroup=citrus-processed-group")
            .message()
            .body(Resources.create("templates/order.json"))
            .header(KafkaMessageHeaders.MESSAGE_KEY, "org.citrusframework:citrus-website:pom:1.1.0")
    );
}
```

## The fix

Basically we run into these timing problems because the test both produces the initial event and consumes the triggered output event for verification purpose. So the test is producer and consumer at the same time with the Camel route processing in the middle.

The fix to prevent timing issues is to use `fork(true)` when sending the 1st event to the Camel route.

```
@Test
public void shouldProcessOrderSuccessfully() {
    t.given(
        createVariables()
            .variable("id", 1001)
            .variable("amount", 100)
            .variable("status", "placed")
            .variable("priority", "STANDARD")
    );

    t.given(waitForCamelRouteStarted("order-processing", camelContext));

    t.when(
        send()
            .endpoint("kafka:eip.orders.placed")
            .message()
            .fork(true)
            .body(Resources.create("templates/order.json"))
            .header(KafkaMessageHeaders.MESSAGE_KEY, "org.citrusframework:citrus-website:pom:1.1.0")
    );

    t.then(
        receive()
            .endpoint("kafka:eip.orders.processed?consumerGroup=citrus-processed-group")
            .message()
            .body(Resources.create("templates/order.json"))
            .header(KafkaMessageHeaders.MESSAGE_KEY, "org.citrusframework:citrus-website:pom:1.1.0")
    );
}
```

The `fork(true)` on the send action forces Citrus to perform the Kafka send operation and the subsequent receive action concurrently. Citrus sends the message and immediately starts the `receive` action listening for the event on the output topic.

The fork enabled `send` avoids the situation where the test sends the message, waits for the Kafka acknowledgement, then starts listening, and potentially misses the processed message if the Camel route finishes before the Citrus consumer is ready. This can lead to flaky tests where the timing condition may succeed or fail in an unpredictable way.

You can find the complete code and test in the [05-reliability example](https://github.com/citrusframework/citrus-camel-eip-examples/tree/main/examples/05-reliability/quarkus).

# Pitfall: Cross-test interference on shared Kafka topics

Multiple tests often produce/consume event on the same Kafka topics. When one test sends data to `eip.orders.placed`, it might interfere with other tests also consuming from that topic.

Also, multiple tests may try to verify output messages on the same topic for different use cases. This is the situation where running a single test is successful but running the same test together with other tests in a test suite fails all of a sudden. The reason is that multiple tests running in the same test suite creates an interference where one test steals messages from another test.

## The problem

A test that sends an order with `amount=250` to `eip.orders.placed` and expects to receive it on `eip.orders.domestic` will work. But it also interferes with other tests that use the same topic. A later test for the Message Filter might pick up this message instead of its own test data, causing a false pass or an unexpected failure.

## The fix

Multiple strategies work together to fix this situation:

**Design test data to be inert for unrelated routes.** Be sure to use different test data for different tests. Always using the same test customer or the same order id may interfere with other tests. Citrus provides the concept of test variables where each test can use unique identifiers and data.

```
t.given(createVariables()
    .variable("id", "citrus:randomNumber(4)")
    .variable("amount", 75.00)   // below filter threshold
    .variable("country", "US")
    .variable("hazmat", false)
);
```

**Use unique consumer groups on every receive action.** Never reuse consumer group names across tests. This ensures that another test does not consume messages that were supposed for the current test because both tests have been using the very same consumer group.

```
// Test A
receive().endpoint("kafka:eip.orders.domestic?consumerGroup=citrus-domestic-group")

// Test B — different consumer group, even though same topic
receive().endpoint("kafka:eip.orders.domestic?consumerGroup=citrus-domestic-other-group")
```

_IMPORTANT_: Sometimes using the very same consumer group (within the same test) may be mandatory. For instance when a test verifies idempotent message processing by sending duplicates to a topic and consuming from the same topic multiple times to check that only one event has been produced.

**Use message keys or headers to correlate send and receive.** When inert data is not possible, use a `KafkaMessageFilter` to select only messages matching your test’s identifier:

```
t.then(
    receive()
        .selector(KafkaMessageFilter.kafkaMessageFilter()
                .eventLookbackWindow(Duration.ofSeconds(10))
                .kafkaMessageSelector(kafkaHeaderEquals("order-id", "org.citrusframework:citrus-website:pom:1.1.0"))
                .build())
        .endpoint("kafka:eip.orders.processed?consumerGroup=citrus-processed-group")
        .message()
        .body(Resources.create("templates/order.json"))
);
```

The `KafkaMessageFilter` scans messages within the `lookback` window and selects only those whose `order-id` header matches the test variable. Messages from other tests or routes are ignored.

**Review the Kafka auto offset setting** Each consumer on a Kafka topic uses the offset setting to define where in the message history to start consuming messages.

Kafka’s `auto.offset.reset=earliest` setting means the consumer reads from the beginning of the topic. If a prior test class wrote a message to that topic, the `receive()` assertion finds it — even though the current test did not produce any output.

Kafka’s `auto.offset.reset=latest` setting skips all messages that arrived prior to the consumer starting to listen. This may lead to racing conditions where the consumer misses an already commited message from the same test. The fork option on the send operation in Citrus may help to solve this racing condition.

# Pitfall: Different value types in Kafka headers

When Citrus sends messages through Kafka using `camel().send()` with `CamelEndpointBuilder`, Kafka serializes header values to byte arrays. The arbitrary `send()` action in Citrus uses String serializer for header values, by default.

This means based on the used header value serialization strategy Kafka headers may have different types.

On the Camel route consumer side, `exchange.getIn().getHeader("myHeader")` returns `byte[]`, not `String`. Calling `Long.parseLong(header.toString())` produces `NumberFormatException` because `byte[].toString()` returns something like `[B@3a1c9d4f`.

## The problem

A Camel route reads a timestamp value from a Kafka header and assumes a very specific value type for this header:

```
// Fails when header value is a byte array
Object value = exchange.getIn().getHeader("orderTimestamp");
long orderTimestamp = Long.parseLong(value.toString());
```

Depending on how the Kafka message was sent to the topic the message header value type might differ based on the header value serialization strategy. When the message was sent via `CamelEndpointBuilder` in a Citrus test, `orderTimestamp` is a `byte[]` array and `value.toString()` is not parseable.

## The fix

The fix can be done on the Citrus test or on the Camel route. The Citrus test should make sure to use the proper Kafka message header value serialization strategy that matches the Camel route logic. In this case this would be a String value serializer as the Camel route expects the header to of type String. You can configure the serializer/deserializer strategy for Kafka endpoints in Citrus and Camel via the endpoint configuration.

On the other hand the Camel route can use a more robust processing logic by handling both header value types with an `instanceof` check in the route:

```
.process(exchange -> {
    long orderTimestamp = 0;
    Object ts = exchange.getIn().getHeader("orderTimestamp");
    if (ts instanceof byte[]) {
        orderTimestamp = Long.parseLong(new String((byte[]) ts));
    } else if (ts != null) {
        orderTimestamp = Long.parseLong(ts.toString());
    }
    exchange.getIn().setHeader("messageAge",
        System.currentTimeMillis() - orderTimestamp);
})
```

On the test side, send numeric headers as strings to match what a Kafka producer would normally send:

```
t.when(
    camel()
        .send()
        .endpoint(CamelSupport.camel().endpoints()
                .kafka("eip.orders.accepted")
                .brokers("localhost:9092")::getRawUri)
        .message()
        .body(Resources.create("templates/order.json"))
        .header("orderTimestamp", String.valueOf(System.currentTimeMillis()))
);
```

The `String.valueOf()` ensures the header is a string before Kafka serializes it. The route-side `instanceof` check handles both raw strings (from production Kafka producers) and byte arrays (from test CamelEndpointBuilder sends).

# A Kafka testing checklist

Here are all Kafka pitfalls as a quick-reference checklist:

-   Use `fork(true)` on the initial `send()` in multi-hop Kafka flows to avoid racing conditions where the Camel route produces the output before the test consumer has established its offset.
-   Use unique consumer groups per receive action, unique test data via test variables, and `KafkaMessageFilter` selectors to prevent cross-test interference on shared Kafka topics.
-   Handle Kafka headers with consistent serialization strategies or support both `byte[]` and `String` value types in route processors with an `instanceof` check.
-   Review the `auto.offset.reset` setting for each test consumer — `earliest` risks picking up leftover messages, `latest` risks missing already committed messages.

None of these pitfalls are specific to [Citrus](https://citrusframework.org) — they apply to Kafka integration testing in general. But Citrus gives you the tools and capabilities to fix every one of them.

You can explore all the testing patterns and pitfall fixes in the [eip-with-camel repository](https://github.com/citrusframework/citrus-camel-eip-examples/tree/main).

Give it a try, and let us know what you think!

---

## Camel Integration Testing Pitfalls

14 Sep 2026 — Christoph Deppisch

Your integration tests keep failing for non-obvious reasons. Or even worse, the test suite reports success, but some of those green tests might be lying to you. The tests pass because the validations are too week, because timing coincidences mask real problems, or because poor testability of routes makes an assertion trivially true.

Integration tests are especially prone to false confidence or flakiness because there are more moving parts — Kafka topics, multiple routes, multiple consumers, shared infrastructure, asynchronous processing.

This post covers several testing pitfalls collected from real-world [Apache Camel](https://camel.apache.org) integration projects, each with a concrete fix. For Kafka-specific pitfalls — offset races, cross-test interference, and header serialization — see the companion post [Kafka Testing Pitfalls in Camel Integration Tests](https://citrusframework.org/news/2026/09/14/kafka-testing-pitfalls/index.md).

![Citrus](/img/assets/camel-testing-pitfalls/featured.png) _AI generated with Google Gemini_

# Pitfall: Poor testability of routes

An `otherwise()` branch that just calls `.log(...)` is invisible to Camel’s management API. It is extremely hard to verify that the otherwise branch has been executed in a test because inline log statements do not have their own route MBean.

## The bad pattern

```
from("kafka:eip.consumer.dispatch?brokers=")
    .routeId("message-dispatcher")
    .unmarshal().json()
    .choice()
        .when(this::isknownEventType)
            .toD("direct:handle-${body[event_type]}")
        .otherwise()
            .log("Unknown event_type '${body[event_type]}' — skipping")
    .end();
```

The route evaluates the event type of incoming messages to be known to the system. Unknown event types are handled by the `otherwise()` branch which logs and drops the message. An integration test that sends an unknown event type has a hard time to verify that the branch was taken. There is no output message to receive, and no named route whose exchange count can be checked.

## The fix

```
from("kafka:eip.consumer.dispatch?brokers=")
    .routeId("message-dispatcher")
    .unmarshal().json()
    .choice()
        .when(this::isknownEventType)
            .toD("direct:handle-${body[event_type]}")
        .otherwise()
            .to("direct:handle-order_unknown")
    .end();

from("direct:handle-order_unknown")
    .routeId("handle-order-unknown")
    .log("Unknown event_type '${body[event_type]}' — skipping");
```

The `otherwise()` branch now routes to a named `direct:handle-order_unknown` endpoint, backed by a separate route with its own `routeId`. A Citrus test can now verify the otherwise branch by accessing the route stats with an expected number of completed exchanges:

```
t.then(
    camel().route()
        .verifyRouteStats("handle-order-unknown")
        .completed(1)
        .failed(0)
);
```

This pattern applies to any inline processing that should be testable. The [14-consumer-patterns example](https://github.com/citrusframework/citrus-camel-eip-examples/tree/main/examples/14-consumer-patterns/quarkus) shows the Message Dispatcher route with named handlers for every event type — including the unknown handler.

# Pitfall: Too weak message validations gives false confidence

When receiving messages with Citrus the test should verify that the incoming message matches a given set of assertions. An empty `receive().message()` call with no expected body or header validation proves only that _some_ message arrived at the test endpoint. It could even be a leftover from a previous test run, a message from a demo data generator, or output from an unrelated route that happens to write to the same topic.

## The bad pattern

```
t.then(
    receive()
        .endpoint("kafka:eip.orders.processed?consumerGroup=citrus-group")
        .message()
);
```

This test will pass as long as any message exists on the topic. It says nothing about whether your route processed the specific order input your test has sent.

The same issue applies to message validation that are too weak or trivially true. For instance when all field values in a Json structure are ignored by `@ignore@` expression.

```
t.then(
    receive()
        .endpoint("kafka:eip.orders.processed?consumerGroup=citrus-group")
        .message()
        .body()
        .data("""
        {
          "order_id": "@ignore@",
          "customer_id": "@ignore@",
          "item_sku": "@ignore@",
          "quantity": 1,
          "amount": "@ignore@"
        }
        """)
);
```

## The fix

Always validate at least one field that ties the received message to your test input — a message key, an order ID, or the full template body. It helps when the test creates unique identifiers and test data at the very beginning of the test in the form of test variables.

```
t.given(
    createVariables()
        .variable("id", "citrus:randomNumber(4)")
        .variable("amount", 90.00)
        .variable("country", "US")
        .variable("hazmat", true)
);
```

```
t.then(
    receive()
        .endpoint("kafka:eip.orders.processed?consumerGroup=citrus-group")
        .message()
        .body(Resources.create("templates/order.json"))
        .header(KafkaMessageHeaders.MESSAGE_KEY, "org.citrusframework:citrus-website:pom:1.1.0")
);
```

The message template `order.json` should use the test variables to verify the field values for the current test data.

```
{
  "order_id": org.citrusframework:citrus-website:pom:1.1.0,
  "customer_id": "CUST-org.citrusframework:citrus-website:pom:1.1.0",
  "item_sku": "SKU-org.citrusframework:citrus-website:pom:1.1.0",
  "quantity": 1,
  "amount": ${amount}
}
```

Now the test verifies that the message body matches the expected template with the same variable values used in the send step, and that the Kafka message key matches the order ID. If the message came from somewhere else, the assertion fails.

When the full body content is unreliable verify message headers instead. Or better yet, identify reliable parts of the message body and perform message expression validations for that part for instance via JsonPath or XPath expressions that evaluate a very specific element in a Json or XML message body.

# Pitfall: Missing JSON marshalling step

This is the most common route-side bug that breaks Citrus tests. A route does `unmarshal().json()` to parse JSON into a Java `Map` object, processes the map, then sends it to let’s say a Kafka topic. On the output topic, the message body is `{order_id=1234, amount=99.95}` — Java’s `Map.toString()` format, not valid JSON. Citrus’s JSON validator fails with `Failed to parse JSON text`.

## The problem

```
from("kafka:eip.orders.placed?brokers=&groupId=filter-demo")
    .routeId("message-filter")
    .unmarshal().json()
    .filter(simple("${body[amount]} >= 100"))
        .log("High-value order ${body[order_id]}: $${body[amount]}")
        .to("kafka:eip.orders.high-value?brokers=")
    .end();
```

After `unmarshal().json()`, the body is a `Map<String, Object>`. The `to("kafka:...")` serializes it using `Map.toString()`, which produces `{order_id=1234, ...}` with equals signs instead of colons and no quotes around keys. This is not JSON.

_IMPORTANT:_ The missing marshal step problem is nasty because unit tests that mock the Kafka output topic may pass without noticing the issue. Only integration tests that perform the Kafka value serialization may reveal the issue when Citrus tries to parse the serialized Json body.

## The fix

```
from("kafka:eip.orders.placed?brokers=&groupId=filter-demo")
    .routeId("message-filter")
    .unmarshal().json()
    .filter(simple("${body[amount]} >= 100"))
        .log("High-value order ${body[order_id]}: $${body[amount]}")
        .marshal().json()
        .to("kafka:eip.orders.high-value?brokers=")
    .end();
```

The added `marshal().json()` converts the `Map` back to valid JSON before sending to Kafka. Two important details:

**The `log()` must come before `marshal()`.** Expressions like `${body[order_id]}` work on a `Map` — they access map entries by key. After `marshal().json()`, the body is a JSON string, and `${body[order_id]}` no longer resolves.

# Pitfall: Testing only the happy path

A `choice()` route with three branches, tested with one test method, gives 33% branch coverage. The other two branches might be completely broken — wrong topic names, missing marshal calls, incorrect conditions — and your test suite will not catch it.

## The bad pattern

A message filter route passes messages that match a condition and silently drops the rest. Here is a route that filters for high-value orders. Orders with `amount >= 100` pass through to `eip.orders.high-value`. Orders below that threshold are simply dropped.

```
@ApplicationScoped
public class MessageFilterRoute extends RouteBuilder {

    @Override
    public void configure() {
        from("kafka:eip.orders.placed?brokers=&groupId=filter-demo")
            .routeId("message-filter")
            .unmarshal().json()
            .filter(simple("${body[amount]} >= 100"))
                .log("High-value order ${body[order_id]}: $${body[amount]}")
                .marshal().json()
                .to("kafka:eip.orders.high-value?brokers=")
            .end();
    }
}
```

Testing only the happy path where high-value orders are sent to the Kafka topic is not enough!

## The fix

One test per distinct routing outcome. For the Message Filter specifically, you need both a pass test and a reject test. Even if it is significantly harder to verify that something has **not** happened such as low-value orders being dropped.

```
@Test
public void shouldPassHighValueOrder() {
    // amount=250 → arrives on eip.orders.high-value
    t.then(
        receive()
            .endpoint("kafka:eip.orders.high-value?consumerGroup=citrus-high-value-group")
            .message()
            .body(Resources.create("templates/order.json"))
    );
}

@Test
public void shouldFilterLowValueOrder() {
    // amount=50 → nothing on eip.orders.high-value
    t.then(
        expectTimeout()
            .endpoint("kafka:eip.orders.high-value?consumerGroup=citrus-filter-reject-group")
            .timeout(5000)
    );
}
```

The `expectTimeout()` assertion proves that no message arrived — which is the correct behavior for a filtered message.

The same principle applies to Content-Based routers, format indicators (test each content type), and any route with `choice()` or `when()` logic. The [09-routing-fundamentals example](https://github.com/citrusframework/citrus-camel-eip-examples/tree/main/examples/09-routing-fundamentals/quarkus) demonstrates this pattern with separate tests for each branch of the Content-Based Router and the Message Filter.

# Pitfall: Locale-dependent String formatting in JSON

Routes that build JSON strings via `String.format("%.2f", amount)` produce locale-sensitive output. On machines with a non-English locale (for example, German), the decimal separator changes from `.` to `,`. The value `29.99` becomes `29,99`, which is invalid JSON. Citrus body validation fails with `Failed to parse JSON text`.

## The problem

```
String enriched = String.format(
    "{\"order_id\": %d, \"amount\": %.2f, \"status\": \"%s\"}",
    orderId, amount.doubleValue(), status);
```

On a German-locale machine, this produces `{"order_id": 42, "amount": 29,99, "status": "placed"}` — the comma in `29,99` makes it unparseable JSON.

## The fix

```
String enriched = String.format(Locale.US,
    "{\"order_id\": %d, \"amount\": %.2f, \"status\": \"%s\"}",
    orderId, amount.doubleValue(), status);
```

Always pass `Locale.US` as the first argument to `String.format` wherever a floating-point format specifier (`%f`, `%.2f`) appears in a JSON-producing context.

This bug is particularly insidious because it is invisible on CI runners, which typically use `en_US.UTF-8`. Tests pass in CI but fail on developer machines with different locales. The symptom — `Failed to parse JSON text` — does not immediately suggest a locale issue, so developers often waste time looking at the wrong layer.

# Pitfall: Timer-driven routes breaking tests

Timer-based routes — demo data generators, scheduled business processes, periodic polling — fire at unpredictable moments during tests. They pollute exchange counts, compete for resources like distributed locks, and produce messages that tests do not expect.

## The problem

A `DemoDataGenerator` fires every 5 seconds and writes random orders to `eip.orders.placed`. During a test that sends its own order to the same topic and reads from the output, the generator’s messages appear as noise. Exchange counts for routes that process `eip.orders.placed` include both test messages and generator messages, making `verifyRouteStats()` test action unreliable.

## The fix

Add a configuration property that disables auto-start.

_For Quarkus:_

```
@ApplicationScoped
public class DemoDataGenerator extends RouteBuilder {

    @ConfigProperty(name = "eip.demo.data.generator.enabled", defaultValue = "true")
    boolean enabled;

    @Override
    public void configure() {
        from("timer:demo-orders?period=5000&delay=3000")
            .routeId("demo-data-generator")
            .autoStartup(enabled)
            // ... processing logic
            .to("kafka:eip.orders.placed?brokers=");
    }
}
```

_For Spring Boot:_

```
@Component
public class DemoDataGenerator extends RouteBuilder {

    @Value("${eip.demo.data.generator.enabled:true}")
    boolean enabled;

    @Override
    public void configure() {
        from("timer:demo-orders?period=5000&delay=3000")
            .routeId("demo-data-generator")
            .autoStartup(enabled)
            // ... processing logic
            .to("kafka:eip.orders.placed?brokers=");
    }
}
```

In both cases, the default value is `true` so the timer-based route is enabled by default. The automated test suite will disable the timer-based generator in the test-scoped `application.properties`:

```
eip.demo.data.generator.enabled=false
```

Use a specific property name per route — `eip.demo.data.generator.enabled`, `eip.distributed.lock.enabled` — not a generic `timers.enabled` flag. Different tests may need different timer routes active.

# Pitfall: Eager initialization tasks

A Spring Boot application with a `@Component` with `@PostConstruct` that connects to an external service (Redis, database, message broker) fires during Spring context creation. In tests, the Citrus `BeforeSuite` has not started the Docker Compose infrastructure yet. The `@PostConstruct` runs, the service is not available, and the test fails with a connection error before it even begins.

## The problem

```
@Component
public class RedisProductCatalog {

    @PostConstruct
    void init() {
        seedCatalog();   // connects to Redis — fails if Redis isn't running
    }

    public void seedCatalog() {
        hash.putAll("product:SKU-ABC-42", Map.of("name", "Wireless Headphones", ...));
        // ... more products
    }
}
```

In production, Redis is running when the application starts, so `@PostConstruct` works. In tests, the Spring Boot context loads first (creating all beans and running `@PostConstruct`), then test infrastructure is started for instance via Citrus `BeforeSuite` which starts Docker Compose. The initialization order is wrong.

## The fix

Make the eager initialization conditional with a toggle property:

```
@Component
public class RedisProductCatalog {

    @Value("${redis.catalog.seed:true}")
    boolean seedEnabled;

    @PostConstruct
    void init() {
        if (seedEnabled) seedCatalog();
    }

    public void seedCatalog() {
        hash.putAll("product:SKU-ABC-42", Map.of("name", "Wireless Headphones", ...));
        // ... more products
    }
}
```

The test `application.properties` disables automatic seeding:

```
redis.catalog.seed=false
```

The test class then calls `seedCatalog()` explicitly after the infrastructure is up:

```
@Autowired
RedisProductCatalog redisProductCatalog;

@Test
public void shouldEnrichOrderWithProductData() {
    redisProductCatalog.seedCatalog();   // call after infra is up
    t.given(waitForCamelRouteStarted("content-enricher", camelContext));
    // ... send and receive
}
```

This pattern applies whenever a `@Component` or `@Service` connects to infrastructure in `@PostConstruct`. The default property value stays `true` so production behavior is unchanged.

_NOTE:_ this issue is specific to Spring Boot. Quarkus runs `@PostConstruct` after Citrus `beforeSuite`, so the infrastructure is already available.

# Pitfall: REST routes via HTTP merges direct endpoints

When a REST DSL definition uses `.to("direct:route-status")` and a separate `from("direct:route-status")` exists in the same `RouteBuilder`, Camel merges them into a single REST route. The `direct:` consumer is not registered as a standalone endpoint.

## The problem

```
rest("/control")
    .get("/status/{routeId}")
        .to("direct:route-status");

from("direct:route-status")
    .routeId("control-bus-status")
    .toD("controlbus:route?routeId=${header.routeId}&action=status");
```

At runtime, the route log shows `control-bus-status (rest://get:/control:/status/{routeId})` — the `from("direct:route-status")` logic was inlined into the REST route. Sending to `direct:route-status` via `camel().send()` or `CamelEndpointBuilder` in a test fails with `DirectConsumerNotAvailableException`.

So it is not possible to access the direct endpoint from a Citrus test at all. Also accessing the route statistics for that direct route is not possible. We need to keep this in mind when designing the tests to verify if a REST operation has been processed as expected.

## The fix

Test REST-backed routes via HTTP instead of `direct:` endpoint injection:

```
t.when(
    http()
        .client("http://localhost:8081")
        .send()
        .get("/control/status/my-route")
);

t.then(
    http()
        .client("http://localhost:8081")
        .receive()
        .response(HttpStatus.OK)
        .message()
        .body("\"Started\"")
);
```

For Quarkus, the default test port is `8081`. For Spring Boot, configure the port with `webEnvironment = SpringBootTest.WebEnvironment.DEFINED_PORT`.

If you control the route design, the REST DSL plus `direct:` plus separate route pattern may be avoided entirely. Either use `rest().route()` inline, or accept that the `direct:` endpoint will not be independently addressable in tests. The REST DSL’s merging behavior is a Camel optimization, not a bug — but it does change the testing surface.

# Pitfall: Synchronous messaging deadlock

Multi-hop flows are common in Camel: route1 provides a REST endpoint and processes synchronous requests from clients. Each incoming request in route1 produces events on a Kafka topic. The test sends Http requests to route1 and expects to receive events from the topic for verification. At the very end the test verifies the Http response 200 OK. But there is a timing problem.

## The problem

An order enrichment route calls an intermediate service `inventory-service` to enrich the order with warehouse specific data such as warehouse ids and stock availability. The `inventory-service` gets called via Http REST endpoint and the enriched order response is then passed to further internal processing.

```
@ApplicationScoped
public class OrderEnrichmentRoute extends RouteBuilder {

    @Override
    public void configure() {
        rest("/api/orders")
                .post("/enrich")
                .consumes("application/json")
                .produces("application/json")
                .to("direct:order-enrichment");

        from("direct:order-enrichment")
            .routeId("order-enrichment")
            .to("https://inventory-service/checkStock")
            .marshal().json()
            .log("Enriched order: ${body}")
            .to("direct:enriched-output");

        from("direct:enriched-output")
            .routeId("enriched-output-handler")
            .log("Enriched order ready for downstream processing");
    }
}
```

The synchronous nature of Http causes issues here, because the test both triggers the initial Http request to the `/api/orders/enrich` REST endpoint and verifies the intermediate `inventory-service` call. Also, the test is in charge of simulating the `inventory-service` with a proper enriched order response.

So while the test is synchronously waiting for the enriched orders response it should handle the `inventory-service` calls. This is a deadlock situation that leads to message timeout errors.

## The fix

The fix is to fork the initial Http send operation in the test so the test is able to continue with the next steps that handle the `inventory-service` calls.

```
@Test
public void shouldEnrichOrder() {
    t.given(
        createVariables()
            .variable("id", "citrus:randomNumber(4)")
            .variable("amount", 100)
            .variable("status", "placed")
            .variable("priority", "STANDARD")
    );

    t.given(waitForCamelRouteStarted("enriched-output-handler", camelContext));

    t.given(
        http()
            .client("http://localhost:8081")
            .send()
            .post("/api/orders/enrich")
            .fork(true)
            .message()
            .body(Resources.create("templates/order.json"))
            .contentType("application/json")
    );

    t.when(
        http()
            .server("inventoryService")
            .receive("/checkStock")
            .post()
            .message()
            .body(Resources.create("templates/order.json"))
            .contentType("application/json")
    );

    t.then(
        http()
            .server("inventoryService")
            .send()
            .response(HttpStatus.OK)
            .message()
            .body(Resources.create("templates/enriched_order.json"))
            .contentType("application/json")
    );
}
```

The test now both sends the initial Http request at the same time receives the `inventory-service` Http request and provides the enriched orders response. With the enabled fork the test sequence is not blocked by the synchronous nature of Http and a deadlock in the test actions is avoided.

# A testing checklist

Here are all pitfalls as a quick-reference checklist:

-   Add `marshal().json()` before every `to("kafka:...")` that follows an `unmarshal()` — on every branch.
-   Extract all routing branches (including `otherwise()`) into named `direct:` routes so they show up in MBean statistics.
-   Make all timer-based routes toggleable via a configuration property with `.autoStartup(enabled)`.
-   Defer `@PostConstruct` initialization that connects to external services behind a conditional property — call it explicitly in tests after infrastructure is up.
-   Always pass `Locale.US` to `String.format` when producing JSON with floating-point values.
-   Test REST DSL routes via HTTP, not via `direct:` endpoint injection.
-   Validate at least one field that ties the received message to your test input — never use an empty `receive().message()` or ignore all fields with `@ignore@`.
-   Write one test per distinct routing outcome — including reject paths, filter drops, and `otherwise()` branches. Use `expectTimeout()` to verify that no message arrived when that is the expected behavior.
-   Fork synchronous HTTP requests with `fork(true)` when the test both triggers the request and simulates an intermediate service to avoid deadlock in the test actions.

For Kafka-specific checklist items — offset races, consumer group isolation, header serialization — see the [Kafka Testing Pitfalls](https://citrusframework.org/news/2026/09/14/kafka-testing-pitfalls/index.md) post.

None of these pitfalls are specific to [Citrus](https://citrusframework.org) — they apply to integration testing in general. But Citrus gives you the tools and capabilities to fix every one of them.

You can explore all the testing patterns and pitfall fixes in the [eip-with-camel repository](https://github.com/citrusframework/citrus-camel-eip-examples/tree/main).

Give it a try, and let us know what you think!

---

## Testing Reliability Patterns - Dead Letter Queues, Idempotent Receivers, and Circuit Breakers

11 Sep 2026 — Christoph Deppisch

Reliability patterns exist for when things go wrong. Messages get duplicated, services become unavailable, processing throws exceptions. [Apache Camel](https://camel.apache.org) provides Dead Letter Channels, Idempotent Receivers, and Circuit Breakers to handle these situations. But there is an uncomfortable truth: if you only test the happy path, you have no idea whether your error handling actually works.

Testing failure scenarios is harder than testing success. How do you send a message that triggers a Dead Letter Channel? How do you verify that a duplicate was silently dropped? How do you assert on a route that logs an error but produces no output message? These questions matter because reliability patterns are invisible until something breaks — and production is the worst place to discover they are misconfigured.

[Citrus](https://citrusframework.org) provides the tools to test all of these scenarios: `repeatOnError` for polling DLQ topics, `camel().route().verifyRouteStats()` for verifying routes with no output topic, deterministic test data for triggering specific failure conditions, and ordered test methods for building stateful test sequences like deduplication.

![Citrus](/img/assets/testing-reliability-patterns/featured.png) _AI generated with Google Gemini_

# Testing Dead Letter Channels

A Dead Letter Channel catches messages that fail processing after exhausting all retry attempts and routes them to a separate destination — typically a DLQ topic — instead of losing them. The Camel route configuration is straightforward:

```
errorHandler(deadLetterChannel("kafka:eip.orders.dlq?brokers=")
    .maximumRedeliveries(3)
    .redeliveryDelay(1000)
    .retryAttemptedLogLevel(LoggingLevel.WARN)
    .logExhausted(true)
    .useOriginalMessage());

from("kafka:eip.orders.placed?brokers=&groupId=reliability-demo")
    .routeId("dead-letter-channel-demo")
    .unmarshal().json()
    .log("Processing order ${body[order_id]}")
    .process(exchange -> {
        var body = exchange.getIn().getBody(java.util.Map.class);
        long orderId = ((Number) body.get("order_id")).longValue();
        if (orderId % 5 == 0) {
            throw new RuntimeException("Simulated failure for order " + orderId);
        }
    })
    .log("Order ${body[order_id]} processed successfully")
    .marshal().json()
    .to("kafka:eip.orders.processed?brokers=");
```

This route processes orders from `eip.orders.placed`. Orders whose `order_id` is divisible by 5 throw an exception simulating errors. After 3 retries, the Dead Letter Channel routes the original message to `eip.orders.dlq`. The `useOriginalMessage()` option is important — it sends the message as it was _before_ processing, not the partially-transformed version that failed.

Testing this pattern requires two tests: one that proves the happy path works, and one that deliberately triggers the failure path.

## Happy path: order processed successfully

The first test sends an order with `id=1001` — not divisible by 5, so processing succeeds:

```
@Test
public void shouldProcessOrderSuccessfully() {
    t.given(
        createVariables()
            .variable("id", 1001)
            .variable("amount", 100)
            .variable("status", "placed")
            .variable("priority", "STANDARD")
    );

    t.given(waitForCamelRouteStarted("dead-letter-channel-demo", camelContext));

    t.when(
        send()
            .endpoint("kafka:eip.orders.placed")
            .message()
            .fork(true)
            .body(Resources.create("templates/order.json"))
            .header(KafkaMessageHeaders.MESSAGE_KEY, "org.citrusframework:citrus-website:pom:1.1.0")
    );

    t.then(
        receive()
            .endpoint("kafka:eip.orders.processed?consumerGroup=citrus-processed-group")
            .message()
            .body(Resources.create("templates/order.json"))
            .header(KafkaMessageHeaders.MESSAGE_KEY, "org.citrusframework:citrus-website:pom:1.1.0")
    );
}
```

_IMPORTANT:_ Notice the `fork(true)` on the send action. This forces Citrus to perform the Kafka send and the subsequent receive concurrently — Citrus sends the message and immediately starts listening for the event on the output topic. Without `fork(true)` we run into timing conditions as the test both produces an event and consumes the triggered output event. The test would send the message wait for the Kafka acknowledgement, then start listening, and potentially miss the processed message if the Camel route finishes before the Citrus consumer is ready. This can lead to flaky tests where the timing condition may succeed or fail in an unpredictable way.

## Failure path: order routes to DLQ

The second test sends an order with `id=1000` — divisible by 5, triggering the exception:

```
@Test
public void shouldRouteFailedOrderToDLQ() {
    t.given(
        createVariables()
            .variable("id", 1000)
            .variable("amount", 200)
            .variable("status", "placed")
            .variable("priority", "EXPRESS")
    );

    t.given(waitForCamelRouteStarted("dead-letter-channel-demo", camelContext));

    t.when(
        send()
            .endpoint("kafka:eip.orders.placed")
            .fork(true)
            .message()
            .body(Resources.create("templates/order.json"))
            .header(KafkaMessageHeaders.MESSAGE_KEY, "org.citrusframework:citrus-website:pom:1.1.0")
    );

    t.then(
        repeatOnError()
            .times(10)
            .actions(
                receive()
                    .endpoint("kafka:eip.orders.dlq?consumerGroup=citrus-dlq-group")
                    .message()
                    .body(Resources.create("templates/order.json"))
                    .header(KafkaMessageHeaders.MESSAGE_KEY, "org.citrusframework:citrus-website:pom:1.1.0")
            )
    );
}
```

The `repeatOnError` wrapper is essential here. The Dead Letter Channel retries the message 3 times with a 1-second delay before giving up. That means the DLQ message will not appear for at least 3 seconds. The test polls the DLQ topic up to 10 times, sleeping 1 second between attempts, until it finds the expected message.

There is a subtle point about what lands on the DLQ. Because the route uses `useOriginalMessage()`, the DLQ receives the message exactly as it was sent — the original JSON with the same `order_id`, `amount`, and other fields. Any fields the route would have added during successful processing (enrichment data, computed values) are absent. When writing assertions against DLQ messages, only assert on what was in the original input.

You can find the complete Dead Letter Channel route and test in the [05-reliability example](https://github.com/citrusframework/citrus-camel-eip-examples/tree/main/examples/05-reliability/quarkus).

# Testing Idempotent Receivers

An Idempotent Receiver prevents duplicate messages from being processed more than once. The pattern uses a unique identifier — an event ID, transaction ID, or message key — and checks it against a deduplication store before processing. If the key has been seen before, the message is either dropped or routed to a separate handler.

Here is an Idempotent Receiver route that uses Redis for deduplication:

```
from("kafka:eip.orders.payments?brokers=&groupId=redis-idempotent")
    .routeId("idempotent-receiver")
    .unmarshal().json(Map.class)
    .process(this::deduplicateAndProcess)
    .choice()
        .when(header("CamelDuplicate").isEqualTo(true))
            .to("direct:handle-duplicate-payment")
        .otherwise()
            .log("Processing payment event ${body[event_id]} for order ${body[order_id]}")
            .marshal().json()
            .to("kafka:eip.orders.payment-confirmed?brokers=")
    .end();

from("direct:handle-duplicate-payment")
    .routeId("handle-duplicate-payment")
    .log("Duplicate payment event ${body[event_id]} -- skipping");
```

The `deduplicateAndProcess` method performs a Redis `SET NX` with a 24-hour TTL. If the key already exists (meaning this event was already processed), it sets the `CamelDuplicate` header to `true`. The route’s `choice()` then branches: unique events go to `payment-confirmed`, duplicates go to `handle-duplicate-payment`.

Here is the deduplication logic:

```
private void deduplicateAndProcess(Exchange exchange) {
    Map<String, Object> event = exchange.getIn().getBody(Map.class);
    String eventId = String.valueOf(event.get("event_id"));
    String dedupeKey = "idempotent:" + eventId;

    Response result = redis.set(List.of(dedupeKey, "1", "NX", "EX", "86400"))
        .await().indefinitely();

    boolean isDuplicate = (result == null);
    exchange.getIn().setHeader("CamelDuplicate", isDuplicate);
}
```

## Ordered tests for stateful deduplication

Testing deduplication requires something that most tests do not need: execution order. The first test must seed the deduplication key, and the second test must verify that the same key is recognized as a duplicate. JUnit 5’s `@TestMethodOrder` and `@Order` annotations make this explicit:

```
@Nested
class IdempotentReceiverTest {

    @Test
    public void shouldDropDuplicatePaymentEvent() {
        String paymentEvent = """
            {
              "event_id": "EVT-2001",
              "order_id": 2001,
              "amount": 149.99
            }
            """;

        t.given(waitForCamelRouteStarted("idempotent-receiver", camelContext));

        t.when(
            send()
                .endpoint("kafka:eip.orders.payments")
                .message()
                .body(paymentEvent)
                .header(KafkaMessageHeaders.MESSAGE_KEY, "PAY-2001")
        );

        t.then(
            receive()
                .endpoint("kafka:eip.orders.payment-confirmed?consumerGroup=citrus-payment-confirmed-group")
                .message()
                .body(paymentEvent)
        );

        t.when(
            send()
                .endpoint("kafka:eip.orders.payments")
                .message()
                .body(paymentEvent)
                .header(KafkaMessageHeaders.MESSAGE_KEY, "PAY-2001-DUP")
        );

        t.then(
            expectTimeout()
                .endpoint("kafka:eip.orders.payment-confirmed?consumerGroup=citrus-payment-confirmed-group")
                .timeout(5000)
        );

        t.then(
            camel().route()
                .verifyRouteStats("handle-duplicate-payment")
                .completed(1)
                .failed(0)
        );
    }
}
```

The first test step sends the payment event `EVT-2001` and verifies that it gets routed to the `payment-confirmed` topic. This seeds the key `idempotent:EVT-2001` in Redis. Then the test sends the exact same event again. This time, the Redis `SET NX` returns `null` (the key already exists), the route sets `CamelDuplicate=true`, and the message is routed to `handle-duplicate-payment` instead of `payment-confirmed`. The `expectTimeout()` action verifies that the event has **not** been sent to the `payment-confirmed` topic.

In addition to that the test verifies that the `handle-duplicate-payment` route has been called. But here is a challenge: the `handle-duplicate-payment` route only logs — it produces no output message on any topic. There is nothing to `receive()`. This is where `verifyRouteStats` comes in. It uses the Camel management route statistics to verify the number of completed and failed exchanges on that route.

_IMPORTANT:_ The `ManagedCamelContext` API that provides access to route statistics requires a management dependency. Without it, `getManagedRoute()` returns `null` and the assertion on the route statistics fails with “Failed to get managed route statistics.” For Quarkus, add:

```
<dependency>
    <groupId>org.apache.camel.quarkus</groupId>
    <artifactId>camel-quarkus-management</artifactId>
</dependency>
```

For Spring Boot, add:

```
<dependency>
    <groupId>org.apache.camel.springboot</groupId>
    <artifactId>camel-spring-boot-starter-management</artifactId>
</dependency>
```

You can find the complete Idempotent Receiver route and test in the [22-redis-integration example](https://github.com/citrusframework/citrus-camel-eip-examples/tree/main/examples/22-redis-integration/quarkus).

# Testing Circuit Breaker fallback paths

A Circuit Breaker wraps calls to an external service and provides a fallback when the service is unavailable. In Camel, you configure this with `circuitBreaker()` and `onFallback()`:

```
from("kafka:eip.orders.processed?brokers=&groupId=managed-adapter-demo")
    .routeId("managed-adapter-circuit-breaker")
    .unmarshal().json()
    .log("Managed Adapter: checking inventory for order ${body[order_id]}")
    .circuitBreaker()
        .to("direct:inventory-check")
    .onFallback()
        .log("Circuit OPEN: routing order ${body[order_id]} to DLQ for retry")
        .marshal().json()
        .to("kafka:eip.orders.dlq?brokers=")
    .end()
    .log("Managed Adapter: order ${body[order_id]} processed successfully");

from("direct:inventory-check")
    .routeId("managed-adapter-inventory-check")
    .process(exchange -> {
        var body = exchange.getIn().getBody(java.util.Map.class);
        Number orderId = (Number) body.get("order_id");
        long id = orderId != null ? orderId.longValue() : 0;

        if (id % 3 == 0) {
            throw new RuntimeException(
                "Inventory service unavailable for order " + id);
        }

        body.put("inventory_status", "IN_STOCK");
        body.put("warehouse_location", "WH-CENTRAL-02");
    })
    .log("Inventory check passed for order ${body[order_id]}")
    .marshal().json()
    .to("kafka:eip.orders.inventory-checked?brokers=");
```

This route consumes orders from `eip.orders.processed`, wraps the inventory check in a circuit breaker, and routes to the DLQ when the check fails. The simulated inventory service fails for every order whose `order_id` is divisible by 3.

## Testing the happy path

When the inventory check succeeds, the order arrives on the `inventory-checked` topic with enriched fields:

```
@Test
public void shouldProcessOrderAndCheckInventory() {
    t.given(
        createVariables()
            .variable("id", "1")
            .variable("amount", 200)
    );

    t.given(waitForCamelRouteStarted("managed-adapter-circuit-breaker", camelContext));

    t.when(
        send()
            .endpoint("kafka:eip.orders.processed")
            .message()
            .body(Resources.create("templates/order.json"))
            .header(KafkaMessageHeaders.MESSAGE_KEY, "ADAPTER-org.citrusframework:citrus-website:pom:1.1.0")
    );

    t.then(
        receive()
            .endpoint("kafka:eip.orders.inventory-checked?consumerGroup=citrus-inventory-checked-group")
            .message()
            .body("""
            {
              "order_id": org.citrusframework:citrus-website:pom:1.1.0,
              "customer_id": "CUST-001",
              "item_sku": "SKU-TEST-1",
              "quantity": 1,
              "amount": ${amount},
              "inventory_status": "IN_STOCK",
              "warehouse_location": "WH-CENTRAL-02"
            }
            """)
    );
}
```

Notice the deterministic `id` value: `"1"`, not `citrus:randomNumber(4)`. The route’s behavior depends on whether `order_id % 3 == 0`, so we need to control the exact value. Using `1` ensures the inventory check passes.

## Testing the fallback path

When the inventory check fails, the circuit breaker’s `onFallback()` routes the message to the DLQ:

```
@Test
public void shouldRouteToDeadLetterWhenCircuitBreaks() {
    t.given(
        createVariables()
            .variable("id", "3")
            .variable("amount", 300)
    );

    t.given(waitForCamelRouteStarted("managed-adapter-circuit-breaker", camelContext));

    t.when(
        send()
            .endpoint("kafka:eip.orders.processed")
            .message()
            .body(Resources.create("templates/order.json"))
            .header(KafkaMessageHeaders.MESSAGE_KEY, "ADAPTER-DLQ-org.citrusframework:citrus-website:pom:1.1.0")
    );

    t.then(
        receive()
            .endpoint("kafka:eip.orders.dlq?consumerGroup=citrus-dlq-group")
            .message()
            .body("""
            {
              "order_id": org.citrusframework:citrus-website:pom:1.1.0,
              "customer_id": "CUST-003",
              "item_sku": "SKU-TEST-3",
              "quantity": 1,
              "amount": ${amount}
            }
            """)
    );
}
```

Here `id=3` — divisible by 3, triggering the failure. The `onFallback()` block marshals the original body to JSON and sends it to the DLQ. The test verifies that the DLQ message contains the original order fields without the enrichment fields (`inventory_status`, `warehouse_location`) that would only be present on a successful path.

## A common misconception about onFallback

It is worth clarifying: `onFallback()` fires on _any_ exception thrown inside the `circuitBreaker()` block, not only when the circuit is in the “open” state. The first time the inventory check fails, the fallback executes immediately — the circuit does not need to have tripped from prior failures. This makes testing straightforward: you just need one message that triggers the exception. You do not need to send enough failing messages to trip the circuit first.

You can find the complete Circuit Breaker route and test in the [18-testing-management example](https://github.com/citrusframework/citrus-camel-eip-examples/tree/main/examples/18-testing-management/quarkus).

# Wrapping up

Testing reliability patterns means testing failure — deliberately, systematically, and reproducibly. The techniques we covered work together:

-   **Dead Letter Channels**: use deterministic IDs that trigger exceptions, `repeatOnError()` to poll the DLQ, and assert only on original message fields.
-   **Idempotent Receivers**: use ordered tests to seed and re-send the same event, and `camel().route().verifyRouteStats()` to verify the duplicate handler.
-   **Circuit Breakers**: use deterministic IDs that trigger fallback paths, and verify that the fallback output matches the pre-failure message.
-   **Route testability**: extract inline branches into named `direct:` routes so every code path is visible to MBean-based assertions by accessing the route statistics and the number of completed exchanges.

You can explore all the reliability pattern examples in the [eip-with-camel repository](https://github.com/citrusframework/citrus-camel-eip-examples/tree/main), specifically the [05-reliability](https://github.com/citrusframework/citrus-camel-eip-examples/tree/main/examples/05-reliability), [22-redis-integration](https://github.com/citrusframework/citrus-camel-eip-examples/tree/main/examples/22-redis-integration), and [18-testing-management](https://github.com/citrusframework/citrus-camel-eip-examples/tree/main/examples/18-testing-management) examples.

Give it a try, and let us know what you think!