import { ToolId } from '@toolvance/content';

export type ToolCategory = 'text' | 'generators' | 'developer' | 'images';

export interface ToolMeta {
  id: ToolId;
  category: ToolCategory;
  /** Name of a line icon from the shared-ui icon set. */
  icon: string;
  /** Hide ads on this page entirely (sensitive data is handled). */
  sensitive: boolean;
  related: ToolId[];
}

/** The five pilot tools, in display order. */
export const TOOLS: ToolMeta[] = [
  { id: 'word-counter', category: 'text', icon: 'text', sensitive: false, related: ['json-formatter', 'password-generator'] },
  { id: 'password-generator', category: 'generators', icon: 'lock', sensitive: true, related: ['qr-code-generator', 'word-counter'] },
  { id: 'json-formatter', category: 'developer', icon: 'braces', sensitive: false, related: ['word-counter', 'qr-code-generator'] },
  { id: 'qr-code-generator', category: 'generators', icon: 'qr', sensitive: false, related: ['image-compressor', 'password-generator'] },
  { id: 'image-compressor', category: 'images', icon: 'image', sensitive: false, related: ['qr-code-generator', 'json-formatter'] },
];

export const TOOL_IDS = TOOLS.map((t) => t.id);

export function toolMeta(id: ToolId): ToolMeta {
  const meta = TOOLS.find((t) => t.id === id);
  if (!meta) throw new Error(`Unknown tool ${id}`);
  return meta;
}
