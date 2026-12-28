/** Splits "plain [marked|key] plain" into parts, so copy can stay in the content files. */
export function parseMarks(text) {
  return text.split(/(\[[^\]]+\])/).filter(Boolean).map((part) => {
    const match = part.match(/^\[([^|]+)\|([^\]]+)\]$/);
    return match ? { text: match[1], key: match[2] } : { text: part };
  });
}
