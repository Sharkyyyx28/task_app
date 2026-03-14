const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  title: { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  descriptionIv: { type: String, default: '' },
  descriptionTag: { type: String, default: '' },
  status: { type: String, enum: ['Pending', 'In Progress', 'Completed'], default: 'Pending', index: true }
}, { timestamps: true });

taskSchema.index({ user: 1, title: 1 });

taskSchema.methods.setEncryptedDescription = function (ciphertext, iv, tag) {
  this.description = ciphertext;
  this.descriptionIv = iv;
  this.descriptionTag = tag;
};

taskSchema.methods.getEncryptedParts = function () {
  return { ciphertext: this.description, iv: this.descriptionIv, tag: this.descriptionTag };
};

module.exports = mongoose.model('Task', taskSchema);
