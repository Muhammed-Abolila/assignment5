import { usersModel } from "../../DB/Models/index.js";
import { Op } from "sequelize";

// add new user
export const addNewUser = async (body) => {
  const { name, email, password, role } = body;
  const isEmailExist = await usersModel.findOne({ where: { email } });
  if (isEmailExist) {
    throw new Error("Email is already exist!", { cause: { status: 409 } });
  }
  const result = await usersModel.create({
    name,
    email,
    password,
    role,
  });
  return result;
};

// update or create user
export const updateOrCreateUser = async (params, body) => {
  const { id } = params;
  const { name, email, password, role } = body;
  const isEmailExist = await usersModel.findOne({
    where: { email, id: { [Op.ne]: id } },
  });
  if (isEmailExist) {
    throw new Error("Email is already exist!", { cause: { status: 409 } });
  }
  const result = await usersModel.upsert(
    {
      id,
      name,
      email,
      password,
      role,
    },
    {
      validate: false,
    },
  );
  return result;
};

// get user by email
export const getUserByEmail = async (query) => {
  const { email } = query;
  if(!email){
    throw new Error("user not found!",{cause:{status:404}})
  }
  const result = await usersModel.findOne({ where: { email } });
  return result;
};

// get user by PK
export const getUserByPK=async(params)=>{
    const {id}=params
    const data=await usersModel.findByPk(id,{attributes:{exclude:["password"]}});
    return data
}