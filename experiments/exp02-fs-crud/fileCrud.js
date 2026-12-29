const fs = require('fs/promises');
const path = require('path');

const dir = path.join(__dirname, 'data');
const file = path.join(dir, 'student.txt');
const newFile = path.join(dir, 'student-info.txt');

async function main() {
  try {
    // create
    await fs.mkdir(dir, { recursive: true });
    await fs.writeFile(file, 'Name: Rahul\nCourse: B.Tech CSE\n');
    console.log('File created: student.txt');

    // read
    let data = await fs.readFile(file, 'utf8');
    console.log('\nFile content:\n' + data);

    // update
    await fs.appendFile(file, 'Semester: 3\n');
    data = await fs.readFile(file, 'utf8');
    console.log('After update:\n' + data);

    await fs.rename(file, newFile);
    console.log('File renamed to student-info.txt');

    const files = await fs.readdir(dir);
    console.log('Files in data folder:', files);

    // delete
    await fs.unlink(newFile);
    await fs.rmdir(dir);
    console.log('File and data folder deleted');
  } catch (err) {
    console.log('Error:', err.message);
  }
}

main();
