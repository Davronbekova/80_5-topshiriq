function proofOfWork(block, difficulty) {
  block.mineBlock(difficulty);
  return block;
}

module.exports = proofOfWork;
