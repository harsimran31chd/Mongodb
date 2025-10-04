const connectToDatabase = require("./db")

async function createDocument(data) {
  const db = await connectToDatabase()
  const collection = db.collection("Student") // Replace with your collection name

  try {
    const result = await collection.insertOne(data)
    console.log(`Document inserted with ID: ${result.insertedId}`)
  } catch (err) {
    console.error("Error creating document:", err)
  } finally {
    db.close()
  }
}

const newData = {
  name: "HK",
  email: "HK@example.com"
}

createDocument(newData)
