# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

UIGen is an AI-powered React component generator with live preview capabilities. It allows users to describe components in natural language and generates functional React code with real-time preview. The project supports both authenticated and anonymous users, with component persistence for registered users.

## Essential Development Commands

### Setup and Installation
```bash
npm run setup                    # Install dependencies, generate Prisma client, and run migrations
npm run db:reset                 # Reset database and apply fresh migrations
```

### Development
```bash
npm run dev                      # Start development server with Turbopack
npm run dev:daemon               # Start dev server in background, logs to logs.txt
npm run build                    # Build for production
npm run start                    # Start production server
```

### Testing and Linting
```bash
npm run test                     # Run Vitest tests
npm run lint                     # Run ESLint
```

### Single Test Execution
```bash
npx vitest run src/components/chat/__tests__/ChatInterface.test.tsx
```

## Architecture Overview

### Core Architecture Pattern
The application follows a **dual-context provider pattern** with virtual file system management:

1. **FileSystemProvider**: Manages a virtual file system that doesn't write to disk
2. **ChatProvider**: Handles AI conversations and tool execution
3. **Tool Integration**: AI can manipulate the virtual file system through specialized tools

### Key Architectural Components

#### Virtual File System (`src/lib/file-system.ts`)
- Complete in-memory file system simulation
- Supports file/directory operations (create, read, update, delete, rename)
- Path normalization and parent directory auto-creation
- Serialization for persistence and API communication
- Tool integration for AI file manipulation

#### Context Providers (`src/lib/contexts/`)
- **FileSystemProvider**: Virtual file system state management and tool call handling
- **ChatProvider**: AI chat integration with Vercel AI SDK and file system synchronization

#### Main Layout Structure
- **Left Panel**: Chat interface for component generation requests
- **Right Panel**: Tabbed view switching between Preview and Code
- **Code View**: Split pane with file tree and Monaco code editor
- **Preview View**: Live React component rendering with hot reload

#### Tool System (`src/lib/tools/`)
- **str_replace_editor**: File viewing, creation, and content manipulation
- **file_manager**: File system operations (rename, delete)
- Tools are executed by AI and automatically sync with the virtual file system

#### Database Schema (Prisma with SQLite)
- **User**: Authentication and project ownership
- **Project**: Component projects with serialized messages and file system data
- Projects can be owned by users or anonymous (userId: null)

### Component Architecture

#### Chat System (`src/components/chat/`)
- Modular chat interface with message rendering
- Markdown support for AI responses
- Message input with form handling

#### Editor System (`src/components/editor/`)
- File tree component with virtual file system integration
- Monaco editor integration for code editing
- Real-time synchronization with virtual file system

#### Preview System (`src/components/preview/`)
- Live React component rendering in iframe
- Hot reload capability for instant preview updates

## Development Patterns

### Adding New File System Operations
1. Implement the operation in `VirtualFileSystem` class
2. Add corresponding tool in `src/lib/tools/`
3. Update `handleToolCall` in `FileSystemContext`
4. Register tool in chat API route

### Testing Strategy
- Tests use `@testing-library/react` with JSDOM environment
- Mock virtual file system for component tests
- Test files located in `__tests__` directories alongside components

### State Management
- No external state management library (Redux, Zustand)
- Context-based state management for file system and chat
- Local component state with hooks for UI interactions

## Technical Stack Integration

- **Next.js 15**: App Router with server actions for database operations
- **React 19**: Latest React features with concurrent rendering
- **TypeScript**: Full type safety throughout the application
- **Tailwind CSS v4**: Utility-first styling
- **Monaco Editor**: VS Code editor integration
- **Anthropic Claude**: AI model integration via Vercel AI SDK
- **Prisma**: Database ORM with SQLite for development
- **Vitest**: Testing framework with React Testing Library

## Environment Configuration

The application works without an API key (uses static mock responses). With `ANTHROPIC_API_KEY` set, it uses actual Claude API for component generation.