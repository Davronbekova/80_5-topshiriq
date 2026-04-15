const linkPreviousHash = require('./05_previous_hash_link');

function addBlock(chain, newBlock, difficulty) {
  linkPreviousHash(newBlock, chain[chain.length - 1]);
  newBlock.mineBlock(difficulty);
  chain.push(newBlock);
}

module.exports = addBlock;
