# BigQuery MCP Server

A Model Context Protocol (MCP) server for seamless integration with Google BigQuery. This server enables LLM applications to query, explore, and interact with BigQuery datasets and tables.

## Features

- **Query BigQuery**: Execute SQL queries and retrieve results
- **Dataset Management**: List datasets in your GCP project
- **Table Exploration**: List tables within a dataset
- **Schema Inspection**: Get detailed schema information for any table
- **Query Execution**: Execute queries with dry-run support to estimate costs
- **Parameterized Queries**: Support for parameter-based queries

## Prerequisites

- Node.js 16 or higher
- Google Cloud Project with BigQuery enabled
- Google Cloud credentials configured (via Application Default Credentials or service account key)

## Installation

```bash
npm install
```

## Setup

### 1. Google Cloud Authentication

The MCP server uses Application Default Credentials. Set up authentication in one of these ways:

**Option A: Using Application Default Credentials (recommended for local development)**
```bash
gcloud auth application-default login
```

**Option B: Using a service account key**
```bash
export GOOGLE_APPLICATION_CREDENTIALS=/path/to/service-account-key.json
```

### 2. Set Your Project ID

```bash
export GOOGLE_CLOUD_PROJECT=your-gcp-project-id
```

## Building

```bash
npm run build
```

This compiles the TypeScript code to the `build/` directory and makes the entry point executable.

## Running

### Direct execution
```bash
npm start
```

### Development mode with ts-node
```bash
npm run dev
```

### Watch mode (for development)
```bash
npm run watch
```

## Configuration

### Environment Variables

- `GOOGLE_CLOUD_PROJECT` (required): Your Google Cloud project ID
- `GOOGLE_APPLICATION_CREDENTIALS` (optional): Path to service account JSON key file

## MCP Tools

### 1. `query_bigquery`
Execute a SQL query and retrieve results.

**Parameters:**
- `sql` (string, required): The SQL query to execute
- `maxResults` (number, optional): Maximum rows to return (default: 100)
- `useCache` (boolean, optional): Use cached results if available (default: true)

**Example:**
```json
{
  "sql": "SELECT * FROM `project.dataset.table` LIMIT 10"
}
```

### 2. `list_datasets`
List all datasets in your BigQuery project.

**Parameters:** None

### 3. `list_dataset_tables`
List all tables in a specific dataset.

**Parameters:**
- `datasetId` (string, required): The dataset ID

**Example:**
```json
{
  "datasetId": "my_dataset"
}
```

### 4. `get_table_schema`
Get the schema (column information) for a table.

**Parameters:**
- `datasetId` (string, required): The dataset ID
- `tableId` (string, required): The table ID

**Example:**
```json
{
  "datasetId": "my_dataset",
  "tableId": "my_table"
}
```

### 5. `execute_query`
Execute a query with support for parameterized queries and dry runs.

**Parameters:**
- `sql` (string, required): The SQL query to execute
- `params` (array, optional): Query parameters
- `dryRun` (boolean, optional): Perform a dry run to estimate cost (default: false)

**Example:**
```json
{
  "sql": "SELECT * FROM `project.dataset.table` WHERE id = ?",
  "params": [123],
  "dryRun": false
}
```

## Using with Claude Desktop

To use this MCP server with Claude Desktop, add it to your `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "bigquery": {
      "command": "node",
      "args": ["/path/to/bq-mcp-server/build/index.js"],
      "env": {
        "GOOGLE_CLOUD_PROJECT": "your-project-id",
        "GOOGLE_APPLICATION_CREDENTIALS": "/path/to/credentials.json"
      }
    }
  }
}
```

### macOS/Linux Config Location
`~/Library/Application Support/Claude/claude_desktop_config.json`

### Windows Config Location
`%APPDATA%\Claude\claude_desktop_config.json`

## Development

### Project Structure
```
.
├── src/
│   └── index.ts          # Main server implementation
├── build/                # Compiled JavaScript (generated)
├── package.json          # Dependencies and scripts
├── tsconfig.json         # TypeScript configuration
└── README.md             # This file
```

## Error Handling

The server handles common BigQuery errors gracefully, including:
- Missing or invalid credentials
- Invalid project IDs
- Non-existent datasets or tables
- Query syntax errors
- Permission errors

All errors are returned as JSON responses with error details.

## Logging

The MCP server logs to stderr to avoid interfering with the JSON-RPC communication on stdout.

## Security Considerations

1. **Credentials**: Never commit credentials to version control. Use environment variables or secure credential managers.
2. **Query Permissions**: The service account should have appropriate IAM permissions for BigQuery.
3. **Data Access**: Be mindful of sensitive data when querying production tables.

## Troubleshooting

### "GOOGLE_CLOUD_PROJECT environment variable is not set"
Set your GCP project ID:
```bash
export GOOGLE_CLOUD_PROJECT=your-project-id
```

### "Application Default Credentials not found"
Run authentication setup:
```bash
gcloud auth application-default login
```

### "Permission denied" errors
Ensure your service account has the necessary BigQuery permissions:
- `bigquery.datasets.get`
- `bigquery.tables.get`
- `bigquery.tables.list`
- `bigquery.jobs.create`

## License

MIT

## Resources

- [BigQuery Documentation](https://cloud.google.com/bigquery/docs)
- [Model Context Protocol](https://modelcontextprotocol.io/)
- [Google Cloud BigQuery Node.js Client](https://github.com/googleapis/nodejs-bigquery)
