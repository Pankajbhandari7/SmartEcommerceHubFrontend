import { useState } from "react";
import { uploadImage } from "../api/upload.api";

function UploadImage({ onUpload }) {
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState(null);

  const handleChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setPreview(URL.createObjectURL(file));
    setLoading(true);

    try {
      const data = await uploadImage(file);
      onUpload(data.image.url); // send URL to parent
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <input type="file" accept="image/*" onChange={handleChange} />

      {loading && <p>Uploading...</p>}

      {preview && (
        <img
          src={preview}
          alt="preview"
          width="150"
          style={{ marginTop: "10px" }}
        />
      )}
    </div>
  );
}

export default UploadImage;