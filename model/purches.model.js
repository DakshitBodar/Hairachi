const mongoose = require('mongoose');

const purchesSchema = mongoose.Schema({
    userId:{
        type : mongoose.Schema.Types.ObjectId,
        ref: 'Admin'
    },
    amount:{
        type : Number
    }
},{
    timestamps: true,
    versionKey: false
})

module.exports = mongoose.model('Purches', purchesSchema);