# Agent Configuration

## 🤖 AI Assistant Configuration

This file contains configuration and guidelines for AI agents working on this project.

---

## 🎯 Project Context

**Project Name**: Spirit Journal
**Type**: Blog Platform / Static Website
**Framework**: Next.js 15.5.12
**Primary Language**: TypeScript
**Template**: Tailwind Nextjs Starter Blog (Modified)

---

## 🤖 AI Agent Guidelines

### General Rules

1. **Follow Best Practices**: Always use industry-standard coding practices
2. **Maintain Consistency**: Follow existing code style and patterns
3. **Document Changes**: Add comments for complex logic
4. **Test Thoroughly**: Verify changes before committing
5. **Minimal Changes**: Make only necessary modifications

### Code Quality

- Use TypeScript types where possible
- Follow ESLint and Prettier rules
- Keep components focused and reusable
- Use semantic HTML
- Optimize for performance

---

## 🛠️ Development Workflow

### For AI Agents

1. **Analysis Phase**
   - Read relevant documentation
   - Understand the problem
   - Identify dependencies
   - Check existing implementations

2. **Implementation Phase**
   - Create a todo list
   - Implement incrementally
   - Test each step
   - Verify no regressions

3. **Review Phase**
   - Check code formatting
   - Validate TypeScript types
   - Test build process
   - Verify linting passes

4. **Commit Phase**
   - Write clear commit messages
   - Include relevant context
   - Tag appropriately

---

## 📁 Important Files

### Configuration
- `package.json` - Project dependencies
- `tsconfig.json` - TypeScript configuration
- `tailwind.config.js` - Tailwind CSS config
- `next.config.js` - Next.js configuration

### Content
- `data/siteMetadata.js` - Site configuration
- `data/authors/` - Author profiles
- `data/blog/` - Blog posts (MDX)

### Layouts
- `app/layout.tsx` - Root layout
- `layouts/*.tsx` - Page layouts

### Components
- `components/*.tsx` - Reusable components

---

## 🚫 Common Pitfalls

### React Hydration Errors
This project has had issues with React Hydration Errors. To prevent them:

1. **Avoid browser-specific code in SSR**:
   ```tsx
   // ❌ Wrong - causes hydration mismatch
   if (typeof window !== 'undefined') {
     // Browser-only code
   }
   
   // ✅ Correct - use useEffect
   useEffect(() => {
     // Browser-only code
   }, [])
   ```

2. **Date formatting**:
   ```tsx
   // ❌ Wrong - locale differences
   {new Date(date).toLocaleDateString()}
   
   // ✅ Correct - with suppressHydrationWarning
   <time suppressHydrationWarning>
     {new Date(date).toLocaleDateString()}
   </time>
   ```

3. **Theme detection**:
   ```tsx
   // ❌ Wrong - next-themes without mount check
   const { theme } = useTheme()
   
   // ✅ Correct - check mounted state
   const [mounted, setMounted] = useState(false)
   useEffect(() => setMounted(true), [])
   if (!mounted) return null
   ```

### Next.js Specific

1. **Client Components**: Add 'use client' directive
2. **Server Components**: Keep logic server-side when possible
3. **Dynamic Imports**: Use for heavy dependencies
4. **Image Optimization**: Use next/image component

---

## 🎨 Style Guidelines

### TypeScript
- Use explicit return types for functions
- Define interfaces for complex types
- Use type aliases for simple types
- Prefer `const` over `let`

### React
- Use functional components
- Follow hooks rules
- Use meaningful component names
- Keep props organized

### Tailwind CSS
- Use utility classes
- Group related classes
- Use responsive prefixes
- Prefer semantic color names

---

## 🔧 Tools & Commands

### Available Scripts

```bash
npm run dev       # Start development server
npm run build     # Build for production
npm run serve     # Start production server
npm run lint      # Run ESLint
npm run analyze   # Analyze bundle size
```

### Common Operations

```bash
# Add dependency
npm install package-name

# Remove dependency
npm uninstall package-name

# Update dependencies
npm update

# Check for vulnerabilities
npm audit
```

---

## 🚨 Emergency Procedures

### If Something Breaks

1. **Check the build**:
   ```bash
   npm run build
   ```

2. **Check linting**:
   ```bash
   npm run lint
   ```

3. **Revert last commit**:
   ```bash
   git revert HEAD
   ```

4. **Reset to known good state**:
   ```bash
   git checkout main
   git pull origin main
   npm install
   ```

---

## 📚 Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [React Documentation](https://react.dev/learn)

---

## 🤝 Human-AI Collaboration

### When to Ask for Human Help

1. Complex architectural decisions
2. Security-related changes
3. Production deployment issues
4. Sensitive data handling
5. Major feature implementations

### When AI Can Handle Independently

1. Bug fixes
2. Code formatting
3. Documentation updates
4. Simple feature additions
5. Testing and validation

---

## 📝 Notes

- This project uses Next.js App Router (not Pages Router)
- Content is managed via Contentlayer and MDX files
- Theming is handled by next-themes
- All date formatting must have suppressHydrationWarning
