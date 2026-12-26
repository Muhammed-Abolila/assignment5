import { Router } from "express";
import * as postsService from "./posts.service.js";
import successResponse from "../../Common/Utils/Response/success.response.js";
const router=Router();

// add new post
router.post("/",async(req,res)=>{
    const result=await postsService.addNewPost(req.body);
    successResponse({res,status:201,message:"post created successfully!",data:result})
});

// delete post 
router.delete("/:id",async(req,res)=>{
    await postsService.deletePost(req.params,req.body);
    successResponse({res,status:204})
})

// get all posts, user and comments
router.get("/",async(req,res)=>{
    const data=await postsService.getAllPosts()
    successResponse({res,status:200,message:"posts retrieved successfully!",data})
})

// get all posts and comments count
router.get("/comment-count",async(req,res)=>{
    const data=await postsService.getAllPostsAndCommentsCount()
    successResponse({res,status:200,message:"posts retrieved successfully!",data})
})
export default router