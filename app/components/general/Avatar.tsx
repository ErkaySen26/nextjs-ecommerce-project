import { RxAvatar } from "react-icons/rx";
import Image from "next/image";

interface AvatarProps {
  image?: string | null;
}
const Avatar: React.FC<AvatarProps> = ({ image }) => {
  if (image)
    return (
      <Image
        src={image}
        alt="Avatar"
        width={40}
        height={40}
        className="rounded-full"
      />
    );
  return (
    <div>
      <RxAvatar size={40} />
    </div>
  );
};

export default Avatar;
