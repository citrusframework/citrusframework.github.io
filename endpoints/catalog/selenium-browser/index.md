# ![](/img/icons/selenium.png) SeleniumBrowser

Automates browser interactions through Selenium WebDriver.

citrus-selenium Selenium 5.2.1

* * *

## Configuration Properties

### Common

| Property | Type | Description |
| --- | --- | --- |
| `arguments` | `array[string]` | Additional browser command-line arguments. |
| `headless` | `boolean` | When enabled the browser runs without a visible window. |
| `javaScript` | `boolean` | When enabled the browser supports JavaScript. |
| `name` | `string` | The name of the endpoint |
| `pageLoadTimeout` | `integer` | The page load timeout in milliseconds. |
| `remoteServerUrl` | `string` | The remote server URL. |
| `scriptTimeout` | `integer` | The script timeout in milliseconds. |
| `startPage` | `string` | The URL to the start page. |
| `timeout` | `integer` | The browser timeout. |
| `type` | `string` | The Selenium browser type. |
| `windowSize` | `string` | The browser window size in the form WIDTHxHEIGHT. |

### Advanced

| Property | Type | Description |
| --- | --- | --- |
| `eventListeners` | `array[string]` | Sets the list of event listeners. |
| `version` | `string` | The browser version. |
| `webDriver` | `string` | Sets a custom web driver as a bean reference. |

### Firefox

| Property | Type | Description |
| --- | --- | --- |
| `profile` | `string` | The Firefox profile. |