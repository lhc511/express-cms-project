import mongoose from 'mongoose'
const singleGoodSchema = new mongoose.Schema({
    id: Number,
    name: String,
    goodsCount: Number,
})
export default mongoose.model('singleGoodCount', singleGoodSchema,'singleGoodCount')