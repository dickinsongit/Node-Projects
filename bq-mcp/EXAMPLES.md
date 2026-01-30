# Example usage of BigQuery MCP Server

This file demonstrates how to use the BigQuery MCP server to interact with BigQuery.

## Prerequisites

1. Set up Google Cloud authentication:
   ```bash
   gcloud auth application-default login
   # OR
   export GOOGLE_APPLICATION_CREDENTIALS=/path/to/service-account-key.json
   ```

2. Set your project ID:
   ```bash
   export GOOGLE_CLOUD_PROJECT=your-project-id
   ```

3. Build the server:
   ```bash
   npm run build
   ```

## Example Queries

### List all datasets in your project
```json
{
  "method": "tools/call",
  "params": {
    "name": "list_datasets"
  }
}
```

### List tables in a dataset
```json
{
  "method": "tools/call",
  "params": {
    "name": "list_dataset_tables",
    "arguments": {
      "datasetId": "your_dataset"
    }
  }
}
```

### Get table schema
```json
{
  "method": "tools/call",
  "params": {
    "name": "get_table_schema",
    "arguments": {
      "datasetId": "your_dataset",
      "tableId": "your_table"
    }
  }
}
```

### Query data
```json
{
  "method": "tools/call",
  "params": {
    "name": "query_bigquery",
    "arguments": {
      "sql": "SELECT * FROM `your-project.your_dataset.your_table` LIMIT 10",
      "maxResults": 100,
      "useCache": true
    }
  }
}
```

### Execute query with dry run (estimate cost)
```json
{
  "method": "tools/call",
  "params": {
    "name": "execute_query",
    "arguments": {
      "sql": "SELECT COUNT(*) as count FROM `your-project.your_dataset.your_table`",
      "dryRun": true
    }
  }
}
```

### Parameterized query
```json
{
  "method": "tools/call",
  "params": {
    "name": "execute_query",
    "arguments": {
      "sql": "SELECT * FROM `your-project.your_dataset.your_table` WHERE id = @id",
      "params": [123]
    }
  }
}
```

## Using with Claude Desktop

1. Add to your Claude Desktop config:
```json
{
  "mcpServers": {
    "bigquery": {
      "command": "node",
      "args": ["/absolute/path/to/build/index.js"],
      "env": {
        "GOOGLE_CLOUD_PROJECT": "your-project-id"
      }
    }
  }
}
```

2. Restart Claude Desktop

3. In Claude, you can now ask queries like:
   - "What datasets do I have in BigQuery?"
   - "Show me the tables in my analytics dataset"
   - "What's the schema for the events table?"
   - "Query the last 100 events from the events table"
   - "Estimate the cost of running this query: SELECT COUNT(*) FROM my_dataset.large_table"
