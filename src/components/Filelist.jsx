import React, { useEffect, useState } from "react";
import axios from "axios";
import FileItem from "./Fileitem.jsx";
import { useNavigate, useParams, useLocation } from "react-router-dom"; // Gunakan useParams untuk mengakses params

const FileList = () => {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  const folderPath = new URLSearchParams(location.search).get("folderPath");

  console.log("folderPath", folderPath);

  useEffect(() => {
    const getFiles = async () => {
      try {
        let url = "https://mirorim.ddns.net:6789/cmisbe/files"; // URL default
        if (folderPath) {
          // Jika ada folderPath, sesuaikan endpoint
          url = `https://mirorim.ddns.net:6789/cmisbe/files?folderPath=${folderPath}`;
        }
        const response = await axios.get(url);
        console.log("filesData", response.data);
        setFiles(response.data); // Menyimpan data file dalam state
      } catch (error) {
        console.error("Error fetching files:", error);
      } finally {
        setLoading(false);
      }
    };
    getFiles();
  }, [folderPath]); // Menjalankan ulang useEffect jika folderPath berubah

  return (
    <div className="p-4">
      <h1 className="text-2xl font-semibold mb-4">File List From CMIS</h1>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {files.map((file, index) => (
            <FileItem key={index} file={file} parentPath={folderPath} />
          ))}
        </div>
      )}
    </div>
  );
};

export default FileList;
