const db=require('mysql2');
const dotenv=require('dotenv');
dotenv.config();

const connectionString='mysql://storeuser:storepass@127.0.0.1/onlinestore';

const conn=db.createPool(process.env.MYSQL_SERVER);

module.exports=conn;