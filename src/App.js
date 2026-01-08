import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [title, setTitle] = useState("");
  const [videoFile, setVideoFile] = useState(null);
  const [videos, setVideos] = useState([]);

  const API = "https://video-qr-backend.onrender.com/api/videos";

  const fetchVideos = async () => {
    const res = await fetch(API);
    const data = await res.json();
    setVideos(data);
  };

  useEffect(() => {
    fetchVideos();
  }, []);

  const uploadVideo = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("title", title);
    formData.append("video", videoFile);

    await fetch(`${API}/upload`, {
      method: "POST",
      body: formData,
    });

    setTitle("");
    setVideoFile(null);
    fetchVideos();
  };

  // 🔥 Generate QR for a video
  const generateQR = async (id) => {
    await fetch(`${API}/qr/${id}`);
    fetchVideos(); // refresh list to show QR
  };

  return (
    <div className="container">
      <h1>🎥 Video QR System</h1>

      {/* Upload Form */}
      <form onSubmit={uploadVideo} className="upload-form">
        <input
          type="text"
          placeholder="Video Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <input
          type="file"
          accept="video/*"
          onChange={(e) => setVideoFile(e.target.files[0])}
          required
        />

        <button type="submit">Upload Video</button>
      </form>

      {/* Video Cards */}
      <div className="video-list">
        {videos.map((video) => (
          <div className="card" key={video._id}>
            <h3>{video.title}</h3>

            <video controls width="250">
              <source
                src={`http://localhost:5000/${video.filepath}`}
                type={video.mimetype}
              />
            </video>

            {/* Generate QR Button */}
            <button
              className="qr-btn"
              onClick={() => generateQR(video._id)}
            >
              Generate QR
            </button>

            {/* Show QR if exists */}
            {video.qrPath && (
              <>
                <p>QR Code</p>
                <img
                  src={`http://localhost:5000/${video.qrPath}`}
                  alt="QR Code"
                  width="150"
                />
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
