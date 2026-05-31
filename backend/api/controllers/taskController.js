const Task=require('../models/task');
exports.createTask=async(req,res)=>{
    try{
        const{taskName,dueDate}=req.body;
        if(!taskName||!dueDate){
            return res.status(400).json({
                message:"Both fields required"
            });
        }
        const parsedDate=new Date(dueDate);
        if(isNaN(parsedDate)){
            return res.status(400).json({
                message:"Invalid date format"
            });
        }
        const task=new Task({
            userId: req.userData.userId,
            taskName,
            dueDate:parsedDate
        });
        const result=await task.save();
        res.status(200).json({
            message:"Task Created",
            task:{
                taskId:result._id,
                taskName:result.taskName,
                assignedTo:result.userId,
                duedate:result.duedate,
                status:result.status,
                createdAt:result.createdAt
            }
        });
    }catch(err){
        return res.status(500).json({error:err.message});   
    }
    
};
exports.getTasks=async (req,res)=>{
    try{
        const tasks=await Task.find({userId:req.userData.userId});
        const response=tasks.map(task=>({
            taskId:task._id,
            taskname:task.taskName,
            assignedto:task.userId,
            dueDate:task.dueDate,
            status:task.status,
            createdAt:task.createdAt
        }));
        res.status(200).json({
            count:response.length,
            tasks:response
        });
    }catch(err){
        return res.status(500).json({error:err.message});
    }
}
exports.updateTasks = async (req, res) => {
    try {
        const taskId = req.params.taskId;
        const userId = req.userData.userId;
        const { status } = req.body;

        // ✅ Validate status
        if (!['BACKLOG', 'PENDING', 'DONE'].includes(status)) {
            return res.status(400).json({
                message: 'Invalid status'
            });
        }

        // ✅ Find task
        const task = await Task.findById(taskId);

        if (!task) {
            return res.status(404).json({
                message: 'Task not found'
            });
        }

        // ✅ Ownership check
        if (task.userId.toString() !== userId) {
            return res.status(403).json({
                message: 'Unauthorized'
            });
        }

        // ✅ Prevent updating DONE
        if (task.status === 'DONE') {
            return res.status(400).json({
                message: 'Task already done'
            });
        }

        // ✅ Correct transition logic
        const isValid =
            (task.status === 'PENDING' && status === 'DONE') ||
            (task.status === 'BACKLOG' && status === 'DONE');

        if (!isValid) {
            return res.status(400).json({
                message: 'Invalid Transition'
            });
        }

        // ✅ Update
        task.status = status;
        await task.save();

        return res.status(200).json({
            message: 'Task updated successfully',
            task
        });

    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
};
exports.autoMoveOverdueTasks=async()=>{
    try{
        const currentdate=new Date();
        const tasks=await Task.find({
            dueDate:{$lt:currentdate},
            status:{$ne:"DONE"}
        });
        for(let task of tasks){
            if(task.status!="BACKLOG"){
                task.status="BACKLOG";
                await task.save();
            }
        }
        console.log('Updated tasks');
    }catch(err){
        console.log("Automation Error:",err.message)
    }
};
exports.deletetask=async(req,res)=>{
    try{
        const taskId=req.params.taskId;
        const userId=req.userData.userId;
        const task=await Task.findById(taskId);
        if(!task){
            return res.status(404).json({
                message:"task not found"
            });
        }
        if(task.userId.toString()!=userId){
            return res.status(404).json({
                message:"Unauthorized"
            });
        }
        await Task.findByIdAndDelete(taskId);
        return res.status(200).json({
            message:"Task deleted successfully"
        });
    }catch(err){
        res.status(500).json({
            error:err.message
        });
    }
};