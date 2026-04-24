import mongoose from 'mongoose'
mongoose.connect('mongodb://127.0.0.1:27017/nodejs');

const productSchema = new Schema({ 
    name: {
        type: String, required: true, unique: true
    },
    price: {
        type: Number, required: true
    },
    description: String, price: Number, description: String })
const Product = mongoose.model('Product', productSchema );

