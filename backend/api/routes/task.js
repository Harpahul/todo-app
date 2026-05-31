const express = require('express');
const router = express.Router();

console.log("Task routes loaded");

const TaskController = require('../controllers/taskController');
const checkAuth = require('../middleware/auth');

// ✅ Create Task
router.post('/', checkAuth, TaskController.createTask);

// ✅ Get Tasks
router.get('/', checkAuth, TaskController.getTasks);
router.post('/test', (req, res) => {
    res.json({ message: "TEST WORKING" });
});
router.patch('/:taskId/status',checkAuth,TaskController.updateTasks);
router.get('/run-overdue',async(req,res)=>{
    try{
        await TaskController.autoMoveOverdueTasks();
        res.status(200).json({
            message:"overdue tasks updated"
        });
    }catch(err){
        res.status(500).json({
            error:err.message
        });
    }
});
router.delete('/:taskId',checkAuth,TaskController.deletetask);

module.exports = router;