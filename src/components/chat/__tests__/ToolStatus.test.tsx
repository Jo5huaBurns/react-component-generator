import { render, screen } from '@testing-library/react';
import { expect, test, describe } from 'vitest';
import { ToolStatus } from '../ToolStatus';

// Mock tool invocation type for testing
type MockToolInvocation = {
  toolName: string;
  args: any;
  state: 'partial-call' | 'call' | 'result';
  result?: any;
  toolCallId?: string;
};

describe('ToolStatus', () => {
  describe('str_replace_editor tool', () => {
    test('displays create command message', () => {
      const toolInvocation: MockToolInvocation = {
        toolName: 'str_replace_editor',
        args: { command: 'create', path: '/src/components/Button.tsx' },
        state: 'partial-call',
        toolCallId: 'test-1'
      };

      render(<ToolStatus toolInvocation={toolInvocation as any} />);
      
      expect(screen.getByText('Creating file: Button.tsx')).toBeDefined();
      expect(screen.getByRole('status')).toHaveAttribute('aria-label', 'In progress: Creating file: Button.tsx');
    });

    test('displays str_replace command message', () => {
      const toolInvocation: MockToolInvocation = {
        toolName: 'str_replace_editor',
        args: { command: 'str_replace', path: '/src/components/Card.tsx' },
        state: 'result',
        result: 'success',
        toolCallId: 'test-2'
      };

      render(<ToolStatus toolInvocation={toolInvocation as any} />);
      
      expect(screen.getByText('Editing file: Card.tsx')).toBeDefined();
      expect(screen.getByRole('status')).toHaveAttribute('aria-label', 'Completed: Editing file: Card.tsx');
    });

    test('displays insert command message', () => {
      const toolInvocation: MockToolInvocation = {
        toolName: 'str_replace_editor',
        args: { command: 'insert', path: '/src/utils/helpers.ts' },
        state: 'partial-call',
        toolCallId: 'test-3'
      };

      render(<ToolStatus toolInvocation={toolInvocation as any} />);
      
      expect(screen.getByText('Updating file: helpers.ts')).toBeDefined();
    });

    test('displays view command message', () => {
      const toolInvocation: MockToolInvocation = {
        toolName: 'str_replace_editor',
        args: { command: 'view', path: '/src/config/settings.json' },
        state: 'partial-call',
        toolCallId: 'test-4'
      };

      render(<ToolStatus toolInvocation={toolInvocation as any} />);
      
      expect(screen.getByText('Reading file: settings.json')).toBeDefined();
    });

    test('displays fallback message for unknown command', () => {
      const toolInvocation: MockToolInvocation = {
        toolName: 'str_replace_editor',
        args: { command: 'unknown', path: '/src/components/Unknown.tsx' },
        state: 'partial-call',
        toolCallId: 'test-5'
      };

      render(<ToolStatus toolInvocation={toolInvocation as any} />);
      
      expect(screen.getByText('Working with file: Unknown.tsx')).toBeDefined();
    });

    test('handles file path without directory', () => {
      const toolInvocation: MockToolInvocation = {
        toolName: 'str_replace_editor',
        args: { command: 'create', path: 'App.tsx' },
        state: 'partial-call',
        toolCallId: 'test-6'
      };

      render(<ToolStatus toolInvocation={toolInvocation as any} />);
      
      expect(screen.getByText('Creating file: App.tsx')).toBeDefined();
    });
  });

  describe('file_manager tool', () => {
    test('displays rename command message', () => {
      const toolInvocation: MockToolInvocation = {
        toolName: 'file_manager',
        args: { 
          command: 'rename', 
          path: '/src/components/OldButton.tsx',
          new_path: '/src/components/NewButton.tsx'
        },
        state: 'result',
        result: { success: true },
        toolCallId: 'test-7'
      };

      render(<ToolStatus toolInvocation={toolInvocation as any} />);
      
      expect(screen.getByText('Renaming OldButton.tsx to NewButton.tsx')).toBeDefined();
    });

    test('displays delete command message', () => {
      const toolInvocation: MockToolInvocation = {
        toolName: 'file_manager',
        args: { command: 'delete', path: '/src/components/TempFile.tsx' },
        state: 'partial-call',
        toolCallId: 'test-8'
      };

      render(<ToolStatus toolInvocation={toolInvocation as any} />);
      
      expect(screen.getByText('Deleting file: TempFile.tsx')).toBeDefined();
    });
  });

  describe('unknown tools', () => {
    test('displays fallback message for unknown tool', () => {
      const toolInvocation: MockToolInvocation = {
        toolName: 'unknown_tool',
        args: { some: 'args' },
        state: 'partial-call',
        toolCallId: 'test-9'
      };

      render(<ToolStatus toolInvocation={toolInvocation as any} />);
      
      expect(screen.getByText('Running unknown_tool')).toBeDefined();
    });
  });

  describe('loading and completed states', () => {
    test('shows loading spinner for partial-call state', () => {
      const toolInvocation: MockToolInvocation = {
        toolName: 'str_replace_editor',
        args: { command: 'create', path: '/src/test.tsx' },
        state: 'partial-call',
        toolCallId: 'test-10'
      };

      render(<ToolStatus toolInvocation={toolInvocation as any} />);
      
      expect(screen.getByRole('status')).toBeDefined();
      const loader = document.querySelector('.animate-spin');
      expect(loader).toBeDefined();
    });

    test('shows success indicator for result state with result', () => {
      const toolInvocation: MockToolInvocation = {
        toolName: 'str_replace_editor',
        args: { command: 'create', path: '/src/test.tsx' },
        state: 'result',
        result: 'File created successfully',
        toolCallId: 'test-11'
      };

      render(<ToolStatus toolInvocation={toolInvocation as any} />);
      
      const successIndicator = document.querySelector('.bg-emerald-500');
      expect(successIndicator).toBeDefined();
    });
  });

  describe('accessibility', () => {
    test('has proper ARIA attributes for loading state', () => {
      const toolInvocation: MockToolInvocation = {
        toolName: 'str_replace_editor',
        args: { command: 'create', path: '/src/test.tsx' },
        state: 'partial-call',
        toolCallId: 'test-12'
      };

      render(<ToolStatus toolInvocation={toolInvocation as any} />);
      
      const status = screen.getByRole('status');
      expect(status).toHaveAttribute('aria-label', 'In progress: Creating file: test.tsx');
    });

    test('has proper ARIA attributes for completed state', () => {
      const toolInvocation: MockToolInvocation = {
        toolName: 'str_replace_editor',
        args: { command: 'create', path: '/src/test.tsx' },
        state: 'result',
        result: 'success',
        toolCallId: 'test-13'
      };

      render(<ToolStatus toolInvocation={toolInvocation as any} />);
      
      const status = screen.getByRole('status');
      expect(status).toHaveAttribute('aria-label', 'Completed: Creating file: test.tsx');
    });
  });
});