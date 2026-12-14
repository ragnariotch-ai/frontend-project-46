import fs from 'fs';
import path from 'path';
import { test, expect } from 'vitest';
import genDiff from '../src/index.js';

const getFixturePath = (filename) => path.join(import.meta.dirname, '..', '__fixtures__', filename);
const readFile = (filename) => fs.readFileSync(getFixturePath(filename), 'utf-8').trim();

test('gendiff flat json', () => {
  const path1 = getFixturePath('file1.json');
  const path2 = getFixturePath('file2.json');
  const expected = readFile('result_flat.txt');

  expect(genDiff(path1, path2)).toEqual(expected);
});
