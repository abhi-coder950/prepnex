const fs = require('fs');
const path = require('path');
const pdfParse = require('pdf-parse');

let mammoth = null;
try {
  mammoth = require('mammoth');
} catch {
  // Optional fallback if mammoth is unavailable
}

const parsePdfWithTimeout = (buffer, timeoutMs = 20000) => {
  return Promise.race([
    pdfParse(buffer).catch(err => {
      console.error('pdf-parse internal error:', err.message);
      return { text: '' };
    }),
    new Promise((resolve) =>
      setTimeout(() => {
        console.warn('PDF parsing timed out after ' + (timeoutMs / 1000) + 's');
        resolve({ text: '' });
      }, timeoutMs)
    )
  ]);
};

const extractTextFromDocx = async (filePath) => {
  if (mammoth) {
    try {
      const result = await mammoth.extractRawText({ path: filePath });
      if (result.value && result.value.trim().length > 0) {
        return result.value.trim();
      }
    } catch (e) {
      console.warn('mammoth DOCX extraction failed:', e.message);
    }
  }

  try {
    const content = fs.readFileSync(filePath);
    const contentStr = content.toString('latin1');
    const tagMatches = contentStr.match(/<w:t[^>]*>([^<]+)<\/w:t>/g);
    if (tagMatches && tagMatches.length > 0) {
      const text = tagMatches
        .map(tag => tag.replace(/<[^>]+>/g, ''))
        .join(' ')
        .replace(/\s+/g, ' ')
        .trim();
      if (text.length > 10) return text;
    }
  } catch (e) {
    console.warn('Raw DOCX text extraction failed:', e.message);
  }

  return '';
};

async function extractResumeText(filePath, originalName = '') {
  if (!filePath || !fs.existsSync(filePath)) return '';
  const fileExt = path.extname(originalName || filePath).toLowerCase();

  if (fileExt === '.pdf') {
    const dataBuffer = fs.readFileSync(filePath);
    const parsedData = await parsePdfWithTimeout(dataBuffer, 20000);
    return (parsedData.text || '').trim();
  }
  if (fileExt === '.txt') {
    return fs.readFileSync(filePath, 'utf8').trim();
  }
  if (fileExt === '.docx' || fileExt === '.doc') {
    return await extractTextFromDocx(filePath);
  }
  return '';
}

function cleanupUploadedFile(filePath) {
  if (filePath) {
    try { fs.unlinkSync(filePath); } catch { /* ignore cleanup errors */ }
  }
}

module.exports = {
  extractResumeText,
  cleanupUploadedFile
};
