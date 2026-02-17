const express=require('express');
const router=express.Router();
const customer=require('../models/customers_model');

router.get('/',function(request,response) {
    if(request.user.role != 'admin'){
        return 
    }
    customer.getAllCustomers(function(err,result) {
        if (err) {
            response.send(err);
        }
        else {
            response.json(result);
        }
    });
});

router.get('/:uname',function(request,response) {
    if(request.user.username != request.params.uname) {
        return response.status(403).json("Sinulla ei ole oikeutta tähän resurssiin");
    }
    customer.getOneCustomer(request.params.uname,function(err,result) {
        if (err) {
            response.send(err);
        }
        else {
            response.json(result[0]);
        }
    });
});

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

router.put('/:un',function(request,response) {
    customer.update(request.params.un,request.body,function(err,result) {
        if (err) {
            response.send(err);
        }
        else {
            response.json(result);
        }
    });
});

router.patch('/:un',function(request,response) {
    customer.updatePassword(request.params.un,request.body,function(err,result) {
        if (err) {
            response.send(err);
        }
        else {
            response.json(result);
        }
    });
});

router.delete('/:un',function(request,response) {
    customer.delete(request.params.un, function(err, result) {
        if (err) {
            response.send(err);
        }
        else {
            response.json(result);
        }
    });
});

module.exports=router;