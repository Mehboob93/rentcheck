async function extractText(buffer) {
  const { extractText: read, getDocumentProxy } = await import('unpdf');
  const pdf = await getDocumentProxy(new Uint8Array(buffer));
  const { text } = await read(pdf, { mergePages: false });
  return text.map((t, i) => `[Page ${i + 1}]\n${t}`).join('\n').trim();
}

module.exports = { extractText };