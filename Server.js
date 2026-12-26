const express = require('express');
const app = express();

//Home route
app.get('/home', (req, res)=>{
    res.send("Welcome to the home page")
})

//Contact route
app.get('/contact-us', (req, res)=>{
    res.send("Contact us")
});

//About route
app.get('/about',(req, res)=>{
    res.send("about us")
})

const port = 4444;
//Start server
app.listen(port, ()=>{
    console.log(`Server is running on port ${port}`)
})