const Block = require('./01_block_class');
const createBlockchain = require('./06_blockchain_array');
const addBlock = require('./04_add_block');
const isChainValid = require('./07_validate_chain');
const tamperBlock = require('./08_tamper_check');

const difficulty = 3;
const blockchain = createBlockchain();

console.log('Mining block 1...');
addBlock(blockchain, new Block(1, new Date().toISOString(), { amount: 4 }), difficulty);

console.log('Mining block 2...');
addBlock(blockchain, new Block(2, new Date().toISOString(), { amount: 10 }), difficulty);

console.log('\nBlockchain valid?', isChainValid(blockchain));
console.log('\nBlockchain:');
blockchain.forEach((block) => {
  console.log('-------------------------');
  console.log(`Index: ${block.index}`);
  console.log(`Timestamp: ${block.timestamp}`);
  console.log(`Data: ${JSON.stringify(block.data)}`);
  console.log(`Hash: ${block.hash}`);
  console.log(`Previous Hash: ${block.previousHash}`);
  console.log(`Nonce: ${block.nonce}`);
});

console.log('\nTampering with block 1 data...');
tamperBlock(blockchain, 1, { amount: 100 });
console.log('Blockchain valid after tampering?', isChainValid(blockchain));
