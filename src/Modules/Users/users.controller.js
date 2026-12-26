import { Router } from "express";
import * as usersService from "./users.service.js";
import successResponse from "../../Common/Utils/Response/success.response.js";

const router = Router();
// add new user
router.post("/", async (req, res) => {
  const result = await usersService.addNewUser(req.body);
  successResponse({res,status:201,message:"user created successfully!",data:result})
});
// update or create user
router.post("/{:id}",async(req,res)=>{
    const result=await usersService.updateOrCreateUser(req.params,req.body);
    successResponse({res,status:201,message:"user created or updated successfully!",data:result})
})

// get user by email
router.get("/by-email",async(req,res)=>{
    const data=await usersService.getUserByEmail(req.query);
    if(!data){
     throw new Error("user not found!",{cause:{status:404}})
    }
     successResponse({res,status:201,message:"user retrieved successfully!",data})
})
// get user by PK
router.get("/:id",async(req,res)=>{
    const data=await usersService.getUserByPK(req.params);
    if(!data){
     throw new Error("user not found!",{cause:{status:404}})
    }
     successResponse({res,status:201,message:"user retrieved successfully!",data})
})

export default router
