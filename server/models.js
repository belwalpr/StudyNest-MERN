import mongoose from "mongoose"; import bcrypt from "bcryptjs";
const userSchema=new mongoose.Schema({name:{type:String,required:true},email:{type:String,required:true,unique:true,lowercase:true},password:{type:String,required:true}},{timestamps:true});
userSchema.pre("save",async function(){if(this.isModified("password"))this.password=await bcrypt.hash(this.password,10);});
userSchema.methods.checkPassword=function(p){return bcrypt.compare(p,this.password);};
export const User=mongoose.model("User",userSchema);
export const Note=mongoose.model("Note",new mongoose.Schema({title:{type:String,required:true},subject:{type:String,required:true},content:{type:String,required:true},author:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true}},{timestamps:true}));
export const Quiz=mongoose.model("Quiz",new mongoose.Schema({title:String,subject:String,questions:[{question:String,options:[String],answer:Number,explanation:String}]}));
export const Attempt=mongoose.model("Attempt",new mongoose.Schema({user:{type:mongoose.Schema.Types.ObjectId,ref:"User"},quiz:{type:mongoose.Schema.Types.ObjectId,ref:"Quiz"},score:Number,total:Number},{timestamps:true}));