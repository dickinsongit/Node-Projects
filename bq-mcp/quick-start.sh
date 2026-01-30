#!/bin/bash

# Quick Start Script for BigQuery MCP Server

set -e

echo "🚀 BigQuery MCP Server - Quick Start"
echo "===================================="
echo ""

# Step 1: Install dependencies
echo "📦 Step 1: Installing dependencies..."
npm install
echo "✅ Dependencies installed"
echo ""

# Step 2: Build the server
echo "🔨 Step 2: Building the server..."
npm run build
echo "✅ Server built successfully"
echo ""

# Step 3: Check authentication
echo "🔐 Step 3: Checking authentication..."
if [ -n "$GOOGLE_CLOUD_PROJECT" ]; then
    echo "✅ GOOGLE_CLOUD_PROJECT is set to: $GOOGLE_CLOUD_PROJECT"
else
    echo "⚠️  GOOGLE_CLOUD_PROJECT is not set"
    echo "   Run: export GOOGLE_CLOUD_PROJECT=your-project-id"
    echo ""
fi

echo ""
echo "===================================="
echo "✅ Setup Complete!"
echo "===================================="
echo ""
echo "Next steps:"
echo ""
echo "1. Start the server in development mode:"
echo "   npm run dev"
echo ""
echo "2. Or start the production server:"
echo "   npm start"
echo ""
echo "3. To integrate with Claude Desktop:"
echo "   - Add the absolute path to build/index.js to claude_desktop_config.json"
echo "   - Set GOOGLE_CLOUD_PROJECT environment variable"
echo "   - Restart Claude Desktop"
echo ""
echo "4. For more information:"
echo "   - Read README.md for full documentation"
echo "   - See SETUP.md for detailed setup guide"
echo "   - Check EXAMPLES.md for usage examples"
echo ""
