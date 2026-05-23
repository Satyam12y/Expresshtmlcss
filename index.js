const express=require('express')
const path=require('path')
const app=new express()

app.set('view engine','ejs')
app.use(express.static(path.join(__dirname,'publics')))
app.use(express.urlencoded({ extended: true }))
app.listen(3000,(req,res)=>{
    console.log('Server is running on port 3000')
})
app.get('/register',(req,res)=>{
    res.render('register')

})
app.post('/register', (req, res) => {
    const { name, email, dateOfBirth, age, password } = req.body;

    console.log("Name:", name);
    console.log("Email:", email);
    console.log("DOB:", dateOfBirth);
    console.log("Age:", age);
    console.log("Password:", password);

    res.send("Registration Successful");
});