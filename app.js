const app=require('express')();

app.get('/',(req,res)=>{
    res.send('git hub action lab running successfully');
}); 

app.listen(3000,()=>{
    console.log('server is running on port 3000');
});

