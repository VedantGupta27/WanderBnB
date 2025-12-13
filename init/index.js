const mongoose = require('mongoose');
const initData = require('./data.js');
const Listing = require("../models/listing.js");

// Load environment variables if running locally, which is necessary to get ATLASDB_URL
// Assumes you have dotenv installed and configured
if(process.env.NODE_ENV !== "production"){
    require('dotenv').config();
}

// *** FIX 1: Use the Atlas URL from environment variables ***
// This ensures the script targets the deployed database.
const mongoURL = process.env.ATLASDB_URL; 

// --- Async Function to Connect to the DB ---
async function main() {
    await mongoose.connect(mongoURL);
};

// --- Function to Clear and Insert Data ---
const initDB = async () => {
    try {
        // 1. Delete all existing listings (including your 2 new ones)
        await Listing.deleteMany({}); 
        
        // 2. Map data with the hardcoded owner ID
        initData.data = initData.data.map((obj)=>({...obj , owner: "691990b242b46f4b89d34c98"}));
        
        // 3. Insert the complete array of data and wait for it to finish
        await Listing.insertMany(initData.data);
        
        console.log('Database initialized successfully!');
    } catch (e) {
        console.error("Data Initialization FAILED:", e);
    } finally {
         // 4. Close the connection cleanly after the operation
         mongoose.connection.close();
    }
};

// --- FIX 2: Execute the functions in the correct order ---
// Call main() and then execute initDB only after the connection is established.
main()
.then(()=>{
    console.log('Connected to MongoDB');
    initDB(); 
})
.catch((err) => {
    console.error("Connection Error:", err);
});
