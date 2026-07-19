import express from 'express';
import Task from '../models/Task.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// @desc    Get user tasks (runs auto-overdue check)
// @route   GET /api/tasks
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user._id });
    
    // Auto-update pending tasks to overdue if dueDate is in the past
    const now = new Date();
    let updated = false;

    for (let task of tasks) {
      if (task.status === 'pending' && new Date(task.dueDate) < now) {
        task.status = 'overdue';
        await task.save();
        updated = true;
      }
    }

    // If any task was updated, fetch updated list
    const finalTasks = updated 
      ? await Task.find({ user: req.user._id }).sort({ dueDate: 1 })
      : tasks.sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));

    res.json(finalTasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Create new task
// @route   POST /api/tasks
// @access  Private
router.post('/', protect, async (req, res) => {
  const { title, dueDate, priority } = req.body;

  if (!title || !dueDate) {
    return res.status(400).json({ message: 'Please provide a title and due date' });
  }

  try {
    const now = new Date();
    const status = new Date(dueDate) < now ? 'overdue' : 'pending';

    const task = new Task({
      user: req.user._id,
      title,
      dueDate,
      priority: priority || 'medium',
      status,
    });

    const createdTask = await task.save();
    res.status(201).json(createdTask);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Update task details or status
// @route   PUT /api/tasks/:id
// @access  Private
router.put('/:id', protect, async (req, res) => {
  const { title, dueDate, priority, status } = req.body;

  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    if (task.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    if (title !== undefined) task.title = title;
    if (dueDate !== undefined) {
      task.dueDate = dueDate;
      // Re-evaluate overdue state if status is pending/overdue
      if (task.status !== 'completed') {
        task.status = new Date(dueDate) < new Date() ? 'overdue' : 'pending';
      }
    }
    if (priority !== undefined) task.priority = priority;
    if (status !== undefined) task.status = status;

    const updatedTask = await task.save();
    res.json(updatedTask);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Delete task
// @route   DELETE /api/tasks/:id
// @access  Private
router.delete('/:id', protect, async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    if (task.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    await task.deleteOne();
    res.json({ message: 'Task removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
