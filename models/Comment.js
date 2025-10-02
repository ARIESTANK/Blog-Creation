const database=require('../database');
const {DataTypes,Sequelize, where,}=require('sequelize');
const express = require('express');
const commentrouter = express.Router();
const Comment=database.define('comment',{
    commentId:{
        type:DataTypes.INTEGER,
        allowNull:false,
        autoIncrement:true,
        primaryKey:true,
    },
    commentDescrpition:{
        type:DataTypes.STRING,
        allowNull:false,
    },
    userID:{
        type:DataTypes.INTEGER,
        allowNull:false,

    },
    blogID:{
        type:DataTypes.INTEGER,
        allowNull:false,
    }
},{
    createdAt:"created_at",
    updatedAt:'upadted_at',
    tableName:'comment',
})

commentrouter.get(`/selectedBlogComment`,(req,res)=>{
    const value=req.query.blogid;
    Comment.findAll({
        where:{
            blogID:value,
        }
    }).then(result=>{
        if(result) res.json(result);
    })
})
database.sync();
module.exports={commentrouter,Comment};