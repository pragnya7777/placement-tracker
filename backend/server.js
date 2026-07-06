const express=require("express");
const app=express();
require("dotenv").config();
const PORT=5000;
const connectDB=require("./config/db.js");
app.use(express.json());



const companyRoutes=require("./routes/companyRoutes.js");
const applicationRoutes=require("./routes/applicationRoutes");
const authRoutes = require("./routes/authRoutes");
const driveRoutes=require("./routes/driveRoutes.js")

app.use("/applications",applicationRoutes);
app.use("/auth", authRoutes);
app.use("/company",companyRoutes);
app.use("/drive",driveRoutes);





async function startServer() {
    await connectDB();

    app.listen(PORT, () => {
        console.log("Server is running...");
    });
}

startServer();