import { Pool } from "pg";
const { pkg } = Pool;
import "dotenv/config";



export const pool = new Pool({
user: process.env.PGUSER,
host: process.env.PGHOST,
database: process.env.PGDATABASE,
password: process.env.PGPASSWORD,
port: process.env.PGPORT,
allowExitOnIdle: true,
});

try {
    await pool.query("SELECT NOW()");
    console.log("Database connected Likeme");
} catch (error) {
    console.log(error);
}
