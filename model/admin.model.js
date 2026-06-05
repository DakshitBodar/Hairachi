const mongoose = require('mongoose');

const adminSchema = mongoose.Schema({
    adminName:{
        type: String
    },
    email:{
        type: String
    },
    password:{
        type: String
    },
    adminId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Admin'
    }
},
{
    timestamps: true,
    versionKey: false
})

module.exports = mongoose.model('Admin', adminSchema);
