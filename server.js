require('dotenv').config();

const app = require('./src/app.js');
const connectDB = require('./src/db/mongoose.js');

const PORT = process.env.PORT || 3000;

connectDB(); // Connect to the database before starting the server

app.listen(PORT , () => {
    console.log(`Server is running on port ${PORT}`);
})