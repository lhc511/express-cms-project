import mongoose from 'mongoose'

const goodAmountsSchema =new mongoose.Schema({
    amount: String,
    title: String,
    tips: String,
    subtitle: String,
    number1: Number,
    number2: Number,
})
export default mongoose.model('GoodAmountData', goodAmountsSchema,'GoodAmountData')