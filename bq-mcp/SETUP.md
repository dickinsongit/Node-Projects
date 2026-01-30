# BigQuery MCP Server Setup Guide

## Overview

This BigQuery MCP Server allows Large Language Models (LLMs) to interact with Google BigQuery, enabling queries, schema exploration, and dataset management through the Model Context Protocol.

## Quick Start

### 1. Installation

```bash
# Install dependencies
npm install

# Build the server
npm run build
```

### 2. Configure Google Cloud Authentication

Choose one method:

**Method A: Application Default Credentials (Recommended for Local Development)**
```bash
gcloud auth application-default login
```

**Method B: Service Account Key**
```bash
export GOOGLE_APPLICATION_CREDENTIALS=/path/to/service-account-key.json
```

### 3. Set Your Project ID

```bash
export GOOGLE_CLOUD_PROJECT=your-gcp-project-id
```

### 4. Run the Server

```bash
npm start
```

## Integration with Claude Desktop

### Step 1: Build the Project
```bash
npm run build
```

### Step 2: Get Absolute Path
```bash
# macOS/Linux
pwd

# Windows - note the path
cd %cd%
```

### Step 3: Update Claude Desktop Configuration

**Location:**
- macOS/Linux: `~/Library/Application Support/Claude/claude_desktop_config.json`
- Windows: `%APPDATA%\Claude\claude_desktop_config.json`

**Configuration:**

```json
{
  "mcpServers": {
    "bigquery": {
      "command": "node",
      "args": ["/absolute/path/to/BQ MCP/build/index.js"],
      "env": {
        "GOOGLE_CLOUD_PROJECT": "your-project-id",
        "GOOGLE_APPLICATION_CREDENTIALS": "/path/to/credentials.json"
      }
    }
  }
}
```

Replace:
- `/absolute/path/to/BQ MCP` with your actual absolute path
- `your-project-id` with your GCP project ID
- `/path/to/credentials.json` with your credentials path (if using service account)

### Step 4: Restart Claude Desktop

Completely close and reopen Claude Desktop. You should see the MCP indicator in the chat interface.

## Available Tools

### 1. query_bigquery
Execute SQL queries against BigQuery

```
Example: "Query the customers table to get the top 10 customers by revenue"
```

### 2. list_datasets
List all datasets in your project

```
Example: "Show me all the datasets in my BigQuery project"
```

### 3. list_dataset_tables
List tables in a specific dataset

```
Example: "What tables are in my analytics dataset?"
```

### 4. get_table_schema
Get the schema of a table

```
Example: "Show me the schema for the events table"
```

### 5. execute_query
Execute queries with optional cost estimation

```
Example: "Estimate the cost of counting all rows in my large_table"
```

## Development

### Scripts

```bash
npm run build      # Compile TypeScript
npm run dev        # Run with ts-node
npm run watch      # Watch mode
npm start          # Run compiled version
```

### Project Structure

```
BQ MCP/
├── src/
│   └── index.ts              # Main server implementation
├── build/                    # Compiled files (generated)
├── .vscode/
│   ├── mcp.json             # MCP configuration
│   ├── tasks.json           # Build tasks
│   ├── settings.json        # Editor settings
│   └── extensions.json      # Recommended extensions
├── package.json             # Dependencies and scripts
├── tsconfig.json            # TypeScript configuration
├── README.md                # Full documentation
├── EXAMPLES.md              # Usage examples
├── SETUP.md                 # This file
└── .gitignore              # Git ignore rules
```

## Troubleshooting

### Error: "GOOGLE_CLOUD_PROJECT environment variable is not set"

**Solution:** Set your GCP project ID:
```bash
export GOOGLE_CLOUD_PROJECT=your-actual-project-id
```

### Error: "Application Default Credentials not found"

**Solution:** Authenticate with Google Cloud:
```bash
gcloud auth application-default login
```

### Error: "Permission denied" when querying BigQuery

**Solution:** Ensure your service account has these IAM roles:
- `roles/bigquery.dataEditor` (for querying and modifying data)
- `roles/bigquery.metadataViewer` (for viewing datasets and tables)

Or use these specific permissions:
- `bigquery.datasets.get`
- `bigquery.datasets.list`
- `bigquery.tables.get`
- `bigquery.tables.list`
- `bigquery.tables.getData`
- `bigquery.jobs.create`

### Error: "Command not found: node"

**Solution:** Ensure Node.js is installed and in your PATH:
```bash
node --version
```

If not installed, download from [nodejs.org](https://nodejs.org/)

### Claude Desktop: MCP Server Not Showing

1. Verify the absolute path is correct in `claude_desktop_config.json`
2. Build the project: `npm run build`
3. Restart Claude Desktop completely (not just refreshing)
4. Check the logs: Help → View Logs

## Next Steps

1. **Explore Your Data**: Start by asking Claude to list your datasets and tables
2. **Build Queries**: Have Claude help you construct complex BigQuery queries
3. **Automate Analysis**: Use Claude to automate data exploration and analysis tasks
4. **Data Quality**: Validate data quality by having Claude run schema checks

## Security Best Practices

1. **Never commit credentials** to version control
2. **Use environment variables** for sensitive information
3. **Restrict IAM permissions** to only necessary BigQuery roles
4. **Audit queries** using BigQuery's audit logs
5. **Keep credentials files** in secure locations
6. **Rotate credentials** regularly

## Additional Resources

- [BigQuery Documentation](https://cloud.google.com/bigquery/docs)
- [Model Context Protocol Docs](https://modelcontextprotocol.io/)
- [Google Cloud Authentication](https://cloud.google.com/docs/authentication)
- [BigQuery Node.js Client](https://github.com/googleapis/nodejs-bigquery)
- [Claude Desktop Documentation](https://claude.ai/download)

## Support

For issues or questions:
1. Check the README.md for detailed documentation
2. Review EXAMPLES.md for usage patterns
3. Check Google Cloud documentation for authentication/authorization issues
4. See MCP documentation at modelcontextprotocol.io

## License

MIT
