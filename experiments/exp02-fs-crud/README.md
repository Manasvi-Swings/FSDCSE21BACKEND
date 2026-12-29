# Experiment 2 - File CRUD using fs module

Create, read, update and delete a file using `fs/promises` with async/await.

| Operation | Method |
|---|---|
| Create | fs.mkdir, fs.writeFile |
| Read | fs.readFile, fs.readdir |
| Update | fs.appendFile, fs.rename |
| Delete | fs.unlink, fs.rmdir |

## Run

```
node fileCrud.js
```

## Output

```
File created: student.txt

File content:
Name: Rahul
Course: B.Tech CSE

After update:
Name: Rahul
Course: B.Tech CSE
Semester: 3

File renamed to student-info.txt
Files in data folder: [ 'student-info.txt' ]
File and data folder deleted
```
