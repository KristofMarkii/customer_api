import express from "express";

const PORT = 3500;

const app = express();

app.use(express.json());

let users = [
    {id:1, name: "David", email: "david@gmail.com"},
    {id:2, name: "Anna", email: "anna@gmail.com"},
    {id:3, name: "Bea", email: "bea@gmail.com"},
    {id:4, name: "Patrik", email: "patrik@gmail.com"},
]

app.get('/users', (req, res)=>{
    res.json(users);
});

app.get('/users/:id', (req, res)=>{
    const id = parseInt(req.params.id);
    const user = users.find(u => u.id === id);
    
    if(!user){
        return res.status(404).json({message:"User not found!"});
    }
    res.json(user);
});

app.post('/users', (req, res)=>{
    const {name, email} = req.body;
    if(!name || !email){
        return res.status(400).json({message:'Name and email are required'});
    }
    const id = users.length ? users[users.length - 1].id + 1 : 1;
    const user = {id, name, email};
    users.push(user);
    res.status(201).json(user);
});

app.put('/users/:id', (req, res)=>{
    const {id} = req.params;
    const {name, email} = req.body;
    
    if(!name || !email){
        return res.status(400).json({message: "Name and email are required"});
    }
    
    const userIndex = users.findIndex(user => user.id === parseInt(id));
    
    if(userIndex === -1){
        return res.status(404).json({message: "User not found"});
    }
    
    users[userIndex] = {
        id: parseInt(id),
        name, 
        email
    };
    
    res.status(200).json(users[userIndex]);
});

app.delete('/users/:id', (req, res)=> {
    const id = parseInt(req.params.id);
    const initialLength = users.length;
    users = users.filter(user => user.id !== id);
    
    if(users.length === initialLength){
        return res.status(404).json({message: "User not found"});
    }
    
    res.status(200).json({message:"User deleted successfully"});
});

app.listen(PORT, ()=>{
    console.log(`Server runs on port ${PORT}`);
});