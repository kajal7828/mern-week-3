const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const { getTasks, getTask, createTask, updateTask, deleteTask, getStats } = require('../controllers/taskController');

const router = express.Router();
router.use(protect);

router.get('/stats', getStats);
router.route('/').get(getTasks).post(createTask);
router.route('/:id').get(getTask).put(updateTask).delete(deleteTask);

module.exports = router;
