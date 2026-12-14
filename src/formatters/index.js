import formatStylish from './stylish.js';
import formatPlain from './plain.js';
import formatJson from './json.js';

const formatters = {
  stylish: formatStylish,
  plain: formatPlain,
  json: formatJson,
};

const format = (tree, formatName) => {
  if (!Object.hasOwn(formatters, formatName)) {
    throw new Error(`Unknown format: ${formatName}`);
  }
  return formatters[formatName](tree);
};

export default format;
