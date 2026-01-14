import mongoose from "mongoose";

export const connectMongoDatabase = async () => {
    try {
        // Remove the backticks to use the actual variable
        const connection = await mongoose.connect(`${process.env.DB_URI}/ecommerce`);
        console.log(`Mongodb connected successfully: ${connection.connection.host}`);
    } catch (err) {
        console.error(`Error connecting to MongoDB: ${err.message}`);
        // Optional: Exit the process if the database connection fails
        process.exit(1);
    }
};