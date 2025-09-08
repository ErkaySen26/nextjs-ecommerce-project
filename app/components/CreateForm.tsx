import { useState } from "react";
import { toast } from "react-toastify";
import { uploadBytesResumable, ref } from "firebase/storage";
import { storage } from "../../libs/firebase";

const ImageUploader = () => {
  const [img, setImg] = useState<File | null>(null);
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
      <input
        type="file"
        accept="image/*"
        onChange={(e) => {
          if (e.target.files && e.target.files[0]) {
            setImg(e.target.files[0]);
          } else {
            setImg(null);
          }
        }}
        disabled={isLoading}
      />
      <button onClick={handleUpload} disabled={isLoading}>
        {isLoading ? "Uploading..." : "Upload Image"}
      </button>
    </div>
  );
};

export default ImageUploader;
