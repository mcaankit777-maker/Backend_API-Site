import express from 'express';
import mongoose from 'mongoose';

import Product from './Models/product.js'

const app=express();

app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/ProductDatabase?directConnection=true')
.then(()=>console.log('Product Database Connected'))
.catch(error=>console.log('Database Not Connected'));


app.get('/product',async(req,res)=>{
    try {
        const product=await Product.find();
        res.json(product);
    } catch (error) {
        res.status(201).json({message:'Product Not Showing'});
    }
});


app.post('/product',async(req,res)=>{
    try {
        const newProduct=new Product({
            name:req.body.name,
            price:req.body.price,
            stock:req.body.stock
        });
        await newProduct.save();
        res.status(200).json({message:'Product Created', product:newProduct});
    } catch (error) {
        res.status(201).json({message:'Product Not Created'});
    }
});


app.put('/product/:id',async(req,res)=>{
    try {
        const updateProduct=await Product.findByIdAndUpdate( 
            req.params.id,
            {
                 name:req.body.name,
            price:req.body.price,
            stock:req.body.stock
        },
    {new:true});
        res.status(301).json({message:'Product Updated',product:updateProduct});
    } catch (error) {
        res.status(303).json({message:'Product Not Updated'});
    }
});


app.delete('/product/:id',async(req,res)=>{
    try {
        const deleteProduct=await Product.findByIdAndDelete(req.params.id);
        res.status(400).json({message:'Product Deleted'});
    } catch (error) {
        res.status(404).json({message:'Product Not Deleted'});
    }
})


app.get('/admins', async (req, res) => {
  const admins = await Product.find({ role: 'admin' });
  res.json(admins);
});

app.get('/users', async (req, res) => {
  const user = await Product.find({ role: 'user' });
  res.json(user);
});


app.listen(3737,()=>{
    console.log('Server running at http://127.0.0.1:3737');
});


