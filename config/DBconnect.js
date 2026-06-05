const mongoose = require('mongoose');

const dbConnect= () =>{
    mongoose.connect('mongodb+srv://BodarDakshit:dakshit3011@cluster0.jilqa1w.mongodb.net/admin-render')
    .then(() => console.log('DB Connected'))
    .catch(err => console.log(err))
}

module.exports = dbConnect;