const Task = require('../models/Task');

exports.getTasks = async (req, res, next) => {
  try {
    const { status, priority, search, sort = 'createdAt', order = 'desc' } = req.query;
    const query = { user: req.user._id };
    if (status && ['pending', 'completed'].includes(status)) query.status = status;
    if (priority && ['low', 'medium', 'high'].includes(priority)) query.priority = priority;
    if (search) query.title = { $regex: search, $options: 'i' };

    const sortField = sort === 'priority' ? 'priority' : sort === 'dueDate' ? 'dueDate' : 'createdAt';
    const tasks = await Task.find(query).sort({ [sortField]: order === 'asc' ? 1 : -1 });
    res.json({ success: true, count: tasks.length, tasks });
  } catch (error) { next(error); }
};

exports.getTask = async (req, res, next) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, user: req.user._id });
    if (!task) return res.status(404).json({ success: false, message: 'Task not found' });
    res.json({ success: true, task });
  } catch (error) { next(error); }
};

exports.createTask = async (req, res, next) => {
  try {
    const task = await Task.create({ ...req.body, user: req.user._id });
    res.status(201).json({ success: true, message: 'Task created', task });
  } catch (error) { next(error); }
};

exports.updateTask = async (req, res, next) => {
  try {
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      req.body,
      { new: true, runValidators: true }
    );
    if (!task) return res.status(404).json({ success: false, message: 'Task not found' });
    res.json({ success: true, message: 'Task updated', task });
  } catch (error) { next(error); }
};

exports.deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!task) return res.status(404).json({ success: false, message: 'Task not found' });
    res.json({ success: true, message: 'Task deleted' });
  } catch (error) { next(error); }
};

exports.getStats = async (req, res, next) => {
  try {
    const user = req.user._id;
    const [total, pending, completed, high] = await Promise.all([
      Task.countDocuments({ user }),
      Task.countDocuments({ user, status: 'pending' }),
      Task.countDocuments({ user, status: 'completed' }),
      Task.countDocuments({ user, priority: 'high' })
    ]);
    const recent = await Task.find({ user }).sort({ createdAt: -1 }).limit(5);
    res.json({ success: true, stats: { total, pending, completed, high }, recent });
  } catch (error) { next(error); }
};
