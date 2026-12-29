// run: mongosh setup.js
db = db.getSiblingDB('studentDB');

if (!db.getCollectionNames().includes('students')) {
  db.createCollection('students');
  print('students collection created');
} else {
  print('students collection already exists');
}

print('Database: ' + db.getName());
print('Collections: ' + db.getCollectionNames().join(', '));
