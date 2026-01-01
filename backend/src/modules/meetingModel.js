import { Schema } from "mongoose";

const meetingScheme = new Schema(
    {
        user_id:{ type:String},
        meetingCode:{ type:String, required:true},
        date:{ type:Date, required:true , default:Date.now},
    }
)

const Meeting = mongoose.model("Meeting", meetingScheme);

export {Meeting};