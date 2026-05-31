const mongoose = require('mongoose');

const taskschema = mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    taskName: {
        type: String,
        required: true
    },
    dueDate: {   // ✅ FIXED
        type: Date,
        required: true
    },
    status: {
        type: String,
        enum:['BACKLOG','PENDING','DONE'],
        default: "PENDING"
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Task', taskschema);  // ✅ MUST