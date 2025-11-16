const express = require('express');
const profileRouter = express.Router();
const {userAuth} = require('../middleware/auth');
const {validateEditProfileData} = require('../utils/validation');
const bcrypt = require("bcrypt");
const validator = require("validator");


profileRouter.get("/profile/view",userAuth,async (req,res)=>{

    try {
        const user = req.user;


    res.send(user)
        
    } catch (err) {
         res.status(400).send("ERROR: " +err.message)
        
        
    }

});
profileRouter.patch("/profile/edit", userAuth, async (req,res)=>{

    try {
        if(!validateEditProfileData(req)){
            throw new Error("Invalid Edit request");
            
        
        }
        const loggedInUser = req.user;

        Object.keys(req.body).forEach((key)=> (loggedInUser[key] = req.body[key]));
        await loggedInUser.save();

        res.json({
            message: `${loggedInUser.firstName}, your profile updated successfully`,
            data: loggedInUser,

        })





    } catch (err) {
        res.status(400).send("ERROR: " + err.message);
    }

})
profileRouter.patch("/profile/password", userAuth, async (req,res) => {
    try {
        const {oldPassword, newPassword} = req.body;

        // Validate input
        if(!oldPassword || !newPassword){
            throw new Error("Both old password and new password are required");
        }

        // Validate new password strength
        if(!validator.isStrongPassword(newPassword)){
            throw new Error("Please enter a strong password for the new password");
        }

        const loggedInUser = req.user;

        // Validate old password
        const isPasswordMatch = await loggedInUser.validatePassword(oldPassword);
        if(!isPasswordMatch){
            throw new Error("Incorrect Old Password");
        }

        // Hash new password
        const passwordHash = await bcrypt.hash(newPassword, 10);
        loggedInUser.password = passwordHash;

        await loggedInUser.save();

        res.json({
            message: `${loggedInUser.firstName}, your password updated successfully`,
            data: loggedInUser,
        })

    } catch (err) {
        res.status(400).send("ERROR: " + err.message);
    }
})

module.exports = profileRouter;