const crypto = require('crypto');

function calculateHash(index, previousHash, timestamp, data, nonce = 0) {
  return crypto
    .createHash('sha256')
    .update(index + previousHash + timestamp + JSON.stringify(data) + nonce)
    .digest('hex');
}

module.exports = calculateHash;
