const express = require('express');
const app = express();

//Home route
app.get('/home', (req, res)=>{
    res.send("This is the home page")
})

//Contact route
app.get('/contact-us', (req, res)=>{
    res.send("Contact")
});

//About route
app.get('/about',(req, res)=>{
    res.send("about")
})

const port = 4444;
//Start server
app.listen(port, ()=>{
    console.log(`Server is running on port ${port}`)
})