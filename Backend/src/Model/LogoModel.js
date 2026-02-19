import mongoose from "mongoose";


const LogoChangeSchema = new mongoose.Schema({
    logo : {
        type : String,
        require : true
    },

},{timestamps : true});

export default mongoose.model("LogoModel", LogoChangeSchema);