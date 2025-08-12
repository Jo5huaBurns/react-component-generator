"use client";

import { Loader2, FileText, Edit, Plus, Trash2, FolderOpen, RotateCcw } from "lucide-react";

import { ToolInvocation } from 'ai';

interface ToolStatusProps {
  toolInvocation: ToolInvocation;
}

function getFileName(path: string): string {
  if (!path) return '';
  return path.split('/').pop() || path;
}

function getToolMessage(toolName: string, args: any): { message: string; icon: React.ReactNode } {
  if (toolName === 'str_replace_editor' && args) {
    const { command, path } = args;
    const fileName = getFileName(path);
    
    switch (command) {
      case 'create':
        return {
          message: `Creating file: ${fileName}`,
          icon: <Plus className="w-3 h-3" />
        };
      case 'str_replace':
        return {
          message: `Editing file: ${fileName}`,
          icon: <Edit className="w-3 h-3" />
        };
      case 'insert':
        return {
          message: `Updating file: ${fileName}`,
          icon: <Edit className="w-3 h-3" />
        };
      case 'view':
        return {
          message: `Reading file: ${fileName}`,
          icon: <FolderOpen className="w-3 h-3" />
        };
      case 'undo_edit':
        return {
          message: `Undoing changes: ${fileName}`,
          icon: <RotateCcw className="w-3 h-3" />
        };
      default:
        return {
          message: `Working with file: ${fileName}`,
          icon: <FileText className="w-3 h-3" />
        };
    }
  }
  
  if (toolName === 'file_manager' && args) {
    const { command, path, new_path } = args;
    
    switch (command) {
      case 'rename': {
        const oldName = getFileName(path);
        const newName = getFileName(new_path);
        return {
          message: `Renaming ${oldName} to ${newName}`,
          icon: <Edit className="w-3 h-3" />
        };
      }
      case 'delete': {
        const fileName = getFileName(path);
        return {
          message: `Deleting file: ${fileName}`,
          icon: <Trash2 className="w-3 h-3" />
        };
      }
      default: {
        const fileName = getFileName(path);
        return {
          message: `Managing file: ${fileName}`,
          icon: <FileText className="w-3 h-3" />
        };
      }
    }
  }
  
  // Fallback for unknown tools
  return {
    message: `Running ${toolName}`,
    icon: <FileText className="w-3 h-3" />
  };
}

export function ToolStatus({ toolInvocation }: ToolStatusProps) {
  const { toolName, args, state } = toolInvocation;
  const { message, icon } = getToolMessage(toolName, args);
  
  const isCompleted = state === 'result' && 'result' in toolInvocation;
  
  return (
    <div 
      className="inline-flex items-center gap-2 mt-2 px-3 py-1.5 bg-neutral-50 rounded-lg text-xs font-mono border border-neutral-200"
      role="status"
      aria-label={isCompleted ? `Completed: ${message}` : `In progress: ${message}`}
    >
      {isCompleted ? (
        <>
          <div className="w-2 h-2 rounded-full bg-emerald-500" aria-hidden="true"></div>
          {icon}
          <span className="text-neutral-700">{message}</span>
        </>
      ) : (
        <>
          <Loader2 className="w-3 h-3 animate-spin text-blue-600" aria-hidden="true" />
          {icon}
          <span className="text-neutral-700">{message}</span>
        </>
      )}
    </div>
  );
}