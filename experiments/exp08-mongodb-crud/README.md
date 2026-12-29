# Experiment 8 - CRUD on studentDB.students

Operations done on the `students` collection:

1. Insert 5 student records
2. Find all students older than 20
3. Update a student's age using $set
4. Delete one student

## Run

```
mongosh crud.js
```

The same commands can be typed in mongosh one by one:

```
use studentDB

db.students.insertMany([
  { name: "Aman", age: 19, course: "CSE", city: "Delhi" },
  { name: "Priya", age: 21, course: "IT", city: "Jaipur" },
  { name: "Rohit", age: 22, course: "CSE", city: "Pune" },
  { name: "Sneha", age: 20, course: "ECE", city: "Lucknow" },
  { name: "Karan", age: 23, course: "ME", city: "Indore" }
])

db.students.find({ age: { $gt: 20 } })

db.students.updateOne({ name: "Aman" }, { $set: { age: 20 } })

db.students.deleteOne({ name: "Karan" })
```

## Output

```
5 students inserted

Students older than 20:
{ name: 'Priya', age: 21, course: 'IT', city: 'Jaipur' }
{ name: 'Rohit', age: 22, course: 'CSE', city: 'Pune' }
{ name: 'Karan', age: 23, course: 'ME', city: 'Indore' }

After updating Aman's age:
{ name: 'Aman', age: 20, course: 'CSE', city: 'Delhi' }

After deleting Karan, total students: 4
{ name: 'Aman', age: 20 }
{ name: 'Priya', age: 21 }
{ name: 'Rohit', age: 22 }
{ name: 'Sneha', age: 20 }
```
