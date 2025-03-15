const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    fullName: {
        type: String,
        required: true
    },
    phone: {
        type: Number,
        required: true,
        unique: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ['Active', 'Inactive'],
        default: "Active"
    },
    role: {
        type: String,
        default: "user"
    },
    remark:{type:String,required: false},
    startDate: { type: Date, default: null },
    endDate: { type: Date, default: null },
    project: {
        projectId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Project",
            default: null
        },
        projectStatus: {
            type: String,
            enum: ['active', 'inActive'],
            default: null
        },
        assignedDate: {
            type: Date,
            default: null
        },
      
    }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
