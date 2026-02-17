const express=require('express');
const app=express();
const PORT=3000;

const productRouter=require('./routes/product');
const customersRouter=require('./routes/customers');
const loginRouter=require('./routes/login');

const dotenv=require('dotenv');

app.use(express.json());
dotenv.config();

app.get('/',function(request, response){
    response.send("Verkkokauppa API");
});
app.get('/scary',function(request, response){
    response.send("BOOO!!!");
});

app.use('/product',productRouter);
app.use('/customers',customersRouter);
app.use('/login',loginRouter);
app.use(authenticateToken);

app.listen(PORT,function(){
    console.log("Palvelin kuuntelee porttia: "+PORT);
});

function authenticateToken(request, response, next) {
    const authHeader = request.headers['authorization'];

    if (!authHeader) {
      return response.sendStatus(401);
    }

    const token = authHeader.split(' ')[1];

    if (!token) {
      return response.sendStatus(401);
    }

    jwt.verify(token, process.env.MY_TOKEN, function(err, user) {
      if (err) {
        return response.sendStatus(403);
      }
      request.user = user;
      next();
    })
  }

module.exports=app;