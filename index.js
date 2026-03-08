const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const app = express();
const db = mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"isha@89",
    database: "todo_app"
    
});
db.connect((err) =>{
    if(err){
        console.log("Database connection failed");
    }else{
        console.log("database connected")
    }
});
app.post("/add",(req,res)=>{
    const sql = "INSERT INTO todos('title') VALUES(?)";
    db.query(sql,[req.body.title],(err,result)=>{
        if(err) return res.json(err);
        return res.json("task added");
    });
});
app.get("/tools",(req,res)=>{
    const sql = "SELECT * FROM todos";
    db.query(sql,(err,res)=>{
        if(err) return res.json(err);
        return res.json(result);
    });
});
app.put("/update/:id",(req,res)=>{
    const sql ="UPDATE todos SET title = ? WHERE id = ?";
    db.query(sql,[req.body.title, req.params.id],(err,res)=>{
        if(err) return res.json(err);
        return res.json("updated");
    });
});
app.listen(3001, () =>{
    console.log("server running on port 3000");
});
app.delete("/delete/:id",(req,res)=>{
    const sql = "DELETE FROM todos WHERE id = ?";
    db.query(sql,[req.params.id],(err,result)=>{
        if(err) return res.json(err);
        return res.json("deleted");
    });
});