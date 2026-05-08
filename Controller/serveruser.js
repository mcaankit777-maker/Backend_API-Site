

import express from 'express';
import mongoose from 'mongoose';

import User from './Models/user.js'


const app=express();

app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/MyUserDatabase?directConnection=true')
.then(()=>console.log('Database Has Been Connected Successfully'))
.catch(error=>console.log('Database Not Connected'));




app.post('/users', async (req, res) => {
  try {
    const newUser = new User({
      name: req.body.name,
      email: req.body.email,
      age: req.body.age
    });

    await newUser.save();
    res.status(201).json({ message: 'User Created', user: newUser });

  } catch (err) {
    if (err.name === "ValidationError") {
      // Collect all validation error messages
      const messages = Object.values(err.errors).map(e => e.message);
      return res.status(400).json({ 'Validation Error': messages });
    }

    // Handle other errors
    res.status(500).json({ error: 'Server Error', details: err.message });
  }
});



app.get('/users',async(req,res)=>{
  try {
    const user=await User.find();
    res.status(303).json(user);
  } catch (error) {
    res.status(306).json({message:'Data Cannot Be Shown'});
  }
});

// app.get('/users/under', async (req, res) => {
//   try {
//     const users = await User.find({ age: { $lt: 30 } });
//     res.status(200).json(users);   
//   } catch (error) {
//     res.status(500).json({ message: 'Data cannot be shown', error: error.message });
//   }
// });

// app.get('/users/email/:email',async(req,res)=>{
//   try {
//     const user=await User.findOne({email:req.params.email});
//     res.status(303).json(user);
//   } catch (error) {
//     res.status(306).json({message:'Data Cannot Be Shown'});
//   }
// });

app.put('/users/:id',async(req,res)=>{
  try {
    const updateUser=await User.findByIdAndUpdate(req.params.id,{
       name:req.body.name,
        email:req.body.email,
        age:req.body.age

     
    },
     {new:true}
  );
  res.status(400).json({message:"User Updated",user:updateUser});
    
  } catch (error) {
    res.status(440).json({message:'User not Updated'});
  }
});

// app.get('/users/increase-age', async (req, res) => {
//   try {
//     // Increment age of all users by 1
//     const result = await User.updateMany({}, { $inc: { age: 1 } });

//     res.status(200).json({
//       message: 'All users age increased by 1',
//       modifiedCount: result.modifiedCount
//     });
//   } catch (error) {
//     res.status(500).json({ message: 'Error updating ages', error: error.message });
//   }
// });


// app.delete('/users/:id',async(req,res)=>{
//   try {
//     const deleteUser=await User.findByIdAndDelete(req.params.id);
//     res.status(300).json({message:'User Deleted'});
//   } catch (error) {
//     res.status(330).json({message:'User Not Deleted'});
//   }
// });

app.delete('/users/delete-age', async (req, res) => {
  try {
    const result = await User.deleteMany({ age: { $gt: 38 } });

    if (result.deletedCount === 0) {
      return res.status(404).json({
        message: 'No users found with age greater than 38'
      });
    }

    res.status(200).json({
      message: 'Users with age greater than 38 deleted',
      deletedCount: result.deletedCount
    });

  } catch (error) {
    res.status(500).json({
      message: 'Error deleting users',
      error: error.message   // show actual error
    });
  }
});

app.get('/users/between', async (req, res) => {
  try {
    const users = await User.find({ age: { $gt: 20, $lt: 35 } });
    res.status(200).json(users);   
  } catch (error) {
    res.status(500).json({ 
      message: 'Data cannot be shown', 
      error: error.message 
    });
  }
});


app.listen(4949,()=>{
    console.log('Server running at http://127.0.0.1:4949');
});

