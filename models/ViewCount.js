const database=require('../database');
const {DataTypes,Sequelize,}=require('sequelize');
const express = require('express');
const viewcountrouter = express.Router();
const ViewCount=database.define('viewcount',{
    viewID:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey:true,
    },
    blogID:{
        type:DataTypes.INTEGER,
        allowNull:false,
    },
    viewCount:{
        type:DataTypes.INTEGER,
        allowNull:false,
    }
},{
    createdAt:'created_at',
    updatedAt:'updated_at',
    tableName:'viewcount',
})
database.sync();
viewcountrouter.get('/allviewcount',(req,res)=>{
    ViewCount.findAll().then(result=>{
        if(result) res.json(result);
    })
})
module.exports={ViewCount,viewcountrouter};