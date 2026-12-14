const parsers = {
  json: JSON.parse,
};

const parse = (data, format) => {
  if (!Object.hasOwn(parsers, format)) {
    throw new Error(`Unsupported file format: ${format}`);
  }
  return parsers[format](data);
};

export default parse;
