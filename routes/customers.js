const express=require('express');
const router=express.Router();
const customer=require('../models/customers_model');

router.post('/',function(request, response) {
    customer.add(request.body, function(err,result) {
        if (err) {
            response.send(err);
        }
        else {
            response.json(result);
        }
    });
});

module.exports=router;