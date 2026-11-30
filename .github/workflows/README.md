# GitHub Actions Workflows

This directory contains GitHub Actions workflows for the Spirit Journal project.

## Available Workflows

### 1. Vercel Deploy (`vercel-deploy.yml`)

**Trigger**: Push to `main` branch or Pull Request to `main`

**Purpose**: Automatically deploy the project to Vercel

**Features**:
- Production deployment on push to main
- Preview deployment on pull requests
- Automatic build and dependency installation

**Required Secrets**:
- `VERCEL_TOKEN` - Vercel API token
- `VERCEL_ORG_ID` - Vercel organization ID
- `VERCEL_PROJECT_ID` - Vercel project ID

### 2. GitHub Pages (`pages.yml`)

**Trigger**: Push to `main` branch

**Purpose**: Deploy static site to GitHub Pages

**Note**: Already exists in the template

## Setup Instructions

### For Vercel Deployment

1. Create a new project on [Vercel](https://vercel.com)
2. Get your API token from Vercel settings
3. Add the following secrets to your GitHub repository:
   - `VERCEL_TOKEN`: Your Vercel API token
   - `VERCEL_ORG_ID`: Your Vercel organization ID
   - `VERCEL_PROJECT_ID`: Your Vercel project ID

### For GitHub Pages

1. Enable GitHub Pages in repository settings
2. Select "GitHub Actions" as the source
3. Choose the `pages.yml` workflow

## Manual Deployment

If you prefer to deploy manually:

```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy
vercel --prod
```

## Troubleshooting

### Vercel Deployment Issues

1. **Authentication Failed**: Ensure `VERCEL_TOKEN` is correct
2. **Build Failed**: Check build logs for errors
3. **Missing Dependencies**: Run `npm install` before deployment

### GitHub Actions Issues

1. **Workflow Not Running**: Check GitHub Actions permissions
2. **Secrets Not Found**: Verify secrets are added to repository
3. **Out of Quota**: Check GitHub Actions minutes usage

## Links

- [Vercel Documentation](https://vercel.com/docs)
- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [Spirit Journal Project](https://github.com/webarystan-lev/spirit-journal)
