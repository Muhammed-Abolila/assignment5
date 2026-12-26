import { Router } from "express";
import * as commentsService from "./comments.service.js";
import successResponse from "../../Common/Utils/Response/success.response.js";

const router = Router();
// add bulk of comments
router.post("/", async (req, res) => {
  try {
    await commentsService.addBulkOfComments(req.body.comments);
    successResponse({
      res,
      status: 201,
      message: "comments created successfully!",
    });
  } catch (err) {
    throw new Error("failed to add comments", { cause: { status: 400 } });
  }
});

// update comment
router.patch("/:id", async (req, res) => {
  await commentsService.updateComment(req.params, req.body);
  successResponse({
    res,
    status: 201,
    message: "comments updated successfully!",
  });
});

// get or create comment
router.get("/", async (req, res) => {
  const result = await commentsService.getOrCreateComment(req.body);
  if (result) {
    successResponse({
      res,
      status: 201,
      message: "comments created successfully!",
    });
  }
  successResponse({
    res,
    status: 201,
    message: "comments updated successfully!",
  });
});

// search on comments
router.get("/search", async (req, res) => {
  const data = await commentsService.searchOnComment(req.query);
  successResponse({
    res,
    status: 200,
    message: "comments retrieved successfully!",
    data,
  });
});

// get comment and user details
router.get("/details/:id", async (req, res) => {
  const data = await commentsService.getCommentsDetails(req.params);
  if (!data) {
    throw new Error("comment not found!", { cause: { status: 404 } });
  }
  successResponse({
    res,
    status: 200,
    message: "comments retrieved successfully!",
    data,
  });
});

// get newest comments
router.get("/newest/:postId", async (req, res) => {
  const data = await commentsService.getNewestComments(req.params);
  successResponse({
    res,
    status: 200,
    message: "comments retrieved successfully!",
    data,
  });
});
export default router;
