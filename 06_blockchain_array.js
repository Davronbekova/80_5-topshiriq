const createGenesisBlock = require('./03_genesis_block');

function createBlockchain() {
  return [createGenesisBlock()];
}

module.exports = createBlockchain;
