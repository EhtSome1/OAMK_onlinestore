const db=require('../database');

const product={
    getAll(callback){
        return db.query("SELECT * FROM product",callback);
    },
    getOne(idP,callback) {
        return db.query("SELECT * FROM product WHERE id_product =?",[idP],callback);
    },
    add(newP,callback) {
        return db.query("INSERT INTO product (name,price,amount) VALUES(?,?,?)",
            [
                newP.name,newP.price,newP.amount
            ],
            callback);
    }
}

module.exports=product;