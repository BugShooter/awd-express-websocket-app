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
npm install --save-dev typescript @types/node @types/express @types/ws eslint @typescript-eslint/parser @typescript-eslint/eslint-plugin nodemon ts-node
```

### Create configuration files

#### Create tsconfig.json
```bash
tsc --init --target ES2020 --module commonjs --outDir ./dist --rootDir ./src --strict --esModuleInterop --skipLibCheck --resolveJsonModule
```

### Create nodemon.json

```bash
echo "Creating nodemon.json..."
cat > nodemon.json << 'EOF'
{
  "watch": ["src"],
  "ext": "ts",
  "exec": "ts-node src/index.ts"
}
EOF
```

### Create .eslintrc.json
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
npm pkg set scripts.dev="nodemon src/index.ts" scripts.build="tsc"
npm pkg set scripts.start="node dist/index.js"
npm pkg set scripts.lint="eslint src/**/*.ts"
npm pkg set scripts.lint:fix="eslint src/**/*.ts --fix"
```

### Create .gitignore
```bash
echo "Creating .gitignore..."
cat > .gitignore << 'EOF'
node_modules/
dist/
*.log
.env
*.local
*.local.*
.DS_Store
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

1. Start the development server with nodemon:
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

4. Run ESLint:
   ```bash
   npm run lint
   ```

5. Fix ESLint issues:
   ```bash
   npm run lint:fix
   ```

## Contributing

Feel free to open issues or pull requests. Please follow the existing code style and add tests for new features.

## License

ISC
