# ![](/img/icons/kafka.png) KafkaAsynchronous

Exchanges messages with Apache Kafka topics, supporting asynchronous and synchronous communication.

citrus-kafka Kafka 5.2.1

* * *

## Configuration Properties

### Common

| Property | Type | Description |
| --- | --- | --- |
| `bootstrapServers` | `string` | Sets the Kafka bootstrap servers. |
| `name` | `string` | The name of the endpoint |
| `partition` | `integer` | Sets the Kafka topic partition. |
| `server` | `string` | Sets the Kafka bootstrap server. |
| `topic` | `string` | Sets the Kafka topic. |

### Advanced

| Property | Type | Description |
| --- | --- | --- |
| `clientId` | `string` | Sets the client id used to connect to the Kafka server. |
| `headerMapper` | `string` | Sets the Kafka header mapper. |
| `messageConverter` | `string` | Sets the message converter as a bean reference. |

### Consume

| Property | Type | Description |
| --- | --- | --- |
| `autoCommit` | `boolean` | Sets auto commit handling for this endpoint. |
| `autoCommitInterval` | `integer` | Sets the auto commit interval. |
| `consumerGroup` | `string` | Sets the consumer group used by the endpoint. |
| `consumerProperties` | `object` | Sets the Kafka consumer properties. |
| `offsetReset` | `string` | Sets the offset reset. |
| `timeout` | `integer` | Sets the Kafka consumer timeout. |
| `useThreadSafeConsumer` | `boolean` | Sets thread safe consumer option for this endpoint. |

### Deserialize

| Property | Type | Description |
| --- | --- | --- |
| `keyDeserializer` | `string` | Sets the fully qualified key deserializer type class name. |
| `valueDeserializer` | `string` | Sets the fully qualified value deserializer type class name. |

### Serialize

| Property | Type | Description |
| --- | --- | --- |
| `keySerializer` | `string` | Sets the fully qualified key serializer type class name. |
| `valueSerializer` | `string` | Sets the fully qualified value serializer type class name. |

### Produce

| Property | Type | Description |
| --- | --- | --- |
| `producerProperties` | `object` | Sets the Kafka producer properties. |