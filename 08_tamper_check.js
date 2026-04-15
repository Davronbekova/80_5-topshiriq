function tamperBlock(chain, index, newData) {
  if (chain[index]) {
    chain[index].data = newData;
    chain[index].hash = chain[index].calculateHash();
  }
}

module.exports = tamperBlock;
