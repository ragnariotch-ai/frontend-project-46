#!/usr/bin/env node

import { parseArgs } from 'node:util';

const helpText = `Usage: gendiff [options]

Compares two configuration files and shows a difference.

Options:
  -V, --version        output the version number
  -h, --help           display help for command`;

const options = {
  help: {
    type: 'boolean',
    short: 'h',
  },
  version: {
    type: 'boolean',
    short: 'V',
  },
};

const { values } = parseArgs({ options, allowPositionals: true });

if (values.help) {
  console.log(helpText);
  process.exit(0);
}

if (values.version) {
  console.log('1.0.0');
  process.exit(0);
}
