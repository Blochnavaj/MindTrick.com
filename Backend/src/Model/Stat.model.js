import mongoose from "mongoose";


const statSchema = new mongoose.Schema({
    image : {
        type : String,
        required : true,
    },
    title : {
        type : String,
        required : true,
    },
    desc : {
        type : String,
        required : true
    },
}, {timestamps : true});


export default mongoose.model ('Stat' , statSchema);