import mongoose from 'mongoose';
 

const feedbackSchema = new mongoose.Schema({
     name : {
        type : String,
        required : true,
     },
     text : {
         type : String,
        required : true,
     }
});

export default mongoose.model ('PatientsFeedback', feedbackSchema);