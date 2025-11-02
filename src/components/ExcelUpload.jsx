import { useState } from 'react';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function ExcelUpload() {
  const [file, setFile] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) {
      toast.warning("Please select a file first!");
      return;
    }

    const formData = new FormData();
    formData.append("excelFile", file);

    try {
      const response = await axios.post("http://localhost:3001/api/upload", formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      toast.success(response.data.message || "Upload successful");
      setFile(null);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to upload file.");
      console.error("Upload Error:", error);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 px-4">
      <ToastContainer position="top-center" autoClose={2000} theme="colored" />

      <div className="bg-white p-6 rounded-xl shadow-xl w-full max-w-md space-y-4">
        <h2 className="text-2xl font-bold text-center text-blue-600">Upload Excel File</h2>

        <input
          type="file"
          accept=".xlsx, .xls"
          onChange={handleFileChange}
          className="w-full border rounded-lg p-2"
        />

        {file && (
          <p className="text-sm text-gray-600">Selected file: {file.name}</p>
        )}

        <button
          onClick={handleUpload}
          className="w-full bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-700 transition"
        >
          Upload
        </button>
      </div>
    </div>
  );
}
