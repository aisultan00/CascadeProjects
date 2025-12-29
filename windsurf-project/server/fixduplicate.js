// fix_duplicate.js
const { MongoClient, ObjectId } = require('mongodb');

async function fixDuplicate() {
  const uri = 'mongodb+srv://forcheathvh:sp4kcG4IZuN8T9Dn@cluster0.23fjpes.mongodb.net/?appName=Cluster0'; // Replace with your MongoDB connection string
  const client = new MongoClient(uri);

  try {
    await client.connect();
    const db = client.db('test');
    const tests = db.collection('tests');
    
    // Find all documents with the duplicate lesson ID
        const duplicates = await tests.find({ lesson: new ObjectId('692d9d5158dea8b9b6036e29') }).toArray();
    
    if (duplicates.length <= 1) {
      console.log('No duplicates found or only one document exists.');
      return;
    }

    console.log(`Found ${duplicates.length} duplicate documents.`);
    
    // Keep the first document, remove others
    const [first, ...rest] = duplicates;
    console.log(`Keeping document with _id: ${first._id}`);
    
    // Remove duplicates
    for (const doc of rest) {
      console.log(`Removing duplicate document with _id: ${doc._id}`);
      await tests.deleteOne({ _id: doc._id });
    }
    
    console.log('Duplicate removal completed successfully!');
  } catch (error) {
    console.error('Error fixing duplicates:', error);
  } finally {
    await client.close();
  }
}

fixDuplicate();