import fs from 'fs';
import path from 'path';
import { test, expect } from 'vitest';
import genDiff from '../src/index.js';

const getFixturePath = (filename) => path.join(import.meta.dirname, '..', '__fixtures__', filename);
const readFile = (filename) => fs.readFileSync(getFixturePath(filename), 'utf-8').trim();

const expectedStylish = readFile('result_stylish.txt');
const expectedPlain = readFile('result_plain.txt');
const expectedJson = readFile('result_json.txt');

test.each([
  ['file1.json', 'file2.json'],
  ['file1.yml', 'file2.yml'],
  ['file1.json', 'file2.yml'],
])('gendiff %s and %s', (file1, file2) => {
  const path1 = getFixturePath(file1);
  const path2 = getFixturePath(file2);

  expect(genDiff(path1, path2)).toEqual(expectedStylish);
  expect(genDiff(path1, path2, 'stylish')).toEqual(expectedStylish);
  expect(genDiff(path1, path2, 'plain')).toEqual(expectedPlain);
  expect(genDiff(path1, path2, 'json')).toEqual(expectedJson);
});
