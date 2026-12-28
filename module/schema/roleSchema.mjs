import mongoose from "mongoose";
const roleSchema =new mongoose.Schema({
    id: {type: Number, required: true},
    name: {type: String, required: true},
    intro: {type: String, required: true},
    createdAt: {type: Date, default: Date.now},
    updatedAt: {type: Date, default: Date.now},
    menulist: {type: [mongoose.Schema.Types.Mixed], required:true},

})

export default mongoose.model("roledatas",roleSchema)