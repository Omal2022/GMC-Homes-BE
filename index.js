const express = require("express");
const cors = require("cors");
const app = express();
const port = 3080;
const postRoutes = require('./routes/postRoutes');
const mongoose = require('mongoose');

const dotenv = require('dotenv')
dotenv.config()



mongoose.connect(process.env.MONGO_URL)
	.then(() => {
		console.log("Connected to MongoDB");

		// middlewares
		app.use(express.json());
		// Allow all origins (simple fix)
		app.use(cors());

		app.get("/", (req, res) => {
			res.send("Server is working...");
		});

		// use routes
		app.use('/posts', postRoutes);

		app.listen(port, () => {
			console.log(`Server is running on http://localhost:${port}`);
		});
	})
	.catch((err) => {
		console.error("Error connecting to MongoDB", err);
	});
