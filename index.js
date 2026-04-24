import express from 'express'
const app = express()
const port = 3000

import mongoose from 'mongoose'
mongoose.connect('mongodb://127.0.0.1:27017/nodejs');

const Product = mongoose.model('Product', { name: String, price: Number, description: String });

const product = new Product({ name: 'Iphone 13 Promax', price: 30000000, description: 'Sản phẩm mới nhất của Apple' });
product.save().then(() => console.log('meow'));

app.listen(port, () => {
  console.log(`Ứng dụng đang chạy trên cổng http://localhost:${port}`)
})
