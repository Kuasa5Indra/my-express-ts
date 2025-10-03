import express from 'express';
import router from './routes/index.js';
import userRouter from './routes/users.js';
import * as dotenv from 'dotenv';
dotenv.config();

const app = express();
const port = process.env.PORT ?? '3000';

app.use('/', router);
app.use('/users', userRouter);

app.listen(port, () => {
	console.log(`Express Typescript listening on port ${port}`);
});
