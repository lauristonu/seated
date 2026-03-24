# SEATED

## Deploy to Vercel

1. **Build** (must pass):

   ```bash
   npm install
   npm run build
   ```

2. **Log in** (once):

   ```bash
   npx vercel login
   ```

3. **Deploy** (preview):

   ```bash
   npm run deploy
   ```

   Or install the CLI globally and run `vercel` as in the Vercel docs:

   ```bash
   npm install -g vercel
   vercel
   ```

   When prompted: **Y** to set up, **N** to link existing, project name **`seated`**, directory **`./`**.

4. **Production URL**:

   ```bash
   npm run deploy:prod
   ```

The CLI prints your public URL (e.g. `https://seated.vercel.app` or `https://seated-xxx.vercel.app`).

Build output is configured in **`vercel.json`** (`npm run build` → **`dist/`**).
