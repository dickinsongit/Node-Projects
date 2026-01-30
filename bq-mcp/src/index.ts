import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { BigQuery, BigQueryOptions } from "@google-cloud/bigquery";

// BigQuery client initialization
let bigquery: BigQuery;

// Initialize BigQuery client with authentication
function initializeBigQuery(): BigQuery {
  const projectId = process.env.GOOGLE_CLOUD_PROJECT;
  
  if (!projectId) {
    throw new Error(
      "GOOGLE_CLOUD_PROJECT environment variable is not set. " +
      "Please set it to your Google Cloud project ID."
    );
  }

  const options: BigQueryOptions = {
    projectId,
  };

  // Use Application Default Credentials if available,
  // or service account key from GOOGLE_APPLICATION_CREDENTIALS
  return new BigQuery(options);
}

// Create and configure MCP server
const server = new McpServer({
  name: "bigquery-mcp",
  version: "1.0.0",
});

// Input validation schemas
const QueryInputSchema = z.object({
  sql: z
    .string()
    .min(1)
    .describe("SQL query to execute against BigQuery"),
  maxResults: z
    .number()
    .optional()
    .describe("Maximum number of rows to return (default: 100)"),
  useCache: z
    .boolean()
    .optional()
    .default(true)
    .describe("Whether to use cached results if available"),
});

const DatasetInputSchema = z.object({
  datasetId: z
    .string()
    .min(1)
    .describe("BigQuery dataset ID to list tables from"),
});

const TableSchemaInputSchema = z.object({
  datasetId: z
    .string()
    .min(1)
    .describe("BigQuery dataset ID"),
  tableId: z
    .string()
    .min(1)
    .describe("BigQuery table ID"),
});

const ExecuteQueryInputSchema = z.object({
  sql: z
    .string()
    .min(1)
    .describe("SQL query to execute"),
  params: z
    .array(z.any())
    .optional()
    .describe("Query parameters for parameterized queries"),
  dryRun: z
    .boolean()
    .optional()
    .default(false)
    .describe("Whether to perform a dry run to estimate query cost"),
});

// Tool implementations

// Tool 1: Query data from BigQuery
server.registerTool(
  "query_bigquery",
  {
    description:
      "Execute a SQL query against BigQuery and return results. Use this to fetch data from BigQuery datasets and tables.",
    inputSchema: QueryInputSchema,
  },
  async ({ sql, maxResults = 100, useCache = true }) => {
    try {
      if (!bigquery) {
        bigquery = initializeBigQuery();
      }

      const options = {
        query: sql,
        location: "US",
        useQueryCache: useCache,
        maxResults,
      };

      const [rows] = await bigquery.query(options);

      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(
              {
                success: true,
                rowCount: rows.length,
                rows: rows.slice(0, maxResults),
              },
              null,
              2
            ),
          },
        ],
      };
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : String(error);
      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(
              {
                success: false,
                error: errorMessage,
              },
              null,
              2
            ),
          },
        ],
      };
    }
  }
);

// Tool 2: List tables in a dataset
server.registerTool(
  "list_dataset_tables",
  {
    description:
      "List all tables in a BigQuery dataset. Use this to explore available tables and their metadata.",
    inputSchema: DatasetInputSchema,
  },
  async ({ datasetId }) => {
    try {
      if (!bigquery) {
        bigquery = initializeBigQuery();
      }

      const dataset = bigquery.dataset(datasetId);
      const [tables] = await dataset.getTables();

      const tableList = tables.map((table) => ({
        id: table.id,
        name: table.id?.split(".").pop() || "unknown",
      }));

      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(
              {
                success: true,
                datasetId,
                tableCount: tableList.length,
                tables: tableList,
              },
              null,
              2
            ),
          },
        ],
      };
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : String(error);
      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(
              {
                success: false,
                error: errorMessage,
              },
              null,
              2
            ),
          },
        ],
      };
    }
  }
);

// Tool 3: Get table schema
server.registerTool(
  "get_table_schema",
  {
    description:
      "Get the schema (column definitions) of a BigQuery table. Use this to understand table structure before querying.",
    inputSchema: TableSchemaInputSchema,
  },
  async ({ datasetId, tableId }) => {
    try {
      if (!bigquery) {
        bigquery = initializeBigQuery();
      }

      const dataset = bigquery.dataset(datasetId);
      const table = dataset.table(tableId);
      const [metadata] = await table.getMetadata();

      const schema = metadata.schema?.fields || [];
      const schemaInfo = schema.map((field: any) => ({
        name: field.name,
        type: field.type,
        mode: field.mode || "NULLABLE",
        description: field.description || "",
        fields: field.fields || [],
      }));

      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(
              {
                success: true,
                datasetId,
                tableId,
                schema: schemaInfo,
              },
              null,
              2
            ),
          },
        ],
      };
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : String(error);
      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(
              {
                success: false,
                error: errorMessage,
              },
              null,
              2
            ),
          },
        ],
      };
    }
  }
);

// Tool 4: List datasets
server.registerTool(
  "list_datasets",
  {
    description:
      "List all datasets in your BigQuery project. Use this to discover available datasets.",
    inputSchema: z.object({}),
  },
  async () => {
    try {
      if (!bigquery) {
        bigquery = initializeBigQuery();
      }

      const [datasets] = await bigquery.getDatasets();

      const datasetList = datasets.map((dataset) => ({
        id: dataset.id,
        name: dataset.id?.split(":").pop() || "unknown",
        location: (dataset.metadata as any)?.location || "US",
        description: (dataset.metadata as any)?.description || "",
      }));

      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(
              {
                success: true,
                datasetCount: datasetList.length,
                datasets: datasetList,
              },
              null,
              2
            ),
          },
        ],
      };
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : String(error);
      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(
              {
                success: false,
                error: errorMessage,
              },
              null,
              2
            ),
          },
        ],
      };
    }
  }
);

// Tool 5: Execute query with dry run
server.registerTool(
  "execute_query",
  {
    description:
      "Execute a SQL query against BigQuery with optional dry run to estimate cost.",
    inputSchema: ExecuteQueryInputSchema,
  },
  async ({ sql, params, dryRun = false }) => {
    try {
      if (!bigquery) {
        bigquery = initializeBigQuery();
      }

      const options = {
        query: sql,
        params: params || [],
        dryRun,
        location: "US",
      };

      const [job] = await bigquery.createQueryJob(options);

      if (dryRun) {
        const metadata = job.metadata;
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(
                {
                  success: true,
                  dryRun: true,
                  estimatedBytes: metadata.statistics?.query?.totalBytesProcessed,
                  message: "Dry run completed successfully",
                },
                null,
                2
              ),
            },
          ],
        };
      }

      const [rows] = await job.getQueryResults();

      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(
              {
                success: true,
                rowCount: rows.length,
                jobId: job.id,
                rows: rows.slice(0, 100),
              },
              null,
              2
            ),
          },
        ],
      };
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : String(error);
      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(
              {
                success: false,
                error: errorMessage,
              },
              null,
              2
            ),
          },
        ],
      };
    }
  }
);

// Start the server
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("BigQuery MCP Server running on stdio");
}

main().catch((error) => {
  console.error("Fatal error in main():", error);
  process.exit(1);
});
