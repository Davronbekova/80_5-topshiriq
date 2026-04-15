function linkPreviousHash(newBlock, previousBlock) {
  newBlock.previousHash = previousBlock.hash;
  return newBlock;
}

module.exports = linkPreviousHash;
