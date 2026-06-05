const express = require('express');
const dbConnect = require('./config/DBconnect');
const port = 8080;

const app = express();

// Data Base
dbConnect();

app.use(express.urlencoded());
app.use(express.json());

app.use("/", require("./routes/index.routes"));
app.use("/", require("./routes/purches.routes"));

app.listen(port, () =>{
    console.log(`Server Start at http://localhost:${port}`);    
})