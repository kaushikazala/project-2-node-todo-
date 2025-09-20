const mongosse = require("mongoose");

const db = async () => {
  await mongosse.connect("mongodb://127.0.0.1/kaushika");
};
module.exports = { db };
