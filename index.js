import chalk from 'chalk';
import express from 'express';

console.log(chalk.blue('Moazzam showing chalk npm package'));

const app = express()

app.get('/', (req, res) => {
  res.send('Hello World')
})

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000')
})