<!-- 
BigQuery MCP Server - Complete Documentation Index

This is your one-stop reference for all documentation, configuration, and setup information.
Start here if you're new to the project.
-->

# 📚 BigQuery MCP Server - Complete Guide

Welcome to the BigQuery MCP (Model Context Protocol) Server! This document provides a complete overview of the project and guides you through setup, usage, and integration.

## 📖 Documentation Files

### Getting Started
- **[SETUP.md](./SETUP.md)** - Comprehensive setup and integration guide
  - Google Cloud authentication
  - Claude Desktop integration
  - Troubleshooting common issues
  - Security best practices

- **[README.md](./README.md)** - Complete feature documentation
  - All available tools and their parameters
  - Usage examples
  - Error handling information
  - Configuration reference

- **[EXAMPLES.md](./EXAMPLES.md)** - Real-world usage examples
  - Common query patterns
  - Integration examples
  - API request samples

### Reference
- **[PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md)** - Project overview
  - What's included
  - Architecture overview
  - Available features
  - Quick start reference

## 🚀 Quick Start (3 Steps)

### 1. Install and Build
```bash
# Install dependencies
npm install

# Build the server
npm run build
```

### 2. Configure Google Cloud
```bash
# Authenticate with Google Cloud
gcloud auth application-default login

# Set your GCP project
export GOOGLE_CLOUD_PROJECT=your-project-id
```

### 3. Test the Server
```bash
npm start
```

## 🔧 Configuration Files

### Development & Build
- **package.json** - npm dependencies and scripts
- **tsconfig.json** - TypeScript compiler options
- **.env.example** - Environment variables template

### Editor & Tasks
- **.vscode/settings.json** - VS Code editor preferences
- **.vscode/tasks.json** - Build and run tasks
- **.vscode/extensions.json** - Recommended VS Code extensions
- **.vscode/mcp.json** - MCP server configuration

### Utilities
- **check-setup.sh** - Verify your setup
- **quick-start.sh** - Automated quick start
- **.gitignore** - Git ignore rules

## 💡 The 5 MCP Tools

### 1. query_bigquery
Execute SQL queries and retrieve results with caching support
```json
{
  "sql": "SELECT * FROM `project.dataset.table` LIMIT 10",
  "maxResults": 100,
  "useCache": true
}
```

### 2. list_datasets
Discover all datasets in your GCP project
```
No parameters required
```

### 3. list_dataset_tables
List tables within a dataset
```json
{
  "datasetId": "my_dataset"
}
```

### 4. get_table_schema
Retrieve table schema and column definitions
```json
{
  "datasetId": "my_dataset",
  "tableId": "my_table"
}
```

### 5. execute_query
Execute queries with cost estimation and parameterization
```json
{
  "sql": "SELECT * FROM `project.dataset.table` WHERE id = ?",
  "params": [123],
  "dryRun": false
}
```

## 📋 npm Scripts

```bash
npm install        # Install dependencies
npm run build      # Compile TypeScript to JavaScript
npm run dev        # Run with ts-node (development)
npm run watch      # Watch TypeScript files and recompile
npm start          # Run the compiled server
```

## 🔗 Integration with Claude Desktop

### Configuration Location
- **macOS/Linux**: `~/Library/Application Support/Claude/claude_desktop_config.json`
- **Windows**: `%APPDATA%\Claude\claude_desktop_config.json`

### Configuration Template
```json
{
  "mcpServers": {
    "bigquery": {
      "command": "node",
      "args": ["/absolute/path/to/build/index.js"],
      "env": {
        "GOOGLE_CLOUD_PROJECT": "your-project-id",
        "GOOGLE_APPLICATION_CREDENTIALS": "/path/to/credentials.json"
      }
    }
  }
}
```

### Steps to Integrate
1. Run `npm run build` to compile TypeScript
2. Get the absolute path: `pwd` (should include `/build/index.js`)
3. Edit Claude Desktop config file
4. Add the above configuration
5. Replace paths with your actual paths
6. Restart Claude Desktop

## 🏗️ Project Structure

```
BQ MCP/
├── src/
│   └── index.ts                    # Main MCP server implementation
├── build/                          # Compiled JavaScript (after npm run build)
├── .vscode/
│   ├── mcp.json                   # MCP configuration
│   ├── tasks.json                 # Build tasks
│   ├── settings.json              # Editor settings
│   └── extensions.json            # Recommended extensions
├── package.json                    # Dependencies and scripts
├── tsconfig.json                   # TypeScript config
├── README.md                       # Feature documentation
├── SETUP.md                        # Setup guide
├── EXAMPLES.md                     # Usage examples
├── PROJECT_SUMMARY.md              # Project overview
├── .env.example                    # Environment template
├── .gitignore                      # Git ignore rules
├── check-setup.sh                  # Setup verification
├── quick-start.sh                  # Automated setup
└── INDEX.md                        # This file
```

## 🔐 Authentication Setup

### Option 1: Application Default Credentials (Recommended)
```bash
gcloud auth application-default login
```

### Option 2: Service Account Key
```bash
export GOOGLE_APPLICATION_CREDENTIALS=/path/to/service-account-key.json
```

### Environment Variable
```bash
export GOOGLE_CLOUD_PROJECT=your-gcp-project-id
```

## 🛠️ Development Workflow

### 1. Start Development
```bash
npm run watch    # Terminal 1: Watch TypeScript files
npm run dev      # Terminal 2: Run the server
```

### 2. Make Changes
Edit files in `src/` directory - changes will be automatically compiled

### 3. Test
- Test locally with `npm start`
- Test with Claude Desktop after building
- Check logs for errors

### 4. Build for Production
```bash
npm run build
```

## 🐛 Troubleshooting

### "GOOGLE_CLOUD_PROJECT not set"
```bash
export GOOGLE_CLOUD_PROJECT=your-project-id
```

### "Application Default Credentials not found"
```bash
gcloud auth application-default login
```

### "Permission denied" errors
Ensure your GCP service account has necessary BigQuery permissions:
- `bigquery.datasets.list`
- `bigquery.tables.list`
- `bigquery.tables.get`
- `bigquery.jobs.create`

### Claude Desktop not showing MCP
1. Verify absolute path is correct
2. Run `npm run build`
3. Restart Claude Desktop completely
4. Check Help → View Logs for errors

## 📚 External Resources

### Google Cloud
- [BigQuery Documentation](https://cloud.google.com/bigquery/docs)
- [Google Cloud Authentication](https://cloud.google.com/docs/authentication)
- [BigQuery Node.js Client](https://github.com/googleapis/nodejs-bigquery)

### Model Context Protocol
- [MCP Documentation](https://modelcontextprotocol.io/)
- [MCP Specification](https://modelcontextprotocol.io/specification/latest)
- [MCP SDK (TypeScript)](https://github.com/modelcontextprotocol/typescript-sdk)

### Development
- [TypeScript](https://www.typescriptlang.org/)
- [Node.js](https://nodejs.org/)
- [Zod Validation](https://zod.dev/)

## ✅ Features at a Glance

- ✅ TypeScript with strict typing
- ✅ Google BigQuery integration
- ✅ 5 production-ready MCP tools
- ✅ Input validation with Zod
- ✅ Error handling and logging
- ✅ STDIO transport
- ✅ Application Default Credentials support
- ✅ Service account authentication
- ✅ Comprehensive documentation
- ✅ Claude Desktop integration ready

## 🎯 Next Steps

### For First Time Setup
1. Read [SETUP.md](./SETUP.md)
2. Run `quick-start.sh`
3. Set up Google Cloud authentication
4. Build and test the server

### For Integration with Claude
1. Build: `npm run build`
2. Get absolute path: `pwd` (in the project directory)
3. Edit Claude Desktop config
4. Add MCP server configuration
5. Restart Claude Desktop

### For Development
1. Read [README.md](./README.md) for API documentation
2. Review [EXAMPLES.md](./EXAMPLES.md) for usage patterns
3. Start development: `npm run watch` + `npm run dev`
4. Make changes in `src/` directory
5. Test with Claude

## 📞 Getting Help

1. **Setup Issues**: See [SETUP.md](./SETUP.md) troubleshooting section
2. **Usage Questions**: See [EXAMPLES.md](./EXAMPLES.md)
3. **API Documentation**: See [README.md](./README.md)
4. **General Info**: See [PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md)

## 🎓 Learning Path

1. Start with [PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md) to understand what's included
2. Follow [SETUP.md](./SETUP.md) for step-by-step setup
3. Review [EXAMPLES.md](./EXAMPLES.md) to see how tools work
4. Read [README.md](./README.md) for complete API reference
5. Check `src/index.ts` to understand the implementation

## ✨ Key Highlights

### What Makes This Special
- **Production Ready**: Full error handling and validation
- **Well Documented**: Comprehensive guides and examples
- **Type Safe**: TypeScript with strict mode
- **Easy Integration**: Clear Claude Desktop integration steps
- **Extensible**: Easy to add new tools
- **Secure**: Credential management best practices

### Architecture
- **STDIO Transport**: Direct stdin/stdout communication
- **JSON-RPC 2.0**: Standard protocol compliance
- **Async/Await**: Modern async patterns
- **Google Cloud Native**: Direct BigQuery integration

## 🔄 Version Information

- **Project**: BigQuery MCP Server v1.0.0
- **Node.js**: 16.0.0 or higher required
- **TypeScript**: 5.3.3+
- **MCP SDK**: 1.3.0+
- **BigQuery Client**: 7.7.0+

---

**Created**: January 23, 2026  
**Status**: ✅ Complete and Ready to Use  
**Last Updated**: January 23, 2026

For the latest updates and examples, check the documentation files above.
