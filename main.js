// Count the lines with a repeated word (case-insensitive, ASCII-letter words) and the total words.
// Node 22, stdin to stdout. One pass a line: split on the runs of ASCII letters, lower-case each
// word, and stop counting a line's words as soon as a repeat is found in a Set.
const chunks = [];
process.stdin.on('data', (c) => chunks.push(c));
process.stdin.on('end', () => {
  const text = Buffer.concat(chunks).toString('latin1');
  let repeatedLines = 0;
  let totalWords = 0;
  let start = 0;
  const n = text.length;
  while (start <= n) {
    let end = text.indexOf('\n', start);
    if (end === -1) end = n;
    const line = text.slice(start, end);
    const seen = new Set();
    let repeated = false;
    const words = line.match(/[A-Za-z]+/g);
    if (words !== null) {
      totalWords += words.length;
      for (const w of words) {
        const key = w.toLowerCase();
        if (seen.has(key)) { repeated = true; break; }
        seen.add(key);
      }
    }
    if (repeated) repeatedLines += 1;
    start = end + 1;
  }
  process.stdout.write(`${repeatedLines} ${totalWords}\n`);
});
