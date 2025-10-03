import express, { type Request, type Response } from 'express';

const userRouter = express.Router();

userRouter.get('/', (req: Request, res: Response) => {
	res.send('Hello User');
	console.log('Response sent');
});

export default userRouter;
