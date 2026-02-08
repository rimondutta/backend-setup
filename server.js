require ('dotenv').config();
const app = require ('./src/app');
const { connectDB } = require ('./src/db/db');

//db connection
connectDB();
const PORT = process.env.PORT || 3000;


(async () => {
    try {
        await app.listen(PORT, () => {
            console.log(`server is running on port ${PORT}`);
        });
    
    } catch (error) {
        console.error('server failed to start:', error.message);
    }

})
();
