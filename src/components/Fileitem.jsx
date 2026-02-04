import React from "react";
import { Folder, Description, Image } from "@mui/icons-material"; // Ikon dari MUI
import { Typography } from "@mui/material";
import { useNavigate } from "react-router-dom"; // Menggunakan useNavigate
import axios from "axios";

const FileItem = ({ file, parentPath }) => {
  // console.log("file", file);
  const { type, name, id: objectId } = file; // Mengambil properti dari file
  const navigate = useNavigate(); // Hook untuk navigasi

  // Menentukan ikon berdasarkan tipe
  const renderIcon = () => {
    if (type === "cmis:folder") {
      return <Folder className="text-gray-500 text-4xl" />;
    } else if (name.match(/\.(jpg|jpeg|png|gif|bmp|webp)$/i)) {
      return <Image className="text-myPrimary text-4xl" />;
    } else {
      return <Description className="text-myPrimary text-4xl" />;
    }
  };

  // Fungsi untuk menangani klik pada file/folder
  const handleClick = async () => {
    const newPath = parentPath ? `${parentPath}/${name}` : name; // Menyusun jalur baru

    if (type === "cmis:folder") {
      try {
        // Mengambil daftar file dalam folder
        const response = await axios.get(
          `https://mirorim.ddns.net:6789/cmisbe/files?folderPath=${newPath}`
        );

        // Navigasi ke halaman yang menampilkan file dalam folder tersebut
        navigate(`/fileView?folderPath=${newPath}`, { state: { files: response.data } });
      } catch (error) {
        console.error("Error fetching folder files:", error);
      }
    } else {
	      try {
	    // Mengunduh file jika bukan folder
	    const response = await axios.get(
	      `https://mirorim.ddns.net:6789/cmisbe/download/${objectId}`
	    );

	    // Mengambil URL dari respons
	    let downloadUrl = response.data.url;

	    // Jika URL yang diterima adalah versi lokal, ganti dengan versi publik
	    downloadUrl = downloadUrl.replace(
	      "http://192.168.1.102:8080/chemistry/browser/test/root",
	      "https://mirorim.ddns.net:6789/api/chemistry/browser/test/root"
	    );

	    // Membuka file di tab baru
	    window.open(downloadUrl, "_blank");
	  } catch (error) {
	    console.error("Error downloading file:", error);
	  }}
  };

  return (
    <div
      className="flex items-center p-4 bg-gray-100 hover:bg-gray-300 rounded-md cursor-pointer"
      onClick={handleClick} // Menangani klik pada item
    >
      {/* Ikon file/folder */}
      <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center bg-gray-200 rounded-lg">
        {renderIcon()}
      </div>
      {/* Informasi nama file/folder */}
      <div className="ml-4">
        <Typography variant="body1" className="font-medium">
          {name}
        </Typography>
        <Typography variant="body2" className="text-gray-500">
          {type === "cmis:folder" ? "Folder" : "File"}
        </Typography>
      </div>
    </div>
  );
};

export default FileItem;
