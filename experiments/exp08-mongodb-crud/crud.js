// run: mongosh crud.js
db = db.getSiblingDB('studentDB');

// clear old data so the script can be run again
db.students.deleteMany({});

// 1. insert 5 students
db.students.insertMany([
  { name: 'Aman', age: 19, course: 'CSE', city: 'Delhi' },
  { name: 'Priya', age: 21, course: 'IT', city: 'Jaipur' },
  { name: 'Rohit', age: 22, course: 'CSE', city: 'Pune' },
  { name: 'Sneha', age: 20, course: 'ECE', city: 'Lucknow' },
  { name: 'Karan', age: 23, course: 'ME', city: 'Indore' }
]);
print('5 students inserted');

// 2. find students older than 20
print('\nStudents older than 20:');
db.students.find({ age: { $gt: 20 } }, { _id: 0 }).forEach(printjson);

// 3. update age using $set
db.students.updateOne({ name: 'Aman' }, { $set: { age: 20 } });
print('\nAfter updating Aman\'s age:');
printjson(db.students.findOne({ name: 'Aman' }, { _id: 0 }));

// 4. delete one student
db.students.deleteOne({ name: 'Karan' });
print('\nAfter deleting Karan, total students: ' + db.students.countDocuments());
db.students.find({}, { _id: 0, name: 1, age: 1 }).forEach(printjson);
