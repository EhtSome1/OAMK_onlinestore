const express=require('express');
const app=express();
const PORT =3000;
const productRouter=require('./routes/product');
const customersRouter=require('./routes/customers');

app.use(express.json());

app.get('/',function(request, response){
    response.send("Verkkokauppa API");
});
app.get('/scary',function(request, response){
    response.send("BOOO!!!");
});

app.use('/product',productRouter);
app.use('/customers',customersRouter);

app.listen(PORT,function(){
    console.log("Palvelin kuuntelee porttia: "+PORT);
});

module.exports=app;