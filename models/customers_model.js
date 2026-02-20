const db=require('../database');
const bcrypt=require('bcryptjs');
const { update } = require('./product_model');
const saltrounds=12;

const customer= {

    getAllCustomers(callback) {
        return db.query("SELECT * FROM customers",callback);
    },
    getOneCustomer(un,callback) {
        return db.query("SELECT * FROM customers WHERE username =?",[un],callback);
    },
    add(newC, callback) {
        console.log("test1");
        bcrypt.hash(newC.password,saltrounds,function(err, hashedPassword) {
            if(err) {
                return callback(err.message);
            }
            else {
                return db.query("INSERT INTO customers VALUES(?,?,?,?)",
                    [
                        newC.username,
                        newC.fname,
                        newC.lname,
                        hashedPassword
                    ],
                    callback);
            }
        });
    },
    update(un,newC,callback) {
        bcrypt.hash(newC.password,saltrounds,function(err,hashedPassword) {
            if(err) {
                return callback(err.message);
            }
            else {
                return db.query("UPDATE customers SET fname =?, lname =?, password=? WHERE username =?",
                    [
                        newC.fname,
                        newC.lname,
                        hashedPassword,
                        un
                    ],
                    callback);
            }
        });
    },
    updatePassword(un, newC,callback) {
        bcrypt.hash(newC.password,saltrounds,function(err,hashedPassword) {
            if(err) {
                return callback(err.message);
            }
            else {
                return db.query("UPDATE customers SET password=? WHERE username =?",
                    [
                        hashedPassword,
                        un
                    ],
                    callback);
            }
        });
    },
    delete(un,callback) {
        return db.query("DELETE FROM customers WHERE username=?",[un],callback);
    },
    checkLogin(un,callback) {
        return db.query("SELECT password,role FROM customers WHERE username=?",[un],callback);
    }
}

module.exports=customer;