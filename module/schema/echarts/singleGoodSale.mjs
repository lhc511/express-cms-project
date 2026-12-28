import mongoose from 'mongoose'
const singleGoodSchema = new mongoose.Schema({
    id: Number,
    name: String,
    goodsSale: Number, //销量
})

export default mongoose.model('singleGoodSale', singleGoodSchema,'singleGoodSale')