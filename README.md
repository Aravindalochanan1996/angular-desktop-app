# Angular Desktop App

A modern desktop application built with Angular 21 and Electron, featuring a Tic-Tac-Toe game. This project combines the power of Angular for the UI with Electron for cross-platform desktop deployment.

**Table of Contents**
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Project Structure](#project-structure)
- [Development](#development)
- [Building & Packaging](#building--packaging)
- [Available Scripts](#available-scripts)
- [Troubleshooting](#troubleshooting)

## Prerequisites

Before you begin, ensure you have the following installed on your system:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** (v11 or higher) - Comes with Node.js
- **Angular CLI** (v21) - Install globally or use `npx`

Verify installation:
```bash
node --version
npm --version
```

## Installation

1. **Clone or navigate to the project directory:**
```bash
cd angular-desktop-app
```

2. **Install dependencies:**
```bash
npm install
```

This will install all required packages including Angular, Electron, and Electron Builder.

## Project Structure

```
angular-desktop-app/
├── src/
│   ├── app/
│   │   ├── app.ts                 # Main app component
│   │   ├── app.html               # App template
│   │   ├── app.scss               # App styles
│   │   ├── app.config.ts          # App configuration
│   │   ├── app.routes.ts          # Route definitions
│   │   ├── tic-tac-toe.component.ts # Tic-Tac-Toe game component
│   │   └── app.spec.ts            # Tests
│   ├── main.ts                    # Angular bootstrap file
│   ├── index.html                 # HTML entry point
│   └── styles.scss                # Global styles
├── public/                        # Static assets
├── main.js                        # Electron main process
├── package.json                   # Project metadata & scripts
├── angular.json                   # Angular CLI configuration
├── tsconfig.json                  # TypeScript configuration
└── README.md                      # This file
```

## Development

### Start the Development Server

For web development (Angular development server):

```bash
npm start
```

or

```bash
ng serve
```

This starts a local development server at `http://localhost:4200/`. The app will automatically reload when you modify source files.

### Run in Electron (Development)

To run the app in Electron with hot reload:

```bash
npm run electron
```

This command:
1. Builds the Angular app for production with correct base path (`./`)
2. Launches the app in Electron

### Generate Components

To create a new component:

```bash
ng generate component component-name
```

Or use the shorthand:

```bash
ng generate c component-name
```

### Available Generators

```bash
ng generate --help
```

Options include:
- Component
- Directive
- Pipe
- Service
- Guard
- Interface
- And more...

## Building & Packaging

### Build for Web

Build the Angular app for production:

```bash
ng build
```

Output is generated in the `dist/` folder.

### Build for Desktop (Development)

Run the app in Electron window with the latest build:

```bash
npm run electron
```

### Build Installers (.exe)

Create a production-ready Windows installer:

```bash
npm run dist
```

This command:
1. Builds the Angular app with production optimizations
2. Packages it with Electron Builder
3. Creates an NSIS installer in the `dist/` folder

**Output files:**
- `AngularDesktopApp Setup 0.0.0.exe` - Installer for end users
- `win-unpacked/` - Unpacked portable version

### Install the Desktop App

1. Run the generated `.exe` file
2. Follow the installation wizard
3. Launch the app from your Start Menu or Desktop shortcut

## Available Scripts

| Command | Purpose |
|---------|---------|
| `npm start` | Start Angular dev server at http://localhost:4200 |
| `npm run build` | Build Angular app for production |
| `npm run watch` | Build in watch mode (development) |
| `npm run test` | Run unit tests with Vitest |
| `npm run electron` | Build and run in Electron |
| `npm run dist` | Build installer (.exe) with Electron Builder |
| `ng generate <type> <name>` | Generate new components/services/etc. |
| `ng generate --help` | View all available generators |

## Configuration

### Electron Builder Config (package.json)

```json
"build": {
  "appId": "com.example.angularapp",
  "productName": "AngularDesktopApp",
  "files": [
    "main.js",
    "dist/**/*"
  ],
  "win": {
    "target": "nsis"
  }
}
```

### Main Process (main.js)

The Electron main process loads your Angular app from:
```
dist/angular-desktop-app/browser/index.html
```

### Angular Configuration (angular.json)

Production build uses:
- AOT (Ahead-of-Time) compilation
- Minification and optimization
- Base href set to `./` for Electron file paths

## Testing

### Run Unit Tests

```bash
npm run test
```

Tests are powered by [Vitest](https://vitest.dev/).

### Watch Mode

Tests will re-run when files change.

## Troubleshooting

### Issue: "Not allowed to load local resource" Error

**Symptoms:**
```
Not allowed to load local resource: file:///C:/Users/.../index.html
```

**Solutions:**
1. Ensure the `files` configuration exists in `package.json` build section
2. Verify the path in `main.js` is correct
3. Rebuild and regenerate the installer:
   ```bash
   npm run dist
   ```

### Issue: App doesn't start in Electron

**Checklist:**
- [ ] Run `npm install` to ensure all dependencies are installed
- [ ] Run `npm run build` to verify Angular build succeeds
- [ ] Check that `dist/` folder was created with content
- [ ] Verify `main.js` file exists in project root
- [ ] Check for errors in the console (use F12 in Electron app)

### Issue: Cannot find module 'electron'

**Solution:**
```bash
npm install --save-dev electron
```

### Issue: Installer creation fails

**Check:**
- [ ] Windows Build Tools are installed (for Windows native modules)
- [ ] No special characters in file paths
- [ ] Sufficient disk space available
- [ ] Run as Administrator if needed

### Enable Developer Tools in Electron

Uncomment in `main.js`:
```javascript
win.webContents.openDevTools();
```

Then rebuild and run `npm run electron`.

## Development Workflow

1. **Start development:**
   ```bash
   npm run electron
   ```

2. **Make changes** to Angular components, styles, or templates

3. **Rebuild** (Angular will auto-compile):
   ```bash
   npm run build
   ```

4. **Restart Electron** to see changes (or use F5 in the app)

5. **Test in production:**
   ```bash
   npm run dist
   ```

## Additional Resources

- [Angular Documentation](https://angular.io/docs)
- [Electron Documentation](https://www.electronjs.org/docs)
- [Electron Builder](https://www.electron.build/)
- [Vitest](https://vitest.dev/)
- [TypeScript](https://www.typescriptlang.org/docs/)

## Project Info

- **Angular Version:** 21.0.0
- **Electron Version:** 39.2.7
- **Electron Builder Version:** 26.4.0
- **TypeScript Version:** 5.9.2
- **Node Package Manager:** npm 11.7.0

## License

This project is part of the Angular Desktop App initiative.

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
