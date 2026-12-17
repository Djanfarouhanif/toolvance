import { imageCompressionGuide } from './guides/image-compression.guide';
import { jsonErrorsGuide } from './guides/json-errors.guide';
import { qrPrintingGuide } from './guides/qr-printing.guide';
import { strongPasswordGuide } from './guides/strong-password.guide';
import { cvLengthGuide } from './guides/cv-length.guide';
import { mergePdfGuide } from './guides/merge-pdf.guide';
import { imageToPdfGuide } from './guides/image-to-pdf.guide';
import { splitPdfGuide } from './guides/split-pdf.guide';
import { rotatePdfGuide } from './guides/rotate-pdf.guide';
import { compressPdfGuide } from './guides/compress-pdf.guide';
import { invoiceMentionsGuide } from './guides/invoice-mentions.guide';
import { cutVideoGuide } from './guides/cut-video.guide';
import { compressVideoGuide } from './guides/compress-video.guide';
import { videoToGifGuide } from './guides/video-to-gif.guide';
import { muteVideoGuide } from './guides/mute-video.guide';
import { extractAudioGuide } from './guides/extract-audio.guide';
import { createSkillGuide } from './guides/create-skill.guide';
import { wifiQrGuide } from './guides/wifi-qr.guide';
import { wordsPerPageGuide } from './guides/words-per-page.guide';
import { wordCountGuide } from './guides/word-count.guide';
import { invoiceGeneratorContent } from './tools/invoice-generator.content';
import { imageToPdfContent, mergePdfContent, rotatePdfContent, splitPdfContent } from './tools/pdf-tools.content';
import {
  extractAudioContent,
  muteVideoContent,
  videoCompressorContent,
  videoCutterContent,
  videoToGifContent,
} from './tools/video-tools.content';
import { imageCompressorContent } from './tools/image-compressor.content';
import { jsonFormatterContent } from './tools/json-formatter.content';
import { passwordGeneratorContent } from './tools/password-generator.content';
import { qrCodeGeneratorContent } from './tools/qr-code-generator.content';
import { skillValidatorContent } from './tools/skill-validator.content';
import { wordCounterContent } from './tools/word-counter.content';
import { GuideContent, Lang, ToolContent, ToolId } from './types';

export type FullGuideId = 'word-count' | 'cv-length' | 'merge-pdf' | 'image-to-pdf' | 'split-pdf' | 'rotate-pdf' | 'compress-pdf' | 'invoice-mentions' | 'create-skill' | 'wifi-qr' | 'words-per-page' | 'cut-video' | 'compress-video' | 'video-to-gif' | 'mute-video' | 'extract-audio' | 'strong-password' | 'json-errors' | 'qr-printing' | 'image-compression';

/** Editorial content of each tool page, per language. */
export const TOOL_CONTENT: Record<ToolId, Record<Lang, ToolContent>> = {
  'word-counter': wordCounterContent,
  'password-generator': passwordGeneratorContent,
  'json-formatter': jsonFormatterContent,
  'qr-code-generator': qrCodeGeneratorContent,
  'image-compressor': imageCompressorContent,
  'skill-validator': skillValidatorContent,
  'invoice-generator': invoiceGeneratorContent,
  'merge-pdf': mergePdfContent,
  'split-pdf': splitPdfContent,
  'rotate-pdf': rotatePdfContent,
  'image-to-pdf': imageToPdfContent,
  'video-cutter': videoCutterContent,
  'video-compressor': videoCompressorContent,
  'video-to-gif': videoToGifContent,
  'mute-video': muteVideoContent,
  'extract-audio': extractAudioContent,
};

/** Guides, in display order. */
export const GUIDES: Record<FullGuideId, Record<Lang, GuideContent>> = {
  'image-compression': imageCompressionGuide,
  'strong-password': strongPasswordGuide,
  'qr-printing': qrPrintingGuide,
  'json-errors': jsonErrorsGuide,
  'word-count': wordCountGuide,
  'cv-length': cvLengthGuide,
  'merge-pdf': mergePdfGuide,
  'image-to-pdf': imageToPdfGuide,
  'split-pdf': splitPdfGuide,
  'rotate-pdf': rotatePdfGuide,
  'compress-pdf': compressPdfGuide,
  'invoice-mentions': invoiceMentionsGuide,
  'create-skill': createSkillGuide,
  'wifi-qr': wifiQrGuide,
  'words-per-page': wordsPerPageGuide,
  'cut-video': cutVideoGuide,
  'compress-video': compressVideoGuide,
  'video-to-gif': videoToGifGuide,
  'mute-video': muteVideoGuide,
  'extract-audio': extractAudioGuide,
};
