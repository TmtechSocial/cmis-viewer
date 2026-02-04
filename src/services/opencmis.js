import express from "express";
import cors from "cors";
import pkg from "cmis";
import fetch from "node-fetch"; // Untuk mengunduh file jika perlu
const { CmisSession } = pkg; // Menggunakan CmisSession untuk koneksi dengan CMIS

// URL OpenCMIS Anda, pastikan ini sesuai dengan konfigurasi server OpenCMIS di Tomcat
const API_BASE_URL = "https://mirorim.ddns.net:6789/api/chemistry/browser/test/"; // Ganti dengan URL OpenCMIS Anda

// Konfigurasi untuk menghubungkan ke server OpenCMIS
const CMIS_SECRET_URL = "https://mirorim.ddns.net:6789/api/chemistry/browser"; // Ganti dengan URL OpenCMIS Anda
const repositoryId = "chemistry"; // Ganti dengan repositoryId yang sesuai
const username = "admin"; // Username Anda
const password = "admin"; // Password Anda

// Membuat instance CmisSession
const session = new CmisSession(CMIS_SECRET_URL);
session.setCredentials(username, password);

// Memuat repositori sekali saat aplikasi dimulai
let repositoryLoaded = false;

async function loadRepository() {
  if (!repositoryLoaded) {
    try {
      await session.loadRepositories();
      repositoryLoaded = true;
      console.log("Repositori berhasil dimuat.");
    } catch (error) {
      console.error("Error memuat repositori:", error);
      throw new Error("Gagal memuat repositori CMIS.");
    }
  }
}

const app = express();

// Mengaktifkan CORS untuk semua origin
app.use(cors());

// Menangani endpoint untuk mengambil daftar file dari folder tertentu
// Menangani endpoint untuk membuka folder dalam folder dan mendapatkan daftar file secara rekursif
app.get("/files", async (req, res) => {
  const { folderPath = "" } = req.query; // Mengambil folderPath dari query params (default ke "root")

  try {
    // Memastikan repositori sudah dimuat
    await loadRepository();

    console.log("Mengambil folder:", folderPath);
    console.log("halo")

    // Mengambil folder berdasarkan path yang diberikan
    const folderResponse = await session.getObjectByPath("/" + folderPath);
    console.log("folderResponse halo", folderResponse);

    // Mengambil children (file/folder) dari folder tersebut
    const childrenResponse = await session.getChildren(folderResponse.succinctProperties["cmis:objectId"]);

    // Menyusun daftar file/folder di dalam folder
    const folderList = childrenResponse.objects.map((child) => {
      const properties = child.object?.succinctProperties || {};
      return {
        id: properties["cmis:objectId"] || null,
        name: properties["cmis:name"] || "Unnamed Document",
        type: properties["cmis:baseTypeId"] || "Unknown",
        createdBy: properties["cmis:createdBy"] || "Unknown",
        createdDate: properties["cmis:creationDate"] || "Unknown",
      };
    });


    // Mengirimkan daftar file/folder
    res.json(folderList);
  } catch (error) {
    console.error("Error opening folder:", error);
    res.status(500).json({ message: "Error opening folder.", error: error.message });
  }
});


// Menangani endpoint untuk mengunduh file berdasarkan ID
app.get("/download/:id", async (req, res) => {
  const { id } = req.params; // Mengambil ID dari parameter URL

  try {
    // Memastikan repositori sudah dimuat
    await loadRepository();

    console.log("Mengambil file dengan ID:", id);

    // Mengambil objek berdasarkan ID menggunakan session.getObject
    const object = await session.getObject(id); // Pastikan ini sesuai dengan library yang digunakan

    if (!object) {
      return res.status(404).json({ message: "File tidak ditemukan." });
    }

    // Mendapatkan content stream untuk file
    const contentStream = await session.getContentStream(id); // Cek metode ini untuk validitas
    console.log("contentStream", contentStream.url);

    if (!contentStream) {
      return res.status(404).json({ message: "Content stream tidak ditemukan." });
    }

    // Mengirim URL file sebagai respons
    return res.json({ url: contentStream.url });

  } catch (error) {
    console.error("Error downloading file:", error);
    res.status(500).json({ message: "Error downloading file.", error: error.message });
  }
});

// Tentukan port untuk server
const PORT = process.env.PORT || 8084;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
