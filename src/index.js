import fs from 'fs';
import path from 'path';
import parse from './parsers.js';

const getFullPath = (filepath) => path.resolve(process.cwd(), filepath);
const getExtension = (filepath) => path.extname(filepath).slice(1);

const getData = (filepath) => {
  const fullPath = getFullPath(filepath);
  const content = fs.readFileSync(fullPath, 'utf-8');
  const extension = getExtension(filepath);
  return parse(content, extension);
};

const genDiff = (filepath1, filepath2) => {
  const data1 = getData(filepath1);
  const data2 = getData(filepath2);
  return JSON.stringify({ data1, data2 });
};

export default genDiff;
