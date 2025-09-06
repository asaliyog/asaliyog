#!/bin/bash

echo "🏗️  Building static portfolio website..."

# Step 1: Generate static content from your content files
echo "📄 Generating static content..."
node scripts/build-static.js

# Step 2: Build the React frontend
echo "⚛️  Building React application..."
cd client && npm run build

# Step 3: Move static content to the build output
echo "📦 Copying static content to build..."
mkdir -p dist/api
cp -r public/api/* dist/api/

echo "✅ Static site build complete!"
echo "📁 Your static site is ready in: client/dist/"
echo "🚀 Deploy the client/dist/ folder to any static hosting service"
echo ""
echo "💰 Cost: $0/month on Vercel, Netlify, or GitHub Pages"
echo "🔄 Auto-deploy: Connect your GitHub repo for automatic updates"