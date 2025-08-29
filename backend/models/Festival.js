const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
    product_name: String,
    product_image: String,
    purchase_link: String,
});

const FestivalSchema = new mongoose.Schema({
    religion: String,
    name: String,
    description: String,
    why_celebrated: String,
    image_url: String,
    products: [ProductSchema],
});

module.exports = mongoose.model('Festival', FestivalSchema, 'festivals');