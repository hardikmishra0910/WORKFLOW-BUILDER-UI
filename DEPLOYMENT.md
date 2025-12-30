# Deployment Guide

This guide covers how to deploy the Workflow Builder UI to various hosting platforms.

## Quick Deploy Options

### 1. Vercel (Recommended)

Vercel offers the easiest deployment for React applications:

1. **Install Vercel CLI** (optional):
   ```bash
   npm i -g vercel
   ```

2. **Deploy via GitHub**:
   - Push your code to GitHub
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Vercel will automatically detect it's a React app and deploy

3. **Deploy via CLI**:
   ```bash
   vercel
   ```

### 2. Netlify

Netlify is another excellent option for static sites:

1. **Deploy via GitHub**:
   - Push your code to GitHub
   - Go to [netlify.com](https://netlify.com)
   - Connect your GitHub repository
   - Set build command: `npm run build`
   - Set publish directory: `build`

2. **Deploy via Drag & Drop**:
   ```bash
   npm run build
   ```
   - Drag the `build` folder to Netlify's deploy area

### 3. GitHub Pages

For free hosting on GitHub:

1. **Install gh-pages**:
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Add to package.json**:
   ```json
   {
     "homepage": "https://yourusername.github.io/workflow-builder",
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d build"
     }
   }
   ```

3. **Deploy**:
   ```bash
   npm run deploy
   ```

## Build Process

Before deploying, always run:

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## Environment Variables

If you need environment variables:

1. Create `.env` file in root:
   ```
   REACT_APP_API_URL=https://your-api.com
   ```

2. Use in code:
   ```javascript
   const apiUrl = process.env.REACT_APP_API_URL;
   ```

## Performance Optimization

The build includes:
- Code splitting
- Minification
- Asset optimization
- Service worker (if enabled)

## Custom Domain

For custom domains:

### Vercel
1. Go to your project settings
2. Add your domain in the "Domains" section
3. Update your DNS records as instructed

### Netlify
1. Go to "Domain settings"
2. Add custom domain
3. Update DNS records

## SSL/HTTPS

Both Vercel and Netlify provide automatic HTTPS certificates.

## Monitoring

Consider adding:
- Google Analytics
- Error tracking (Sentry)
- Performance monitoring

## Troubleshooting

### Build Fails
- Check for ESLint errors
- Ensure all dependencies are installed
- Check Node.js version compatibility

### Routing Issues
- Ensure redirects are configured (see netlify.toml/vercel.json)
- For SPAs, all routes should redirect to index.html

### Performance Issues
- Enable gzip compression
- Use CDN for assets
- Implement code splitting if needed

## Production Checklist

- [ ] Remove console.logs
- [ ] Test all functionality
- [ ] Check responsive design
- [ ] Verify accessibility
- [ ] Test in different browsers
- [ ] Set up error monitoring
- [ ] Configure analytics
- [ ] Test deployment process
- [ ] Set up custom domain (if needed)
- [ ] Enable HTTPS