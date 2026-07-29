import app from "./app.js";
import dotenv from "dotenv";

dotenv.config();

const PORT = process.env.PORT || 3030;

app.get("/", (req, res) => {
  res.send("Welcome to the Bank Transaction System API");
});


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});