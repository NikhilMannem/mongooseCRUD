const mongoose = require('mongoose');
const mongoURI = 'mongodb://localhost:27017/crud_db';

mongoose.connect(mongoURI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('connected'))
.catch(err => console.log('connection error:', err));

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  age: Number,
  createdAt: { type: Date, default: Date.now },
});

const User = mongoose.model('User', userSchema);

//Create
async function createUser(name, email, age) {
  const user = new User({ name, email, age });
  await user.save();
  console.log('User created:', user);
  return user;
}

//Read
async function getUserById(id) {
  const user = await User.findById(id);
  console.log('User found:', user);
  return user;
}

//Update
async function updateUser(id, updateData) {
  const user = await User.findById(id);
  Object.assign(user, updateData);
  await user.save();
  return user;
}

//Delete
async function deleteUser(id) {
  const user = await User.findByIdAndDelete(id);
  console.log('User deleted:', user);
  return user;
}