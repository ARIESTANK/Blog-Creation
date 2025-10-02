const database=require('../database');
const {DataTypes,Sequelize}=require('sequelize');
const express = require('express');
const userrouter = express.Router();
const User=database.define('User',{
    userID: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      userName: {
        type: DataTypes.STRING,
        allowNull: false
      },
      userEmail: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
      },
      userPassword: {
        type: DataTypes.STRING,
        allowNull: false
      }
    }, {
        
      tableName: 'users',
      createdAt: 'created_at',
      updatedAt: 'updated_at'
    });
    database.sync();
userrouter.get('/alluser',(req,res)=>{
  try{
    User.findAll()
    .then(result=>{
      if(result) res.json(result);
    })
  }catch(err){
    console.log(err);
  }
})
userrouter.get('/sortedUser',(req,res)=>{
  try{
    User.findAll()
    .then(result=>{
      if(result){
        result.sort(function(a, b) {
            return a.userName.localeCompare(b.userName);
        });
        res.json(result);
    }
    })
  }catch(err){
    console.log(err);
  }
})
userrouter.get(`/selectedUser`,(req,res)=>{
  const userid=req.query.userid;
  try{
    User.findAll({
      where:{
        userID:userid
      }
    }).then(result=>{
      if(result) res.json(result);
    })
  }catch(err){
    console.log(err);
  }
})

 module.exports={User,userrouter};