import dotenv from "dotenv";
dotenv.config();

import app from "./server.js";

const PORT = process.env.PORT || 3000;

// Sunucuyu başlat
app.listen(PORT, () => {
    console.log(`http://localhost:${PORT} adresinde çalışıyor`);
});