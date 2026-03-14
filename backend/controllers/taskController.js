const Task = require('../models/Task');
const { encryptText, decryptText } = require('../utils/crypto');

const serializeTask = (task) => {
  const parts = task.getEncryptedParts();
  const description = parts.ciphertext ? decryptText(parts) : '';
  return {
    id: task._id,
    title: task.title,
    description,
    status: task.status,
    createdAt: task.createdAt,
    updatedAt: task.updatedAt
  };
};

const createTask = async (req, res, next) => {
  try {
    const { title, description, status } = req.body;
    const { ciphertext, iv, tag } = encryptText(description || '');
    const task = new Task({ title, status, user: req.userId });
    task.setEncryptedDescription(ciphertext, iv, tag);
    await task.save();
    res.status(201).json({ task: serializeTask(task) });
  } catch (err) {
    next(err);
  }
};

const getTasks = async (req, res, next) => {
  try {
    const page = Math.max(parseInt(req.query.page || '1', 10), 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit || '10', 10), 1), 50);
    const status = req.query.status;
    const search = req.query.search;
    const filter = { user: req.userId };
    if (status) filter.status = status;
    if (search) filter.title = { $regex: search, $options: 'i' };
    const [items, total] = await Promise.all([
      Task.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
      Task.countDocuments(filter)
    ]);
    const tasks = items.map(serializeTask);
    const totalPages = Math.max(1, Math.ceil(total / limit));
    res.json({ tasks, page, totalPages, total });
  } catch (err) {
    next(err);
  }
};

const updateTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    const task = await Task.findOne({ _id: id, user: req.userId });
    if (!task) return res.status(404).json({ message: 'Task not found' });
    if (req.body.title) task.title = req.body.title;
    if (req.body.status) task.status = req.body.status;
    if (req.body.description !== undefined) {
      const { ciphertext, iv, tag } = encryptText(req.body.description || '');
      task.setEncryptedDescription(ciphertext, iv, tag);
    }
    await task.save();
    res.json({ task: serializeTask(task) });
  } catch (err) {
    next(err);
  }
};

const deleteTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    const task = await Task.findOneAndDelete({ _id: id, user: req.userId });
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json({ message: 'Deleted' });
  } catch (err) {
    next(err);
  }
};

module.exports = { createTask, getTasks, updateTask, deleteTask };
