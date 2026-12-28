import mongoose from 'mongoose'

const singleGoodSchema = new mongoose.Schema({
    id: Number,
    name: String,
    saleCount: Number,
})
export default mongoose.model('saleCountTop10', singleGoodSchema, 'saleCountTop10')