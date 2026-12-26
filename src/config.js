import {config} from "dotenv"
import {resolve} from "path"
export const NODE_ENV=process.env.NODE_ENV
config({path:resolve(`.env.${NODE_ENV}`)});
export const PORT=process.env.PORT
export const DB_NAME=process.env.DB_NAME
export const DB_HOST=process.env.DB_HOST
export const DB_USERNAME=process.env.DB_USERNAME
export const DB_PASSWORD=process.env.DB_PASSWORD
export const DB_DIALECT=process.env.DB_DIALECT