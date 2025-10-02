const {Sequelize,Datatype}=require("sequelize");
const database=new Sequelize('blogcreate','root','root',{
    "username": "root",
    "password": "root",
    "database": "blogcreate",
    // "host": "127.0.0.1",
    "dialect": "mysql"
});

//checking 
database.authenticate().then(()=>console.log("Database Connected")).catch("Database Connection Failed");
module.exports=database;