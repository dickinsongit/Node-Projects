# Hello MCP Server

A simple Model Context Protocol (MCP) server example using Node.js.

## Installation

```bash
npm install
```

## Running the Server

```bash
npm start
```

## Available Tools

### hello
Greets a user by name.

**Parameters:**
- `name` (string, required): The name to greet

**Example:**
```
hello(name: "World")
```
Returns: "Hello, World! Welcome to MCP."

### add
Adds two numbers together.

**Parameters:**
- `a` (number, required): First number
- `b` (number, required): Second number

**Example:**
```
add(a: 5, b: 3)
```
Returns: "5 + 3 = 8"

## About MCP

The Model Context Protocol (MCP) is a standard for building AI assistants and tools that can interact with various services and data sources in a consistent way.

Learn more at: https://modelcontextprotocol.io
