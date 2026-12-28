import mongoose from "mongoose";
const departmentSchema = new mongoose.Schema({
    field: {type: String, required: true},
    id: {type: Number, required: true},
    createdAt: {type: Date, default: Date.now},
    updatedAt: {type: Date, default: Date.now},
})
export default mongoose.model("departmentData",departmentSchema)