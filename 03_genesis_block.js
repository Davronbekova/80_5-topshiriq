const Block = require('./01_block_class');

function createGenesisBlock() {
  return new Block(0, new Date().toISOString(), 'Genesis Block', '0');
}

module.exports = createGenesisBlock;
