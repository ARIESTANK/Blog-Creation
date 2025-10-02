const database=require('../database');
const {DataTypes,Sequelize}=require('sequelize');
const express = require('express');
const user_blogrouter = express.Router();
const User_Blog=database.define('User_Blog',{
    user_blogID:{
        type:DataTypes.INTEGER,
        primaryKey:true,
        autoIncrement:true,
    },
    blogID:{
        type:DataTypes.INTEGER,
        allowNull:false,
    },
    userID:{
        type:DataTypes.INTEGER,
        allowNull:false,
    }
},{
    createdAt:'created_at',
    updatedAt:'updated_at',
    tableName:'user_blog',
})
database.sync();
user_blogrouter.get('/alluser_blog',(req,res)=>{
    User_Blog.findAll().then(result=>{
        if(result) res.json(result);
    })
})
user_blogrouter.get('/searchuser_blog',(req,res)=>{
    const blogid=req.query.blogid;
    User_Blog.findOne({where:{blogID:blogid}}).then(result=>{
        if(result) res.json(result);
    })
})
module.exports={User_Blog,user_blogrouter};