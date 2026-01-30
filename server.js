const express = require("express");
const bodyParser = require("body-parser");

const app = express();
const PORT = 4000;

app.use(bodyParser.urlencoded({extended:false}));
app.use(express.static("public"));

app.get("/form", (req, res)=>{
    res.sendFile(__dirname + "/public/form.html")
});

app.post("/userData", (req, res)=>{
    let username = req.body.userName;
    let phoneNumber = req.body.userPhn;
    let course = req.body.course;

    console.log(username, phoneNumber, course)
    res.send({username, phoneNumber, course})
});

app.listen(PORT, ()=> {
    console.log(`Server is running on port ${PORT}`)
});