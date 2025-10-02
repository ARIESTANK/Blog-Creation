const database=require('../database');
const {DataTypes,Sequelize}=require('sequelize');
const express = require('express');
const categoryrouter = express.Router();
const Category=database.define('Category',{
    categoryID:{
        type:DataTypes.INTEGER,
        primaryKey:true,
        autoIncrement:true,
    },
    categoryName:{
        type:DataTypes.STRING,
        allowNull:false,
    }
},{
    createdAt:"created_at",
    updatedAt:'updated_at',
    tableName:'category',
})
database.sync();
categoryrouter.get('/allCategories',(req,res)=>{
    try{
        Category.findAll().then(result=>{
            if(result) res.json(result);
        })
    }catch(err){
        console.log(err);
    }
})
categoryrouter.get(`/searchCategory`,(req,res)=>{
    const id=req.query.value;
    if(id!=0){ Category.findOne({where:{categoryID:id}}).then(result=>res.json(result.categoryName))}
    else {res.json("All Results")}
})
module.exports={Category,categoryrouter}
