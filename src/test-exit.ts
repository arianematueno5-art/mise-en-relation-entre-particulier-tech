import express from "express";

console.log("Importing app...");
import app from "./app";
console.log("Imported app.");

app.listen(3001, () => {
  console.log("Listening on 3001");
});
