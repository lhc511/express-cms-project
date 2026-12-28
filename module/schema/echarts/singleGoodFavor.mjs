import mongoose from 'mongoose'
const singleGoodSchema = new mongoose.Schema({
    id: Number,
    name: String,
    goodsFavor: Number,
})
export default mongoose.model('singleGoodFavor', singleGoodSchema,'singleGoodFavor')