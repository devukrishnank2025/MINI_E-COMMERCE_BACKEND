const express = require("express");
const adminRoute= express()
const upload = require("../Multer/multer");
const { saveProduct } = require("../Controllers/ProductController");

adminRoute.post('/', upload.single("image"),saveProduct)
adminRoute.get('/',(req,res)=>{
    res.set('Allow','POST').status(405).json({ message: "Use POST to add a product" })
})

module.exports=adminRoute;