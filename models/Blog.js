const database=require('../database');
const {DataTypes,Sequelize,}=require('sequelize');
const express = require('express');
const {User}=require('./User');
const blogrouter = express.Router();
const {Blog_Category}=require('./Blog_category');
const Blogs=database.define('Blogs',{
    blogID:{
        type:DataTypes.INTEGER,
        primaryKey:true,
        autoIncrement:true,
    },
    blogTitle:{
        type:DataTypes.STRING,
        allowNull:false,
    },
    blogDescription:{
        type:DataTypes.STRING,
        allowNull:false,
    },
    blogImage:{
        type:DataTypes.STRING,
        allowNull:true,
    }
},{
    createdAt:"created_at",
    updatedAt:'updated_at',
    tableName:'blogs',
})
database.sync();
blogrouter.get('/allBlogs',(req,res)=>{
    const categoryValue=req.query.categoryValue;
    if(categoryValue==0){
        let blogDatas = [];
        Blogs.findAll().then(result=>{
            if(result){
                blogDatas.push(result);
                res.json(blogDatas);
            }
        })
    }else{
        
        Blog_Category.findAll({ where: { categoryID: categoryValue } }).then(blog => {
            let blogDatas = [];
            
            // Create an array of promises from the forEach loop
            let promises = blog.map(async datas => {
                console.log(datas.blogID);
                
                // Return the promise from Blogs.findAll()
                return Blogs.findAll({ where: { blogID: datas.blogID } }).then(result => {
                    if (result) {
                        blogDatas.push(result);
                    }
                });
            });
            Promise.all(promises)
        .then(() => {
            res.json(blogDatas);  // Send the blogDatas array after all async operations are complete
        })
        .catch(error => {
            console.error(error);
            res.status(500).json({ error: 'Something went wrong' });
        });
        // console.log(categoryValue);
        
    })
    }
    
})
blogrouter.get('/sortedTitle',(req,res)=>{
    const category=req.query.categoryValue;
    if(category==0){
        let blogDatas=[];
        Blogs.findAll().then(result=>{
            if(result){
                result.sort(function(a, b) {
                    return a.blogTitle.localeCompare(b.blogTitle);
                });
                blogDatas.push(result);
                
            }
            res.json(blogDatas);
        })
    }else{
        Blog_Category.findAll({where:{categoryID:category}}).then(categories=>{
            let blogDatas = [];
            
            // Create an array of promises from the forEach loop
            let promises = categories.map(async datas => {
                return Blogs.findAll({ where: { blogID: datas.blogID } }).then(result => {
                    if (result) {
                        result.sort(function(a, b) {
                            return a.blogTitle.localeCompare(b.blogTitle);
                        });
                        blogDatas.push(result);
                    }
                });
            });
            Promise.all(promises)
            .then(() => {
                res.json(blogDatas);  
            })
            .catch(error => {
                console.error(error);
                res.status(500).json({ error: 'Something went wrong' });
            });
        })
    }
    
})

blogrouter.get('/sortedAllBlogs',(req,res)=>{
    const category=req.query.categoryValue;
    if(category==0){
    Blogs.findAll().then(blogs=>{
        if(blogs){
            let blogDate=[];
            blogs.forEach(blog=>{
                blogDate.push({blog,date:dateFormat(blog.created_at),hour:timeFormat(blog.created_at).hours,minute:timeFormat(blog.created_at).minutes,second:timeFormat(blog.created_at).seconds});
                //blogData.push(blog);
            })
           
            blogDate.sort((a, b) => {
                let [monthA, dayA, yearA] = a.date.split(' ');
                let [monthB, dayB, yearB] = b.date.split(' ');
                if (yearA !== yearB) return yearB - yearA;
                if (monthA !== monthB) return monthB - monthA;
                if (dayA !== dayB) return dayB - dayA;
                if (a.hour !== b.hour) return b.hour - a.hour;
                if (a.minute !== b.minute) return b.minute - a.minute;
                return b.second - a.second;
            });
        res.json(blogDate);
        }
        })
     }else{
        Blog_Category.findAll({where:{categoryID:category}}).then(categories=>{
            let blogDatas = [];
            let promises = categories.map(async datas => {
                return Blogs.findAll({ where: { blogID: datas.blogID } }).then(result => {
                    if (result) {
                      
                       result.forEach(blog=>{
                        blogDatas.push({blog,date:dateFormat(blog.created_at),hour:timeFormat(blog.created_at).hours,minute:timeFormat(blog.created_at).minutes,second:timeFormat(blog.created_at).seconds});
                       })
                       blogDatas.sort((a, b) => {
                        let [monthA, dayA, yearA] = a.date.split(' ');
                        let [monthB, dayB, yearB] = b.date.split(' ');
                        if (yearA !== yearB) return yearB - yearA;
                        if (monthA !== monthB) return monthB - monthA;
                        if (dayA !== dayB) return dayB - dayA;
                        if (a.hour !== b.hour) return b.hour - a.hour;
                        if (a.minute !== b.minute) return b.minute - a.minute;
                        return b.second - a.second;
                    });
                   
                    }
                });
            });
            
            Promise.all(promises)
            .then(() => {
                res.json(blogDatas);  
            })
            .catch(error => {
                console.error(error);
                res.status(500).json({ error: 'Something went wrong' });
            });
        })
     }


     function convertToDate(timeString) {
            
        let [month, day, year] = timeString.split(' ');
        year = '20' + year; 
        return new Date(year, month , day); 
    }
    function dateFormat(dateTime){
        const dateObject = new Date(dateTime);
        const year = dateObject.getFullYear().toString().slice(-2); // Last two digits of the year
        const month = (dateObject.getMonth()+1) .toString().padStart(2, '0'); // Months are zero-based, so add 1
        const day = dateObject.getDate().toString().padStart(2, '0'); // Day of the month
        //const months = ["","January", "February", "March", "April", "May", "June","July", "August", "September", "October", "November", "December"];
        const formattedDate = `${month} ${day} ${year}`;
        return formattedDate;

    }
    function timeFormat(time){
        const dateObj = new Date(time);
        let hours = dateObj.getUTCHours();
        let minutes = dateObj.getUTCMinutes();
        let seconds = dateObj.getUTCSeconds();
        return {hours,minutes,seconds};

    }
    })

        
        
        
        
    
blogrouter.get('/searchblog',(req,res)=>{
    const blogid=req.query.blogid;
    Blogs.findOne({
        where:{
            blogID:blogid,
        }
    }).then(result=>{
        res.json(result);
    })
})
blogrouter.get('/blogsAndUsers',(req,res)=>{
    Blogs.findAll().then(result=>{
        let allDatas=[];
        if(result){
           allDatas.push(result);
        }
        User.findAll().then(datas=>{
            if(datas){
                allDatas.push(datas);
                res.json(allDatas);
            }
        })
    })
})

module.exports={Blogs,blogrouter}