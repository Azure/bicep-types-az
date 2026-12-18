# Microsoft.ResourceGraph @ 2021-06-01-preview

## Function resourcesHistory (Microsoft.ResourceGraph@2021-06-01-preview)
* **Resource**: Microsoft.ResourceGraph
* **ApiVersion**: 2021-06-01-preview
* **Input**: [ResourcesHistoryRequest](#resourceshistoryrequest)
* **Output**: [ResourcesHistoryResult](#resourceshistoryresult)

## DateTimeInterval
### Properties
* **end**: string (Required): A datetime indicating the exclusive/open end of the time interval, i.e. `[start, `**`end`**`)`. Specifying an `end` that occurs chronologically before `start` will result in an error.
* **start**: string (Required): A datetime indicating the inclusive/closed start of the time interval, i.e. `[`**`start`**`, end)`. Specifying a `start` that occurs chronologically after `end` will result in an error.

## ResourcesHistoryRequest
### Properties
* **managementGroups**: string[]: Azure management groups against which to execute the query. Example: [ 'mg1', 'mg2' ]
* **options**: [ResourcesHistoryRequestOptions](#resourceshistoryrequestoptions): The history request evaluation options
* **query**: string: The resources query.
* **subscriptions**: string[]: Azure subscriptions against which to execute the query.

## ResourcesHistoryRequestOptions
### Properties
* **$skip**: int {minValue: 0}: The number of rows to skip from the beginning of the results. Overrides the next page offset when ```$skipToken``` property is present.
* **$skipToken**: string: Continuation token for pagination, capturing the next page size and offset, as well as the context of the query.
* **$top**: int {minValue: 1, maxValue: 1000}: The maximum number of rows that the query should return. Overrides the page size when ```$skipToken``` property is present.
* **interval**: [DateTimeInterval](#datetimeinterval): The time interval used to fetch history.
* **resultFormat**: 'objectArray' | 'table': Defines in which format query result returned.

## ResourcesHistoryResult
### Properties
### Additional Properties
* **Additional Properties Type**: any

