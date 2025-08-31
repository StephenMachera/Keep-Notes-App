import express from "express";
import pg from "pg";
import dotenv from "dotenv"
import cors from "cors"
import bodyParser from "body-parser";
import session from "express-session";
import passport from "passport";
import bcrypt from "bcrypt"
import localStategy from "passport-local"

const app=express();
dotenv.config();
const port=process.env.PORT
const saltRounds=10;
app.use(bodyParser.json());
app.use(express.static("pulic"));
const db=new pg.Client({
    user:process.env.DB_USER||postgres,
    database:process.env.DB_DATABASE,
    host:process.env.DB_HOST,
    password:process.env.DB_PASSWORD,
    port:process.env.DB_PORT||5362
});
const corsOptions={
    origin:"http://localhost:5173",
    optionSuccessStatus:200
}
app.use(cors(corsOptions));
(async()=>{
    try {
        await db.connect();
        console.log("connected successfully to the database");
    } catch (err) {
        console.log("fails to connect the database",err);
    }
})();
app.use(session({
    secret:"Boyle",
    resave:false,
    saveUninitialized:true,
    cookie:{
        maxAge:60*60*60*60
    }
}));
app.use(passport.initialize());
app.use(passport.session());
app.get("/get/Notes",async(req,res)=>{
    try {
        const results=await db.query("SELECT * FROM notes");
        res.json(results.rows);
    } catch (err) {
       console.log(err); 
    }
});
app.post("/post/note",async(req,res)=>{
   const {title,content}=req.body;
   console.log(`title:${title},content: ${content}`);
   const results=await db.query("INSERT INTO notes (title,content)VALUES($1,$2) RETURNING*",[title,content]);
   res.json(results.rows[0]);
});
app.delete("/delete/note/:id",async(req,res)=>{
    const id=req.params.id;
    console.log(id);
    try {
        await db.query("DELETE FROM notes WHERE id = $1 RETURNING *",[id]);
    } catch (err) {
        console.log(err);
    }
});

app.post("/api/login",(req,res,next)=>{
    passport.authenticate("local",(err,user,info)=>{
        if(err)return next("the error have occored",err);
        if(!user){
            const errMessage=info?info.message:"Invalid credentials"
            return res.status(401).json({success:false,errMessage});
        }else{
            req.login(user,(err)=>{
                if(err)return next(err);
                res.status(200).json({success:true,user:req.user});
            })
        }
    })(req,res,next)
});
app.post("/api/register",async(req,res)=>{
    const {username,password}=req.body;
    try {
        const results=await db.query("SELECT * FROM users WHERE username=$1",[username]);
        if(results.rows.length>0){
            res.json({err:"You  already have  an account"});
        }else{
            bcrypt.hash(password,saltRounds,async(err,hash)=>{
                if(err){
                    throw new Error("failure to hash the password",err);
                }else{
                    const userDetails=await db.query("INSERT INTO users (username,password) VALUES($1,$2) RETURNING*",[username,hash]);
                    const user=userDetails.rows[0];
                    req.login(user,(err)=>{
                        if(err){
                            res.json({err:"failure to register to the Note Keeper App"});
                            console.log(err)
                        }else{
                            res.json({success:true});
                        }
                    });
                }
            })
        }
    } catch (err) {
        console.log("failure to register to Note Keeper App");
        res.json({err:err});
    }
});
passport.use(new localStategy(async function verify(username,password,cb) {
    const results=await db.query("SELECT *  FROM users WHERE username=$1",username);
    const user=results.rows[0];
    const storedPassword=user.password;
    try {
        if(user){
        bcrypt.compare(password,storedPassword,(err,valid)=>{
            if(err){
                return cb(err);
            }else{
                if(valid){
                    return cb(null,user);
                }else{
                    return cb(null,false,{message:"incorrect password"});
                }
            }
        })
    }else{
        return cb(null,false,{message:"the user does not exist"});
    }
    } catch (err) {
       console.log(err);
    }

}))
passport.serializeUser((user,cb)=>{
    return cb(null,user);
});
passport.deserializeUser((user,cb)=>{
    return cb(null,user);
});



app.listen(port,()=>{
    console.log(`the server is listening from port ${port}`);
})