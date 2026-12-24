# Microsoft.Insights @ 2024-02-01

## Function metrics (Microsoft.Insights@2024-02-01)
* **Resource**: Microsoft.Insights
* **ApiVersion**: 2024-02-01
* **Input**: [SubscriptionScopeMetricsRequestBodyParameters](#subscriptionscopemetricsrequestbodyparameters)
* **Output**: [Response](#response)

## LocalizableString
### Properties
* **localizedValue**: string: the locale specific value.
* **value**: string (Required): the invariant value.

## MetadataValue
### Properties
* **name**: [LocalizableString](#localizablestring): The name of the metadata.
* **value**: string: The value of the metadata.

## Metric
### Properties
* **displayDescription**: string: Detailed description of this metric.
* **errorCode**: string: 'Success' or the error details on query failures for this metric.
* **errorMessage**: string: Error message encountered querying this specific metric.
* **id**: string (Required): The metric Id.
* **name**: [LocalizableString](#localizablestring) (Required): The name and the display name of the metric, i.e. it is localizable string.
* **timeseries**: [TimeSeriesElement](#timeserieselement)[] (Required): The time series returned when a data query is performed.
* **type**: string (Required): The resource type of the metric resource.
* **unit**: 'BitsPerSecond' | 'ByteSeconds' | 'Bytes' | 'BytesPerSecond' | 'Cores' | 'Count' | 'CountPerSecond' | 'MilliCores' | 'MilliSeconds' | 'NanoCores' | 'Percent' | 'Seconds' | 'Unspecified' | string (Required): The unit of the metric.

## MetricValue
### Properties
* **average**: int: The average value in the time range.
* **count**: int: The number of samples in the time range. Can be used to determine the number of values that contributed to the average value.
* **maximum**: int: The greatest value in the time range.
* **minimum**: int: The least value in the time range.
* **timeStamp**: string (Required): The timestamp for the metric value in ISO 8601 format.
* **total**: int: The sum of all of the values in the time range.

## Response
### Properties
* **cost**: int {minValue: 0}: The integer value representing the relative cost of the query.
* **interval**: string: The interval (window size) for which the metric data was returned in ISO 8601 duration format with a special case for 'FULL' value that returns single datapoint for entire time span requested (*Examples: PT15M, PT1H, P1D, FULL*).
This may be adjusted and different from what was originally requested if AutoAdjustTimegrain=true is specified. This is not present if a metadata request was made.
* **namespace**: string: The namespace of the metrics being queried
* **resourceregion**: string: The region of the resource being queried for metrics.
* **timespan**: string (Required): The timespan for which the data was retrieved. Its value consists of two datetimes concatenated, separated by '/'.  This may be adjusted in the future and returned back from what was originally requested.
* **value**: [Metric](#metric)[] (Required): The value of the collection.

## SubscriptionScopeMetricsRequestBodyParameters
### Properties
* **aggregation**: string: The list of aggregation types (comma separated) to retrieve.
* **autoAdjustTimegrain**: bool: When set to true, if the timespan passed in is not supported by this metric, the API will return the result using the closest supported timespan. When set to false, an error is returned for invalid timespan parameters. Defaults to false.
* **filter**: string: The **$filter** is used to reduce the set of metric data returned.<br>Example:<br>Metric contains metadata A, B and C.<br>- Return all time series of C where A = a1 and B = b1 or b2<br>**$filter=A eq ‘a1’ and B eq ‘b1’ or B eq ‘b2’ and C eq ‘*’**<br>- Invalid variant:<br>**$filter=A eq ‘a1’ and B eq ‘b1’ and C eq ‘*’ or B = ‘b2’**<br>This is invalid because the logical or operator cannot separate two different metadata names.<br>- Return all time series where A = a1, B = b1 and C = c1:<br>**$filter=A eq ‘a1’ and B eq ‘b1’ and C eq ‘c1’**<br>- Return all time series where A = a1<br>**$filter=A eq ‘a1’ and B eq ‘*’ and C eq ‘*’**.
* **interval**: string: The interval (i.e. timegrain) of the query in ISO 8601 duration format. Defaults to PT1M. Special case for 'FULL' value that returns single datapoint for entire time span requested.
*Examples: PT15M, PT1H, P1D, FULL*
* **metricNames**: string: The names of the metrics (comma separated) to retrieve.
* **metricNamespace**: string: Metric namespace where the metrics you want reside.
* **orderBy**: string: The aggregation to use for sorting results and the direction of the sort.
Only one order can be specified.
Examples: sum asc.
* **resultType**: 'Data' | 'Metadata' | string: Reduces the set of data collected. The syntax allowed depends on the operation. See the operation's description for details.
* **rollUpBy**: string: Dimension name(s) to rollup results by. For example if you only want to see metric values with a filter like 'City eq Seattle or City eq Tacoma' but don't want to see separate values for each city, you can specify 'RollUpBy=City' to see the results for Seattle and Tacoma rolled up into one timeseries.
* **timespan**: string: The timespan of the query. It is a string with the following format 'startDateTime_ISO/endDateTime_ISO'.
* **top**: int: The maximum number of records to retrieve.
Valid only if $filter is specified.
Defaults to 10.
* **validateDimensions**: bool: When set to false, invalid filter parameter values will be ignored. When set to true, an error is returned for invalid filter parameters. Defaults to true.

## TimeSeriesElement
### Properties
* **data**: [MetricValue](#metricvalue)[]: An array of data points representing the metric values.  This is only returned if a result type of data is specified.
* **metadatavalues**: [MetadataValue](#metadatavalue)[]: The metadata values returned if $filter was specified in the call.

