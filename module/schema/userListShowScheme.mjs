import mongoose from "mongoose";
const userListDataSchema=new mongoose.Schema({
    id:{type: Number,required: true},
    name:{type: String, required: true},
    realname:{type: String, required: true},
    cellphone:{type: String, required: true},
    enable:{type: Number, default: true},
    departmentId:{type: Number, required: true},
    roleId:{type: Number, required: true},
    createdAt: {type: Date, default: Date.now},
    updatedAt: {type: Date, default: Date.now},
})
export default mongoose.model('userlistshows',userListDataSchema)