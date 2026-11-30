# Vercel Deployment Guide

## 🚀 Quick Deployment

### Method 1: Vercel CLI (Recommended)

#### Step 1: Install Vercel CLI
```bash
npm install -g vercel
```

#### Step 2: Login to Vercel
```bash
vercel login
```

This will open your browser and ask you to authenticate with Vercel.

#### Step 3: Deploy Your Project

From the project root directory:

```bash
# For development deployment (preview)
vercel

# For production deployment
vercel --prod

# Auto-confirm all prompts
vercel --prod --yes
```

#### Step 4: Configure Project (First Time Only)

When you first run `vercel`, you'll be asked several questions:

```
? Set up and deploy “~/Projects/spirit-journal”? [Y/n] y
? Which scope do you want to deploy to? (Select your team or user)
? Link to existing project? [y/N] n
? What’s your project’s name? spirit-journal
? In which directory is your code located? .
```

Accept the defaults or customize as needed.

---

### Method 2: GitHub Integration

#### Step 1: Import Project on Vercel

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click "Add New" → "Project"
3. Select "Import Git Repository"
4. Choose your GitHub repository: `webarystan-lev/spirit-journal`
5. Click "Import"

#### Step 2: Configure Project Settings

1. **Project Name**: spirit-journal
2. **Framework Preset**: Next.js
3. **Root Directory**: (leave empty or set to `.`)
4. **Build Command**: `npm run build`
5. **Output Directory**: (leave empty)
6. **Development Command**: `npm run dev`
7. **Install Command**: `npm install`

#### Step 3: Add Environment Variables

If you have any environment variables, add them in:
- Project Settings → Environment Variables

For this project, no special environment variables are required for basic deployment.

#### Step 4: Deploy

Click "Deploy" button. Vercel will:
1. Clone your repository
2. Install dependencies
3. Run the build command
4. Deploy to production

---

## 📋 Configuration Options

### vercel.json (Optional)

Create a `vercel.json` file in your project root for custom configuration:

```json
{
  "version": 2,
  "builds": [
    {
      "src": "package.json",
      "use": "@vercel/next",
      "config": { "installCommand": "npm install" }
    }
  ],
  "routes": [
    { "src": "/(.*)", "dest": "/" }
  ]
}
```

### Project Settings

- **Node.js Version**: 20.x (recommended)
- **Memory**: 1024 MB (default)
- **Max Duration**: 10 seconds (default)
- **Regions**: Automatic (recommended)

---

## 🔧 Troubleshooting

### Common Issues

#### 1. Build Failed
```
Error: No Next.js version found
```
**Solution**: Run `npm install` before deployment

#### 2. Authentication Failed
```
Error: No existing credentials found
```
**Solution**: Run `vercel login` first

#### 3. Deployment Timeout
```
Error: Deployment timed out
```
**Solution**: Increase timeout in project settings or check for infinite loops

#### 4. Missing Dependencies
```
Error: Cannot find module 'xxx'
```
**Solution**: Add missing dependencies to `package.json`

---

### Vercel CLI Commands

| Command | Description |
|---------|-------------|
| `vercel` | Deploy current project |
| `vercel --prod` | Deploy to production |
| `vercel --yes` | Auto-confirm all prompts |
| `vercel pull` | Pull environment variables |
| `vercel push` | Push environment variables |
| `vercel logs` | View deployment logs |
| `vercel env` | Manage environment variables |
| `vercel remove` | Remove a deployment |
| `vercel inspect` | Inspect build output |

---

## 🌐 Environment Variables

This project doesn't require special environment variables for basic deployment.

### Optional Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `BASE_PATH` | Base path for deployment | No |
| `NEXT_PUBLIC_SITE_URL` | Site URL | No |
| `NEXT_PUBLIC_API_URL` | API URL | No |

---

## 📊 Deployment Checklist

- [ ] Vercel CLI installed
- [ ] Logged in to Vercel
- [ ] Project builds locally (`npm run build`)
- [ ] Lint passes (`npm run lint`)
- [ ] All dependencies installed
- [ ] Environment variables configured
- [ ] Custom domain configured (optional)

---

## 🎯 After Deployment

### 1. Verify Deployment
- Check the deployment URL provided by Vercel
- Test all pages and functionality
- Verify static files are loading correctly

### 2. Configure Custom Domain
1. Go to Project Settings → Domains
2. Add your custom domain
3. Follow DNS configuration instructions
4. Wait for DNS propagation (up to 48 hours)

### 3. Set Up Analytics
1. Go to Project Settings → Analytics
2. Connect your analytics provider (Google Analytics, etc.)
3. Or use Vercel Analytics (built-in)

### 4. Enable Automatic Deployments
1. Go to Project Settings → Git
2. Enable "Automatic Deployments"
3. Select your branch (usually `main`)
4. Save settings

---

## 📚 Resources

- [Vercel Documentation](https://vercel.com/docs)
- [Next.js on Vercel](https://nextjs.org/docs/deployment#vercel)
- [Vercel CLI Documentation](https://vercel.com/docs/cli)
- [Vercel Git Integration](https://vercel.com/docs/git)

---

## 🔄 CI/CD Integration

For automatic deployments via GitHub Actions:

1. Create `.github/workflows/vercel-deploy.yml` (already created)
2. Add Vercel secrets to GitHub repository:
   - `VERCEL_TOKEN`
   - `VERCEL_ORG_ID`
   - `VERCEL_PROJECT_ID`
3. Push to `main` branch to trigger deployment

See: [.github/workflows/vercel-deploy.yml](.github/workflows/vercel-deploy.yml)

---

## 📝 Notes

- First deployment may take several minutes
- Vercel provides automatic HTTPS
- All deployments include automatic CI
- Preview deployments are created for every push
- Production deployments are created when merging to main

---

## 💡 Tips

1. **Use `--prod` flag** for production deployments
2. **Check logs** with `vercel logs` for debugging
3. **Pull environment variables** with `vercel pull`
4. **Use `vercel env`** to manage secrets
5. **Deploy frequently** to test changes

---

## ✅ Success Criteria

Your deployment is successful when:
- [ ] The site loads without errors
- [ ] All pages are accessible
- [ ] Static assets load correctly
- [ ] Theme switching works
- [ ] Blog posts display properly
- [ ] Navigation works on all pages
