const mongoose = require('mongoose');
const initData = require('./data.js');
const Listing = require("../models/listing.js");

const mongoURL = 'mongodb://localhost:27017/wanderlust';

main()
.then(()=>{
    console.log('Connected to MongoDB');
})
.catch((err) => {
    console.error(err);
});

async function main() {
    await mongoose.connect(mongoURL);
};

const initDB = async () => {
    await Listing.deleteMany({});
    initData.data = initData.data.map((obj)=>({...obj , owner: "691990b242b46f4b89d34c98"}));
    await Listing.insertMany(initData.data);
    console.log('Database initialized');
};

initDB();