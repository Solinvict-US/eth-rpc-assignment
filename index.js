#!/usr/bin/env node
const { spawnSync } = require('child_process');
const path = require('path');

const run = (file) => {
  const p = path.join(__dirname, file);
  const res = spawnSync(process.execPath, [p], { stdio: 'inherit' });
  return res.status || 0;
};

const solStatus = run('solution.js');
const valStatus = run('validate.js');
process.exit(valStatus || solStatus || 0);
