const mongoose = require("mongoose");
const validator = require("validator")

const jwt = require('jsonwebtoken');
const bcrypt = require("bcrypt");

const userSchema = mongoose.Schema({
    firstName: {
        type: String,
        required: true,
        minLength:4,
        maxLength:50
    },
    lastName: {
        type: String,

    },
    emailId:{
        type: String,
        lowercase:true,
        trim:true,
        required:true,
        unique: true,
        validate(value){
            if(!validator.isEmail(value)){
                throw new Error("Invalid Email"+ value)
            }
        }
    },
    password:{
        type: String,
        required:true,
        validate(value){
            if(!validator.isStrongPassword(value)){
                throw new Error("Enter a strong password:"+ value)
            }}
    },
    age: {
        type:Number,
        min:18,

    },
    gender:{
        type: String,
        enum: {
            values: ["male","female","others"],
            message: `{VALUE} is not valid gender type`,
        },
        // validate(value){
        //     if(!["male","female","others"].includes(value)){
        //         throw new Error("Gender data is not valid");
        //     }
        // }
    }
    ,
    photoUrl:
    {
        type: String,
        default:"https://www.bing.com/ck/a?!&&p=dd976875e384b2a905741761f0dc385b888aadc208a914067dca25680d0c0efaJmltdHM9MTc2MDgzMjAwMA&ptn=3&ver=2&hsh=4&fclid=3c3f8ec6-ea46-6787-0685-98d8eb40669a&u=a1L2ltYWdlcy9zZWFyY2g_cT11c2VyK2xvZ28maWQ9ODM5OTMwQjRFMkM1NDZCMjY0MjFERjBGRkU2QjA0RTVBQzI1OENDRiZGT1JNPUlRRlJCQQ",
        validate(value){
            if(!validator.isURL(value)){
                throw new Error("Invalid Photo URL"+ value)
            }
        }        
    },
    about:
    {
        type: String,
        default:"this is default about user "
    },

    skills:{
        type:[String],

    }
},{timestamps:true});

userSchema.methods.getJWT = async function () {
    const user = this;

;

    const token = await jwt.sign({_id:user._id},"DEV@TINDER$790",{
        expiresIn:"7d"
    });
    return token;

}

userSchema.methods.validatePassword = async function (passwordInputByUser) {
    const user = this;
    const passwordHash = user.password;

    const isPasswordValid = await bcrypt.compare(passwordInputByUser, passwordHash)
    return isPasswordValid;

}



module.exports = mongoose.model("User",userSchema);