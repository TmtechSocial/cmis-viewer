import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Typography } from "@mui/material";
import FileItem from "./Fileitem.js";

const FolderPage = () => {
  const { state } = useLocation(); // Mengambil data yang dikirimkan melalui state
  const { files } = state || {}; // Data file-folder yang diterima
  const [folderFiles, setFolderFiles] = useState(files || []);

  return (
    <div>
      <Typography variant="h4" className="mb-4">Folder Isi</Typography>
      {folderFiles.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {folderFiles.map((file) => (
            <FileItem key={file.id} file={file} />
          ))}
        </div>
      ) : (
        <Typography variant="body1">Folder kosong</Typography>
      )}
    </div>
  );
};

export default FolderPage;
