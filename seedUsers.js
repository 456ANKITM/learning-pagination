import mongoose from "mongoose";
import dotenv from "dotenv";

import { faker } from "@faker-js/faker";

import User from "./models/User.js";

dotenv.config();


// connect database
await mongoose.connect(process.env.MONGO_URI);

console.log("MongoDB Connected");


// generate fake users
const users = [];

for (let i = 0; i < 100000; i++) {
  users.push({
    name: faker.person.fullName(),

    email: faker.internet.email(),

    age: faker.number.int({ min: 18, max: 60 }),
  });
}


// insert into database
await User.insertMany(users);

console.log("10,000 Users Inserted");

process.exit();