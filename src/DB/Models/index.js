import { commentsModel } from "./comments.models.js";
import { postsModel } from "./posts.models.js";
import { usersModel } from "./users.models.js";
// associations
// users ======> posts
usersModel.hasMany(postsModel,{
    foreignKey:"userId",
    onDelete:"CASCADE",
    onupdate:"RESTRICT"
})
postsModel.belongsTo(usersModel,{
    foreignKey:"userId",
})
// posts =============> comments
postsModel.hasMany(commentsModel,{
    foreignKey:"postId",
    onDelete:"CASCADE",
    onupdate:"RESTRICT"
})

commentsModel.belongsTo(postsModel,{
    foreignKey:"postId"
});
// users ===========> comments
usersModel.hasMany(commentsModel,{
    foreignKey:"userId",
    onDelete:"CASCADE",
    onupdate:"RESTRICT"
});
commentsModel.belongsTo(usersModel,{
    foreignKey:"userId"
})
export {usersModel,postsModel,commentsModel}