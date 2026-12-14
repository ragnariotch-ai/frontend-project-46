import _ from 'lodash';

const spacesCount = 4;

const getIndent = (depth, shift = 0) => ' '.repeat(depth * spacesCount - shift);

const stringify = (data, depth) => {
  if (!_.isPlainObject(data)) {
    return String(data);
  }

  const lines = Object.entries(data).map(
    ([key, value]) => `${getIndent(depth + 1)}${key}: ${stringify(value, depth + 1)}`,
  );

  return `{\n${lines.join('\n')}\n${getIndent(depth)}}`;
};

const formatStylish = (tree) => {
  const iter = (nodes, depth) => {
    const lines = nodes.map((node) => {
      switch (node.type) {
        case 'added':
          return `${getIndent(depth, 2)}+ ${node.key}: ${stringify(node.value, depth)}`;
        case 'deleted':
          return `${getIndent(depth, 2)}- ${node.key}: ${stringify(node.value, depth)}`;
        case 'unchanged':
          return `${getIndent(depth)}${node.key}: ${stringify(node.value, depth)}`;
        case 'changed': {
          const line1 = `${getIndent(depth, 2)}- ${node.key}: ${stringify(node.value1, depth)}`;
          const line2 = `${getIndent(depth, 2)}+ ${node.key}: ${stringify(node.value2, depth)}`;
          return `${line1}\n${line2}`;
        }
        case 'nested':
          return `${getIndent(depth)}${node.key}: {\n${iter(node.children, depth + 1)}\n${getIndent(depth)}}`;
        default:
          throw new Error(`Unknown node type: ${node.type}`);
      }
    });

    return lines.join('\n');
  };

  return `{\n${iter(tree, 1)}\n}`;
};

export default formatStylish;
