 import mongoose from "mongoose";


 const productSchema = new mongoose.Schema({
 title: {type: String, required: true },
 description: {type: String, default: 'Generic'},
 price: {type: Number, required:true},
 stock: { type: Number, required:true},
 category: { type: String, default: 'Generic'}, 
 });

 const Product =mongoose.model('Product', productSchema);

 export default mongoose.model("Product" , productSchema);