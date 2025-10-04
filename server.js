// // **server.js**

// const express = require('express');
// const mongoose = require('mongoose');
// const app = express();

// // Middleware to parse JSON
// app.use(express.json());

// // MongoDB connection URI (local MongoDB instance)
// const mongoURI = 'mongodb://127.0.0.1:27017/Student'; // Replace 'mydatabase' with your database name

// // Connect to MongoDB
// mongoose
//   .connect(mongoURI, { useNewUrlParser: true, useUnifiedTopology: true })
//   .then(() => console.log('Connected to MongoDB successfully!'))
//   .catch((err) => console.error('Failed to connect to MongoDB:', err));

// // Example route
// app.get('/', (req, res) => {
//   res.send('Hello, MongoDB is connected!');
  
// Student.student.find()

// Student.students.find({"course": "Computer Science"})
// });

// // Start the server
// const PORT = 3000;
// app.listen(PORT, () => {
//   console.log(`Server is running on http://localhost:${PORT}`);
// });


// const { MongoClient } = require('mongodb');


// const uri = "mongodb://127.0.0.1:27017";
// const dbName = "StudentDB";
// const collectionName = "Studentcollection";

// async function main() {
//   const client = new MongoClient(uri);

//   try {

//     await client.connect();
//     console.log("Connected to MongoDB!");

//     const db = client.db(dbName);
//     const collection = db.collection(collectionName);


//     const newDoc = { name: "HK", age: 30, city: "Brampton" };
//     const createResult = await collection.insertOne(newDoc);
//     console.log("Document inserted:", createResult.insertedId);

//     // **READ**: Find documents
//     const readResult = await collection.find({ city: "Brampton" }).toArray();
//     console.log("Documents found:", readResult);

//     // **UPDATE**: Update a document
//     const updateResult = await collection.updateOne(
//       { name: "HK" }, // Filter
//       { $set: { age: 42 } } // Update
//     );
//     console.log("Documents updated:", updateResult.modifiedCount);

//     // // **DELETE**: Delete a document
//     // const deleteResult = await collection.deleteOne({ name: "HK" });
//     // console.log("Documents deleted:", deleteResult.deletedCount);

//   } catch (error) {
//     console.error("Error:", error);
//   } finally {
//     // Close the connection
//     await client.close();
//     console.log("Connection closed.");
//   }
// }

// main();
// app.use('/api/items', itemRoutes);




const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const itemRoutes = require('./routes/itemroutes');
const orderroutes = require('./routes/orderroutes');
const app = express();
const PORT = 3000;


app.use(bodyParser.json());


mongoose.connect('mongodb://127.0.0.1:27017/crudDB', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});
mongoose.connection.once('open', () => {
  console.log('Connected to MongoDB');
});


app.use('/api/items', itemRoutes);
app.use('/api/orders', orderroutes);


app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
