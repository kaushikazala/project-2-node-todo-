const mongoose = require("mongoose");

const taskSchema = mongoose.Schema({
  task: {
    type: String,
    require: true,
  },
});
const task = mongoose.model("task", taskSchema);
module.exports = { task };
