// console.log("Hello, World!");
 // "type": "commonjs",
// const express = require('express');

import express from 'express';
import 'dotenv/config';
const app = express();
//const port = 4000;
// fdfd
app.get('/', (req, res) => {
  res.send('Got a GET requests');
});

app.post("/twiter", (req, res) => {

  res.send("Welcome to Twiter, World!");
});

app.get("/facebook", (req, res) => {

  res.send("Welcome to Facebook, World!");
});

app.listen(process.env.Port, () => {
  console.log(`Server is running on http://localhost:${process.env.Port}`);
});