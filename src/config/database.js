const mongoose = require("mongoose");

const connectDB = async ()=>{
    await mongoose.connect(
        "mongodb+srv://shkp2002:shikhar@namastenode.qpbccqs.mongodb.net/Node?retryWrites=true&w=majority&appName=NamasteNode"
    );
}



module.exports = connectDB;