import { pool } from "../database/connection.js";

const findAll = async () => {
    const { rows } = await pool.query("SELECT * FROM todos");
    return rows;
};

export const getPosts = async () => {
 const { rows : posts} = await pool.query("SELECT * from posts");
 return posts;

};

export const addPost = async (titulo, img, descripcion, likes) => {
 const consulta = "INSERT INTO posts (titulo, img, descripcion, likes) values ($1, $2, $3, $4)";
 const values = [titulo, img, descripcion, likes];
 const result = await pool.query(consulta, values);
 return result;
 console.log(" ****** Post agregado******");
};

