#!/bin/bash

echo "🚀 Deploying Abhijeet Kale Portfolio to Vercel..."

# Step 1: Push to GitHub
echo "📤 Pushing to GitHub..."
git push -u origin master

# Step 2: Deploy to Vercel with custom URL
echo "🌐 Deploying to Vercel..."
vercel --prod --name abhijeet-portfolio

echo "✅ Deployment complete!"
echo "🔗 Your portfolio will be live at: https://abhijeet-portfolio.vercel.app"
