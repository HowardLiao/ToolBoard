const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

function encryptHTML(rawHtml, passphrase) {
  const salt = crypto.randomBytes(16);
  const iv = crypto.randomBytes(12); // 96-bit nonce for GCM
  const key = crypto.pbkdf2Sync(passphrase, salt, 100000, 32, 'sha256');

  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  const encrypted = Buffer.concat([cipher.update(rawHtml, 'utf8'), cipher.final()]);
  const tag = cipher.getAuthTag(); // 16-byte authentication tag

  // Format: [MAGIC (5B)][SALT (16B)][IV (12B)][TAG (16B)][CIPHERTEXT (NB)]
  const magic = Buffer.from('SSAC1', 'ascii');
  const payload = Buffer.concat([magic, salt, iv, tag, encrypted]);
  return payload.toString('base64');
}

// Test decryption
function decryptHTML(base64Payload, passphrase) {
  const buf = Buffer.from(base64Payload, 'base64');
  const magic = buf.slice(0, 5).toString('ascii');
  if (magic !== 'SSAC1') throw new Error('Invalid magic');
  const salt = buf.slice(5, 21);
  const iv = buf.slice(21, 33);
  const tag = buf.slice(33, 49);
  const ciphertext = buf.slice(49);

  const key = crypto.pbkdf2Sync(passphrase, salt, 100000, 32, 'sha256');
  const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
  decipher.setAuthTag(tag);
  const decrypted = Buffer.concat([decipher.update(ciphertext), decipher.final()]);
  return decrypted.toString('utf8');
}

// Quick self-test
const testText = "<h1>Hello Howard!</h1>";
const cipher = encryptHTML(testText, "Howard2026!");
const plain = decryptHTML(cipher, "Howard2026!");
if (plain === testText) {
  console.log("Self-test passed: AES-256-GCM encryption and decryption verified!");
} else {
  console.error("Self-test failed!");
  process.exit(1);
}
