import mongoose from 'mongoose';
import dns from 'node:dns';

// DNS settings (Windows SRV issue fix ke liye)
dns.setDefaultResultOrder('ipv4first');
dns.setServers(['1.1.1.1', '8.8.8.8']);

// Global variable banayein taake Next.js ke hot-reload par connection na toote
let isConnected = false;

const connectDB = async () => {
    // Agar pehle se connected hai, toh dobara connect mat karo
    if (isConnected) {
        console.log("Already connected to DB");
        return;
    }

    try {
        // Mongoose connect call
        const connected = await mongoose.connect(process.env.MONGODB_URI);
        
        // Check karein ke connection state 1 (connected) hai ya nahi
        if (connected.connection.readyState === 1) {
            isConnected = true;
            console.log("DB is connected successfully");
        }
    } catch (err) {
        console.log("DB Connection Error: ", err);
    }
};

export default connectDB;