const database=require('../database');
const {DataTypes,Sequelize}=require('sequelize');
const express = require('express');
const internal = require('stream');
const blog_categoryRouter = express.Router();
const Blog_Category=database.define('Blog_Category',{
    blog_categoryID:{
        type:DataTypes.INTEGER,
        primaryKey:true,
        autoIncrement:true,
    },
    blogID:{
        type:DataTypes.INTEGER,
        allowNull:false,
    },
    categoryID:{
        type:DataTypes.INTEGER,
        allowNull:false,
    }
},{
    createdAt:'created_at',
    updatedAt:'updated_at',
    tableName:'blog_category',
})
database.sync();
blog_categoryRouter.get('/allblog-category',(req,res)=>{
    Blog_Category.findAll().then(result=>{
        if(result) res.json(result);
    })
})
module.exports={Blog_Category,blog_categoryRouter};