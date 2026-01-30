#!/bin/bash

# BigQuery MCP Server - Initialization Checklist
# Run this script to verify your setup is correct

echo "======================================"
echo "BigQuery MCP Server - Setup Checklist"
echo "======================================"
echo ""

# Check Node.js
echo "✓ Checking Node.js installation..."
if command -v node &> /dev/null; then
    NODE_VERSION=$(node --version)
    echo "  ✅ Node.js is installed: $NODE_VERSION"
else
    echo "  ❌ Node.js is NOT installed"
    echo "     Install from: https://nodejs.org/"
fi

echo ""

# Check npm
echo "✓ Checking npm installation..."
if command -v npm &> /dev/null; then
    NPM_VERSION=$(npm --version)
    echo "  ✅ npm is installed: $NPM_VERSION"
else
    echo "  ❌ npm is NOT installed"
fi

echo ""

# Check Google Cloud SDK
echo "✓ Checking Google Cloud SDK..."
if command -v gcloud &> /dev/null; then
    echo "  ✅ Google Cloud SDK is installed"
    gcloud --version | head -1
else
    echo "  ⚠️  Google Cloud SDK not found (optional)"
    echo "     Install from: https://cloud.google.com/sdk"
fi

echo ""

# Check project files
echo "✓ Checking project files..."
FILES=(
    "package.json"
    "tsconfig.json"
    "src/index.ts"
    ".vscode/mcp.json"
    ".vscode/tasks.json"
    "README.md"
    "SETUP.md"
)

for file in "${FILES[@]}"; do
    if [ -f "$file" ]; then
        echo "  ✅ $file"
    else
        echo "  ❌ $file NOT FOUND"
    fi
done

echo ""

# Check environment variables
echo "✓ Checking environment variables..."
if [ -n "$GOOGLE_CLOUD_PROJECT" ]; then
    echo "  ✅ GOOGLE_CLOUD_PROJECT is set: $GOOGLE_CLOUD_PROJECT"
else
    echo "  ⚠️  GOOGLE_CLOUD_PROJECT is NOT set"
    echo "     Run: export GOOGLE_CLOUD_PROJECT=your-project-id"
fi

echo ""
if [ -n "$GOOGLE_APPLICATION_CREDENTIALS" ]; then
    echo "  ✅ GOOGLE_APPLICATION_CREDENTIALS is set: $GOOGLE_APPLICATION_CREDENTIALS"
else
    echo "  ℹ️  GOOGLE_APPLICATION_CREDENTIALS not set (using Application Default Credentials)"
fi

echo ""
echo "======================================"
echo "Setup Instructions"
echo "======================================"
echo ""
echo "1. Install dependencies:"
echo "   npm install"
echo ""
echo "2. Set up authentication:"
echo "   gcloud auth application-default login"
echo ""
echo "3. Set your GCP project:"
echo "   export GOOGLE_CLOUD_PROJECT=your-project-id"
echo ""
echo "4. Build the server:"
echo "   npm run build"
echo ""
echo "5. Test the server:"
echo "   npm start"
echo ""
echo "======================================"
echo "Integration with Claude"
echo "======================================"
echo ""
echo "1. Get the absolute path to build/index.js:"
echo "   pwd"
echo ""
echo "2. Add to Claude Desktop config:"
echo "   ~/.config/Claude/claude_desktop_config.json (or %APPDATA%\\Claude on Windows)"
echo ""
echo "3. Configuration example:"
echo "   {"
echo "     \"mcpServers\": {"
echo "       \"bigquery\": {"
echo "         \"command\": \"node\","
echo "         \"args\": [\"/path/to/build/index.js\"],"
echo "         \"env\": {"
echo "           \"GOOGLE_CLOUD_PROJECT\": \"your-project-id\""
echo "         }"
echo "       }"
echo "     }"
echo "   }"
echo ""
echo "4. Restart Claude Desktop"
echo ""
echo "======================================"
echo "Next Steps"
echo "======================================"
echo ""
echo "📖 Read the documentation:"
echo "   - README.md: Full feature documentation"
echo "   - SETUP.md: Detailed setup guide"
echo "   - EXAMPLES.md: Usage examples"
echo ""
echo "🚀 Start using it:"
echo "   - Ask Claude about your BigQuery datasets"
echo "   - Query your data directly from Claude"
echo "   - Explore table schemas automatically"
echo ""
