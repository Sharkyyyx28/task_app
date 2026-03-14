const express = require('express');
const { body, param, query } = require('express-validator');
const { createTask, getTasks, updateTask, deleteTask } = require('../controllers/taskController');
const auth = require('../middleware/auth');
const validate = require('../middleware/validate');

const router = express.Router();

router.use(auth);

router.post('/', [
  body('title').isLength({ min: 1 }).trim().escape(),
  body('description').optional().isString().trim(),
  body('status').optional().isIn(['Pending', 'In Progress', 'Completed'])
], validate, createTask);

router.get('/', [
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 50 }),
  query('status').optional().isIn(['Pending', 'In Progress', 'Completed']),
  query('search').optional().isString().trim()
], validate, getTasks);

router.patch('/:id', [
  param('id').isMongoId(),
  body('title').optional().isLength({ min: 1 }).trim().escape(),
  body('description').optional().isString().trim(),
  body('status').optional().isIn(['Pending', 'In Progress', 'Completed'])
], validate, updateTask);

router.delete('/:id', [
  param('id').isMongoId()
], validate, deleteTask);

module.exports = router;
