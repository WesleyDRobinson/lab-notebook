# Lab Notebook Setup Guide

## Prerequisites

- Node.js >= 18.x
- MongoDB >= 6.x (running locally or remote connection)
- Yarn or npm package manager

## Installation

### 1. Install Dependencies

```bash
yarn install
# or
npm install
```

### 2. Configure Environment

#### Backend Configuration

Copy the example environment file and configure for your environment:

```bash
cp .env.example .env.development
```

Edit `.env.development` with your configuration:

```env
NODE_ENV=development
PORT=3000

# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/lab-notebook-dev
MONGODB_DB_NAME=lab-notebook-dev

# CORS Configuration
CORS_ORIGIN=http://localhost:5173

# Security (CHANGE IN PRODUCTION!)
JWT_SECRET=your-secret-key-here
SESSION_SECRET=your-session-secret-here
```

#### Frontend Configuration

Copy the client environment file:

```bash
cp .env.example.client .env.development.client
```

The default configuration should work for local development:

```env
VITE_API_BASE_URL=http://localhost:3000/api
VITE_API_TIMEOUT=30000
```

### 3. Start MongoDB

Make sure MongoDB is running locally:

```bash
# macOS with Homebrew
brew services start mongodb-community

# Linux systemd
sudo systemctl start mongod

# Or run manually
mongod --dbpath /path/to/data/directory
```

### 4. Start Development Servers

Run both frontend and backend concurrently:

```bash
yarn dev
```

Or run them separately:

```bash
# Terminal 1 - Backend
yarn dev:server

# Terminal 2 - Frontend
yarn dev:client
```

### 5. Access the Application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3000/api
- **Health Check**: http://localhost:3000/api/health

## Production Build

### 1. Configure Production Environment

Create `.env` file for production:

```bash
cp .env.example .env
```

**IMPORTANT**: Set secure values for production:

```env
NODE_ENV=production
JWT_SECRET=<strong-random-secret>
SESSION_SECRET=<strong-random-secret>
MONGODB_URI=<production-mongodb-uri>
```

### 2. Build

```bash
yarn build
```

This will:
1. Build the frontend to `dist/` directory
2. Compile the backend TypeScript to `dist/server/`

### 3. Start Production Server

```bash
yarn start
```

## Development Workflow

### Running Tests

```bash
# Run all tests
yarn test

# Run tests with coverage
yarn test:coverage

# Run tests in watch mode
yarn test --watch
```

### Linting

```bash
# Check for lint errors
yarn lint

# Auto-fix lint errors
yarn lint:fix
```

### Type Checking

```bash
# Check TypeScript types
yarn type-check
```

## Project Structure

```
lab-notebook/
├── api/                    # Backend source code
│   ├── config/            # Configuration files
│   ├── controllers/       # Request handlers
│   ├── middleware/        # Express middleware
│   ├── models/            # Mongoose models
│   ├── routes/            # API routes
│   ├── utils/             # Utility functions
│   ├── validators/        # Request validation schemas
│   └── server.ts          # Main server file
├── src/                   # Frontend source code
│   ├── components/        # React components
│   ├── config/            # Frontend configuration
│   ├── context/           # React context providers
│   ├── hooks/             # Custom React hooks
│   ├── services/          # API service layer
│   ├── types/             # TypeScript type definitions
│   └── main.tsx           # Frontend entry point
├── .env.development       # Development environment config
├── .env.example           # Environment config template
└── package.json           # Dependencies and scripts
```

## Troubleshooting

### MongoDB Connection Error

If you see "Failed to connect to MongoDB":

1. Verify MongoDB is running: `mongosh` or `mongo`
2. Check MONGODB_URI in your .env file
3. Ensure MongoDB is accessible at the specified URI

### Port Already in Use

If port 3000 or 5173 is already in use:

1. Change PORT in `.env.development`
2. Update VITE_API_BASE_URL accordingly
3. Update CORS_ORIGIN in backend .env

### Module Not Found Errors

After pulling new changes:

```bash
yarn install
```

### TypeScript Errors

```bash
# Clean and rebuild
rm -rf dist/
yarn build
```

## Next Steps

1. Set up authentication/authorization
2. Implement user management
3. Add more block types
4. Configure deployment (Docker, cloud hosting)
5. Set up CI/CD pipeline
6. Configure monitoring and logging services

## Support

For issues and questions, please refer to the main README.md or create an issue in the repository.
