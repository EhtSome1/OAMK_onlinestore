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
    },
    update(idP,newP,callback) {
        return db.query("UPDATE pruduct SET name=?, price=?, amount=? WHERE id_product=?",
            [
                newP.name,
                newP.price,
                newP.amount,
                idP
            ],
            callback);
    },
    delete(idP,callback) {
        return db.query("DELETE FROM product WHERE id_product=?",[idP],callback);
    }
}

module.exports=product;