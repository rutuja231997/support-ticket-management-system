require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const User = require("../models/user.model");
const Ticket = require("../models/ticket.model");

const connectDB = require("../config/db");

const mockUsers = require("./mockUsers");
const mockTickets = require("./mockTickets");

const seedData = async () => {
  let session;

  try {
    // 1. Connect to MongoDB
    await connectDB();
    console.log("MongoDB connected successfully.");

    // 2. Start MongoDB session
    session = await mongoose.startSession();

    // 3. Start transaction
    await session.withTransaction(async () => {
      // 4. Insert admin and regular users
      const users = [];

      for (const userData of mockUsers) {
        const { password, ...userFields } = userData;

        if (!password || password.length < 6) {
          throw new Error(`Invalid password for ${userFields.email}`);
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.findOneAndUpdate(
          { email: userFields.email },
          {
            $setOnInsert: {
              ...userFields,
              password: hashedPassword,
            },
          },
          {
            returnDocument: "after",
            upsert: true,
            runValidators: true,
            session,
          },
        );

        // Verify the existing user's role
        if (user.role !== userFields.role) {
          throw new Error(`Role mismatch for ${userFields.email}`);
        }

        users.push(user);
      }

      console.log(`${users.length} users processed successfully.`);

      // 5. Create a map of regular users
      const regularUsers = users.filter((user) => user.role === "user");

      const userMap = new Map(
        regularUsers.map((user) => [user.email, user._id]),
      );

      // 6. Insert support tickets
      let processedTickets = 0;

      for (const ticketData of mockTickets) {
        const { email, ...ticketFields } = ticketData;

        const createdBy = userMap.get(email);

        if (!createdBy) {
          throw new Error(`Regular user not found for ticket: ${email}`);
        }

        await Ticket.findOneAndUpdate(
          {
            title: ticketFields.title,
            createdBy,
          },
          {
            $setOnInsert: {
              ...ticketFields,
              createdBy,
            },
          },
          {
            returnDocument: "after",
            upsert: true,
            runValidators: true,
            session,
          },
        );

        processedTickets++;
      }

      console.log(`${processedTickets} tickets processed successfully.`);
    });

    // 7. Transaction completed
    console.log("All seed data committed successfully.");
  } catch (error) {
    console.error("Seeding failed:", error);
    process.exitCode = 1;
  } finally {
    // 8. Close session and database connection
    if (session) {
      await session.endSession();
    }

    await mongoose.disconnect();
    console.log("MongoDB connection closed.");
  }
};

seedData();
