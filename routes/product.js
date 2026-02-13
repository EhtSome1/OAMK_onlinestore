const express=require('express');
const router=express.Router();
const product=require('../models/product_model');
//const { resource } = require('../app');

router.get('/',function(request,response) {
    product.getAll(function(err, result) {
        if(err) {
            response.send(err);
        }
        else {
            response.json(result);
        }
    });
});

router.get('/:id',function(request,response) {
    product.getOne(request.params.id,function(err,result) {
        if(err) {
            response.send(err);
        }
        else {
            response.json(result[0]);
        }
    });
});

router.post('/',function(request,response) {
    product.add(request.body,function(err,result) {
        if(err) {
            response.send(err);
        }
        else {
            response.json(result);
        }
    });
});

module.exports=router;