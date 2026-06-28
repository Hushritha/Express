import express from "express";
import routes from "./routes/router.mjs"
import cookieParser from "cookie-parser";
import session from "express-session";
import { Strategy as LocalStrategy } from "passport-local";
import passport from "passport";
import {users} from "../src/utils/constant.js";
import {User} from "../src/mongoose/schema/user.mjs"
import mongoose from "mongoose";
const app = express();
app.use(express.json());
//cookie 
app.use(cookieParser("codeword"));
//session = sessions to remember information about a user across multiple requests
//time set pananum if we are setting 1 hr ,after 1hr it will get delete
mongoose.connect('mongodb://localhost/express')
.then(()=>console.log("DB Connected"))
.catch((err)=>console.log('Error:${err}'))
app.use(
    session({
        secret:"secrett",
        saveUninitialized:false,
        resave:false,
        cookie:{
            maxAge:60000*60,
        }
    }));
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(
    {usernameField:"user_name", passwordField:"password"},);
    //const user = users.find((user)=>user.user_name==user_name);
    //mongoose
    async(user_name , password , done)=>{
        try{
            const user = await User.findOne({user_name:user_name});
            return done()
    }
    if(user.password !== password){
        return done(null, false, {message:"Incorrect password"});
    }
    return done(null,user);
    }catch(err){
            console.log(err);
            return res.status(404).send({msg:"User not found"});
        };
//serializeUser=used in passport.js determine what user information should be stored in the session after a successful login
password.serializeUser((user,done)=>{
    done(null,user.id);
});
//deseralization=converting stored data in original form
passport.deserializeUser(async(id,done)=>{
    try{
        const user=user.findById(id);
        done(null,user||false);
    }
    catch(err){
        console.log(err);
        done(err,false);
    }
})
app.use(routes);
const port = 3000;
app.use(express.json());
app.get("/", (req, res) => {
    res.cookie("codeWord","hush",{maxAge: 60000 * 60 ,signed:true});// key,value,options
    console.log(req.session.id);
    req.sessionStore.get(req.session.id,(err,sessionData)=>{
        if(err){
            console.log(err);
        }
        else{
            console.log(sessionData);
        }
    })
    res.send({msg:"Root"});
    res.send(users);//in browser - click inspect application click cookies 
});
app.post("/login",(req,res,next)=>{
    passport.authenticate("local",(err,user,info)=>{
        if(err) return next(err);
        if(!user){
            return res.status(401).json({message:info?.message||"Login"})
        }
        req.logIn(user,(err)=>{
            if(err) return next(err);
            return res.json({message:"Login Successfully",user});
        });
    })(req,res,next);
});
app.listen(port,()=>{
    console.log(`App is running on port ${port}`);
});
/*app.get("/api/users/:id", (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
        return res.status(400).send({ msg: "Bad request, Invalid ID" });
    }
    const user = users.find((user) => user.id === id);
    if (user) {
        return res.send(user);
    }
    return res.status(404).send({ msg: "user not found" });
});
// POST sending updates frontend to backend
/*app.delete("/api/users/:id",(req,res)=>{
     const id=parseInt(req.params.id);
    if(isNaN(id)){
        return res.status(400).send({msg:"Bad Request,Invalid ID"})
    }
    const userIndex=users.findIndex((user)=>user.id===id)
    if(userIndex === -1){
        return res.status(404).send({msg:"User not found"});
    }
    users.splice(userIndex,1);//splice=built-in JS func used to modify an array by removing,replacing or adding elements in place
    res.sendStatus(200);
})*/
/*app.delete("/api/users/:id", getuserIndexById,(req,res)=>{
    const userIndex=req.userIndex;
    console.log(userIndex);
    users.splice(userIndex,1);
    res.sendStatus(200);
});   
app.listen(port,()=>{
    console.log(`App is running on port ${port}`);
});*/
//Validation in Express.js is used to check whether incoming data is valid before processing it
//output for validation npm i express-validator
//express=nodemon filename
