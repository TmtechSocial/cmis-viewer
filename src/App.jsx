import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import FileList from "./components/Filelist.jsx"; // Pastikan ekstensi .jsx
// import FolderPage from "./components/FolderPage.jsx";
// import FolderView from "./components/FolderView.jsx";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<FileList />} />
        <Route path="/fileView" element={<FileList />} />
        {/* <Route path="/folder/:folderId" element={<FolderPage />} /> */}
        {/* <Route path="/folder/:folderId" element={<FolderView />} /> */}
      </Routes>
    </Router>
  );
}

export default App;

