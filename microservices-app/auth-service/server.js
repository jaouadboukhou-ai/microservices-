const express = require('express');

const app = express();

app.get('/auth', (req,res)=>{
    res.json({
        service:'Auth Service'
    });
});

app.listen(3001,()=>{
    console.log('Auth Service Running');
});