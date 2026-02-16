const express = require("express");

const app = express();

const users = [
    {name:`ali`,age:10},
    {name:`vali`,age:14},
    {name:`qodir`,age:18}
]
app.get("/user", (req,res)=>{
    res.json({
        status:`OK`,
        message:`muvafaqiyatli`,
        name:`ali`, age:10 , year:1111, 
    })
})
app.get("/users",(req,res) => {
    res.json({
        users:users
    })
})
app.listen(3000,() =>{
console.log(`3000 - portda ishladi`);

})