import { ToolId } from '@toolvance/content';

export type ToolCategory = 'text' | 'generators' | 'developer' | 'images' | 'pdf' | 'video';

export interface ToolMeta {
  id: ToolId;
  category: ToolCategory;
  /** Name of a line icon from the shared-ui icon set. */
  icon: string;
  /** Hide ads on this page entirely (sensitive data is handled). */
  sensitive: boolean;
  related: ToolId[];
}

/** The tools, in display order. */
export const TOOLS: ToolMeta[] = [
  { id: 'word-counter', category: 'text', icon: 'text', sensitive: false, related: ['json-formatter', 'password-generator'] },
  { id: 'password-generator', category: 'generators', icon: 'lock', sensitive: true, related: ['qr-code-generator', 'word-counter'] },
  { id: 'json-formatter', category: 'developer', icon: 'braces', sensitive: false, related: ['skill-validator', 'word-counter'] },
  { id: 'qr-code-generator', category: 'generators', icon: 'qr', sensitive: false, related: ['image-compressor', 'password-generator'] },
  { id: 'image-compressor', category: 'images', icon: 'image', sensitive: false, related: ['qr-code-generator', 'json-formatter'] },
  { id: 'invoice-generator', category: 'generators', icon: 'receipt', sensitive: false, related: ['merge-pdf', 'qr-code-generator'] },
  { id: 'merge-pdf', category: 'pdf', icon: 'pdf-merge', sensitive: false, related: ['split-pdf', 'image-to-pdf'] },
  { id: 'split-pdf', category: 'pdf', icon: 'pdf-split', sensitive: false, related: ['merge-pdf', 'rotate-pdf'] },
  { id: 'rotate-pdf', category: 'pdf', icon: 'pdf-rotate', sensitive: false, related: ['split-pdf', 'merge-pdf'] },
  { id: 'image-to-pdf', category: 'pdf', icon: 'file-image', sensitive: false, related: ['merge-pdf', 'image-compressor'] },
  { id: 'video-cutter', category: 'video', icon: 'video-cut', sensitive: false, related: ['video-compressor', 'video-to-gif'] },
  { id: 'video-compressor', category: 'video', icon: 'video-compress', sensitive: false, related: ['video-cutter', 'image-compressor'] },
  { id: 'video-to-gif', category: 'video', icon: 'video-gif', sensitive: false, related: ['video-cutter', 'video-compressor'] },
  { id: 'mute-video', category: 'video', icon: 'video-mute', sensitive: false, related: ['extract-audio', 'video-cutter'] },
  { id: 'extract-audio', category: 'video', icon: 'audio-extract', sensitive: false, related: ['mute-video', 'video-cutter'] },
  { id: 'skill-validator', category: 'developer', icon: 'file-check', sensitive: false, related: ['json-formatter', 'word-counter'] },
];

export const TOOL_IDS = TOOLS.map((t) => t.id);

export function toolMeta(id: ToolId): ToolMeta {
  const meta = TOOLS.find((t) => t.id === id);
  if (!meta) throw new Error(`Unknown tool ${id}`);
  return meta;
}
