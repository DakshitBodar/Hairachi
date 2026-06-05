const mongoose = require('mongoose');

const commissionSchema = mongoose.Schema({
    purchesId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Purches'
    },
    receiverId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Admin",
    },
    percentage: {
        type: Number
    },
    amount: {
        type: Number
    },
}, {
    timestamps: true,
    versionKey: false
})

module.exports = mongoose.model('Commission', commissionSchema);