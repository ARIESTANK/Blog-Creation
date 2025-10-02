const express=require('express');
const session=require('express-session');
const multer=require('multer');
const path=require('path');
const app=express();
const bodyParser=require('body-parser');
const {User,userrouter}=require('./models/User');
const {Category,categoryrouter}=require('./models/Category');
const {Blogs,blogrouter}=require('./models/Blog');
const {User_Blog,user_blogrouter}=require('./models/User_Blog');
const {Blog_Category,blog_categoryRouter}=require('./models/Blog_category');
const {ViewCount,viewcountrouter}=require('./models/ViewCount');
const {Comment,commentrouter}=require('./models/Comment');
const {UserProfile,userPfrouter}=require('./models/User_Profile');
const crypto=require('crypto');
const { INTEGER } = require('sequelize');
const { check } = require('valitor');
const secretKey = crypto.createHash('sha256').update('your_fixed_secret_string_here').digest();
const iv = Buffer.alloc(16);
// console.log(secretKey);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));// app.set('views',path.join(__dirname,'public'))
app.use(express.static(path.join(__dirname, 'client')));
app.get('/',(req,res)=>{
    res.redirect('/home');
})
app.get('/signupform',(req,res)=>{
    res.sendFile(path.join(__dirname,"client/signup.html"));
})
app.get('/loginform',(req,res)=>{
    res.sendFile(path.join(__dirname,"client/login.html"));
})
app.get('/blogs',checkAuth,(req,res)=>{
    const userId=req.query.value;
    if(!userId && userid) return res.redirect(`/blogs?value=${userid}`);
    else res.sendFile(path.join(__dirname,'client/blogs.html'));
})
app.get('/createBlog',checkAuth,(req,res)=>{
    const userId=req.query.value;
    if(!userId && userid) return res.redirect(`/createBlog?value=${userid}`);
    else res.sendFile(path.join(__dirname,'client/createBlog.html'));
})
app.get('/profile',checkAuth,(req,res)=>{
    const userId=req.query.value;
    const useriD=req.query.userid;
    if(!userId && !useriD) return res.redirect(`/profile?value=${userid}`);
    else if(useriD && !userId) return res.redirect(`/profile?userid=${useriD}&value=${userid}`);
    else res.sendFile(path.join(__dirname,'client/profile.html'));
})

app.get(`/home`,(req,res)=>{
   const userId=req.query.value;
   if(userId){
    User.findOne({
        where:{
            userID:userId,
        }
    }).then(result=>{
        if(result) {res.sendFile(path.join(__dirname,"client/home.html"));}
        else res.send("Wrong User");
    })
    }else{
        if(userid) res.redirect(`/home?value=${userid}`);
        else res.sendFile(path.join(__dirname,"client/home.html"));
    }
   
})
app.get('/editBlog',checkAuth,(req,res)=>{
    const blogid=req.query.value;
    if(blogid) res.sendFile(path.join(__dirname,"client/editBlogPage.html"));
    else res.redirect('/blogs');
})
app.get('/editProfilePage',checkAuth,(req,res)=>{
    const userId=req.query.value;
    if(!userId) res.redirect(`editProfilePage?value=${userid}`);
    else res.sendFile(path.join(__dirname,"client/editProfilePage.html"));

})
app.listen(3000,()=>{
    console.log("Sever is starting at 3000 port")
})
//api

const userdata=app.use('/api',userrouter);
const categorydata=app.use('/api',categoryrouter);
const blogdata=app.use('/api',blogrouter);
const userBlogdata=app.use('/api',user_blogrouter);
const blogCategorydata=app.use('/api',blog_categoryRouter);
const viewCount=app.use('/api',viewcountrouter);
const comments=app.use('/api',commentrouter);
const profile=app.use('/api',userPfrouter);
//other function
function randomID(){
    const id=Math.floor(Math.random()*9000)+1000;
    console.log(id);
    User.findOne({
        where:{
            userID:id,
        }
    }).then(result=>{
        if(result) return randomID();
    })
    return id;
}
function blograndomID(){
    const blogid=Math.floor(Math.random()*900000)+100000;
    Blogs.findOne({
        where:{
            blogID:blogid,
        }
    }).then(result=>{
        if(result) return randomID();
        
    })
    return blogid;
    
}
//for file function

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        cb(null, file.originalname); // Append extension
    }
  });
const upload = multer({storage:storage})
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

function specialCharcheck(pwd){
    const specialLetters=['#','!','*','&','$'];
    for(i=0;i<specialLetters.length;i++){
        if(pwd.includes(specialLetters[i])){ return true;}

    }
    return false;
}
function encrypt(text) {
    const cipher = crypto.createCipheriv('aes-256-cbc', secretKey, iv);
    let encrypted = cipher.update(text, 'utf8', 'base64');
    encrypted += cipher.final('base64');
    return encrypted;
}

function decrypt(encryptedText){
    const decipher = crypto.createDecipheriv('aes-256-cbc', secretKey, iv);
    let decrypted = decipher.update(encryptedText, 'base64', 'utf8');
    decrypted += decipher.final('utf8');
    return decrypted;
}

//functions
// session
app.use(session({
    secret: 'your_secret_key', // Replace with a strong secret
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false } // Use true if you're using HTTPS
}));
  let userid;
  function checkAuth(req, res, next) {
    if (userid) {
       
       
      return next();
    }
    console.log("session not found")
    res.redirect('/loginform');
  }

//sign up
app.post('/signup',async (req,res)=>{
    const {username,email,password,repassword}=req.body;
    const emailString="@gmail.com";
    if(email.includes(emailString)){
        if(password==repassword ){
            if( password.length>=8 && specialCharcheck(password)){
            let userId=randomID();
            let cur=false;
        User.findOne({
            where:{
                userEmail:email,
            }
        }).then(result=>{
            if(result) {
                const emailError="Email has already given";
                res.redirect(`/signupform?emailerror=${emailError}`);
                //sendFile('client/signup.html',{pwderror:"",repwderror:"",emailerror:emailError,emailerror2:""});
            }else{
                if(cur==false){
                    const encryptedPwd = encrypt(password, secretKey);
                    User.create({
                        userID:userId,
                        userName:username,
                        userEmail:email,
                        userPassword:encryptedPwd,
                    })
                    UserProfile.create({
                        userID:userId,
                        userPhoto:'/uploads/Default.png',
                        userDescription:'No Description',
                        
                    })
                    userid=userId;
                    console.log(userid);
                    res.redirect(`/home`);
                }
            }
        })
        
    }else{
        const passwordError='password must have at least 8 letters and contain special character';
        res.redirect(`signupform?pwderror=${passwordError}`);
        //sendFile('client/signup.html',{pwderror:passwordError,repwderror:"",emailerror:"",emailerror2:""});
    }
    }else{
        const repasswordError="passwords are not match";
        res.redirect(`signupform?repwderror=${repasswordError}`);
    }
    }else{
        const emailError2="Email must include @gmail.com"
        res.redirect(`signupform?emailerror2=${emailError2}`);
    }
    console.log(`${username}${email}${password}${repassword}`);

  
})
app.post('/login',async (req,res)=>{
    const {email,password}=req.body;
    const email_error="User not Found";
    const pwd_error="Password is not match";
    User.findOne({
        where:{
            userEmail:email,
        }
    }).then(result=>{
        if(result){
            const checkpwd=decrypt(result.userPassword,secretKey);
            // console.log(checkpwd);
            if(password==checkpwd) {userid=result.userID;console.log(userid);res.redirect(`home?value=${userid}`);}
            else res.redirect(`/loginform?pwd_error=${pwd_error}`)
        }else{
            res.redirect(`/loginform?email-error=${email_error}`)
        }
    })
})
app.post('/createBlog', upload.single('blogPhoto'), async (req, res) => {
    const { title, options, newCategory, description } = req.body;
    const blogPhoto = req.file;
    let blogid = blograndomID();
    // console.log(blogid);
    try {
        // Handle new category creation
        if (newCategory) {
            let category = await Category.findOne({
                where: { categoryName: newCategory }
            });

            if (!category) {
                // Create the new category and wait for it to be created
                category = await Category.create({
                    categoryName: newCategory
                });
            }
            console.log(blogid)
            blogCreate(blogid, title, description, category.categoryID, blogPhoto.filename);

        } else {            
            console.log(blogid);
            blogCreate(blogid, title, description, options, blogPhoto.filename);
        }

        // Redirect after all operations are complete
        console.log("Blog Created Successfully");
        res.redirect(`/blogs?value=${userid}`);
    } catch (error) {
        console.error("Error creating blog:", error);
        res.status(500).send("Error creating blog", error);
    }

    async function blogCreate(blogId, title, description, option, photo) {
        const category = await Category.findOne({
            where: { categoryID: option }
        });

        if (category) { 
          
            // Create the blog and related data
            await Blogs.create({
                blogID: blogId,
                blogTitle: title,
                blogDescription: description,
                blogImage: 'uploads/' + photo,
            });
            Blogs.findOne({
                where:{
                    blogID:blogId,
                }
            }).then(async result=>{
                await User_Blog.create({
                    blogID: result.blogID,
                    userID: userid,
                });
    
                await Blog_Category.create({
                    categoryID: category.categoryID,
                    blogID: result.blogID,
                });
                await  ViewCount.create({
                    blogID:result.blogID,
                    viewCount:0,
                })
            })
           
        }
    }
});
app.post('/editProfile',upload.single('Photo'),checkAuth,(req,res)=>{
    const {userName,description}=req.body;
    const Photo=req.file;
    if(Photo){
        User.update({
            userName:userName,
        },{where:{userID:userid}})
        UserProfile.update({
            userDescription:description,
            userPhoto:`/uploads/`+Photo.filename,
        },{where:{userID:userid}})
       
    }else{
        User.update({
            userName:userName,
        },{where:{userID:userid}})
        UserProfile.update({
            userDescription:description,
        },{where:{userID:userid}})
    }
    res.redirect('profile');
})
app.post('/editBlog',upload.single('blogPhoto'),checkAuth,(req,res)=>{
    const {title,description,options,newCategory}=req.body;
    const blogPhoto = req.file;
    const blogid=req.query.value;
    if(blogid){
        Blogs.findOne({
            where:{
                blogID:blogid, // searching blogid
            }
        }).then(result=>{
            if(result.blogPhoto==blogPhoto||!blogPhoto){ 
            try{
                Blogs.update({
                    blogTitle:title,
                    blogDescription:description,
                    //blogPhoto:blogPhoto.filename,
                },{
                    where:{
                        blogID:blogid,
                    }
                })
            } catch(err){
                console.log(err);
                res.redirect(`/blogDetail?userid=${userid}&value=${blogid}`);
            }
        }else{
            try{
                Blogs.update({
                    blogTitle:title,
                    blogDescription:description,
                    blogPhoto:blogPhoto.filename,
                },{
                    where:{
                        blogID:blogid,
                    }
                })
            } catch(err){
                console.log(err);
                res.redirect(`/blogDetail?userid=${userid}&value=${blogid}`);
            }
        }
            try{  
                if(options){

                  Category.findAll({
                    where:{
                        categoryName:options,
                    }
                }).then(category=>{
                    Blog_Category.update({
                        categoryID:category.categoryID
                    },{
                        where:{
                            blogID:blogid
                        }
                    })
                })
            }else if(newCategory){
                Category.create({
                    categoryName:newCategory,
                })
                Category.findOne({
                    where:{
                        categoryName:newCategory,
                    }
                }).then(result=>{
                    if(result){
                        Blog_Category.update({
                            categoryID:result.categoryID
        
                        },{
                            where:{
                                blogID:blogid,
                            }
                        })
                    }
                })
                
            }

            res.redirect(`/blogDetail?userid=${userid}&value=${result.blogID}`);
                
        }catch(err){
            console.log(err);
            res.redirect(`/blogDetail?userid=${userid}&value=${blogid}`);
        }

        })
    }
})
app.get('/deleteBlog',checkAuth,(req,res)=>{
    const blogid=req.query.value;
    if(blogid){
        Blogs.findAll({
            where:{
                blogID:blogid
            }
        }).then(result=>{
            if(result){
                try{
                    User_Blog.destroy({
                        where:{
                            blogID:blogid,
                        }
                    })
                    Blog_Category.destroy({
                        where:{
                            blogID:blogid,
                        }
                    })
                    Comment.destroy({
                        where:{
                            blogID:blogid,
                        }
                    })
                    ViewCount.destroy({
                        where:{
                            blogID:blogid,
                        }
                    })
                    Blogs.destroy({
                        where:{
                            blogID:blogid,
                        }
                    })
                    res.redirect('blogs');
                }catch(err){
                    console.log(err);
                }
            }
        })
    }
})
app.get('/blogDetail',checkAuth,(req,res)=>{
    const blogid=req.query.value;
    if(blogid) {
        ViewCount.findOne({
            where:{
                blogID:blogid,
            }
        }).then(result=>{
            if(result){
                const newViewcount=result.viewCount+1;
                ViewCount.update({
                    viewCount:result.viewCount+1,
                },{
                    where:{
                        blogID:blogid,
                    }
                })
            }
        })
        res.sendFile(path.join(__dirname,'client/blogDetail.html'));}
})
app.post('/commentCreate',(req,res)=>{
    const commentDescription=req.body;
    const blogCommentid=req.query.blogid;
    // console.log(commentDescription);
    Comment.create({
        commentDescrpition:commentDescription.commentDescription,
        blogID:blogCommentid,
        userID:userid,
    })
    res.redirect(`blogDetail?value=${blogCommentid}`);
})
app.get('/logout',(req,res)=>{
    userid="";
    res.redirect('/home');
})