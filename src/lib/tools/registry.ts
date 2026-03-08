import type { ToolConfig, ToolCategory } from '@/types';

// Tool Registry - Central place to register all tools
const toolRegistry = new Map<string, ToolConfig>();

export function registerTool(config: ToolConfig): void {
  toolRegistry.set(config.id, config);
}

export function getTool(id: string): ToolConfig | undefined {
  return toolRegistry.get(id);
}

export function getAllTools(): ToolConfig[] {
  return Array.from(toolRegistry.values());
}

export function getToolsByCategory(category: ToolCategory): ToolConfig[] {
  return getAllTools().filter(tool => tool.category === category);
}

export function getToolCategories(): { id: ToolCategory; name: string; icon: string }[] {
  return [
    { id: 'pdf', name: 'PDF Tools', icon: 'FileText' },
    { id: 'image', name: 'Image Tools', icon: 'Image' },
    { id: 'ai', name: 'AI Tools', icon: 'Sparkles' },
    { id: 'seo', name: 'SEO Tools', icon: 'Search' },
    { id: 'utility', name: 'Utilities', icon: 'Wrench' },
  ];
}

// Auto-register built-in tools
import { pdfTools } from './pdf';
import { imageTools } from './image';
import { aiTools } from './ai';
import { seoTools } from './seo';

[...pdfTools, ...imageTools, ...aiTools, ...seoTools].forEach(registerTool);
