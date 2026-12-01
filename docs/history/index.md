# Release history

## v5.2.1

2026-11-30

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | [#695](https://github.com/citrusframework/citrus/issues/695) | Configurable default date format for date functions | officialasishkumar |
|  | [#1252](https://github.com/citrusframework/citrus/issues/1252) | Add preferred authentications setting to SSH and SCP clients | officialasishkumar |
|  | [#1943](https://github.com/citrusframework/citrus/issues/1943) | Add Citrus Spring Boot test starter | asuruceanu |
|  | [#2004](https://github.com/citrusframework/citrus/issues/2004) | Generate modern JUnit Jupiter test classes | asuruceanu |
|  | [#2043](https://github.com/citrusframework/citrus/issues/2043) | Fail citrus init when target file already exists | christophd |
|  | [#2044](https://github.com/citrusframework/citrus/issues/2044) | Add –clear option to citrus run, stop auto-removing work directory | christophd |
|  | [#2045](https://github.com/citrusframework/citrus/issues/2045) | Add Docker action to YAML and XML tests | asuruceanu |
|  | [#2047](https://github.com/citrusframework/citrus/issues/2047) | Add XSLT-based migration tool for Spring bean XML tests to XML DSL | officialasishkumar |
|  | [#2048](https://github.com/citrusframework/citrus/issues/2048) | Add Kubernetes delete-pod and execute commands to YAML and XML tests | asuruceanu |
|  | [#2056](https://github.com/citrusframework/citrus/issues/2056) | Choose mail message data format per endpoint | asuruceanu |
|  | [#2058](https://github.com/citrusframework/citrus/issues/2058) | Add FTP, SFTP, RMI and Hamcrest support to YAML/XML DSL | asuruceanu |
|  | [#2074](https://github.com/citrusframework/citrus/issues/2074) | Support Playwright ref locators, within scoping and AI ARIA snapshots | asuruceanu |
|  | [#2077](https://github.com/citrusframework/citrus/issues/2077) | Support test variable resolution in endpoint initialization | christophd |
|  | [#2079](https://github.com/citrusframework/citrus/issues/2079) | Support Playwright screencast options, WebAuthn signCount and shadow DOM page-source | asuruceanu |
|  | \- | Add Zookeeper actions to YAML and XML tests | asuruceanu |
|  | [#2115](https://github.com/citrusframework/citrus/issues/2115) | Expose server port and URL as test variables for YAML DSL | christophd |
|  | [#2118](https://github.com/citrusframework/citrus/issues/2118) | Improve error messages for operators and unknown variables | christophd |
|  | [#2119](https://github.com/citrusframework/citrus/issues/2119) | Make YAML schema and catalogs findable for AI agents | christophd |
|  | [#2121](https://github.com/citrusframework/citrus/issues/2121) | Add Spring XML to XML DSL migration tool to MCP server | christophd |
|  | [#1978](https://github.com/citrusframework/citrus/issues/1978) | Restart Camel CLI commands only on transient failures | asuruceanu |
|  | [#1994](https://github.com/citrusframework/citrus/issues/1994) | Scope CAMEL\_INFRA\_SERVICE\_PATTERN to run blocks and allow hyphenated YAML keys | christophd |
|  | [#1997](https://github.com/citrusframework/citrus/issues/1997) | Wait for Vert.x consumer registration before polling | asuruceanu |
|  | [#1999](https://github.com/citrusframework/citrus/issues/1999) | Make TestFlowReporter safe for concurrent tests | asuruceanu |
|  | [#2011](https://github.com/citrusframework/citrus/issues/2011) | Make JBangSupport.trust thread-safe | asuruceanu |
|  | [#2014](https://github.com/citrusframework/citrus/issues/2014) | Honor MongoDB startup timeout | asuruceanu |
|  | [#2016](https://github.com/citrusframework/citrus/issues/2016) | Add name-based fallback to ClassLoaderHelper for cross-classloader scenarios | christophd |
|  | [#2024](https://github.com/citrusframework/citrus/issues/2024) | Run remaining parameterized test invocations after failure | asuruceanu |
|  | [#2029](https://github.com/citrusframework/citrus/issues/2029) | Keep XML test case description element | asuruceanu |
|  | [#2031](https://github.com/citrusframework/citrus/issues/2031) | Allow configuration section with beans in generated JSON schema | asuruceanu |
|  | [#2033](https://github.com/citrusframework/citrus/issues/2033) | Report correct test class and package for YAML and XML tests | asuruceanu |
|  | [#2035](https://github.com/citrusframework/citrus/issues/2035) | Initialize test beans before endpoints | asuruceanu |
|  | [#2037](https://github.com/citrusframework/citrus/issues/2037) | Run all test sources given to [@CitrusTestSource](https://github.com/CitrusTestSource) | asuruceanu |
|  | [#2039](https://github.com/citrusframework/citrus/issues/2039) | Fail on unbalanced parentheses in function calls | asuruceanu |
|  | [#2041](https://github.com/citrusframework/citrus/issues/2041) | Pass parameterized test arguments to file-based tests | asuruceanu |
|  | [#2050](https://github.com/citrusframework/citrus/issues/2050) | Keep first failure cause for multi test source runs | asuruceanu |
|  | [#2052](https://github.com/citrusframework/citrus/issues/2052) | Stop Kubernetes cluster type leaking into parallel tests | asuruceanu |
|  | [#2061](https://github.com/citrusframework/citrus/issues/2061) | Isolate tests that mutate global Playwright mask keywords | asuruceanu |
|  | [#2073](https://github.com/citrusframework/citrus/issues/2073) | Bind GraphQL IT servers to port 0 to avoid port conflicts | asuruceanu |
|  | [#2076](https://github.com/citrusframework/citrus/issues/2076) | Ensure waiting thread terminates before waitForCompletion returns | asuruceanu |
|  | [#2081](https://github.com/citrusframework/citrus/issues/2081) | Add opt-in binary payload conversion for plaintext validation | asuruceanu |
|  | [#2086](https://github.com/citrusframework/citrus/issues/2086) | Resolve package scan path from last path segment | asuruceanu |
|  | [#2087](https://github.com/citrusframework/citrus/issues/2087) | Inject ReferenceResolver into finally block action builders | christophd |
|  | [#2094](https://github.com/citrusframework/citrus/issues/2094) | Add validate/result support to delete-service XML/YAML DSL | asuruceanu |
|  | [#2095](https://github.com/citrusframework/citrus/issues/2095) | Preserve schema validation flag in XML DSL | asuruceanu |
|  | [#2096](https://github.com/citrusframework/citrus/issues/2096) | Isolate NegativeTests with server purge | asuruceanu |
|  | [#2100](https://github.com/citrusframework/citrus/issues/2100) | Validate unbalanced function calls missing closing parenthesis | asuruceanu |
|  | [#2108](https://github.com/citrusframework/citrus/issues/2108) | Reject multiple operations in a single http action | christophd |
|  | [#2111](https://github.com/citrusframework/citrus/issues/2111) | Add integration exit watcher test actions | christophd |
|  | [#2112](https://github.com/citrusframework/citrus/issues/2112) | Preserve original test failure when finally actions also fail | christophd |
|  | [#1873](https://github.com/citrusframework/citrus/issues/1873) | Migrate Citrus test suite from TestNG to JUnit Jupiter | asuruceanu |
|  | [#1983](https://github.com/citrusframework/citrus/issues/1983) | Reduce JAR artifact sizes by removing catalog duplication | asuruceanu |
|  | [#2022](https://github.com/citrusframework/citrus/issues/2022) | Align citrus-playwright with Playwright 1.65 semantics | asuruceanu |
|  | [#2102](https://github.com/citrusframework/citrus/issues/2102) | Use HostConfig for Docker container configuration | asuruceanu |
|  | [#2104](https://github.com/citrusframework/citrus/issues/2104) | Eliminate unchecked compiler warnings | asuruceanu |
|  | [#2106](https://github.com/citrusframework/citrus/issues/2106) | Replace deprecated Cucumber and Kafka APIs | asuruceanu |
|  | [#2123](https://github.com/citrusframework/citrus/issues/2123) | Migrate Spring bean XML integration tests to plain XML DSL | christophd |

## v5.2.0

2026-11-16

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | [#1574](https://github.com/citrusframework/citrus/issues/1574) | Port Citrus JBang CLI from Picocli to Aesh | asuruceanu |
|  | [#1936](https://github.com/citrusframework/citrus/issues/1936) | Add container listener for lifecycle callbacks of ActionContainers | tschlat |
|  | [#1938](https://github.com/citrusframework/citrus/issues/1938) | Report nested action execution of test action containers | tschlat |
|  | [#1889](https://github.com/citrusframework/citrus/issues/1889) | Support Cucumber suite hooks, DocString/DataTable steps and parallel scenarios | asuruceanu |
|  | [#1874](https://github.com/citrusframework/citrus/issues/1874) | Leverage Cucumber 8 glue selection, package-private glue and named hooks | asuruceanu |
|  | [#1882](https://github.com/citrusframework/citrus/issues/1882) | Add autoSetProperties option to Camel CLI run action | asuruceanu |
|  | [#1919](https://github.com/citrusframework/citrus/issues/1919) | Complete HTTP YAML/XML DSL parity | asuruceanu |
|  | [#1918](https://github.com/citrusframework/citrus/issues/1918) | Describe catalog metadata and reject unknown YAML actions | asuruceanu |
|  | [#896](https://github.com/citrusframework/citrus/issues/896) | Summarize binary bodies in HTTP logging interceptors | asuruceanu |
|  | [#1852](https://github.com/citrusframework/citrus/issues/1852) | Detect endpoint dependencies from createEndpoint test actions | christophd |
|  | [#1851](https://github.com/citrusframework/citrus/issues/1851) | Report final actions in dedicated finally section | asuruceanu |
|  | [#1888](https://github.com/citrusframework/citrus/issues/1888) | Simplify messaging endpoint definitions in YAML and XML DSL | christophd |
|  | [#1850](https://github.com/citrusframework/citrus/issues/1850) | Use colon delimiter for test action names in schema aggregate catalog | christophd |
|  | [#1825](https://github.com/citrusframework/citrus/issues/1825) | Resolve reporter output directory lazily from settings | asuruceanu |
|  | [#1970](https://github.com/citrusframework/citrus/issues/1970) | Camel verify action finds already-running integrations by name | christophd |
|  | [#1957](https://github.com/citrusframework/citrus/issues/1957) | Add –skip-plugins option to CamelRunIntegrationAction | christophd |
|  | [#1973](https://github.com/citrusframework/citrus/issues/1973) | Add test variable metadata to [@SchemaType](https://github.com/SchemaType) and generated schemas | christophd |
|  | [#1981](https://github.com/citrusframework/citrus/issues/1981) | Minify generated JSON schema files to reduce artifact size | christophd |
|  | [#1319](https://github.com/citrusframework/citrus/issues/1319) | Report skipped tests in JUnit XML report | officialasishkumar |
|  | \- | Accept Camel EndpointProducerBuilder in CamelExchangeActionBuilder | christophd |
|  | [#1849](https://github.com/citrusframework/citrus/issues/1849) | Use colon-separated action group hierarchy for infra action names | christophd |
|  | [#1174](https://github.com/citrusframework/citrus/issues/1174) | Resolve SQL script paths by prefix (classpath/file/URL) | asuruceanu |
|  | [#701](https://github.com/citrusframework/citrus/issues/701) | Execute all configured SQL script resources in declaration order | asuruceanu |
|  | [#1853](https://github.com/citrusframework/citrus/issues/1853) | Detect endpoints regardless of YAML section ordering | christophd |
|  | [#1878](https://github.com/citrusframework/citrus/issues/1878) | Make static lookup caches thread-safe on first use | asuruceanu |
|  | [#1884](https://github.com/citrusframework/citrus/issues/1884) | Resolve header validators outside the lookup lock to avoid deadlock | asuruceanu |
|  | [#1887](https://github.com/citrusframework/citrus/issues/1887) | Add auto-create-queue attribute to DirectEndpointType in XSD | asuruceanu |
|  | [#1913](https://github.com/citrusframework/citrus/issues/1913) | Add playwright dependency to schema generator | asuruceanu |
|  | [#1960](https://github.com/citrusframework/citrus/issues/1960) | Resolve actual bound HTTP server port for dynamic ports | asuruceanu |
|  | [#1974](https://github.com/citrusframework/citrus/issues/1974) | Fix dispatcher servlet configuring beans from parent context | asuruceanu |
|  | [#1976](https://github.com/citrusframework/citrus/issues/1976) | Make ZipMessage payload serialization deterministic | asuruceanu |
|  | [#1880](https://github.com/citrusframework/citrus/issues/1880) | Fix gRPC idle timeout and GraphQL test port issues | asuruceanu |
|  | [#1871](https://github.com/citrusframework/citrus/issues/1871) | Run Cucumber TestNG unit tests only once | asuruceanu |
|  | [#1858](https://github.com/citrusframework/citrus/issues/1858) | Migrate Cucumber runtime to JUnit Platform engine | asuruceanu |
|  | [#1860](https://github.com/citrusframework/citrus/issues/1860) | Migrate cucumber-steps modules to JUnit Platform engine | asuruceanu |
|  | [#1873](https://github.com/citrusframework/citrus/issues/1873) | Migrate tests from TestNG to JUnit Jupiter | asuruceanu |
|  | [#1864](https://github.com/citrusframework/citrus/issues/1864) | Migrate date functions from legacy Calendar to java.time | bbortt |
|  | \- | Update dependency versions | christophd |

## v5.1.0

2026-10-19

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | [#1797](https://github.com/citrusframework/citrus/issues/1797) | Add GraphQL client and server support (citrus-graphql) | asuruceanu |
|  | [#1782](https://github.com/citrusframework/citrus/issues/1782) | Add AssertJ validation module (citrus-validation-assertj) | asuruceanu |
|  | [#1737](https://github.com/citrusframework/citrus/issues/1737) | Upgrade Playwright to 1.63.0 and expose missing driver capabilities | asuruceanu |
|  | [#1745](https://github.com/citrusframework/citrus/issues/1745) | Add XML and YAML DSL elements for Playwright actions | asuruceanu |
|  | [#1751](https://github.com/citrusframework/citrus/issues/1751) | Send HTTP requests with the browser session | asuruceanu |
|  | [#1759](https://github.com/citrusframework/citrus/issues/1759) | Expose remaining Playwright driver options on their owning actions | asuruceanu |
|  | [#1775](https://github.com/citrusframework/citrus/issues/1775) | Add Playwright entry to citrus-endpoint-catalog | asuruceanu |
|  | [#1803](https://github.com/citrusframework/citrus/issues/1803) | Add Cucumber steps for Playwright (citrus-cucumber-playwright) | asuruceanu |
|  | [#1819](https://github.com/citrusframework/citrus/issues/1819) | Add Selenium interaction actions (double click, right click, drag and drop, press keys) | asuruceanu |
|  | [#1821](https://github.com/citrusframework/citrus/issues/1821) | Add Selenium verify and extract actions with variable-aware locators | asuruceanu |
|  | [#1830](https://github.com/citrusframework/citrus/issues/1830) | Add Selenium frame and cookie actions with JavaScript result variable | asuruceanu |
|  | [#1833](https://github.com/citrusframework/citrus/issues/1833) | Add Selenium browser options (headless, arguments, window size, timeouts) | asuruceanu |
|  | [#1752](https://github.com/citrusframework/citrus/issues/1752) | Make applied test behaviors named, nested and scopeable | asuruceanu |
|  | [#1757](https://github.com/citrusframework/citrus/issues/1757) | Typed results for tests with typed answers | asuruceanu |
|  | [#619](https://github.com/citrusframework/citrus/issues/619) | Add plain-Java SqlResultSetValidator for SQL queries | asuruceanu |
|  | [#1762](https://github.com/citrusframework/citrus/issues/1762) | Support java.util.List in variable path expressions | asuruceanu |
|  | [#1768](https://github.com/citrusframework/citrus/issues/1768) | Add allOf, anyOf, not combinator validation matchers | christophd |
|  | [#1767](https://github.com/citrusframework/citrus/issues/1767) | Add greaterThanOrEqualTo and lowerThanOrEqualTo validation matchers | asuruceanu |
|  | [#1784](https://github.com/citrusframework/citrus/issues/1784) | Name the path expression when a value matcher fails | asuruceanu |
|  | [#1765](https://github.com/citrusframework/citrus/issues/1765) | Add validate(BiConsumer) to CamelVerifyRouteStatsAction for custom route stats validation | christophd |
|  | [#1825](https://github.com/citrusframework/citrus/issues/1825) | Preserve flow report history across multiple test runs | asuruceanu |
|  | [#1714](https://github.com/citrusframework/citrus/issues/1714) | Fork a JVM for the Playwright browser install | asuruceanu |
|  | [#1812](https://github.com/citrusframework/citrus/issues/1812) | Fix Selenium action bugs (start-page NPE, find error handling, JS error collection, cache clearing) | asuruceanu |
|  | [#1791](https://github.com/citrusframework/citrus/issues/1791) | Fix XML test DSL schema compilation with strict XSD validators | asuruceanu |
|  | [#1761](https://github.com/citrusframework/citrus/issues/1761) | Remove JBang citrus-application.properties to avoid uber-jar collision | christophd |
|  | [#1771](https://github.com/citrusframework/citrus/issues/1771) | Replace static final fields with dynamic accessor methods in CitrusSettings | christophd |
|  | [#1785](https://github.com/citrusframework/citrus/issues/1785) | Expose strict mode on JsonMessageValidationContextBuilder interface | christophd |
|  | [#1798](https://github.com/citrusframework/citrus/issues/1798) | Mark send action done when message creation fails | asuruceanu |
|  | [#1811](https://github.com/citrusframework/citrus/issues/1811) | Upgrade javassist to 3.33.0-GA for Java 9+ compatibility | christophd |
|  | [#1816](https://github.com/citrusframework/citrus/issues/1816) | Isolate TestContext per dynamic test in JUnitCitrusTest | christophd |
|  | [#1720](https://github.com/citrusframework/citrus/issues/1720) | Stabilize CamelRouteIT with seda handoff | asuruceanu |
|  | [#1824](https://github.com/citrusframework/citrus/issues/1824) | Correct agent command option descriptions | asuruceanu |
|  | [#1826](https://github.com/citrusframework/citrus/issues/1826) | Omit default Content-Type on bodyless HTTP requests | asuruceanu |
|  | [#1835](https://github.com/citrusframework/citrus/issues/1835) | Resolve secured-connection reference by its own name | asuruceanu |
|  | [#1801](https://github.com/citrusframework/citrus/issues/1801) | Upgrade Selenium HtmlUnit browser to htmlunit3-driver | asuruceanu |
|  | \- | Align dependency versions with Apache Camel 4.23.0 | christophd |

## v5.0.2

2026-09-25

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | [#1731](https://github.com/citrusframework/citrus/issues/1731) | Add CamelResetRouteStatsAction to reset Camel route statistics in tests | christophd |
|  | \- | Add single route(String) method to CamelRouteActionBuilderBase | christophd |
|  | [#1721](https://github.com/citrusframework/citrus/issues/1721) | Properly resolve query array parameters from Citrus context | tschlat |
|  | [#1727](https://github.com/citrusframework/citrus/issues/1727) | Register custom serializers via module in agent JsonSupport | christophd |
|  | [#1711](https://github.com/citrusframework/citrus/issues/1711) | Revert duration type change in RemoteResult | christophd |
|  | [#1732](https://github.com/citrusframework/citrus/issues/1732) | Resolve camel-test-infra artifact from catalog by service prefix | christophd |
|  | [#1726](https://github.com/citrusframework/citrus/issues/1726) | Use actual receive timeout in JMS consumer timeout exception | christophd |
|  | [#1733](https://github.com/citrusframework/citrus/issues/1733) | Let inline system properties override properties file | christophd |
|  | [#1734](https://github.com/citrusframework/citrus/issues/1734) | Respect explicit message type in receive action validation | christophd |
|  | [#1725](https://github.com/citrusframework/citrus/issues/1725) | Support nested jar URLs in ResourcePathTypeResolver | christophd |
|  | [#1723](https://github.com/citrusframework/citrus/issues/1723) | Handle SQL result set validation for 0 rows | christophd |

## v5.0.1

2026-08-30

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | [#1666](https://github.com/citrusframework/citrus/issues/1666) | Add configuration property metadata for IDE auto-completion and documentation | christophd |
|  | [#1674](https://github.com/citrusframework/citrus/issues/1674) | Align Kafka bootstrap servers property name to “bootstrapServers” | christophd |
|  | [#1688](https://github.com/citrusframework/citrus/issues/1688) | Add ComposeContainerSupport annotation for Quarkus tests | christophd |
|  | [#1691](https://github.com/citrusframework/citrus/issues/1691) | Support dynamic consumer groups for dynamic Kafka endpoint URIs | christophd |
|  | [#1692](https://github.com/citrusframework/citrus/issues/1692) | Add tests and explicit retry support for ActionCondition in waitFor action | christophd |
|  | [#1693](https://github.com/citrusframework/citrus/issues/1693) | ActionCondition should support Completable test actions in waitFor | christophd |
|  | [#1695](https://github.com/citrusframework/citrus/issues/1695) | Add verify Camel route test action to check route existence and status | christophd |
|  | [#1697](https://github.com/citrusframework/citrus/issues/1697) | Add shutdown strategy options (timeout, immediate) to Camel context stop action | christophd |
|  | [#1705](https://github.com/citrusframework/citrus/issues/1705) | Add times(int) shortcut to iterate, repeat, and repeatOnError containers | christophd |
|  | [#1707](https://github.com/citrusframework/citrus/issues/1707) | Add KafkaMessageByKeySelector to filter ConsumerRecords by key | kalayciburak |
|  | [#1717](https://github.com/citrusframework/citrus/issues/1717) | Add Camel route statistics verification test action | christophd |
|  | [#618](https://github.com/citrusframework/citrus/issues/618) | Improve documentation concerning validation logic substitution in validation callbacks | AzazelSensei |
|  | [#1671](https://github.com/citrusframework/citrus/issues/1671) | Fix SendHttpMessageTestActionBuilderTest flaky test with UnfinishedStubbingException | christophd |
|  | [#1673](https://github.com/citrusframework/citrus/issues/1673) | Testcontainers registry mirror breaks image names and fails with compatibility check | christophd |
|  | [#1676](https://github.com/citrusframework/citrus/issues/1676) | Stale AWS clients in registry when LocalStack containers are recreated between tests | christophd |
|  | [#1657](https://github.com/citrusframework/citrus/issues/1657) | Fix build compatibility for Java 25 | christophd |
|  | [#1690](https://github.com/citrusframework/citrus/issues/1690) | Fix HttpEndpointConfiguration RestTemplate access thread-safety | kalayciburak |
|  | [#1654](https://github.com/citrusframework/citrus/issues/1654) | Subsequent Maven builds without clean fail due to stale compiled test resources | kalayciburak |
|  | [#1192](https://github.com/citrusframework/citrus/issues/1192) | Honour explicit correlationId header checks in HTTP transport | kalayciburak |
|  | [#1678](https://github.com/citrusframework/citrus/issues/1678) | Fix test candidate detection in provided packages for remote server with TestNG Engine | cquoss |
|  | [#1682](https://github.com/citrusframework/citrus/issues/1682) | JarFile Test Scanner should not inspect META-INF entries | cquoss |
|  | [#1686](https://github.com/citrusframework/citrus/issues/1686) | Add throws Exception clause to ThrowingHandler interface in citrus-agent | cquoss |
|  | [#1709](https://github.com/citrusframework/citrus/issues/1709) | Fix implements clause of inner parameter classes in code-gen-mojo-wrapper | cquoss |
|  | [#1711](https://github.com/citrusframework/citrus/issues/1711) | Fix type of duration field in remote-result of citrus-agent-maven-plugin | cquoss |
|  | \- | Support test variables when setting custom AWS Service client names | christophd |
|  | \- | Update Apache Camel version to 4.22.0 | christophd |
|  | \- | Bump log4j-api from 2.25.4 to 2.25.5 | dependabot |

## v5.0.0

2026-08-05

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | [#1054](https://github.com/citrusframework/citrus/issues/1054) | Resolve split packages to support Java module system (JPMS) | christophd |
|  | [#1505](https://github.com/citrusframework/citrus/issues/1505) | Citrus MCP server implementation | christophd |
|  | [#1550](https://github.com/citrusframework/citrus/issues/1550) | Publish the Citrus JBang MCP server as a Claude Code plugin | christophd |
|  | [#1634](https://github.com/citrusframework/citrus/issues/1634) | Add migration guide resource to the Citrus MCP server | christophd |
|  | [#1658](https://github.com/citrusframework/citrus/issues/1658) | Add migration prompt to Citrus MCP server | christophd |
|  | [#1659](https://github.com/citrusframework/citrus/issues/1659) | Add MCP server resource for Citrus settings catalog | christophd |
|  | [#1553](https://github.com/citrusframework/citrus/issues/1553) | Add Floci container support to citrus-testcontainers | christophd |
|  | [#1555](https://github.com/citrusframework/citrus/issues/1555) | Add Strimzi Kafka container implementation option | christophd |
|  | [#1559](https://github.com/citrusframework/citrus/issues/1559) | Add native Apache Kafka container implementation option | christophd |
|  | [#1551](https://github.com/citrusframework/citrus/issues/1551) | Add Localstack auth token option | christophd |
|  | [#1558](https://github.com/citrusframework/citrus/issues/1558) | Auto create Kafka topics on Testcontainers container start | christophd |
|  | \- | OpenAPI code generation with model builders | bbortt |
|  | [#1580](https://github.com/citrusframework/citrus/issues/1580) | Support beans configuration in YAML and XML DSL | christophd |
|  | [#1533](https://github.com/citrusframework/citrus/issues/1533) | Support message processors in YAML DSL | christophd |
|  | [#1519](https://github.com/citrusframework/citrus/issues/1519) | Add typed endpoints schema for XML DSL | christophd |
|  | [#1586](https://github.com/citrusframework/citrus/issues/1586) | Redesign logging concept for clearer test workflow output | christophd |
|  | [#1602](https://github.com/citrusframework/citrus/issues/1602) | Support Camel Launcher CLI jar as alternative to JBang | christophd |
|  | [#1588](https://github.com/citrusframework/citrus/issues/1588) | Add fixed port configuration support for Camel infra services | christophd |
|  | [#1593](https://github.com/citrusframework/citrus/issues/1593) | Add schema examples and autocompletion for Camel infra service names | christophd |
|  | [#1594](https://github.com/citrusframework/citrus/issues/1594) | Add auto dependency resolving for Camel infra services in JBang | christophd |
|  | [#1639](https://github.com/citrusframework/citrus/issues/1639) | Simplify Java DSL access to message payload builders | christophd |
|  | [#1643](https://github.com/citrusframework/citrus/issues/1643) | Add Camel unmarshal data format support in YAML DSL message processing | christophd |
|  | [#1645](https://github.com/citrusframework/citrus/issues/1645) | Add JSON and XML marshalling/unmarshalling message processor implementations | christophd |
|  | [#1647](https://github.com/citrusframework/citrus/issues/1647) | Add formatting message processors (JSON, XML, SOAP) to the message processor API | christophd |
|  | [#1652](https://github.com/citrusframework/citrus/issues/1652) | Support Java ServiceLoader SPI as fallback for ResourcePathTypeResolver | christophd |
|  | [#1655](https://github.com/citrusframework/citrus/issues/1655) | Support property placeholders in JBang Maven GAV dependency coordinates | christophd |
|  | [#1527](https://github.com/citrusframework/citrus/issues/1527) | Add test variables support in annotation config | christophd |
|  | [#1525](https://github.com/citrusframework/citrus/issues/1525) | Set Quarkus dev services properties as test variables | christophd |
|  | [#1582](https://github.com/citrusframework/citrus/issues/1582) | Add log output when receive actions start waiting for messages | w3lld1 |
|  | [#1567](https://github.com/citrusframework/citrus/issues/1567) | Add Maven build skipTests option | christophd |
|  | [#1583](https://github.com/citrusframework/citrus/issues/1583) | Support JBang command arguments via system property or envVars | christophd |
|  | [#1549](https://github.com/citrusframework/citrus/issues/1549) | Reinstall Camel plugin when version or GAV args change | christophd |
|  | [#1633](https://github.com/citrusframework/citrus/issues/1633) | Add expected status condition option to Knative broker verify action | christophd |
|  | [#1578](https://github.com/citrusframework/citrus/issues/1578) | Allow function and validation matcher bean injection | christophd |
|  | [#1529](https://github.com/citrusframework/citrus/issues/1529) | Include most likely message validator hints | bbortt |
|  | [#1520](https://github.com/citrusframework/citrus/issues/1520) | Support authorization/SASL when starting Redpanda Testcontainers | christophd |
|  | [#1524](https://github.com/citrusframework/citrus/issues/1524) | Filter Citrus internal message headers for Camel Exchanges | christophd |
|  | [#1576](https://github.com/citrusframework/citrus/issues/1576) | Improve Camel Exchange message converter | christophd |
|  | [#1667](https://github.com/citrusframework/citrus/issues/1667) | Propagate bean references from Citrus to Camel with dynamic endpoints | christophd |
|  | [#1669](https://github.com/citrusframework/citrus/issues/1669) | YamlCodeAnalyzer fails to detect Camel endpoints using YAML multiline scalar indicators | christophd |
|  | [#1523](https://github.com/citrusframework/citrus/issues/1523) | Improve handling of binary file resource message payloads | christophd |
|  | [#1562](https://github.com/citrusframework/citrus/issues/1562) | Fix handling of Citrus file resources in CamelMessageConverter | christophd |
|  | [#1570](https://github.com/citrusframework/citrus/issues/1570) | Fix NPE in TestActionResult for null payloads | christophd |
|  | [#1590](https://github.com/citrusframework/citrus/issues/1590) | Handle unconvertible message payloads in TestActionResult Json report | christophd |
|  | [#1591](https://github.com/citrusframework/citrus/issues/1591) | Fix ConcurrentModificationException in HttpEndpointConfiguration | christophd |
|  | \- | Fix ConcurrentModificationException in Quarkus test resource | christophd |
|  | [#1575](https://github.com/citrusframework/citrus/issues/1575) | Fix flaky SendSoapMessageTestActionBuilderTest with UnfinishedStubbingException | christophd |
|  | [#1581](https://github.com/citrusframework/citrus/issues/1581) | Fix misleading log output when Camel waitForRunningState is false | christophd |
|  | [#809](https://github.com/citrusframework/citrus/issues/809) | URL-encode commas in query param values to support complex query strings | christophd |
|  | [#1572](https://github.com/citrusframework/citrus/issues/1572) | Improve JBang init and run commands | christophd |
|  | [#1656](https://github.com/citrusframework/citrus/issues/1656) | Filter .java extension from JBang dynamic module resolution | christophd |
|  | [#1622](https://github.com/citrusframework/citrus/issues/1622) | DefaultTestActionBuilder produces unnamed TestAction instances | bbortt |
|  | [#1609](https://github.com/citrusframework/citrus/issues/1609) | Improve Citrus Test DSL JSON Schema quality and correctness | christophd |
|  | [#1592](https://github.com/citrusframework/citrus/issues/1592) | Fix compiler warnings across all modules | christophd |
|  | [#1636](https://github.com/citrusframework/citrus/issues/1636) | Add documentation for using Citrus with Kaoto visual designer | christophd |
|  | [#1447](https://github.com/citrusframework/citrus/issues/1447) | Update to Jackson 3.2.1 | christophd |
|  | [#1447](https://github.com/citrusframework/citrus/issues/1447) | Update to JUnit 6.1.2 | christophd |
|  | [#1447](https://github.com/citrusframework/citrus/issues/1447) | Update to Spring 7.0.8 and Spring Boot 4.1.0 | christophd |
|  | [#1447](https://github.com/citrusframework/citrus/issues/1447) | Update to Spring WS 5.0.2 and Spring Integration 7.1.0 | christophd |
|  | [#1447](https://github.com/citrusframework/citrus/issues/1447) | Update to Apache Camel 4.21.0 | christophd |
|  | [#1447](https://github.com/citrusframework/citrus/issues/1447) | Update to Jetty 12.1.11 and Kafka 4.3.1 | christophd |
|  | \- | Update to Java 21 and Java 25 as LTS versions | christophd |
|  | \- | Replace org.apache.activemq with org.apache.artemis | bbortt |
|  | [#1601](https://github.com/citrusframework/citrus/issues/1601) | Rename Camel JBang references to Camel CLI | christophd |
|  | [#1528](https://github.com/citrusframework/citrus/issues/1528) | Move Test API Generator modules to citrus-tools | christophd |
|  | [#1632](https://github.com/citrusframework/citrus/issues/1632) | Reduce Maven Central publishing file count by limiting checksum algorithms | christophd |
|  | \- | Convert value classes to records | bbortt |
|  | \- | Code modernization (lambdas, try-with-resources, enhanced switch) | bbortt |
|  | \- | Update dependency versions | christophd |

## v4.10.3

2026-07-29

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | [#1582](https://github.com/citrusframework/citrus/issues/1582) | Add log output when receive actions start waiting for messages | w3lld1 |
|  | [#1636](https://github.com/citrusframework/citrus/issues/1636) | Add documentation for using Citrus with Kaoto visual designer | christophd |
|  | [#1609](https://github.com/citrusframework/citrus/issues/1609) | Improve Citrus Test DSL JSON Schema quality and correctness | christophd |
|  | [#1622](https://github.com/citrusframework/citrus/issues/1622) | DefaultTestActionBuilder produces unnamed TestAction instances | bbortt |
|  | [#1632](https://github.com/citrusframework/citrus/issues/1632) | Reduce Maven Central publishing file count by limiting checksum algorithms | christophd |
|  | \- | Improve Citrus MCP server AI tools installation section | christophd |

## v4.10.2

2026-07-15

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | [#1525](https://github.com/citrusframework/citrus/issues/1525) | Set Quarkus dev services properties as test variables | christophd |
|  | [#1524](https://github.com/citrusframework/citrus/issues/1524) | Filter Citrus internal message headers for Camel Exchange | christophd |
|  | [#1567](https://github.com/citrusframework/citrus/issues/1567) | Add Maven build skipTests option | christophd |
|  | [#1572](https://github.com/citrusframework/citrus/issues/1572) | Improve JBang init and run commands | christophd |
|  | [#1578](https://github.com/citrusframework/citrus/issues/1578) | Allow function and validation matcher bean injection | christophd |
|  | [#1576](https://github.com/citrusframework/citrus/issues/1576) | Allow Camel Exchange as message payload | christophd |
|  | [#1583](https://github.com/citrusframework/citrus/issues/1583) | Support JBang command arguments via system property or envVars | christophd |
|  | [#1588](https://github.com/citrusframework/citrus/issues/1588) | Add fixed port and port configuration support for Camel infra services | christophd |
|  | [#1593](https://github.com/citrusframework/citrus/issues/1593) | Add schema examples and autocompletion for Camel infra service names | christophd |
|  | [#1594](https://github.com/citrusframework/citrus/issues/1594) | Add auto dependency resolving for Camel infra services in JBang | christophd |
|  | [#1549](https://github.com/citrusframework/citrus/issues/1549) | Reinstall Camel plugin when version or GAV args change | christophd |
|  | \- | Support Endpoint URI builder when sending and receiving | christophd |
|  | \- | Add Xml code analyzer implementation | christophd |
|  | \- | Add Groovy code analyzer implementation | christophd |
|  | [#1529](https://github.com/citrusframework/citrus/issues/1529) | Include most likely message validator hints | bbortt |
|  | [#1536](https://github.com/citrusframework/citrus/issues/1536) | Fix DefaultMessageValidationContext processing for OpenAPI operations with no response body | bbortt |
|  | [#1523](https://github.com/citrusframework/citrus/issues/1523) | Improve handling of binary file resource message payloads | christophd |
|  | [#1562](https://github.com/citrusframework/citrus/issues/1562) | Fix handling of Citrus file resources in CamelMessageConverter | christophd |
|  | [#1544](https://github.com/citrusframework/citrus/issues/1544) | Fix Read files documentation code example | christophd |
|  | [#1565](https://github.com/citrusframework/citrus/issues/1565) | Fix validate() Java DSL occurrences in documentation | christophd |
|  | [#1570](https://github.com/citrusframework/citrus/issues/1570) | Fix NPE in TestActionResult for null payloads | christophd |
|  | [#1590](https://github.com/citrusframework/citrus/issues/1590) | Handle unconvertible message payloads in TestActionResult Json report | christophd |
|  | [#1591](https://github.com/citrusframework/citrus/issues/1591) | Fix ConcurrentModificationException in HttpEndpointConfiguration | christophd |
|  | [#1575](https://github.com/citrusframework/citrus/issues/1575) | Fix flaky SendSoapMessageTestActionBuilderTest with UnfinishedStubbingException | christophd |
|  | [#1581](https://github.com/citrusframework/citrus/issues/1581) | Fix misleading log output when Camel waitForRunningState is false | christophd |
|  | \- | Fix ConcurrentModificationException in Quarkus test resource | christophd |
|  | \- | Fix typo in HttpServer servletHandler setter | christophd |
|  | \- | Fix JBang run command multi-value arguments | christophd |
|  | \- | Fix Maven dependency resolving mechanism in Citrus JBang | christophd |
|  | \- | Complete documentation for environment variable and system property settings | christophd |
|  | \- | Bump Apache Camel version to 4.18.3 | christophd |
|  | \- | Bump io.vertx:vertx-core from 4.5.26 to 4.5.27 | dependabot |
|  | \- | Bump io.netty:netty-handler from 4.2.13.Final to 4.2.15.Final | dependabot |

## v4.10.1

2026-05-04

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | \- | Fix Http 204 no content responses in Http server | christophd |
|  | \- | Update dependency versions | christophd |
|  | \- | YAML code analyzer missing endpoints with quotes | christophd |
|  | \- | Replace statements with enhanced switch | bbortt |
|  | \- | Remove duplicate throws declarations | bbortt |
|  | \- | Remove unnecessary interface method modifier | bbortt |
|  | \- | Remove unnecessary semicolon | bbortt |
|  | \- | Use charset constant | bbortt |
|  | \- | Replace > 0 calls with isEmpty() | bbortt |
|  | \- | Replace calls for System.lineSeparator() | bbortt |
|  | \- | Replace string concatenations and formatted strings with log patterns | bbortt |
|  | \- | Replace functions, methods and expressions with lambdas | bbortt |
|  | \- | Replace try-finally statement with try-with-resources | bbortt |
|  | \- | Add AGENTS.md and CLAUDE.md | christophd |
|  | [#523](https://github.com/citrusframework/citrus/issues/523) | Handle missing 200 and default response in swagger test generator | phos-web |
|  | \- | Synchronize on the list of executed actions in test containers | christophd |

## v4.10.0

2026-03-20

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | [#1480](https://github.com/citrusframework/citrus/issues/1480) | Use more precise file pattern for yaml test case files | christophd |
|  | \- | Update dependency versions | christophd |
|  | \- | Add Camel cmd send infra option | christophd |
|  | \- | Add agent run JBang command to run tests on an agent server | christophd |
|  | \- | Reduce dependencies in citrus-agent and citrus-jbang | christophd |
|  | \- | Fix Groovy script YAML DSL schema | christophd |
|  | [#1491](https://github.com/citrusframework/citrus/issues/1491) | Add module information to endpoint builders | christophd |
|  | [#1491](https://github.com/citrusframework/citrus/issues/1491) | Add inspect command in Citrus JBang | christophd |
|  | \- | Update citrus-agent UBI9 image to 1.24 | christophd |
|  | [#1489](https://github.com/citrusframework/citrus/issues/1489) | Auto resolve additional dependencies in Citrus JBang | christophd |
|  | \- | Citrus JBang settings configurable via EnvVar | christophd |
|  | \- | Read and set Citrus application properties in JBang run command | christophd |
|  | \- | Expose the default Citrus application properties file | christophd |
|  | \- | Improve Citrus JBang run command | christophd |
|  | [#1484](https://github.com/citrusframework/citrus/issues/1484) | Fix YAML schema being too restrictive in additionalProperties | christophd |
|  | [#1402](https://github.com/citrusframework/citrus/issues/1402) | Fix Camel JBang integration status verification | christophd |
|  | \- | Migrate from Log4j2 XML config to properties config | christophd |

## v4.9.4

2026-03-04

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | [#1402](https://github.com/citrusframework/citrus/issues/1402) | Fix Camel JBang integration status verification | christophd |
|  | [#1484](https://github.com/citrusframework/citrus/issues/1484) | Fix YAML schema being too restrictive in additionalProperties | christophd |

## v4.9.3

2026-02-26

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | [#1476](https://github.com/citrusframework/citrus/issues/1476) | Support Cygwin Windows environments when using Citrus JBang | christophd |
|  | [#1474](https://github.com/citrusframework/citrus/issues/1474) | Close InputStream in FileUtils to prevent file handle leaks | tschlat |
|  | \- | Fix SOAP assert fault YAML DSL | christophd |
|  | \- | Provide stricter json schema for test case | apupier |
|  | \- | Add Citrus version information to the generated schema aggregates | christophd |

## v4.9.2

2026-02-06

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | \- | Allow to set custom Camel JBang version in YAML and XML DSL | christophd |
|  | [#1471](https://github.com/citrusframework/citrus/issues/1471) | Support json output in Camel cmd receive | christophd |
|  | [#1470](https://github.com/citrusframework/citrus/issues/1470) | Add message store endpoint | christophd |
|  | \- | Avoid dependency to citrus-schema-generator | christophd |
|  | [#1459](https://github.com/citrusframework/citrus/issues/1459) | Add IriResourceLoader and load schema from SchemaLocation | tschlat |
|  | [#1459](https://github.com/citrusframework/citrus/issues/1459) | Load schema from all resource types | tschlat |
|  | [#1463](https://github.com/citrusframework/citrus/issues/1463) | Improve Camel JBang command Json output processing | christophd |
|  | \- | Add missing catalog index entries for endpoints, functions, validation matcher | christophd |
|  | \- | Add catalog definition entry for latest version | christophd |

## v4.9.1

2026-01-13

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | [#667](https://github.com/citrusframework/citrus/issues/667) | Add SshMessage helper for citrus-ssh | phos-web |
|  | \- | Add catalog-schema module to citrus BOM | christophd |
|  | \- | Include generated schemas in catalog-schema artifact | christophd |
|  | [#1456](https://github.com/citrusframework/citrus/issues/1456) | Only set testJar when parameter is not null | christophd |
|  | [#1452](https://github.com/citrusframework/citrus/issues/1452) | Improve Camel integration running status verification | christophd |
|  | [#1452](https://github.com/citrusframework/citrus/issues/1452) | Robust way of receiving PID from camel-jbang (using json) | JiriOndrusek |

## v4.9.0

2025-12-15

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | [#1439](https://github.com/citrusframework/citrus/issues/1439) | Set Camel version from test variable | christophd |
|  | \- | Fix initial Camel JBang auto remove setting for XML and YAML DSL | christophd |
|  | \- | Add validation matcher support in text message validation | christophd |
|  | \- | Add Kubernetes connect/disconnect test actions | christophd |
|  | [#506](https://github.com/citrusframework/citrus/issues/506) | Concat a single quote | phos-web |
|  | \- | Fix default Citrus agent Docker image registry | christophd |
|  | \- | Fix multi-platform Citrus agent Docker image | christophd |
|  | [#1444](https://github.com/citrusframework/citrus/issues/1444) | Add jsonPatch function | christophd |
|  | [#1449](https://github.com/citrusframework/citrus/issues/1449) | Implement test flow reporter | christophd |
|  | [#1419](https://github.com/citrusframework/citrus/issues/1419) | Combined validation mode | bbortt |
|  | \- | Add support for Camel JBang receive command | christophd |
|  | [#1395](https://github.com/citrusframework/citrus/issues/1395) | Generate YAML DSl schema | christophd |
|  | [#1081](https://github.com/citrusframework/citrus/issues/1081) | Select timezone for current date | phos-web |
|  | \- | Add JBang test engine | christophd |
|  | \- | Register test endpoint definitions as beans in registry | christophd |

## v4.8.2

2025-10-25

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | \- | Improve syntax highlighter in Citrus documentation | christophd |
|  | \- | Improve Citrus documentation | christophd |
|  | \- | Improve Citrus agent service | christophd |
|  | \- | Improve Kafka Testcontainers support | christophd |
|  | \- | Align XML and YAML DSL model classes as much as possible | christophd |
|  | \- | Close Selenium browser during shutdown phase | christophd |
|  | \- | Auto detect Selenium browser from beans registry | christophd |
|  | \- | Auto bind created endpoints to bean registry | christophd |
|  | \- | Fixed camel-jbang integration for Fedora systems | JiriOndrusek |
|  | \- | Bump Camel to 4.15.0 | JiriOndrusek |
|  | \- | Adds CamelCustomIntegrationAction | JiriOndrusek |
|  | \- | Memory leak in openapi specification repository | bbortt |

## v4.8.1

2025-09-26

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | \- | Fill required path and cookie params in OpenAPI with random values | tschlat |
|  | \- | Fix optional Selenium web element property in XML DSL | christophd |
|  | \- | Improve Citrus documentation | christophd |
|  | [#1408](https://github.com/citrusframework/citrus/issues/1408) | Incorporate YAKS Cucumber steps into Citrus | christophd |
|  | [#1410](https://github.com/citrusframework/citrus/issues/1410) | Make random generator handles methods null safe | bbortt |
|  | [#1381](https://github.com/citrusframework/citrus/issues/1381) | Add Camel Kubernetes test actions API | christophd |
|  | [#1397](https://github.com/citrusframework/citrus/issues/1397) | Apply REST API parameters to a copy of the builder message | tschlat |
|  | [#1396](https://github.com/citrusframework/citrus/issues/1396) | Support Camel JBang send command | christophd |
|  | [#1405](https://github.com/citrusframework/citrus/issues/1405) | Auto close dynamic endpoints | christophd |
|  | [#1403](https://github.com/citrusframework/citrus/issues/1403) | Support parameterized JUnit tests | christophd |
|  | [#1402](https://github.com/citrusframework/citrus/issues/1402) | Avoid NPE when verifying Camel integration STATUS information | christophd |
|  | [#1397](https://github.com/citrusframework/citrus/issues/1397) | Write original OpenAPI source into code base | tschlat |
|  | [#1397](https://github.com/citrusframework/citrus/issues/1397) | Properly encode name of namespace handler in spring.handlers | tschlat |
|  | [#1397](https://github.com/citrusframework/citrus/issues/1397) | Reduce strictness of test API xsd | tschlat |
|  | \- | Update container image versions | christophd |
|  | \- | Update dependency versions | christophd |

## v4.8.0

2025-08-25

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | \- | Update dependency versions | christophd |
|  | [#1389](https://github.com/citrusframework/citrus/issues/1389) | Fix validation configuration issue for OpenAPI | tschlat |
|  | \- | Allow DTD as we are in controlled environment | stefan-ziel |
|  | [#1386](https://github.com/citrusframework/citrus/issues/1386) | Introduce message processor Java DSL API | christophd |
|  | [#1386](https://github.com/citrusframework/citrus/issues/1386) | Introduce variable extractor Java DSL API | christophd |
|  | [#1383](https://github.com/citrusframework/citrus/issues/1383) | Implement OpenAPI Codegen improvements | tschlat |
|  | \- | Provide more information when waiting for test to complete | christophd |
|  | \- | Fix isDone() logic on test action container | christophd |
|  | \- | Optionally disable stacktrace printing | bbortt |
|  | [#1381](https://github.com/citrusframework/citrus/issues/1381) | Introduce Java DSL test actions API | christophd |
|  | \- | Receive message type assumption on nullish values | bbortt |
|  | [#1378](https://github.com/citrusframework/citrus/issues/1378) | Custom kafka filtering factories | bbortt |
|  | [#1371](https://github.com/citrusframework/citrus/issues/1371) | Add environment property binding support | christophd |
|  | [#1370](https://github.com/citrusframework/citrus/issues/1370) | Fix before/after suite with TestNG groups | christophd |
|  | [#1368](https://github.com/citrusframework/citrus/issues/1368) | Support running multiple test sources with JUnit5 test engine | christophd |
|  | [#1367](https://github.com/citrusframework/citrus/issues/1367) | Customize test engine in Citrus JBang run | christophd |
|  | \- | Camel infra exposed service properties fixed | christophd |
|  | \- | Allow custom client names for LocalStack Testcontainers service | christophd |
|  | [#1363](https://github.com/citrusframework/citrus/issues/1363) | Support YAML content in LogModifier | christophd |
|  | \- | Support endpoint URIs without scheme specific part | christophd |
|  | \- | Implement OpenAPI TestAPI generator | tschlat |
|  | [#1362](https://github.com/citrusframework/citrus/issues/1362) | Add citrus-openapi-codegen-maven-plugin | tschlat |
|  | \- | Migrate to io.swagger.core.v3 | bbortt |

## v4.7.0

2025-06-26

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | [#1360](https://github.com/citrusframework/citrus/issues/1360) | Add create-endpoint test action | christophd |
|  | \- | Add propagation of beans to Camel registry | christophd |
|  | [#1353](https://github.com/citrusframework/citrus/issues/1353) | Introduce LocalStack service client options | christophd |
|  | [#1175](https://github.com/citrusframework/citrus/issues/1175) | OpenApiActionBuilder enhancements | tschlat |
|  | \- | Implement OpenAPI validation by schema validation | tschlat |
|  | \- | Provide random generator for random json object generation | tschlat |
|  | [#1335](https://github.com/citrusframework/citrus/issues/1335) | Add Camel infra support | christophd |
|  | [#1347](https://github.com/citrusframework/citrus/issues/1347) | Set System.out to a log4j-managed PrintStream | turing85 |
|  | [#1345](https://github.com/citrusframework/citrus/issues/1345) | Update to Maven central portal release | christophd |
|  | [#1343](https://github.com/citrusframework/citrus/issues/1343) | YAML validation support | christophd |

## v4.6.0

2025-05-07

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | \- | Update Maven surefire and failsafe to 3.5.3 | christophd |
|  | \- | Update dependency versions | christophd |
|  | \- | Introduce validation status | christophd |
|  | \- | Assume most common message types before validation | bbortt |
|  | [#1333](https://github.com/citrusframework/citrus/issues/1333) | Add Citrus agent for remote test execution | christophd |
|  | \- | Use default Http servlet filters option | christophd |
|  | [#1327](https://github.com/citrusframework/citrus/issues/1327) | Properly report statistics on skipped tests | christophd |
|  | \- | Add Kubernetes service connect test action documentation | christophd |
|  | \- | Add test action that connects local test to a Kubernetes service | christophd |
|  | [#1218](https://github.com/citrusframework/citrus/issues/1218) | Add further methods to TestListener | phos-web |
|  | [#1280](https://github.com/citrusframework/citrus/issues/1280) | Add camel jbang plugin support | gansheer |
|  | \- | Kafka concurrent access during shutdown | bbortt |
|  | [#1230](https://github.com/citrusframework/citrus/issues/1230) | Improve JMS purging documentation | luisa-frison |
|  | \- | Add description of beans configuration scripts in Groovy | christophd |
|  | \- | Support concurrent Citrus bean registry access | christophd |
|  | \- | Support test variables in Camel JBang command args | christophd |
|  | \- | Support Object type value in create variables | christophd |
|  | \- | Include template name in success message | christophd |

## v4.5.2

2025-01-25

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | \- | Fix flaky synchronous JMS topic tests | christophd |
|  | \- | Fix Citrus JBang source file templates | christophd |
|  | [#1302](https://github.com/citrusframework/citrus/issues/1302) | Fix total test duration report | christophd |
|  | \- | Fix stopping Camel JBang integrations | christophd |
|  | \- | Add escape json function to registry | bbortt |

## v4.5.1

2025-01-20

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | \- | Bump dependency versions | bbortt |
|  | \- | Enable color logging | christophd |
|  | \- | Avoid snakeyaml warning messages due to missing methods in YAML DSL | christophd |
|  | \- | Fix before suite actions builder | christophd |
|  | \- | Add EscapeJsonFunction, test and doc | muellerfluri |
|  | \- | Improve sleep action logging | christophd |
|  | \- | Introduce Kinesis and EventBridge client factory | christophd |
|  | \- | Declare registry mirror Docker image names as compatible | christophd |
|  | \- | Add YAML Camel route support | christophd |
|  | \- | Fix Camel JBang dump output file creation | christophd |
|  | [#1294](https://github.com/citrusframework/citrus/issues/1294) | Allow to set general Docker registry mirror | christophd |
|  | [#1281](https://github.com/citrusframework/citrus/issues/1281) | Introduce separate consumers per subscription | bbortt |
|  | [#1290](https://github.com/citrusframework/citrus/issues/1290) | Fix default Kubernetes actor | christophd |
|  | \- | Instead of string templates, use placeholders when logging | turing85 |
|  | \- | Simplify if-condition, add null-safety through Optional | turing85 |
|  | [#1288](https://github.com/citrusframework/citrus/issues/1288) | Only register listeners when the list of listeners is not empty | turing85 |
|  | [#1290](https://github.com/citrusframework/citrus/issues/1290) | Fix flaky Kubernetes actor tests | christophd |
|  | [#1240](https://github.com/citrusframework/citrus/issues/1240) | Fix mismatching variable names in echo and print documentation | picimako |
|  | \- | Introduce descendant process id verification in Camel JBang | christophd |
|  | \- | Set the current parent pid in the Run Camel action | gansheer |
|  | \- | Make sure to use current pid to verify Camel app status | christophd |
|  | \- | Add polyglot test domain specific languages docs | christophd |
|  | \- | ThrowsException strategy throws stack overflow exception | bbortt |

## v4.5.0

2024-12-11

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | \- | Add Testcontainers Docker compose support | christophd |
|  | \- | Update to Apache Camel version 4.9.0 | christophd |
|  | \- | Configure wait strategy for Testcontainers | christophd |
|  | \- | Add endpoint config Groovy action | christophd |
|  | \- | Auto add Camel test actor | christophd |
|  | [#1275](https://github.com/citrusframework/citrus/issues/1275) | Add environment setting to enable/disable test actors | christophd |
|  | \- | Auto create AWS clients for LocalStack Testcontainers | christophd |
|  | \- | Bind created Camel context to bean registry | christophd |
|  | \- | Add Quarkus Testcontainers test resource | christophd |
|  | \- | Set validate expressions on Http YAML DSL | christophd |
|  | \- | Update to Spring 6.2.0 | bbortt |

## v4.4.0

2024-11-15

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | \- | Enhance Kubernetes support | christophd |
|  | \- | Enhance Camel support | christophd |
|  | \- | Add final actions in TestContext | christophd |
|  | \- | Camel JBang support | christophd |
|  | \- | Testcontainers connector module | christophd |
|  | \- | Knative connector module | christophd |
|  | \- | Add Java test loader implementation | christophd |
|  | \- | URL encode query parameter part when creating dynamic endpoints | christophd |
|  | \- | Fix logging reporter summary tab indentation | christophd |
|  | \- | Use single report output directory | christophd |
|  | \- | Add timeout to iterating action containers | bbortt |
|  | \- | Add JUnit Jupiter engine implementation | christophd |
|  | [#1049](https://github.com/citrusframework/citrus/issues/1049) | JBang connector | christophd |
|  | [#1234](https://github.com/citrusframework/citrus/issues/1234) | Add option to configure disable redirect for HttpClient | bbortt |
|  | \- | Fix YAML finally actions | christophd |
|  | [#943](https://github.com/citrusframework/citrus/issues/943) | Enable parallel Maven build | bbortt |
|  | [#1215](https://github.com/citrusframework/citrus/issues/1215) | Selective kafka receive action | bbortt |
|  | \- | UUID v4 validation matcher | phos-web |
|  | \- | Dependency updates | bbortt |

## v4.3.3

2024-10-02

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | \- | Fix YAML finally actions | christophd |
|  | \- | Make XsdSchemaRepositoryTest pass on all platforms | bbortt |
|  | [#998](https://github.com/citrusframework/citrus/issues/998) | Mention citrus reporting directory property | bbortt |
|  | [#1186](https://github.com/citrusframework/citrus/issues/1186) | Mention kotlin support in docs | tschlat |
|  | \- | Bump version of org.springframework:spring-webmvc | bbortt |
|  | \- | Improve Maven POMs | christophd |

## v4.3.2

2024-09-11

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | [#1202](https://github.com/citrusframework/citrus/issues/1202) | Fix citrus-testng version in archetypes | bbortt |
|  | [#1204](https://github.com/citrusframework/citrus/issues/1204) | Fix ignore file system recovery for nested citrus api resources | bbortt |
|  | [#1199](https://github.com/citrusframework/citrus/issues/1199) | Fix respect custom mailserver on startup | bbortt |
|  | [#1195](https://github.com/citrusframework/citrus/issues/1195) | Take nullable root into account | bbortt |
|  | \- | Include unmarshaller in Validation Processor | leonschenk |
|  | \- | Upgrade minor and patch dependencies | bbortt |
|  | \- | Fix quarkus-jacoco to platform version | bbortt |

## v4.3.1

2024-08-15

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | [#1200](https://github.com/citrusframework/citrus/issues/1200) | ResourcePathTypeResolver loads citrus-api on Windows machines | bbortt |
|  | \- | Windows-safe path access in SpringResourceWrapper | bbortt |
|  | \- | Cleanup ResourcePathTypeResolver | bbortt |

## v4.3.0

2024-08-14

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | \- | Bump dependency versions | bbortt |
|  | \- | Reformat test reporter output | bbortt |
|  | [#1170](https://github.com/citrusframework/citrus/issues/1170) | NPE in case of response header without required attribute | ueberfuhr |
|  | \- | Use ISO date format for random JSON property values (OpenAPI) | ueberfuhr |
|  | \- | OpenAPI uses explicitly declared values instead of random values | ueberfuhr |
|  | [#1181](https://github.com/citrusframework/citrus/issues/1181) | Allow creation of TestResult objects with specific parameters | bbortt |
|  | \- | Adjust resolver methods to ignore nullable values | bbortt |
|  | \- | Make tests loadable even from within jar | maletic |
|  | \- | Allow access into logging reporter for subclasses | bbortt |
|  | [#1195](https://github.com/citrusframework/citrus/issues/1195) | Citrus support not working if quarkus-jacoco is used | bbortt |

## v4.2.1

2024-05-17

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | \- | Bump dependency versions | christophd |
|  | \- | Reduce logging level of successful validations | bbortt |
|  | [#1143](https://github.com/citrusframework/citrus/issues/1143) | Let HttpMessageBuilder create messages with unique ids | bbortt |
|  | \- | Accept status code interface | bbortt |
|  | \- | Measure test and suite execution duration | bbortt |
|  | \- | Use fixed Locale when formatting test duration | christophd |
|  | \- | Better access into json validator for subclasses | bbortt |
|  | \- | Always validate json array order | novarx |
|  | \- | Upgrade dependency versions | bbortt |

## v4.2.0

2024-03-25

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | \- | Update Kubernetes module | christophd |
|  | [#1122](https://github.com/citrusframework/citrus/issues/1122) | Gracefully shutdown test context on error | bbortt |
|  | \- | Bump Quarkus 3.8.0 | bbortt |
|  | \- | Bump Spring Integration 6.2.2 | bbortt |
|  | \- | Bump Jetty 12.0.6 | bbortt |
|  | \- | Bump Apache Camel 4.4.0 | christophd |
|  | [#1125](https://github.com/citrusframework/citrus/issues/1125) | Use static access for CustomEditorConfigurer | tschlat |
|  | [#1116](https://github.com/citrusframework/citrus/issues/1116) | Fix CitrusLifecycleHooks to not break Cucumber API | christophd |
|  | [#1115](https://github.com/citrusframework/citrus/issues/1115) | Create new test context for each Cucumber scenario | christophd |
|  | [#1100](https://github.com/citrusframework/citrus/issues/1100) | Empty file resource returns true on exist | tschlat |
|  | \- | Test sharding | bbortt |
|  | \- | Make JsonTextMessageValidator ignore the order of JsonArrays | bbortt |

## v4.1.1

2024-01-25

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | \- | (deps) update metrics-core to v4.2.25 | christophd |
|  | \- | (deps) update json-schema-validator to v1.2.0 | christophd |
|  | \- | (deps) update mockito to v5.10.0 | bbort |
|  | \- | (deps) update org.apache.sshd to 2.12.0 | bbort |
|  | \- | (deps) update selenium-java to v4.17.0 | bbort |
|  | \- | (deps) update metrics-core to v4.2.24 | bbort |
|  | \- | Improve FtpMarshaller and FtpMessage | christophd |
|  | \- | Improve Camel endpoint builder support | christophd |
|  | [#1107](https://github.com/citrusframework/citrus/issues/1107) | Support non Unicode remote file handle on SFTP server | christophd |
|  | \- | Improve Citrus Quarkus extension information | christophd |
|  | \- | Allow configuration of xml validator via constructor | bbort |
|  | [#1105](https://github.com/citrusframework/citrus/issues/1105) | Fix some broken link formatting | picimako |
|  | [#1105](https://github.com/citrusframework/citrus/issues/1105) | Fix some code snippet issues | picimako |
|  | [#1105](https://github.com/citrusframework/citrus/issues/1105) | Fix some typos | picimako |

## v4.1.0

2024-01-17

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | \- | Easy Json response helpers | bbort |
|  | \- | Add fill form Selenium test action | christophd |
|  | [#1083](https://github.com/citrusframework/citrus/issues/1083) | Add OpenAPI connector | christophd |
|  | [#1086](https://github.com/citrusframework/citrus/issues/1086) | Citrus Functions documentation gaps | picimako |
|  | [#1089](https://github.com/citrusframework/citrus/issues/1089) | Kubernetes client config with auth token | valisol |
|  | \- | XML validation add fail if no schema found attribute | bbort |
|  | [#1094](https://github.com/citrusframework/citrus/issues/1094) | Fix nested jar url issue | tschlat |
|  | \- | Fix nested jar loading with relative URL | bbort |
|  | \- | Bump dependency versions | christophd |
|  | [#1090](https://github.com/citrusframework/citrus/issues/1090) | Update TestNG to version 7.9 | christophd |

## v4.0.2

2023-11-22

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | [#1057](https://github.com/citrusframework/citrus/issues/1057) | Add marshaller type environment variable setting | christophd |
|  | [#1058](https://github.com/citrusframework/citrus/issues/1058) | Introduce default fallback text message validator | christophd |
|  | [#1062](https://github.com/citrusframework/citrus/issues/1062) | Enable SSL secure connection configuration | christophd |
|  | [#1018](https://github.com/citrusframework/citrus/issues/1018) | Flaky parallel test action container unit test | christophd |
|  | [#1071](https://github.com/citrusframework/citrus/issues/1071) | Resolve resources in fat jars | tschlat |
|  | \- | Fix Json field reference in validation error message | christophd |
|  | \- | Flaky sync JMS topic communication test | christophd |
|  | \- | Avoid hiding exceptions in forked actions | christophd |
|  | \- | Avoid NPE when reading file content of resource that does not exist | christophd |
|  | \- | Properly initialize components added to CitrusContext | christophd |
|  | [#1066](https://github.com/citrusframework/citrus/issues/1066) | Remove unnecessary validations, and reorganize jms template | picimako |
|  | \- | Fix flaky date function test | bbort |
|  | \- | Cookie on http response with status code | bbort |

## v4.0.1

2023-11-13

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | [#1046](https://github.com/citrusframework/citrus/issues/1046) | Resolve excessive class pass scanning | tschlat |
|  | [#1046](https://github.com/citrusframework/citrus/issues/1046) | Fix bugs in resource path resolvers | bbort |
|  | [#1049](https://github.com/citrusframework/citrus/issues/1049) | Starting JBang script support | christophd |
|  | [#1055](https://github.com/citrusframework/citrus/issues/1055) | Avoid duplicate loading of configuration classes | christophd |
|  | [#1052](https://github.com/citrusframework/citrus/issues/1052) | Provide ConversionService config | bbort |
|  | \- | Improve MailServer known users configuration | christophd |
|  | \- | Fix spring.schemas | christophd |
|  | \- | Support loading data dictionary from xml | bbort |
|  | \- | Vulnerability in bouncycastle | bbort |

## v4.0.0

2023-10-25

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | [#922](https://github.com/citrusframework/citrus/issues/922) | Use Java JDK 17 | bbort |
|  | [#922](https://github.com/citrusframework/citrus/issues/922) | Update to Spring 6.0 | bbort |
|  | [#922](https://github.com/citrusframework/citrus/issues/922) | Update to Apache Camel 4.0 | christophd |
|  | [#938](https://github.com/citrusframework/citrus/issues/938) | Move to groupId org.citrusframework | bbort |
|  | [#922](https://github.com/citrusframework/citrus/issues/922) | Remove obsolete dependencies | christophd |
|  | [#922](https://github.com/citrusframework/citrus/issues/922) | Remove vintage modules | bbort |
|  | [#922](https://github.com/citrusframework/citrus/issues/922) | Remove deprecated code | christophd |
|  | [#922](https://github.com/citrusframework/citrus/issues/922) | Move citrus-jdbc module to citrus-db project | christophd |
|  | [#922](https://github.com/citrusframework/citrus/issues/922) | Move citrus-remote module to separate project | christophd |
|  | [#922](https://github.com/citrusframework/citrus/issues/922) | Update Citrus documentation | christophd |
|  | \- | Improve Groovy actions script handling | christophd |
|  | \- | Update dependency versions | christophd |
|  | \- | Fix loading classpath resources when running from a jar | turing85 |
|  | \- | Fix build on Windows | bbort |
|  | \- | Groovy action DSL support | christophd |
|  | \- | XML action DSL support | christophd |
|  | \- | YAML action DSL support | christophd |
|  | [#924](https://github.com/citrusframework/citrus/issues/924) | Fix false positive test report in DefaultTestLoader | christophd |
|  | [#965](https://github.com/citrusframework/citrus/issues/965) | Fix TransformAction builder charset setting on xslt resource | christophd |
|  | [#816](https://github.com/citrusframework/citrus/issues/816) | CitrusSpringExtension for JUnit5 does not always log the generatedReports | christophd |
|  | [#815](https://github.com/citrusframework/citrus/issues/815) | CitrusSpringExtension for JUnit5 occasionally clears all Results | christophd |
|  | [#973](https://github.com/citrusframework/citrus/issues/973) | Allow deactivation of standard LoggingReporter | schalthoeltt |
|  | [#341](https://github.com/citrusframework/citrus/issues/341) | Allow comma and brackets in matcher expressions | schalthoeltt |
|  | [#988](https://github.com/citrusframework/citrus/issues/988) | Add Hamcrest matchesPattern matcher | schalthoeltt |
|  | [#948](https://github.com/citrusframework/citrus/issues/948) | Log proper test step index on incremental Citrus tests | christophd |
|  | [#933](https://github.com/citrusframework/citrus/issues/933) | Add QuarkusTest runtime support | christophd |
|  | [#976](https://github.com/citrusframework/citrus/issues/976) | Disable/Override standard Citrus reporters | schalthoeltt |
|  | [#1031](https://github.com/citrusframework/citrus/issues/1031) | Properly synchronize zip entries list | tschlat |
|  | [#1032](https://github.com/citrusframework/citrus/issues/1032) | Deactivate standard reporters | tschlat |
|  | [#1003](https://github.com/citrusframework/citrus/issues/1003) | Synchronize access to the zipEntries array cache | schalthoeltt |
|  | [#1014](https://github.com/citrusframework/citrus/issues/1014) | Add a mechanism to provide a custom test case runner | schalthoeltt |
|  | [#978](https://github.com/citrusframework/citrus/issues/978) | Allow custom http status codes | bbortt |
|  | [#984](https://github.com/citrusframework/citrus/issues/984) | Allow with SQL keyword for query action | bbortt |
|  | [#922](https://github.com/citrusframework/citrus/issues/922) | Remove automatic sql variable extraction | bbortt |
|  | [#995](https://github.com/citrusframework/citrus/issues/995) | Fix code snippets in the documentation | picimako |
|  | [#922](https://github.com/citrusframework/citrus/issues/922) | Upgade and pin Netty 4.1.100.Final | apupier |
|  | [#922](https://github.com/citrusframework/citrus/issues/922) | Slim down dependency from docker-java to docker-java-core | apupier |
|  | [#1020](https://github.com/citrusframework/citrus/issues/1020) | Use try-with-resource to close buffered readers | picimako |
|  | [#990](https://github.com/citrusframework/citrus/issues/990) | Improve schema resolving xml | tom-29 |
|  | [#1033](https://github.com/citrusframework/citrus/issues/1033) | Store messages on receiving action | christophd |

## v3.4.0

2023-01-27

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | [#893](https://github.com/citrusframework/citrus/issues/893) | Add YAML runtime | christophd |
|  | [#892](https://github.com/citrusframework/citrus/issues/892) | Support multiple jsonPath validations | christophd |
|  | [#887](https://github.com/citrusframework/citrus/issues/887) | Use standalone bom | christophd |
|  | [#846](https://github.com/citrusframework/citrus/issues/846) | Always debug log received message content | christophd |
|  | \- | Spring context improvements | christophd |
|  | \- | Bump hsqldb from 2.6.1 to 2.7.1 | dependabot |
|  | \- | Bump snakeyaml from 1.26 to 1.32 | dependabot |
|  | \- | Update dependencies, Apache Camel 3.20.1, Selenium 4.8.0, Spring 5.3.25 | christophd |
|  | \- | Update dependencies, Cucumber 7.11.0, JUnit Jupiter 5.9.2, TestNG 7.7.1 | christophd |

## v3.3.1

2023-01-10

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | \- | Add citrus-xml module to BOM | christophd |
|  | [#885](https://github.com/citrusframework/citrus/issues/885) | Default test loader supports fluent configuration | bbortt |
|  | [#885](https://github.com/citrusframework/citrus/issues/885) | Respect citrus context in default test loader | bbortt |
|  | [#894](https://github.com/citrusframework/citrus/issues/894) | Avoid NullpointerException in citrus:env function | christophd |

## v3.3.0

2022-08-26

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | \- | Bump Apache Camel 3.14.0 to 3.16.0 | christophd |
|  | \- | Bump Docker Java to 3.2.13 | christophd |
|  | \- | Use JAXB directly instead of Spring OXM marshaller | christophd |
|  | \- | Bump Cucumber version to 7.3.1 | christophd |
|  | \- | Bump Selenium version to 4.1.0 | christophd |
|  | \- | Bump Junit Jupiter version to 5.8.2 | christophd |
|  | \- | Bump Mockito version to 4.5.0 | christophd |
|  | \- | Bump TestNG version to 7.5 | christophd |
|  | \- | Bump Spring from 5.3.19 to 5.3.20 | christophd |
|  | \- | Bump jackson version to v2.13.3 | christophd |
|  | [#804](https://github.com/citrusframework/citrus/issues/804) | Add plain XML runtime | christophd |
|  | [#857](https://github.com/citrusframework/citrus/issues/857) | Add Groovy test runtime | christophd |
|  | [#859](https://github.com/citrusframework/citrus/issues/859) | Update default SshServer host key to RSA | christophd |
|  | [#861](https://github.com/citrusframework/citrus/issues/861) | Refactor wait action builder | christophd |
|  | [#879](https://github.com/citrusframework/citrus/issues/879) | Avoid concurrent modification exception | christophd |
|  | \- | Avoid misleading type converter lookup warnings | christophd |
|  | \- | Fix obsolete jaxb-core dependency | christophd |
|  | \- | Make Spring oxm marshaller dependency optional | christophd |

## v3.2.1

2022-04-05

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | \- | Bump Jackson databind to 2.12.6.1 | christophd |
|  | \- | Bump spring-core from 5.3.16 to 5.3.18 | christophd |
|  | \- | Bump Spring Integration to 5.5.10 | christophd |
|  | \- | Bump Spring WS to 3.1.3 | christophd |
|  | \- | Fix outbound message logger | christophd |
|  | \- | Avoid missing validation contexts | christophd |
|  | \- | Fix Spring JUnit5 extension after all callback | bbortt |

## v3.2.0

2022-03-04

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | \- | Bump xstream from 1.4.18 to 1.4.19 | christophd |
|  | \- | Bump xercesImpl from 2.12.1 to 2.12.2 | christophd |
|  | \- | Bump snakeyaml from 1.15 to 1.26 in /vintage/citrus-arquillian | christophd |
|  | [#837](https://github.com/citrusframework/citrus/issues/837) | Fix platform specific test failures | tschlat |
|  | [#832](https://github.com/citrusframework/citrus/issues/832) | HttpActionBuilder should provide constructor with endpoint | tschlat |
|  | [#831](https://github.com/citrusframework/citrus/issues/831) | readFile() function does not honor variables when called with base64 encoding | tschlat |
|  | [#822](https://github.com/citrusframework/citrus/issues/822) | Schema validation of message on send | tschlat |
|  | [#818](https://github.com/citrusframework/citrus/issues/818) | Factory for TestCase/TestCaseMetaInfo | tschlat |
|  | [#820](https://github.com/citrusframework/citrus/issues/820) | Access indexed bean properties via TestContext | tschlat |
|  | [#837](https://github.com/citrusframework/citrus/issues/837) | jdk17 compatibility of org.citrusframework.citrus | bbortt |

## v3.1.2

2022-01-12

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | \- | Bump Log4j version to 2.17.1 | christophd |
|  | \- | Bump Spring Framework to 5.3.6 | christophd |
|  | \- | Bump Apache Camel to 3.14.0 | christophd |
|  | \- | Bump Cucumber to 6.11.0 | christophd |
|  | \- | Bump dependency versions | christophd |

## v3.1.1

2021-12-14

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | \- | Bump Log4j version to 2.16.0 | christophd |
|  | [#796](https://github.com/citrusframework/citrus/issues/796) | Mask sensitive data in logs | christophd |

## v3.1.0

2021-08-27

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | \- | Improved Apache Camel support | christophd |
|  | \- | Fix Hamcrest dependency in validation module | christophd |
|  | \- | Bump jetty from 9.4.41.v20210516 to 9.4.43.v20210629 | christophd |
|  | \- | Bump sshd-core from 2.5.1 to 2.7.0 | christophd |

## v3.0.0

2021-07-21

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | \- | Refactor Citrus 3.x | christophd |
|  | \- | Update Cucumber to 6.10 | christophd |
|  | \- | Update Kafka to 2.8 | christophd |
|  | \- | Update Jetty to 9.4 | christophd |
|  | \- | Update JUnit to 5.7 | christophd |
|  | \- | Update TestNG to 7.1 | christophd |
|  | \- | Update Selenium to 3.141 | christophd |
|  | \- | Update Apache Camel to 3.9 | christophd |
|  | \- | Update Spring to 5.3 | christophd |
|  | \- | Update to Java 11 | christophd |
|  | \- | Improve Java DSL fluent API | christophd |
|  | \- | Make Spring optional | christophd |
|  | \- | Modularize Citrus | christophd |

## v2.8.0

2019-01-28

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | [#402](https://github.com/citrusframework/citrus/issues/402) | Spring 5.x support | christophd |
|  | [#403](https://github.com/citrusframework/citrus/issues/403) | Cucumber 3.x support | christophd |
|  | [#511](https://github.com/citrusframework/citrus/issues/511) | Use charset from http headers to parse the payload | christophd |
|  | [#152](https://github.com/citrusframework/citrus/issues/152) | Apache Kafka support | christophd |
|  | [#439](https://github.com/citrusframework/citrus/issues/439) | SAXParseException when sending SOAP request with empty payload or header | ceazy79 |

## v2.7.9

2019-01-27

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | [#561](https://github.com/citrusframework/citrus/issues/561) | Lost cookie entries except the last one | svettwer |
|  | [#551](https://github.com/citrusframework/citrus/issues/551) | Breaking change in selenium().browser().type() public API | martinmaher |
|  | [#547](https://github.com/citrusframework/citrus/issues/547) | Breaking change in waitFor().http() public API | svettwer |
|  | [#557](https://github.com/citrusframework/citrus/issues/557) | Breaking change in waitFor().file(String) | martinmaher |
|  | [#558](https://github.com/citrusframework/citrus/issues/558) | Breaking change in waitFor().file(File) | martinmaher |
|  | [#552](https://github.com/citrusframework/citrus/issues/552) | MessageContentBuilder interface broken for buildMessageContent | martinmaher |
|  | [#569](https://github.com/citrusframework/citrus/issues/569) | duplicated cookie entries in http request | svettwer |
|  | [#535](https://github.com/citrusframework/citrus/issues/535) | Citrus functions - Inconsistent values of global variables | martinmaher |
|  | [#556](https://github.com/citrusframework/citrus/issues/556) | Breaking change in waitFor().message() | martinmaher |
|  | [#584](https://github.com/citrusframework/citrus/issues/584) | Update com.fasterxml.jackson.core:jackson-databind to version 2.9.8 or later | svettwer |
|  | [#559](https://github.com/citrusframework/citrus/issues/559) | Breaking change in MessageContentBuilder | svettwer |
|  | [#555](https://github.com/citrusframework/citrus/issues/555) | WaitBuilder.condition() changed return type | svettwer |
|  | [#554](https://github.com/citrusframework/citrus/issues/554) | Change of class signature and typing of WaitConditionBuilder | svettwer |
|  | [#553](https://github.com/citrusframework/citrus/issues/553) | Scp client builder does not offer autoReadFiles anymore | martinmaher |
|  | [#455](https://github.com/citrusframework/citrus/issues/455) | Cookies are not recognized by HTTP client | svettwer |
|  | [#591](https://github.com/citrusframework/citrus/issues/591) | Improve documentation concerning parallel messages | svettwer |
|  | [#562](https://github.com/citrusframework/citrus/issues/562) | maven plugin creates invalid testNG Citrus tests | svettwer |

## v2.7.8

2018-11-13

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | [#524](https://github.com/citrusframework/citrus/issues/524) | Initial local build failing in citrus-arquillian | christophd |
|  | [#520](https://github.com/citrusframework/citrus/issues/520) | update vertx-core because of vulnerabilities | svettwer |
|  | [#509](https://github.com/citrusframework/citrus/issues/509) | Inconsistencies in Java doc for RepeatOnError | svettwer |
|  | [#516](https://github.com/citrusframework/citrus/issues/516) | Exception in async container is suppressed when used with TestNGCitrusTestRunner | svettwer |
|  | [#505](https://github.com/citrusframework/citrus/issues/505) | Maven Goal `citrus:create-test` generate test class with compile error | sparsick |
|  | [#428](https://github.com/citrusframework/citrus/issues/428) | Citrus reports containing invalid XML | svettwer |
|  | [#418](https://github.com/citrusframework/citrus/issues/418) | Thread leak in TestCase.finish() | bwittwer |
|  | [#451](https://github.com/citrusframework/citrus/issues/451) | Citrus-Maven-Plugin Generate Docs-Mojo fails due to broken path | mischcon |
|  | [#483](https://github.com/citrusframework/citrus/issues/483) | Add SFTP client preferred authentications setting | christophd |

## v2.7.7

2018-09-14

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | [#426](https://github.com/citrusframework/citrus/issues/426) | XML Serializer is creating new line instead of empty node | christophd |
|  | [#416](https://github.com/citrusframework/citrus/issues/416) | How to replace xpath variables in http:put or post | christophd |
|  | [#364](https://github.com/citrusframework/citrus/issues/364) | Include Travis CI | svettwer |
|  | [#423](https://github.com/citrusframework/citrus/issues/423) | Webservice Basic Auth not working | svettwer |
|  | [#435](https://github.com/citrusframework/citrus/issues/435) | Make FTP client passive mode configurable | christophd |
|  | [#437](https://github.com/citrusframework/citrus/issues/437) | Http query param header validator breaks with validation matcher expression | christophd |
|  | [#436](https://github.com/citrusframework/citrus/issues/436) | Empty Http query params not empty | christophd |
|  | [#424](https://github.com/citrusframework/citrus/issues/424) | Cucumber XML steps not loaded | christophd |
|  | [#421](https://github.com/citrusframework/citrus/issues/421) | XML Selenium page action does not support multiple arguments | christophd |
|  | [#419](https://github.com/citrusframework/citrus/issues/419) | Missing testcase schemas in citrus-config before/after suite | christophd |
|  | [#420](https://github.com/citrusframework/citrus/issues/420) | Selenium set-input operation not supporting test variables | christophd |
|  | [#417](https://github.com/citrusframework/citrus/issues/417) | Test action container usage in test behavior broken | christophd |

## v2.7.6

2018-06-12

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | [#405](https://github.com/citrusframework/citrus/issues/405) | FtpClient does not support variables when storing files | christophd |
|  | [#389](https://github.com/citrusframework/citrus/issues/389) | Add Hamcrest Primitive Number Matchers | christophd |
|  | [#411](https://github.com/citrusframework/citrus/issues/411) | Add wait for action condition | christophd |
|  | [#398](https://github.com/citrusframework/citrus/issues/398) | Improve FTP samples & documentation | christophd |
|  | [#406](https://github.com/citrusframework/citrus/issues/406) | Add SFTP/SCP support | christophd |
|  | [#408](https://github.com/citrusframework/citrus/issues/408) | JMS topic subscription | christophd |
|  | [#395](https://github.com/citrusframework/citrus/issues/395) | Improve Http query param handling | christophd |
|  | [#404](https://github.com/citrusframework/citrus/issues/404) | Static message content build breaks with null header value | christophd |
|  | [#394](https://github.com/citrusframework/citrus/issues/394) | Add ignore new line validation matcher | christophd |
|  | [#397](https://github.com/citrusframework/citrus/issues/397) | Add channel endpoint config and parser | christophd |
|  | [#385](https://github.com/citrusframework/citrus/issues/385) | Specifying a DomXmlMessageValidator as validator deactivates XPath validations | christophd |
|  | [#380](https://github.com/citrusframework/citrus/issues/380) | Add citrus-jdbc message schema to defaults | christophd |
|  | [#348](https://github.com/citrusframework/citrus/issues/348) | CitrusRuntimeException when using JDBC XML tests with schemaRepository | christophd |
|  | [#378](https://github.com/citrusframework/citrus/issues/378) | Logging reporter does not print test results in 2.7.5 | christophd |

## v2.7.5

2018-05-06

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | [#357](https://github.com/citrusframework/citrus/issues/357) | Unable to initialize Citrus instance - instance has already been initialized | christophd |
|  | [#374](https://github.com/citrusframework/citrus/issues/374) | Message selector on non-XML payloads | christophd |
|  | [#375](https://github.com/citrusframework/citrus/issues/375) | Send and receive zip archives | christophd |
|  | [#345](https://github.com/citrusframework/citrus/issues/345) | Add “.headers” declaration that takes a Map for validation | christophd |
|  | [#363](https://github.com/citrusframework/citrus/issues/363) | Remove unnecessary surefire excludes | christophd |
|  | [#369](https://github.com/citrusframework/citrus/issues/369) | Default responses for JDBC requests | christophd |
|  | [#376](https://github.com/citrusframework/citrus/issues/376) | Support test variables in endpoint names | christophd |
|  | [#356](https://github.com/citrusframework/citrus/issues/356) | Support FTP store and retrieve file operations | christophd |
|  | [#355](https://github.com/citrusframework/citrus/issues/355) | Remote Citrus test report contains double entries | christophd |
|  | [#362](https://github.com/citrusframework/citrus/issues/362) | Correct documentation concerning maven commands | svettwer |
|  | [#371](https://github.com/citrusframework/citrus/issues/371) | Replace parameter instead of adding them in JdbcPreparedStatement | svettwer |
|  | [#367](https://github.com/citrusframework/citrus/issues/367) | Add binary stream validator | christophd |
|  | [#366](https://github.com/citrusframework/citrus/issues/366) | SQL query action requires FROM keyword | christophd |
|  | [#359](https://github.com/citrusframework/citrus/issues/359) | HTTP client always converts responses to String | christophd |
|  | [#353](https://github.com/citrusframework/citrus/issues/353) | HttpMessageController is not thread-safe | imezhenkov |
|  | [#358](https://github.com/citrusframework/citrus/issues/358) | Transfer previously set header/contentType to Message | svettwer |

## v2.7.4

2018-03-12

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | [#327](https://github.com/citrusframework/citrus/issues/327) | JsonPath array result type | christophd |
|  | [#322](https://github.com/citrusframework/citrus/issues/322) | Add JDBC db server support | christophd |
|  | [#344](https://github.com/citrusframework/citrus/issues/344) | Send Http request with encoded URI | christophd |
|  | [#332](https://github.com/citrusframework/citrus/issues/332) | Update dependency versions | christophd |
|  | [#343](https://github.com/citrusframework/citrus/issues/343) | Add function to resolve system properties | christophd |
|  | [#334](https://github.com/citrusframework/citrus/issues/334) | AntPath matching Hamcrest matcher | christophd |
|  | [#330](https://github.com/citrusframework/citrus/issues/330) | URL en/decode function | christophd |
|  | [#331](https://github.com/citrusframework/citrus/issues/331) | Missing global namespace support in send message XPath evaluation | christophd |
|  | [#329](https://github.com/citrusframework/citrus/issues/329) | Async test action container | christophd |
|  | [#328](https://github.com/citrusframework/citrus/issues/328) | SOAP server Response with MTOM attachment does not work | christophd |

## v2.7.3

2018-01-15

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | [#326](https://github.com/citrusframework/citrus/issues/326) | Validation of http headers should be case insensitive | christophd |
|  | [#318](https://github.com/citrusframework/citrus/issues/318) | TestRunner doFinally block position documentation | christophd |
|  | [#304](https://github.com/citrusframework/citrus/issues/304) | Multipart file upload | christophd |
|  | [#148](https://github.com/citrusframework/citrus/issues/148) | JSON schema validation | christophd |
|  | [#265](https://github.com/citrusframework/citrus/issues/265) | Http error handling thread safety | christophd |
|  | [#271](https://github.com/citrusframework/citrus/issues/271) | Variable in HTTP request within template not updated | christophd |
|  | [#298](https://github.com/citrusframework/citrus/issues/298) | TestNG Dataprovider parameters cannot be used in block | christophd |
|  | [#314](https://github.com/citrusframework/citrus/issues/314) | Extend Hamcrest matcher support in XML DSL | christophd |
|  | [#313](https://github.com/citrusframework/citrus/issues/313) | How to ignore text parts in plain text validator | christophd |
|  | [#312](https://github.com/citrusframework/citrus/issues/312) | HTTP basic authentication doesn’t work | christophd |
|  | [#310](https://github.com/citrusframework/citrus/issues/310) | Introduce global dictionary message direction | christophd |
|  | [#307](https://github.com/citrusframework/citrus/issues/307) | Package scan with custom file name pattern | christophd |
|  | [#282](https://github.com/citrusframework/citrus/issues/282) | How to create a container with port mapping? | christophd |
|  | [#284](https://github.com/citrusframework/citrus/issues/284) | Failed to convert value of type ‘java.nio.HeapByteBuffer’ | christophd |
|  | [#143](https://github.com/citrusframework/citrus/issues/143) | Add JUnit 5 support | christophd |
|  | [#302](https://github.com/citrusframework/citrus/issues/302) | ConcurrentModificationException at com.consol.citrus.message.DefaultMessage.toString() | christophd |
|  | [#303](https://github.com/citrusframework/citrus/issues/303) | waitFor() not working with external file system resources | christophd |
|  | [#299](https://github.com/citrusframework/citrus/issues/299) | Remove [@Autowired](https://github.com/Autowired) from sample methods | christophd |
|  | [#300](https://github.com/citrusframework/citrus/issues/300) | MailMessageConverter cannot handle base64 text content | christophd |
|  | [#291](https://github.com/citrusframework/citrus/issues/291) | Validating XPath numbers with Hamcrest matchers fails with ClassCastException | christophd |
|  | [#297](https://github.com/citrusframework/citrus/issues/297) | Missing variable support in receive timeout action | christophd |
|  | [#266](https://github.com/citrusframework/citrus/issues/266) | Cannot use context variables for XPath in message extractor | christophd |
|  | [#183](https://github.com/citrusframework/citrus/issues/183) | CitrusTest does not fail if assertEquals fails | christophd |
|  | [#287](https://github.com/citrusframework/citrus/issues/287) | Reporting of test results | christophd |
|  | [#280](https://github.com/citrusframework/citrus/issues/280) | Provide listener for final actions | christophd |
|  | [#292](https://github.com/citrusframework/citrus/issues/292) | Update dependency versions | christophd |
|  | [#272](https://github.com/citrusframework/citrus/issues/272) | DelegatingTestAction should implement setName/setActor/setDescription | christophd |
|  | [#268](https://github.com/citrusframework/citrus/issues/268) | How to support SOAP 1.2 over JMS | christophd |
|  | [#290](https://github.com/citrusframework/citrus/issues/290) | Http server basic auth broken | christophd |
|  | [#288](https://github.com/citrusframework/citrus/issues/288) | Update validation.adoc | christophd |
|  | [#277](https://github.com/citrusframework/citrus/issues/277) | JSONPath validator doesn’t return array length correctly | christophd |
|  | [#270](https://github.com/citrusframework/citrus/issues/270) | Support node list translation in data dictionary | christophd |
|  | [#226](https://github.com/citrusframework/citrus/issues/226) | fixed minor typo | christophd |

## v2.7.2

2017-07-07

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | [#265](https://github.com/citrusframework/citrus/issues/265) | Http error handling thread safety | christophd |
|  | [#262](https://github.com/citrusframework/citrus/issues/262) | Switch to asciidoctor | christophd |
|  | [#243](https://github.com/citrusframework/citrus/issues/243) | Access test case variables in Camel Routes definitions | christophd |
|  | [#246](https://github.com/citrusframework/citrus/issues/246) | charset=UTF-8 appending to Content-Type for client defined in xml | christophd |
|  | [#244](https://github.com/citrusframework/citrus/issues/244) | SQL Testaction does not handle transactions | christophd |
|  | [#263](https://github.com/citrusframework/citrus/issues/263) | Update dependency versions | christophd |
|  | [#264](https://github.com/citrusframework/citrus/issues/264) | Support environment properties | christophd |
|  | [#187](https://github.com/citrusframework/citrus/issues/187) | Unable to retrieve X-CSRF-TOKEN using Header | christophd |
|  | [#184](https://github.com/citrusframework/citrus/issues/184) | Needing extractFromCookies() | christophd |
|  | [#231](https://github.com/citrusframework/citrus/issues/231) | Http client squeezed double slashes | christophd |
|  | [#238](https://github.com/citrusframework/citrus/issues/238) | SoapJmsMessageConverter does not create a SOAP Header | christophd |
|  | [#235](https://github.com/citrusframework/citrus/issues/235) | Documentation for custom servlet filters | christophd |
|  | [#229](https://github.com/citrusframework/citrus/issues/229) | Add documentation on Cucumber injection mode | christophd |
|  | [#239](https://github.com/citrusframework/citrus/issues/239) | Support header child elements | christophd |
|  | [#241](https://github.com/citrusframework/citrus/issues/241) | WsdlXsdSchema NullPointerException for valid WSDLs | christophd |
|  | [#245](https://github.com/citrusframework/citrus/issues/245) | How to Query ?WSDL from a WebService or HTTP Endpoint | christophd |
|  | [#242](https://github.com/citrusframework/citrus/issues/242) | Camel Documentation does not state citrusCamelContext as default name | christophd |
|  | [#256](https://github.com/citrusframework/citrus/issues/256) | JMS Endpoints should allow dynamic destination name | christophd |
|  | [#257](https://github.com/citrusframework/citrus/issues/257) | Purge JMS queue action doesn’t support variable substitution | christophd |
|  | [#258](https://github.com/citrusframework/citrus/issues/258) | HTTP client send doesn’t support variable substitution for header names | s1hofmann |
|  | [#247](https://github.com/citrusframework/citrus/issues/247) | Charset cannot be set per file for resources | christophd |
|  | [#248](https://github.com/citrusframework/citrus/issues/248) | PlainTextValidator does not ignore whitespaces | christophd |
|  | [#249](https://github.com/citrusframework/citrus/issues/249) | Validation fails with null edge case | christophd |
|  | [#250](https://github.com/citrusframework/citrus/issues/250) | missing variable support in wait action file condition | christophd |
|  | [#260](https://github.com/citrusframework/citrus/issues/260) | custom web-driver is not working with citrus-selenium | christophd |
|  | [#233](https://github.com/citrusframework/citrus/issues/233) | Support Hamcrest matchers in header validation | christophd |
|  | [#234](https://github.com/citrusframework/citrus/issues/234) | Handle JMS priority header | christophd |
|  | [#228](https://github.com/citrusframework/citrus/issues/228) | Java DSL depends on citrus-selenium although declared optional | christophd |

## v2.7.1

2017-03-15

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | [#224](https://github.com/citrusframework/citrus/issues/224) | Add ignore validation matcher | christophd |
|  | [#216](https://github.com/citrusframework/citrus/issues/216) | Enabled mtomEnabled flag for soap send actions in Java DSL | chris-weber |
|  | [#214](https://github.com/citrusframework/citrus/issues/214) | Line separators in plain text validation | christophd |
|  | [#221](https://github.com/citrusframework/citrus/issues/221) | Overwriting TestContext in AbstractServer | christophd |
|  | [#197](https://github.com/citrusframework/citrus/issues/197) | Citrus validates text content although I did not tell it | christophd |
|  | [#218](https://github.com/citrusframework/citrus/issues/218) | Auto select message type for validation | christophd |
|  | [#217](https://github.com/citrusframework/citrus/issues/217) | Cucumber Http steps | christophd |
|  | [#213](https://github.com/citrusframework/citrus/issues/213) | Cucumber Selenium steps | christophd |
|  | [#212](https://github.com/citrusframework/citrus/issues/212) | Cucumber Docker steps | christophd |
|  | [#219](https://github.com/citrusframework/citrus/issues/219) | Customize default message type | christophd |
|  | [#201](https://github.com/citrusframework/citrus/issues/201) | Http header validation skipped | christophd |
|  | [#200](https://github.com/citrusframework/citrus/issues/200) | Maven Archetype for Citrus | christophd |
|  | [#211](https://github.com/citrusframework/citrus/issues/211) | Mix XML and Java DSL test methods | christophd |
|  | [#210](https://github.com/citrusframework/citrus/issues/210) | Fixed parentheses in examples for matchers | rhuss |
|  | [#209](https://github.com/citrusframework/citrus/issues/209) | Sporadic IllegalStateException | christophd |
|  | [#206](https://github.com/citrusframework/citrus/issues/206) | Link to templates was written wrong | christophd |
|  | [#204](https://github.com/citrusframework/citrus/issues/204) | StopTime action holding static state | christophd |

## v2.7

2017-02-01

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | [#133](https://github.com/citrusframework/citrus/issues/133) | Update to Java 8 | christophd |
|  | [#150](https://github.com/citrusframework/citrus/issues/150) | Kubernetes integration | christophd |
|  | [#68](https://github.com/citrusframework/citrus/issues/68) | Selenium support | christophd |
|  | [#188](https://github.com/citrusframework/citrus/issues/188) | MS SQL Compatibility fix | christophd |
|  | [#180](https://github.com/citrusframework/citrus/issues/180) | LoggingClientInterceptor gets disabled when some interceptor is set | christophd |
|  | [#163](https://github.com/citrusframework/citrus/issues/163) | Enable/disable before/after suite based on env parameter | christophd |
|  | [#193](https://github.com/citrusframework/citrus/issues/193) | WsAddressing header customization | christophd |
|  | [#192](https://github.com/citrusframework/citrus/issues/192) | Hamcrest validation matcher with numeric values | christophd |
|  | [#175](https://github.com/citrusframework/citrus/issues/175) | Add JsonPathDataDictionary | christophd |
|  | [#164](https://github.com/citrusframework/citrus/issues/164) | Add test behavior documentation | christophd |
|  | [#139](https://github.com/citrusframework/citrus/issues/139) | MessageConstructionInterceptor causes StackOverflowError | christophd |
|  | [#185](https://github.com/citrusframework/citrus/issues/185) | Always give current Json element in error messages | christophd |
|  | [#179](https://github.com/citrusframework/citrus/issues/179) | HTTP server autostart with JavaConfig fails | christophd |
|  | [#177](https://github.com/citrusframework/citrus/issues/177) | MailServerBuilder in Spring Java config not working | christophd |
|  | [#176](https://github.com/citrusframework/citrus/issues/176) | Exception when executing single Cucumber scenario | christophd |
|  | [#172](https://github.com/citrusframework/citrus/issues/172) | Simply copy byte array out of input stream | christophd |
|  | [#174](https://github.com/citrusframework/citrus/issues/174) | JsonMappingDataDictionary breaks non string values | christophd |
|  | [#166](https://github.com/citrusframework/citrus/issues/166) | Test fails with enabled global dictionary | christophd |
|  | [#167](https://github.com/citrusframework/citrus/issues/167) | Explicit dictionary vs. global dictionary message overwrite | christophd |
|  | [#162](https://github.com/citrusframework/citrus/issues/162) | Remove deprecated API | christophd |

## v2.6.2

2016-11-14

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | [#160](https://github.com/citrusframework/citrus/issues/160) | Escape variable expression syntax | christophd |
|  | [#159](https://github.com/citrusframework/citrus/issues/159) | Add custom servlet filters to http server | christophd |
|  | [#158](https://github.com/citrusframework/citrus/issues/158) | Support Gzip message compression | christophd |
|  | [#156](https://github.com/citrusframework/citrus/issues/156) | Add message wait condition | christophd |
|  | [#155](https://github.com/citrusframework/citrus/issues/155) | Add JsonPath function | christophd |
|  | [#154](https://github.com/citrusframework/citrus/issues/154) | Add Xpath function | christophd |
|  | [#147](https://github.com/citrusframework/citrus/issues/147) | Improve XSD schema documentation | christophd |
|  | [#146](https://github.com/citrusframework/citrus/issues/146) | Exception handling bug on forked actions | christophd |
|  | [#145](https://github.com/citrusframework/citrus/issues/145) | Gradle sample | christophd |
|  | [#142](https://github.com/citrusframework/citrus/issues/142) | DataProvider explicit name support | christophd |
|  | [#141](https://github.com/citrusframework/citrus/issues/141) | Validation of JMS SoapAction not working | christophd |
|  | [#137](https://github.com/citrusframework/citrus/issues/137) | Support dynamic endpoints uri for https | christophd |
|  | [#130](https://github.com/citrusframework/citrus/issues/130) | ignore Xpath only matches first element | christophd |
|  | [#128](https://github.com/citrusframework/citrus/issues/128) | escapeXml function still buggy | christophd |
|  | [#122](https://github.com/citrusframework/citrus/issues/122) | Add variables and test context support in static response adapter | christophd |
|  | [#118](https://github.com/citrusframework/citrus/issues/118) | EscapeXml function not working with comments | christophd |
|  | [#113](https://github.com/citrusframework/citrus/issues/113) | Add configurable XML serializer | christophd |
|  | [#112](https://github.com/citrusframework/citrus/issues/112) | Allow Http accept header setting | christophd |

## v2.6.1

2016-10-07

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | [#132](https://github.com/citrusframework/citrus/issues/132) | Support variable object path | christophd |
|  | [#129](https://github.com/citrusframework/citrus/issues/129) | Add JsonPathFunctions to variable extractor | christophd |
|  | [#126](https://github.com/citrusframework/citrus/issues/126) | Handle BLOB column values in sql query action | christophd |
|  | [#121](https://github.com/citrusframework/citrus/issues/121) | Add payload file resource in static response adapter | christophd |
|  | [#120](https://github.com/citrusframework/citrus/issues/120) | Http client annotation config | christophd |
|  | [#119](https://github.com/citrusframework/citrus/issues/119) | XHTML message validation XPath support | christophd |
|  | [#117](https://github.com/citrusframework/citrus/issues/117) | EscapeXml function not working with commas | christophd |
|  | [#116](https://github.com/citrusframework/citrus/issues/116) | Cucumber messaging steps ambiguously defined | christophd |
|  | [#115](https://github.com/citrusframework/citrus/issues/115) | TestRunnerComponent TestContext initialization | christophd |
|  | [#110 Before/after suite methods in java DSL](https://github.com/citrusframework/citrus/issues/110%20Before/after%20suite%20methods%20in%20java%20DSL) |   | christophd |
|  | [#109 Before test methods in Java DSL](https://github.com/citrusframework/citrus/issues/109%20Before%20test%20methods%20in%20Java%20DSL) |   | christophd |
|  | [#107](https://github.com/citrusframework/citrus/issues/107) | Documentation wrong XML tags | christophd |
|  | [#106](https://github.com/citrusframework/citrus/issues/106) | Documentation wait wrong argument in Java DSL | christophd |
|  | [#105](https://github.com/citrusframework/citrus/issues/105) | Documentation missing maven dependencies | christophd |

## v2.6

2016-06-27

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | [#101](https://tree.taiga.io/project/christophd-citrus/us/101) | NoSuchElementException with custom action container in test runner | christophd |
|  | [#100](https://tree.taiga.io/project/christophd-citrus/us/100) | Java DSL should support test behavior inside test container | christophd |
|  | [#57](https://tree.taiga.io/project/christophd-citrus/us/57) | Hamcrest matcher in iteration conditions | christophd |
|  | [#56](https://tree.taiga.io/project/christophd-citrus/us/56) | Cucumber BDD support | christophd |
|  | [#53](https://tree.taiga.io/project/christophd-citrus/us/53) | Spring RestDocs support | christophd |
|  | [#7](https://tree.taiga.io/project/christophd-citrus/us/7) | Zookeeper support | maherma |
|  | [#99](https://tree.taiga.io/project/christophd-citrus/us/99) | Set custom message type in Java DSL | christophd |
|  | [#97](https://tree.taiga.io/project/christophd-citrus/us/97) | Support configurable paths for reporters | christophd |
|  | [#96](https://tree.taiga.io/project/christophd-citrus/us/96) | Unique particle attribution #cos-nonambig violation in citrus-ws-testcase XSD | christophd |
|  | [#95](https://tree.taiga.io/project/christophd-citrus/us/95) | HttpStatus validation broken for BAD\_REQUEST status code | christophd |
|  | [#94](https://tree.taiga.io/project/christophd-citrus/us/94) | escapeXml() not working with ',' in sub-XML | christophd |
|  | [#93](https://tree.taiga.io/project/christophd-citrus/us/93) | Links to blogs on front page is 404 | christophd |

## v2.5.2

2016-04-01

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | [#50](https://tree.taiga.io/project/christophd-citrus/us/50) | Support Hamcrest matchers | christophd |
|  | [#49](https://tree.taiga.io/project/christophd-citrus/us/49) | Support Json object functions in JsonPath validation | christophd |
|  | [#47](https://tree.taiga.io/project/christophd-citrus/us/47) | BinaryBase64 message validator | christophd |
|  | [#46](https://tree.taiga.io/project/christophd-citrus/us/46) | Annotation config support for all modules | christophd |
|  | [#89](https://tree.taiga.io/project/christophd-citrus/us/89) | StringIndexOutOfBoundsException in XMLUtils.getTargetCharset() | christophd |
|  | [#90](https://tree.taiga.io/project/christophd-citrus/us/90) | Send binary messages with XML DSL | christophd |
|  | [#87](https://tree.taiga.io/project/christophd-citrus/us/87) | Validation matcher support in PlainTextMessageValidator | christophd |
|  | [#86](https://tree.taiga.io/project/christophd-citrus/us/86) | XML comments will counted as “normal” child element | christophd |
|  | [#85](https://tree.taiga.io/project/christophd-citrus/us/85) | XML comments before root element skip validation | christophd |
|  | [#84](https://tree.taiga.io/project/christophd-citrus/us/84) | Custom-Function, unclear Exception-Message | christophd |
|  | [#83](https://tree.taiga.io/project/christophd-citrus/us/83) | TestNG DataProvider and CitrusResource injection of TestRunner not working properly | christophd |
|  | [#82](https://tree.taiga.io/project/christophd-citrus/us/82) | Multithreaded selectors throw a ConcurrentModificationException | christophd |
|  | [#80](https://tree.taiga.io/project/christophd-citrus/us/80) | Empty message payload support in JSON data dictionary | christophd |
|  | [#79](https://tree.taiga.io/project/christophd-citrus/us/79) | SQL query file resource produces SQLSyntaxError | christophd |

## v2.5.1

2016-03-03

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | [#46](https://tree.taiga.io/project/christophd-citrus/us/46) | Annotation config support | christophd |
|  | [#41](https://tree.taiga.io/project/christophd-citrus/us/41) | Citrus main application class | christophd |
|  | [#78](https://tree.taiga.io/project/christophd-citrus/us/78) | Dynamic endpoints not working for http DSL | christophd |
|  | [#77](https://tree.taiga.io/project/christophd-citrus/us/77) | Missing 2.5 xsd references in spring.schemas | christophd |
|  | [#76](https://tree.taiga.io/project/christophd-citrus/us/76) | Nullpointer in after suite | christophd |
|  | [#74](https://tree.taiga.io/project/christophd-citrus/us/74) | MailServer stops on emtpy line | gucce |
|  | [#73](https://tree.taiga.io/project/christophd-citrus/us/73) | Cant mvn install citrus with Java 1.7 | christophd |
|  | [#70](https://tree.taiga.io/project/christophd-citrus/us/70) | Message payload lost for Http PATCH method | christophd |
|  | [#67](https://tree.taiga.io/project/christophd-citrus/us/67) | Form urlencoded marshaller using wrong xsd location | christophd |
|  | [#66](https://tree.taiga.io/project/christophd-citrus/us/66) | Empty Http request headers missing on server receive | christophd |
|  | [#65](https://tree.taiga.io/project/christophd-citrus/us/65) | Variable extractor not working in http:receive-response XML | christophd |

## v2.5

2016-01-28

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | [#39](https://tree.taiga.io/project/christophd-citrus/us/39) | TestContext injection | christophd |
|  | [#37](https://tree.taiga.io/project/christophd-citrus/us/37) | x-www-form-urlencoded message validator | christophd |
|  | [#62](https://tree.taiga.io/project/christophd-citrus/us/62) | DataDictionary not settable via Java DSL | christophd |
|  | [#61](https://tree.taiga.io/project/christophd-citrus/us/61) | Global scoped data dictionaries breaking message receipt | christophd |
|  | [#60](https://tree.taiga.io/project/christophd-citrus/us/60) | ClassPathResource name needs correction in User Guide | christophd |
|  | [#59](https://tree.taiga.io/project/christophd-citrus/us/59) | Docker action sharing docker command instance | christophd |
|  | [#58](https://tree.taiga.io/project/christophd-citrus/us/58) | JUnit4CitrusTestDesigner validateScript doesn’t work properly | christophd |
|  | [#55](https://tree.taiga.io/project/christophd-citrus/us/55) | x-www-form-urlencoded payload lost | christophd |
|  | [#50](https://tree.taiga.io/project/christophd-citrus/us/50) | allow variable value definition in cdata section | christophd |
|  | [#36](https://tree.taiga.io/project/christophd-citrus/us/36) | RMI support | christophd |
|  | [#34](https://tree.taiga.io/project/christophd-citrus/us/34) | Cleanup validation matcher support | maherma |
|  | [#32](https://tree.taiga.io/project/christophd-citrus/us/32) | Use Mockito instead of EasyMock | christophd |
|  | [#31](https://tree.taiga.io/project/christophd-citrus/us/31) | Date range validation matcher | maherma |
|  | [#29](https://tree.taiga.io/project/christophd-citrus/us/29) | Read file resource function | christophd |
|  | [#24](https://tree.taiga.io/project/christophd-citrus/us/24) | Timer action container | maherma |
|  | [#23](https://tree.taiga.io/project/christophd-citrus/us/23) | Optimize Jett-9 startup | maherma |
|  | [#17](https://tree.taiga.io/project/christophd-citrus/us/17) | Update to Vert.x 3.0 | maherma |

## v2.4

2015-11-03

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | [#47](https://tree.taiga.io/project/christophd-citrus/us/47) | JSON data dictionary throws NullPointerException | christophd |
|  | [#27](https://tree.taiga.io/project/christophd-citrus/us/27) | Validation callback with TestContext | christophd |
|  | [#26](https://tree.taiga.io/project/christophd-citrus/us/26) | Improved REST support | christophd |
|  | [#22](https://tree.taiga.io/project/christophd-citrus/us/22) | Wait-Condition Action | maherma |
|  | [#21](https://tree.taiga.io/project/christophd-citrus/us/21) | Camel route test actions | christophd |
|  | [#20](https://tree.taiga.io/project/christophd-citrus/us/20) | Http DELETE with payload | christophd |
|  | [#19](https://tree.taiga.io/project/christophd-citrus/us/19) | Purge endpoints action | christophd |
|  | [#14](https://tree.taiga.io/project/christophd-citrus/us/14) | Update plugin versions | christophd |
|  | [#13](https://tree.taiga.io/project/christophd-citrus/us/13) | Update dependency versions | christophd |
|  | [#12](https://tree.taiga.io/project/christophd-citrus/us/12) | Release archetypes to central | christophd |
|  | [#11](https://tree.taiga.io/project/christophd-citrus/us/11) | Release to Maven central | christophd |
|  | [#6](https://tree.taiga.io/project/christophd-citrus/us/6) | Docker support | christophd |

## v2.3

2015-08-18

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | [#45](https://citrusframework.atlassian.net/browse/CITRUS-45) | Assertion error in parallel not causing test case to fail | christophd |
|  | [#264](https://citrusframework.atlassian.net/browse/CITRUS-264) | Camel direct endpoint consumer caching | christophd |
|  | [#263](https://citrusframework.atlassian.net/browse/CITRUS-263) | Customize message validators | christophd |
|  | [#262](https://citrusframework.atlassian.net/browse/CITRUS-262) | Boolean expression evaluation in Java DSL | christophd |
|  | [#255](https://citrusframework.atlassian.net/browse/CITRUS-255) | Refactor Java DSL test action execution (TestRunner) | christophd |
|  | [#253](https://citrusframework.atlassian.net/browse/CITRUS-253) | Update Jetty version | maherma |
|  | [#248](https://citrusframework.atlassian.net/browse/CITRUS-248) | Websocket support | maherma |
|  | [#196](https://citrusframework.atlassian.net/browse/CITRUS-196) | JSONPath support | christophd |

## v2.2

2015-06-26

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | [#261](https://citrusframework.atlassian.net/browse/CITRUS-261) | Http server response message tracing | christophd |
|  | [#260](https://citrusframework.atlassian.net/browse/CITRUS-260) | Customize dynamic endpoint names | christophd |
|  | [#259](https://citrusframework.atlassian.net/browse/CITRUS-259) | Nullpointer in SoapMessageConverter | christophd |
|  | [#254](https://citrusframework.atlassian.net/browse/CITRUS-254) | Citrus annotation support in JUnit | christophd |
|  | [#252](https://citrusframework.atlassian.net/browse/CITRUS-252) | ANT tasks and tutorial | christophd |
|  | [#250](https://citrusframework.atlassian.net/browse/CITRUS-250) | Start/Stop server action | christophd |
|  | [#249](https://citrusframework.atlassian.net/browse/CITRUS-249) | Arquillian integration | christophd |
|  | [#245](https://citrusframework.atlassian.net/browse/CITRUS-245) | Iterating action container in loops | christophd |

## v2.1

2015-02-20

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | [#244](https://citrusframework.atlassian.net/browse/CITRUS-244) | Keep SOAP envelope for incoming requests | christophd |
|  | [#243](https://citrusframework.atlassian.net/browse/CITRUS-243) | Ssh request/response XSD schema | christophd |
|  | [#242](https://citrusframework.atlassian.net/browse/CITRUS-242) | WSDL includes not working in schema validation | christophd |
|  | [#241](https://citrusframework.atlassian.net/browse/CITRUS-241) | SOAP MTOM support | christophd |
|  | [#240](https://citrusframework.atlassian.net/browse/CITRUS-240) | Missing Java 7 requirements in user guide | christophd |
|  | [#239](https://citrusframework.atlassian.net/browse/CITRUS-239) | Java test action cahing String\[\] method parameters | christophd |
|  | [#238](https://citrusframework.atlassian.net/browse/CITRUS-238) | Conversion exception when logging object message payloads | christophd |
|  | [#237](https://citrusframework.atlassian.net/browse/CITRUS-237) | TestNG data provider handling | christophd |
|  | [#236](https://citrusframework.atlassian.net/browse/CITRUS-236) | Fallback endpoint adapter not settable | christophd |
|  | [#235](https://citrusframework.atlassian.net/browse/CITRUS-235) | SOAP 1.2 server support missing | christophd |
|  | [#208](https://citrusframework.atlassian.net/browse/CITRUS-208) | Namespaces lost in SOAP envelope | christophd |
|  | [#206](https://citrusframework.atlassian.net/browse/CITRUS-206) | Mail message payload namespace | christophd |
|  | [#193](https://citrusframework.atlassian.net/browse/CITRUS-193) | Improve TestNG data provider documentation | christophd |

## v2.0

2014-11-01

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | [#234](https://citrusframework.atlassian.net/browse/CITRUS-234) | Remove deprecated classes | christophd |
|  | [#233](https://citrusframework.atlassian.net/browse/CITRUS-233) | Separate citrus-jms module | christophd |
|  | [#232](https://citrusframework.atlassian.net/browse/CITRUS-232) | Use message converter pattern | christophd |
|  | [#231](https://citrusframework.atlassian.net/browse/CITRUS-231) | Schema validation on xs:any | christophd |
|  | [#230](https://citrusframework.atlassian.net/browse/CITRUS-230) | Upgrade to Spring 4.x | christophd |
|  | [#229](https://citrusframework.atlassian.net/browse/CITRUS-229) | Update dependency and Maven plugin versions | christophd |
|  | [#228](https://citrusframework.atlassian.net/browse/CITRUS-228) | TestNG parameters in Java DSL | christophd |
|  | [#227](https://citrusframework.atlassian.net/browse/CITRUS-227) | Use TestContext in validation matcher interface | christophd |
|  | [#226](https://citrusframework.atlassian.net/browse/CITRUS-226) | Use TestContext in function interface | christophd |
|  | [#225](https://citrusframework.atlassian.net/browse/CITRUS-225) | Create variable validation matcher | christophd |
|  | [#224](https://citrusframework.atlassian.net/browse/CITRUS-224) | Namespace context configuration component | christophd |
|  | [#223](https://citrusframework.atlassian.net/browse/CITRUS-223) | Correlate messages by default | christophd |
|  | [#222](https://citrusframework.atlassian.net/browse/CITRUS-222) | Multiple SOAP attachments | christophd |
|  | [#221](https://citrusframework.atlassian.net/browse/CITRUS-221) | Multiple SOAP header fragments | christophd |
|  | [#220](https://citrusframework.atlassian.net/browse/CITRUS-220) | Data dictionary schema component | christophd |
|  | [#219](https://citrusframework.atlassian.net/browse/CITRUS-219) | Auto sleep in milliseconds | christophd |
|  | [#218](https://citrusframework.atlassian.net/browse/CITRUS-218) | Sleep action in milliseconds | christophd |
|  | [#217](https://citrusframework.atlassian.net/browse/CITRUS-217) | Rework MessageListener interface | christophd |
|  | [#216](https://citrusframework.atlassian.net/browse/CITRUS-216) | Log Citrus version | christophd |
|  | [#215](https://citrusframework.atlassian.net/browse/CITRUS-215) | Rework root application context | christophd |
|  | [#214](https://citrusframework.atlassian.net/browse/CITRUS-214) | ValidationMatcher XML schema component | christophd |
|  | [#213](https://citrusframework.atlassian.net/browse/CITRUS-213) | Function library component | christophd |
|  | [#212](https://citrusframework.atlassian.net/browse/CITRUS-212) | Sequence after test component | christophd |
|  | [#211](https://citrusframework.atlassian.net/browse/CITRUS-211) | Sequence before/after suite components | christophd |
|  | [#210](https://citrusframework.atlassian.net/browse/CITRUS-210) | Rework sample applications | christophd |
|  | [#209](https://citrusframework.atlassian.net/browse/CITRUS-209) | Rework Maven plugin | christophd |
|  | [#188](https://citrusframework.atlassian.net/browse/CITRUS-188) | Fail fast when validator is missing | christophd |
|  | [#171](https://citrusframework.atlassian.net/browse/CITRUS-171) | Ftp server adapter | christophd |
|  | [#191](https://citrusframework.atlassian.net/browse/CITRUS-191) | JMS Soap message converter | christophd |
|  | [#90](https://citrusframework.atlassian.net/browse/CITRUS-90) | Citrus Jms header mapper | christophd |

## v1.4.1

2014-07-11

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | [#207](https://citrusframework.atlassian.net/browse/CITRUS-207) | Dynamic endpoint components | christophd |
|  | [#205](https://citrusframework.atlassian.net/browse/CITRUS-205) | Apache Camel support | christophd |
|  | [#203](https://citrusframework.atlassian.net/browse/CITRUS-203) | Vert.x support | christophd |
|  | [#202](https://citrusframework.atlassian.net/browse/CITRUS-202) | Missing soap must understand interceptor support | christophd |
|  | [#201](https://citrusframework.atlassian.net/browse/CITRUS-201) | Custom interceptors in citrus-ws server component not loaded | christophd |

## v1.4

2014-05-02

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | [#200](https://citrusframework.atlassian.net/browse/CITRUS-200) | Global variables component | christophd |
|  | [#199](https://citrusframework.atlassian.net/browse/CITRUS-199) | Auto sleep < 1 second | christophd |
|  | [#198](https://citrusframework.atlassian.net/browse/CITRUS-198) | JSON text validator strict mode | christophd |
|  | [#197](https://citrusframework.atlassian.net/browse/CITRUS-197) | Attachment spelling in Java DSL | christophd |
|  | [#195](https://citrusframework.atlassian.net/browse/CITRUS-195) | Java DSL Http specific send options | christophd |
|  | [#194](https://citrusframework.atlassian.net/browse/CITRUS-194) | Misleading create variables action in Java DSL | christophd |
|  | [#192](https://citrusframework.atlassian.net/browse/CITRUS-192) | Nested anonymous test actions fail | christophd |
|  | [#190](https://citrusframework.atlassian.net/browse/CITRUS-190) | Dokumentation FTP adapter description | christophd |
|  | [#187](https://citrusframework.atlassian.net/browse/CITRUS-187) | Class cast exceptions when using object variable value | christophd |
|  | [#186](https://citrusframework.atlassian.net/browse/CITRUS-186) | AssertionErrors not handled | christophd |
|  | [#185](https://citrusframework.atlassian.net/browse/CITRUS-185) | SSHClient with just username/password | christophd |
|  | [#184](https://citrusframework.atlassian.net/browse/CITRUS-184) | Mail adapter | christophd |
|  | [#183](https://citrusframework.atlassian.net/browse/CITRUS-183) | SOAP Http Uri as header | christophd |
|  | [#166](https://citrusframework.atlassian.net/browse/CITRUS-166) | XML data dictionary | christophd |

## v1.3.1

2013-09-06

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | [#182](https://citrusframework.atlassian.net/browse/CITRUS-182) | Support multiple test methods in Java DSL TestBuilder class | christophd |
|  | [#181](https://citrusframework.atlassian.net/browse/CITRUS-181) | Add true/false to BooleanExpressionParser | christophd |
|  | [#180](https://citrusframework.atlassian.net/browse/CITRUS-180) | Attribute validation xsi:type namespace dependent | christophd |
|  | [#179](https://citrusframework.atlassian.net/browse/CITRUS-179) | XHTML user guide missing tidy dependency | christophd |
|  | [#178](https://citrusframework.atlassian.net/browse/CITRUS-178) | Groovy message header validation skipped | christophd |
|  | [#177](https://citrusframework.atlassian.net/browse/CITRUS-177) | ProcessContents strategy for xs:any elements in testcase.xsd | christophd |
|  | [#176](https://citrusframework.atlassian.net/browse/CITRUS-176) | Improve message dispatching handler | christophd |
|  | [#175](https://citrusframework.atlassian.net/browse/CITRUS-175) | Empty control message disables validation | christophd |
|  | [#174](https://citrusframework.atlassian.net/browse/CITRUS-174) | JAXBHelperImpl using jdk internal NamespacePrefixMapper | christophd |
|  | [#173](https://citrusframework.atlassian.net/browse/CITRUS-173) | MatchWeekday function | christophd |
|  | [#172](https://citrusframework.atlassian.net/browse/CITRUS-172) | ChangeDate function | christophd |
|  | [#169](https://citrusframework.atlassian.net/browse/CITRUS-169) | FileUtils read to String encoding | christophd |
|  | [#168](https://citrusframework.atlassian.net/browse/CITRUS-168) | Add XSD schema repository bean definition parser | christophd |
|  | [#167](https://citrusframework.atlassian.net/browse/CITRUS-167) | Move message constructing interceptor to base interface | christophd |

## v1.3

2013-04-01

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | [#165](https://citrusframework.atlassian.net/browse/CITRUS-165) | Add Http params to basic authentication | christophd |
|  | [#164](https://citrusframework.atlassian.net/browse/CITRUS-164) | Support Jetty server with security handler | christophd |
|  | [#163](https://citrusframework.atlassian.net/browse/CITRUS-163) | Support multiple SOAP fault detail elements | christophd |
|  | [#162](https://citrusframework.atlassian.net/browse/CITRUS-162) | Random number function leading zero numbers | christophd |
|  | [#161](https://citrusframework.atlassian.net/browse/CITRUS-161) | SOAP 1.2 fault detail validation | christophd |
|  | [#160](https://citrusframework.atlassian.net/browse/CITRUS-160) | CurrentDateFunction not threadsafe with custom date format pattern | christophd |
|  | [#159](https://citrusframework.atlassian.net/browse/CITRUS-159) | MessageSelectorBuilder breaks with ‘A’ ‘N’ ‘D’ characters | christophd |
|  | [#158](https://citrusframework.atlassian.net/browse/CITRUS-158) | Http error code simulation | christophd |
|  | [#157](https://citrusframework.atlassian.net/browse/CITRUS-157) | SSH adapter for mocking SSH requests | roland |
|  | [#156](https://citrusframework.atlassian.net/browse/CITRUS-156) | Extend schema repository with pattern resolver | christophd |
|  | [#155](https://citrusframework.atlassian.net/browse/CITRUS-155) | Add WSDL support for schema repository | christophd |
|  | [#154](https://citrusframework.atlassian.net/browse/CITRUS-154) | Add SOAP fault actor support | christophd |
|  | [#153](https://citrusframework.atlassian.net/browse/CITRUS-153) | Test actors | christophd |
|  | [#152](https://citrusframework.atlassian.net/browse/CITRUS-152) | JUnit test execution broken | christophd |
|  | [#151](https://citrusframework.atlassian.net/browse/CITRUS-151) | Resolve function throwing StringIndexOutOfBounds | christophd |
|  | [#150](https://citrusframework.atlassian.net/browse/CITRUS-150) | WebServiceEndpoint - NullPointerException when there´s no response | christophd |
|  | [#149](https://citrusframework.atlassian.net/browse/CITRUS-149) | XPath breaks message selector with “=” character | christophd |
|  | [#148](https://citrusframework.atlassian.net/browse/CITRUS-148) | Java action with String argument type | christophd |
|  | [#147](https://citrusframework.atlassian.net/browse/CITRUS-147) | Comma character breaks concat function | christophd |
|  | [#146](https://citrusframework.atlassian.net/browse/CITRUS-146) | Support variables in file resource paths | christophd |
|  | [#145](https://citrusframework.atlassian.net/browse/CITRUS-145) | JSONArray as top level element | christophd |
|  | [#143](https://citrusframework.atlassian.net/browse/CITRUS-143) | SOAP fault detail schema validation | christophd |
|  | [#142](https://citrusframework.atlassian.net/browse/CITRUS-142) | Add new test action for running ANT build targets | christophd |
|  | [#91](https://citrusframework.atlassian.net/browse/CITRUS-91) | JUnit samples | christophd |
|  | [#84](https://citrusframework.atlassian.net/browse/CITRUS-84) | JMS durable subscribers | christophd |
|  | [#82](https://citrusframework.atlassian.net/browse/CITRUS-82) | Fork Http send action | christophd |
|  | [#68](https://citrusframework.atlassian.net/browse/CITRUS-68) | Java DSL for writing test cases | christophd |

## v1.2

2012-07-05

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | [#368](368) | Add XML validation matcher | christophd |
|  | [#367](367) | Add JSON slurper Groovy validation support | danielp |
|  | [#366](366) | Fixed issue with JSONArray and simple object values | christophd |
|  | [#365](365) | Message tracing log files | christophd |
|  | [#364](364) | Schema mappings on receive action definition | christophd |
|  | [#363](363) | Typed message headers | christophd |
|  | [#362](362) | Purge message channel action | christophd |
|  | [#361](361) | Schema mapping strategy chain | christophd |
|  | [#360](360) | Root QName schema mapping strategy | christophd |
|  | [#359](359) | Local host address function | christophd |
|  | [#358](358) | Function for digest authentication header creation | christophd |
|  | [#356](356) | Message selector support for message channels | christophd |
|  | [#357](357) | Root QName message selector on message channels | christophd |
|  | [#355](355) | Fixed JBoss Maven repository | christophd |
|  | [#352](352) | Upgrade to Spring 3.1.1 | christophd |
|  | [#353](353) | Upgrade to Spring WS 2.1.0 | christophd |
|  | [#354](354) | Upgrade to Spring Integration 2.1.2 | christophd |
|  | [#348](348) | Custom validation matchers | cwied |
|  | [#339](339) | Work on Sonar reported warnings | christophd |
|  | [#362](362) | Do not use ParseException | christophd |
|  | [#331](331) | Custom actions tutorial | jza |
|  | [#346](346) | Validation matchers | cwied |
|  | [#400](400) | Validate REST Http error status codes | christophd |
|  | [#369](369) | Write blog entry on TestNG parameter support | christophd |
|  | [#363](363) | Unknown test error reporting | christophd |
|  | [#366](366) | Documentation bug on JmsConnectingMessageHandler package | christophd |
|  | [#301](301) | Variable support in Java action | christophd |
|  | [#367](367) | Setter on messaging template attribute in message-channel sender/receiver | christophd |
|  | [#365](365) | property marker escaping in HTML reporter | christophd |
|  | [#364](364) | JSON null value validation | christophd |
|  | [#312](312) | REST support (client and server side) | christophd |
|  | [#247](247) | Autowired tasks before/after suite | christophd |
|  | [#248](248) | TestNG parameter as variables | christophd |
|  | [#299](299) | Maven3 support | christophd |
|  | [#300](300) | Update Maven plugin versions | christophd |
|  | [#361](361) | Fixed Http server connections from other machines | christophd |
|  | [#316](316) | Mime headers in SOAP client | christophd |
|  | [#303](303) | Fork mode for SOAP message sending | christophd |
|  | [#317](317) | Create variable from Groovy script | jblipphaus |
|  | [#314](314) | HTML test report | philkom |
|  | [#323](323) | Citrus Maven archetype | christophd |
|  | [#350](350) | Variable support in templates | christophd |
|  | [#330](330) | Groovy SQL result set validation | christophd |
|  | [#347](347) | Custom imports in Groovy scripts | christophd |
|  | [#349](349) | Objects as test variables | christophd |
|  | [#344](344) | Plain text message validator | christophd |
|  | [#343](343) | JSON message validator | christophd |
|  | [#345](345) | No XML specifica in TestContext | christophd |
|  | [#324](324) | Multi-line SQL validation stmts | philkom |
|  | [#322](322) | onFinish() of JUnitReporter called too late | christophd |
|  | [#342](342) | Global namespace mappings for XPath | christophd |
|  | [#195](195) | Validate namespaces support is broken | christophd |
|  | [#336](336) | Support message channel name resolving | christophd |
|  | [#321](321) | Add custom connectors to Citrus Jetty server | christophd |
|  | [#338](338) | WsAddressing support in Soap message sender | christophd |
|  | [#308](308) | Maven plugin for test generation from WSDL and XSD | christophd |
|  | [#334](334) | Dynamic Http endpoint uri resolver | christophd |
|  | [#333](333) | Dynamic SOAP endpoint uri resolver | christophd |
|  | [#332](332) | Handle errors in before suite/class annotated methods | christophd |
|  | [#325](325) | Log SOAP client errors properly | christophd |
|  | [#328](328) | Handle and log errors during ApplicationContext setup | christophd |
|  | [#329](329) | Log SOAP messages in pure nature | christophd |
|  | [#320](320) | CDATA vs. any-element | philkom |
|  | [#139](139) | Dependency cleanup and version updates | christophd |
|  | [#315](315) | HTTP headers in SOAP message validation | christophd |
|  | [#241](241) | Validate multiple db rows | philkom |
|  | [#305](305) | Groovy XML message validation | philkom |
|  | [#306](306) | Groovy MarkupBuilder | philkom |
|  | [#304](304) | TestContext in Groovy action | philkom |
|  | [#272](272) | Variable support in property loader | christophd |

## v1.1

2010-08-12

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | [#313](313) | Log message when validation fails | maherma |
|  | [#290](290) | Log XSD schema validation errors properly | maherma |
|  | [#297](297) | SubstringAfterFunction | cwied |
|  | [#296](296) | Attachment support for webservice replies | cwied |
|  | [#295](295) | Support for namespace uri containing “xmlns” phrase | christophd |
|  | [#287](287) | SOAP header XML support | christophd |
|  | [#246](246) | MessageChannelConnecting MessageHandler | christophd |
|  | [#294](294) | Template parameter variable support | dimovelev |
|  | [#293](293) | Template parameter as CDATA | dimovelev |
|  | [#292](292) | MapValueFunction | dimovelev |
|  | [#291](291) | RandomEnumValueFunction | dimovelev |
|  | [#286](286) | Ignore placeholder | christophd |
|  | [#289](289) | Fixed Spring wiring bug in AbstractTestNGCitrusTest in test set up methods | maherma |
|  | [#288](288) | Support setting variables in TestNG tests | maherma |
|  | [#285](285) | Finally block not executed in failure state | christophd |
|  | [#284](284) | Provide line numbers in failure messages | christophd |
|  | [#283](283) | Improve exception tracing in parallel container | christophd |
|  | [#191](191) | TestExecutionAspect not working | christophd |
|  | [#268](268) | NPE in ws:receive without attachment data | christophd |
|  | [#281](281) | XPath result type support (boolean, string, number, node) | christophd |
|  | [#277](277) | XML namespace context support in XPath expressions | christophd |
|  | [#274](274) | Added SOAP fault support for sending SOAP responses | christophd |
|  | [#273](273) | XML processing instruction in inline XML data | christophd |
|  | [#271](271) | citrus-ant-tasks Unix file path translation | christophd |
|  | [#270](270) | Automatic UTF-8 to UTF-16 conversion when sending messages | christophd |
|  | [#269](269) | Receive timeout ignored when using message selector string | christophd |
|  | [#244](244) | Purge Jms queues - adjust receive timeout | christophd |
|  | [#243](243) | Premature EOF in Citrus WS endpoint | christophd |
|  | [#226](226) | SOAP header to JMS header conversion using WebLogic JMS Server | christophd |
|  | [#240](240) | Read database values to variables without validation | christophd |
|  | [#237](237) | Variable replacement in file resource | christophd |
|  | [#236](236) | Handle large SOAP attachments | christophd |
|  | [#235](235) | Inline attachment data setter in ws:send | christophd |
|  | [#222](222) | Template parameter in parallel container | christophd |
|  | [#227](227) | Overwrite message validator instance in test case | christophd |
|  | [#225](225) | Validate SOAP attachment with unknown content-id | christophd |
|  | [#224](224) | Set SOAP attachment validator in test case | christophd |
|  | [#196](196) | Add documentation for auto-sleep in repeat-on-error-until-true | christophd |
|  | [#194](194) | Add documentation for Groovy support | christophd |
|  | [#221](221) | JMS to SOAP header conversion | christophd |
|  | [#220](220) | Purge JMS queue destinations (JNDI support) | christophd |
|  | [#219](219) | Validating SOAP attachments | christophd |
|  | [#216](216) | Improved JMS Topic support in sender/receiver | christophd |
|  | [#217](217) | Fixed sender/receiver configuration when using JMS topics | christophd |
|  | [#215](215) | Parallel container failing meaningful when handling single exception | christophd |
|  | [#212](212) | JMSTemplate interference with default destination setting | christophd |
|  | [#210](210) | Creating new test cases with ant | christophd |
|  | [#211](211) | SOAP header mapping for WSEndpoint implementation | christophd |
|  | [#205](205) | Receive timeout configuration not compliant with PropertyPlaceholderConfigurer | christophd |
|  | [#207](207) | Sync reply destination holder not threadsafe | christophd |
|  | [#206](206) | Sync reply message handler not threadsafe | christophd |
|  | [#208](208) | JMS receiver ignoring timeout setting when adding JMS selector | christophd |
|  | [#203](203) | Sending SOAP attachments as a client | christophd |
|  | [#189](189) | SOAP Fault validation | christophd |
|  | [#187](187) | Extended exception validation | christophd |
|  | [#204](204) | Generate test documentation in Excel | christophd |
|  | [#202](202) | Extend test case meta-info with custom elements | christophd |
|  | [#201](201) | Write custom actions / extend test case with custom actions | christophd |
|  | [#213](213) | Interactive test creation in Maven plugin | christophd |
|  | [#214](214) | Interactive Excel doc generation in Maven plugin | christophd |
|  | [#186](186) | XML validation - fixed assert error messages | christophd |
|  | [#184](184) | Avoid lower case test names | christophd |
|  | [#183](183) | Set targetPackage for test creation in Maven plugin | christophd |
|  | [#185](185) | Parallel container not failing correctly | christophd |

## v1.0

2009-09-25

| Type | Id | Changes | By |
| --- | --- | --- | --- |
|  | [#xxx](xxx) | Switch to Maven build system | christophd |
|  | [#xxx](xxx) | Code refactoring | christophd |
|  | [#xxx](xxx) | Documentation update | christophd |
|  | [#xxx](xxx) | Installation process | christophd |
|  | [#xxx](xxx) | Maven plugin for test case creation | christophd |
|  | [#xxx](xxx) | Citrus ANT tasks | christophd |
|  | [#xxx](xxx) | Custom Spring 2.x XML configuration schema | christophd |

## Release 0.0.0 / 2006-05-01

-   Internal usage at ConSol
-   Birthday!