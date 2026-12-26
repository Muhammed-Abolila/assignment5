import {
  commentsModel,
  postsModel,
  usersModel,
} from "../../DB/Models/index.js";
import { sequelize } from "../../DB/connection.db.js";
// add new user
export const addNewPost = async (body) => {
  const { title, content, userId } = body;
  const user = await usersModel.findByPk(userId);
  if (!user) {
    throw new Error("user not found!", { cause: { status: 404 } });
  }
  //   const result = await postsModel.create({
  //     title,
  //     content,
  //     userId,
  //   });
  //   return result

  const post = new postsModel({
    title,
    content,
    userId,
  });
  const result = await post.save();
  return result;
};

// delete post
export const deletePost = async (params, body) => {
  const { id } = params;
  const { userId } = body;
  const postData = await postsModel.findByPk(id);
  if (!postData) {
    throw new Error("post not found!", { cause: { status: 404 } });
  }
  if (Number(userId) !== Number(postData.userId)) {
    throw new Error("ypu are not authorized to delete this post!", {
      cause: { status: 403 },
    });
  }
  const result = await postsModel.destroy({ where: { id, userId } });
  return result;
};
// get all posts
export const getAllPosts = async () => {
  const data = await postsModel.findAll({
    attributes: ["id", "title"],
    include: [
      {
        model: usersModel,
        attributes: ["id", "name"],
      },
      {
        model: commentsModel,
        attributes: ["id", "content"],
      },
    ],
  });
  return data;
};

// get all posts and count of comments
// export const getAllPostsAndCommentsCount = async () => {
//   const data = await postsModel.findAll({
//     attributes: [
//         "id", "title",
//         [Sequelize.fn("count",Sequelize.col("comment.id"))],
//         "commentsCount"
//     ],
//     include: { model: commentsModel },
//     group:["post.id"]
//   });
//   return data
// };


// get all posts and count of comments
export const getAllPostsAndCommentsCount = async () => {
  const data = await postsModel.findAll({
    attributes: [
      "id",
      "title",
      [
        sequelize.fn("COUNT", sequelize.col("comments.id")),
        "commentsCount",
      ],
    ],
    include: [
      {
        model: commentsModel,
        attributes: [],
      },
    ],
    group: ["post.id"],
  });

  return data;
};
