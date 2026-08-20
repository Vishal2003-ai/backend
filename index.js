// index.js
require('dotenv').config()//

const express = require('express');
const app = express();
//const port = 3000;

const githubData = "hello world this is a github data"

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.get('/twiter',(req, res)=>{
    res.send('hello world my self vishal kushawah')
})

app.get('/login',(req, res)=>{
    res.send('<h1>please login at chai aur code</h1>')
})

app.get('/github',(req,res) =>{
    res.send(githubData)
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${process.env.PORT}`);
});