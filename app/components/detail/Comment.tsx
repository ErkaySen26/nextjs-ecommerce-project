"use client";
import { RxAvatar } from "react-icons/rx";
import Avatar from "../general/Avatar";
import { Rating } from "@mui/material";

interface CommentProps {
  prd: {
    id: string;
    comment: string;
    rating: number;
    createdDate: string;
    user: {
      name: string;
      image: string | null;
    };
  };
}

const Comment = ({ prd }: CommentProps) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("tr-TR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-200">
      <div className="flex items-start gap-4">
        {prd?.user?.image ? (
          <Avatar image={prd.user.image} />
        ) : (
          <RxAvatar size="45" className="text-gray-400" />
        )}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <div>
              <div className="font-medium text-gray-900">
                {prd?.user?.name || "Anonim Kullanıcı"}
              </div>
              <div className="text-sm text-gray-500">
                {formatDate(prd.createdDate)}
              </div>
            </div>
            <Rating
              name="read-only"
              value={prd?.rating}
              readOnly
              size="small"
            />
          </div>
          <div className="text-gray-700 leading-relaxed">{prd.comment}</div>
        </div>
      </div>
    </div>
  );
};

export default Comment;
