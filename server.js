const express = require("express");

const app = express();

const PORT = 3000;

app.get("/",(request , response)=>{
    response.json({
        message :"Welcome to Home page"
    });
});

app.get("/about" , (request , response)=>{
    response.json({
        message:"Welcome to About Page"
    });
});

app.get("/contact", (request , response)=>{
    response.json({
        message:"Welcome to Contact Page"
    });
});

app.listen(PORT ,()=>{
    console.log(`server is running on http://localhost:${PORT}`);
});