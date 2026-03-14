const crypto = require('crypto');

const getKey = () => {
  const key = process.env.ENCRYPTION_KEY;
  if (!key || key.length < 32) throw new Error('Invalid ENCRYPTION_KEY');
  return Buffer.from(key.slice(0, 32));
};

const encryptText = (text) => {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', getKey(), iv);
  const ciphertext = Buffer.concat([cipher.update(text, 'utf8'), cipher.final()]).toString('base64');
  const tag = cipher.getAuthTag().toString('base64');
  return { ciphertext, iv: iv.toString('base64'), tag };
};

const decryptText = ({ ciphertext, iv, tag }) => {
  if (!ciphertext) return '';
  const decipher = crypto.createDecipheriv('aes-256-gcm', getKey(), Buffer.from(iv, 'base64'));
  decipher.setAuthTag(Buffer.from(tag, 'base64'));
  const decrypted = Buffer.concat([decipher.update(Buffer.from(ciphertext, 'base64')), decipher.final()]);
  return decrypted.toString('utf8');
};

module.exports = { encryptText, decryptText };
