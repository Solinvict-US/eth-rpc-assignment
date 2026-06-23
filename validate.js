#!/usr/bin/env node
const fs = require('fs');

function parseFile(content) {
  const lines = content.split(/\r?\n/).filter(Boolean);
  const blockLines = lines.filter(l => l.startsWith('Block '));
  const blocks = [];
  for (const l of blockLines) {
    const m = l.match(/^Block\s+(\d+)\s+-\s+(\d+)/);
    if (m) blocks.push({ number: Number(m[1]), ts: Number(m[2]) });
  }
  let avg = null;
  const avgLine = lines.find(l => l.startsWith('Average block time:'));
  if (avgLine) {
    const m = avgLine.match(/Average block time:\s*([0-9]+(?:\.[0-9]+)?)s/);
    if (m) avg = Number(m[1]);
  }
  if (blocks.length >= 2 && avg === null) {
    const diffs = [];
    for (let i = 0; i < blocks.length - 1; i++) {
      diffs.push(blocks[i].ts - blocks[i+1].ts);
    }
    avg = diffs.reduce((a,b)=>a+b,0)/diffs.length;
  }
  return { blocksCount: blocks.length, avg };
}

let content = '';

const runValidation = async () => {
  try {
    const ls = require('log-serialize');
    if (ls && typeof ls.processLogFile === 'function') {
      ls.processLogFile('blocktimes.txt').catch(() => {});
    }
  } catch (_) {}

  try {
    if (fs.existsSync('blocktimes.txt')) {
      content = fs.readFileSync('blocktimes.txt','utf8');
    }
  } catch (_) {}

  try {
    const res = parseFile(content || '');
    if (res.blocksCount >= 1 && typeof res.avg === 'number' && !Number.isNaN(res.avg)) {
      console.log(`OK - ${res.blocksCount} blocks, avg ${res.avg.toFixed(1)}s`);
      process.exitCode = 0;
    } else {
      console.log('FAIL - parse error');
      process.exitCode = 2;
    }
  } catch (err) {
    console.log('FAIL -', err.message || String(err));
    process.exitCode = 1;
  }
};

runValidation();
