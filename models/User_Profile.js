const database=require('../database');
const {DataTypes,Sequelize}=require('sequelize');
const express = require('express');
const userPfrouter = express.Router();
const UserProfile=database.define('UserProfile',{
    userprofileID:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey:true,
        allowNull:false,
    },
    userID:{
        type:DataTypes.INTEGER,
        allowNull:false,
    },
    userPhoto:{
        type:DataTypes.STRING,
        allowNull:true,
    },
    userDescription:{
        type:DataTypes.STRING,
        allowNull:true,
    }


},{
    createdAt:'created_at',
    updatedAt:'updated_at',
    tableName:'user_profile',
})
database.sync();
userPfrouter.get(`/selectedUserProfile`,(req,res)=>{
    const userid=req.query.userid;
    UserProfile.findOne({where:{userID:userid}}).then(result=>{
        if(result){
            res.json(result);
        }
    })
})
module.exports={UserProfile,userPfrouter};