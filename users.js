const express = require('express');
const router = express.Router();
//GET all users
router.get('/',(req,res)=>{
    res.json({ users:['Alice','Bob','charlie'] });
});

router.get('/:id',(req,res)=>{
    const id = req.params.id;
    res.json({ user: `User with ID ${id}`});
});
router.post('/',(req,res)=>{
    const newUser=req.body;
    res.status(201).json({created:newUser});
});
module.exports=router;
