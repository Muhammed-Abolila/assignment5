import { Op } from "sequelize";
import {
  commentsModel,
  postsModel,
  usersModel,
} from "../../DB/Models/index.js";

// add bulk of comments
export const addBulkOfComments = async (body) => {
  const data = await commentsModel.bulkCreate([...body]);
  return data;
};

// update comment
export const updateComment = async (params, body) => {
  const { id } = params;
  const { content, userId } = body;
  const commentData = await commentsModel.findByPk(id);
  if (!commentData) {
    throw new Error("comment not found!", { cause: { status: 404 } });
  }
  if (Number(commentData.userId) !== Number(userId)) {
    throw new Error("you are not authorized to update this comment!", {
      cause: { status: 403 },
    });
  }
  const result = await commentsModel.update(
    { content },
    { where: { id, userId } },
  );
  return result;
};

// get or create
export const getOrCreateComment = async (body) => {
  const { content, postId, userId } = body;
  const [result, created] = await commentsModel.findOrCreate({
    where: { content, postId, userId },
    defaults: { content, postId, userId },
  });
  return created;
};

// search on comments
export const searchOnComment = async (query) => {
  const { word } = query;
  const data = await commentsModel.findAll({
    where: { content: { [Op.like]: `%${word}%` } },
  });
  return data;
};

// get comment and user details
export const getCommentsDetails = async (params) => {
  const { id } = params;
  const data = await commentsModel.findByPk(id, {
    attributes: ["id", "content"],
    include: [
      { model: usersModel, attributes: ["id", "name"] },
      { model: postsModel, attributes: ["id", "title"] },
    ],
  });
  return data;
};

// get newest comments
export const getNewestComments = async (params) => {
  const { postId } = params;
  console.log("postId ===>",postId );
  
  const data = await commentsModel.findAll({
    where: {postId},
    order: [["createdAt","DESC"]],
    limit:3
  });
  return data
};
