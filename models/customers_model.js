const db=require('../database');
const bcrypt=require('bcryptjs');
const saltrounds=12;

const customer= {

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
    }
}

module.exports=customer;