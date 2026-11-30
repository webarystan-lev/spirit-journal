# Vibe CLI Configuration

## 🎵 Mistral Vibe Setup

This file documents the Vibe CLI configuration and usage for this project.

---

## 📋 Project Information

- **Project**: Spirit Journal
- **Path**: `/home/lev/Проекты/GitHub-webaristan@gmail.com/spirit-journal`
- **Vibe Version**: Latest
- **Primary Model**: Mistral Vibe

---

## 🛠️ Vibe CLI Configuration

### Available Commands

```bash
# Start Vibe in the project
vibe

# Run with specific prompt
vibe "Your prompt here"

# List available skills
vibe skills list

# Load a specific skill
vibe skills load <skill-name>
```

---

## 🎯 Project-Specific Skills

The following skills are relevant for this project:

### AWS & Cloud
- `launch-with-aws` - For AWS deployment
- `aws-serverless` - Serverless architecture
- `aws-deployment` - CI/CD pipelines

### Web Development
- `nextjs-on-cloudflare` - Next.js on Cloudflare
- `workers-best-practices` - Cloudflare Workers
- `web-perf` - Performance optimization

### Frontend
- `workers-profiling` - Worker performance profiling
- `wrangler` - Wrangler CLI

---

## 📁 Project Structure for Vibe

```
spirit-journal/
├── .vibe/               # Vibe configuration (if exists)
├── app/                 # Next.js App Router
├── components/         # React components
├── layouts/            # Page layouts
├── data/               # Static content
├── public/             # Static assets
└── DEVELOPMENT.md      # Development guide
```

---

## ⚡ Quick Commands

### Code Generation

```bash
# Generate a new component
vibe "Create a new Card component with TypeScript and Tailwind"

# Generate a new page
vibe "Create a new about page with Markdown content"

# Fix bugs
vibe "Find and fix all React Hydration Errors in the project"
```

### Documentation

```bash
# Generate documentation
vibe "Create comprehensive API documentation for the project"

# Update README
vibe "Update README.md with deployment instructions"
```

### Refactoring

```bash
# Refactor code
vibe "Refactor the Header component to be more modular"

# Optimize performance
vibe "Analyze and optimize the build performance"
```

---

## 🎨 Vibe Prompts for This Project

### Common Tasks

#### 1. Create a New Blog Post
```
Create a new blog post in data/blog/ titled "My New Post" about Next.js optimization.
Include proper frontmatter with date, tags, and summary.
```

#### 2. Fix TypeScript Errors
```
Find and fix all TypeScript errors in the project.
Run npm run build to verify.
```

#### 3. Add a New Feature
```
Add a newsletter subscription form to the footer.
Use the existing NewsletterForm component from pliny.
```

#### 4. Style Customization
```
Update the primary color scheme to use blue-600 instead of the current primary color.
Update tailwind.config.js and any related files.
```

#### 5. Deployment
```
Set up Vercel deployment for this project.
Install Vercel CLI and configure the project.
```

---

## 🔧 Vibe Extensions

### Available Extensions

1. **Code Analysis**: Analyze code quality and suggest improvements
2. **Testing**: Generate and run tests
3. **Documentation**: Auto-generate documentation
4. **Refactoring**: Suggest code refactorings
5. **Performance**: Analyze performance bottlenecks

---

## 📊 Vibe Settings

### Recommended Settings for This Project

```json
{
  "model": "mistral-large",
  "maxTokens": 4096,
  "temperature": 0.7,
  "topP": 0.9,
  "frequencyPenalty": 0.1,
  "presencePenalty": 0.1
}
```

### Project-Specific Context

```
- Framework: Next.js 15.5.12
- Language: TypeScript
- Styling: Tailwind CSS
- Content: Contentlayer + MDX
- Deployment: Vercel (planned)
```

---

## 🚀 Usage Examples

### Example 1: Bug Fix

**User Request**:
```
Vibe, fix the React Hydration Error in MobileNav.tsx
```

**Vibe Response**:
- Analyzes the component
- Identifies the Dialog component issue
- Adds suppressHydrationWarning
- Tests the fix
- Commits the change

### Example 2: New Feature

**User Request**:
```
Vibe, add dark mode toggle to the header
```

**Vibe Response**:
- Checks existing theme implementation
- Modifies ThemeSwitch component
- Integrates into Header
- Tests functionality
- Commits changes

### Example 3: Documentation

**User Request**:
```
Vibe, create development documentation
```

**Vibe Response**:
- Creates DEVELOPMENT.md
- Creates STATUS_PROJECT.md
- Creates AGENTA.md
- Creates VIBE.md
- Commits all files

---

## 🤖 AI Agent Permissions

### Allowed Actions
- ✅ Read any project file
- ✅ Create new files
- ✅ Modify existing files
- ✅ Run build and lint commands
- ✅ Commit changes
- ✅ Push to GitHub
- ✅ Install dependencies
- ✅ Run tests

### Restricted Actions
- ❌ Delete important files without confirmation
- ❌ Modify deployment configuration
- ❌ Change security settings
- ❌ Access external services without permission
- ❌ Run destructive commands

---

## 📝 Best Practices with Vibe

### For Developers

1. **Be Specific**: Provide clear, detailed prompts
2. **Provide Context**: Mention relevant files and requirements
3. **Review Changes**: Always check Vibe's changes before accepting
4. **Test Thoroughly**: Verify functionality after Vibe's changes
5. **Iterate**: Refine prompts based on results

### For Vibe

1. **Explain Reasoning**: Provide context for decisions
2. **Show Progress**: Update on each step taken
3. **Verify Results**: Test changes before finalizing
4. **Document**: Add comments and documentation
5. **Be Efficient**: Make minimal, focused changes

---

## 🔗 Related Files

- [DEVELOPMENT.md](DEVELOPMENT.md) - Development guide
- [STATUS_PROJECT.md](STATUS_PROJECT.md) - Project status
- [AGENTA.md](AGENTA.md) - AI agent configuration

---

## 📞 Support

For Vibe-specific issues:
- Check [Vibe Documentation](https://vibe.mistral.ai)
- Review Vibe CLI commands
- Ask for clarification if unsure

---

## 📅 Maintenance

- Update this file when Vibe configuration changes
- Add new skills and capabilities as they become available
- Review and update prompts regularly
