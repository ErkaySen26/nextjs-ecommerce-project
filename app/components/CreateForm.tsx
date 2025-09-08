import { useState } from "react";
import { toast } from "react-toastify";
import { uploadBytesResumable } from "firebase/storage";
import { storage } from "./firebase"; // Adjust the import based on your project structure

const ImageUploader = () => {
  const [img, setImg] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleUpload = () => {
    setIsLoading(true);

    if (!img) {
      setIsLoading(false);
      return toast.error("Please select an image");
    }

    const storageRef = ref(storage, `images/${img.name}`);
    const uploadTask = uploadBytesResumable(storageRef, img);

    uploadTask.on(
      "state_changed",
      (snapshot) => {
        // Handle progress
      },
      (error) => {
        setIsLoading(false);
        toast.error("Error uploading image");
      },
      () => {
        setIsLoading(false);
        toast.success("Image uploaded successfully");
      }
    );
  };

  return (
    <div>
      {/* Your file input and other components */}
      <button onClick={handleUpload} disabled={isLoading}>
        {isLoading ? "Uploading..." : "Upload Image"}
      </button>
    </div>
  );
};

export default ImageUploader;
