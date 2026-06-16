const express=require('express');
const router=express.Router();
router.get('/',(req,res)=>{
    res.json({produts:['Laptop','Phone','Tablet']});
});
router.get('/:id',(req,res)=>{
    res.json({product:`product ID ${req.params.id}`});
});
module.exports=router;