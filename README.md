# express-websocket-app

A minimal Express.js server with real-time communication powered by the `ws` WebSocket library that was done as part of a coding challenge for the Advanced Web Development Bootcamp by neue fische GmbH aka Spiced Academy.
This project demonstrates how to set up a basic WebSocket server alongside an Express.js application.

Links:
- [neue fische GmbH](https://www.neuefische.de/)
- [Spiced Academy](https://www.spiced-academy.com/)

## Prerequisites

- Node.js (v14+)
- npm
- Git

## Installation

```bash
git clone https://github.com/BugShooter/awd-express-websocket-app.git
cd awd-express-websocket-app
npm install
```

## Usage

1. (Optional) Add a `start` script to your `package.json` if it’s not already there:

   ```json
   "scripts": {
     "start": "node index.js"
   }
   ```

2. Start the server:

   ```bash
   npm start
   ```

3. By default, the server listens on port `3000`.  
   - HTTP endpoint: `GET http://localhost:3000/`  
   - WebSocket endpoint: `ws://localhost:3000/ws`

### HTTP

- `GET /`  
  Returns a simple welcome message.

### WebSocket

Connect to the WebSocket server:

```bash
npx wscat -c ws://localhost:3000/ws
```

You can then send and receive real-time messages.

## Development Steps

### Create project structure

```bash
echo "Creating project structure..."
mkdir -p src dist
touch README.md
```

### Initialize npm project

```bash
npm init -y
```

### Install dependencies

```bash
npm install express ws
npm install --save-dev typescript @types/node @types/express @types/ws eslint @typescript-eslint/parser @typescript-eslint/eslint-plugin nodemon ts-node concurently
```

### Create configuration files

#### Create tsconfig.frontend.json

```bash
tsc --init \
  --target ES2020 \
  --module ES2020 \
  --lib "DOM,ES2020" \
  --rootDir ./src/frontend \
  --outDir ./public \
  --strict true \
  --esModuleInterop true \
  --skipLibCheck true \
  --forceConsistentCasingInFileNames true \
  --sourceMap true
mv tsconfig.json tsconfig.frontend.json
```

Then add include/exclude sections to `tsconfig.frontend.json`:

```json
{
  "compilerOptions": { ... },
  "include": ["src/frontend/**/*"],
}
```

```bash
content=$(jq '. + {include: ["src/frontend/**/*"]}' tsconfig.frontend.json) && echo "$content" > tsconfig.frontend.json
```

#### Create tsconfig.backend.json

```bash
tsc --init \
  --target ES2020 \
  --module commonjs \
  --outDir ./dist \
  --rootDir ./src \
  --strict \
  --esModuleInterop \
  --skipLibCheck \
  --resolveJsonModule
mv tsconfig.json tsconfig.backend.json
```

Then add include/exclude sections to `tsconfig.backend.json`:

```json
{
  "compilerOptions": { ... },
  "include": ["src/**/*"],
  "exclude": ["src/frontend"]
}
```

```bash
content=$(jq '. + {include: ["src/**/*"], exclude: ["src/frontend"]}' tsconfig.backend.json) && echo "$content" > tsconfig.backend.json
```

#### Create nodemon.json

```bash
echo "Creating nodemon.json..."
cat > nodemon.json << 'EOF'
{
  "watch": ["src"],
  "ext": "ts,js",
  "ignore": ["src/frontend", "src/frontend/**"],
  "exec": "ts-node -P tsconfig.backend.json src/index.ts"
}
EOF
```

#### Create .eslintrc.json
```bash
echo "Creating .eslintrc.json..."
cat > .eslintrc.json << 'EOF'
{
  "env": {
    "node": true,
    "es2020": true
  },
  "extends": [
    "eslint:recommended",
    "@typescript-eslint/recommended"
  ],
  "parser": "@typescript-eslint/parser",
  "parserOptions": {
    "ecmaVersion": 2020,
    "sourceType": "module"
  },
  "plugins": ["@typescript-eslint"],
  "rules": {}
}
EOF
```

#### Update package.json scripts
```bash
npm pkg set scripts.watch:client="tsc -p tsconfig.frontend.json --watch"
npm pkg set scripts.watch:dist="nodemon"
npm pkg set scripts.build="tsc -p tsconfig.backend.json"
npm pkg set 'scripts.dev=concurrently "npm:watch:client" "npm:watch:dist"'
npm pkg set scripts.start="node dist/index.js"
npm pkg set scripts.lint="eslint src/**/*.ts"
npm pkg set scripts.lint:fix="eslint src/**/*.ts --fix"
npm pkg set scripts.clean="rm -rf dist public/*.js public/*.js.map"
```

### Create .gitignore
```bash
echo "Creating .gitignore..."
cat > .gitignore << 'EOF'
node_modules/
dist/
*.log
.env
*.{local,local.*}
.DS_Store
public/*.{js,js.map}
EOF
```

### Initialize Git and create initial commit

```bash
git init
git branch -m main
git add .
git commit -m "Initial commit"
```

### Create GitHub repository via CLI and push initial commit

```bash
gh repo create BugShooter/awd-express-websocket-app \
    --public --source=. --remote=origin --push
```

## Development

1. Start the development server with hot reload:
   ```bash
   npm run dev
   ```

2. Build TypeScript to JavaScript:
   ```bash
   npm run build
   ```
   
3. Start the production server:
   ```bash
   npm start
   ```

4. Clean compiled files:
   ```bash
   npm run clean
   ```

5. Run ESLint:
   ```bash
   npm run lint
   ```

6. Fix ESLint issues:
   ```bash
   npm run lint:fix
   ```

## Contributing

Feel free to open issues or pull requests. Please follow the existing code style and add tests for new features.

## License

ISC
