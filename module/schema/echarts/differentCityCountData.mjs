import mongoose from 'mongoose'
const singleGoodSchema = new mongoose.Schema({
    address: String,
    count: Number,
})
export default mongoose.model('differentCitySale', singleGoodSchema,'differentCitySale')