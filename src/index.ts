import express, { type Request, type Response } from "express";
import mysql, { type RowDataPacket } from "mysql2"
import path from "path";
type myUnion = string | number;
const PORT: myUnion = process.env.PORT || 3000;
const app = express();
const __dirname = import.meta.dirname;

//middlewares
app.set("view engine", "ejs")
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }))
app.use(express.json())
app.use(express.static(path.join(__dirname, "public")));

//Database connection

interface User extends RowDataPacket {
    id: number;
    name: string
}

async function connectDB() {
    const connection = mysql.createConnection({
        host: 'localhost',
        user: 'root',
        password: 'Password@123',
        database: 'blogify'
    })

    try {
        const [rows] = await connection.promise().query<User[]>('SELECT * FROM user')
        return rows;
    } finally {
        await connection.promise().end()
    }
}


//routes
app.get("/", (req: Request, res: Response) => {
    res.render("landing.ejs", {})
})

app.listen(PORT, () => {
    console.log(`server is listening on http://localhost:${PORT}`);
})
