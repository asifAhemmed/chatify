import express from 'express';
import dotenv from 'dotenv';
import  authRouter  from './routes/auth.route.js';
import  messageRouter  from './routes/message.route.js';

dotenv.config();

const app = express();

app.use('/api/auth', authRouter);
app.use('/api/message', messageRouter);

const PORT = process.env.PORT || 3000;

app.listen(3000, () => {
    console.log(`Server is running on port ${PORT}`);
});