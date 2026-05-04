const fs = require("fs");


// isi teks
const content = "Hello saya Riyan 🚀";

// buat file message.txt
fs.writeFile("message.txt", content, (err) => {
  if (err) {
    console.log("Terjadi error:", err);
  } else {
    console.log("File berhasil dibuat!");
  }
});