"use client";

import { useState } from "react";
import { Rating } from "@mui/material";
import Button from "../general/Button";
import { toast } from "react-hot-toast";

interface AddReviewProps {
  productId: string;
  onReviewAdded: () => void;
}

const AddReview = ({ productId, onReviewAdded }: AddReviewProps) => {
  // Geçici olarak session kontrolünü devre dışı bırakıyoruz
  const session = null; // useSession() yerine
  const [rating, setRating] = useState<number>(0);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!session) {
      toast.error("Yorum yapmak için giriş yapmalısınız");
      return;
    }

    if (rating === 0) {
      toast.error("Lütfen bir puan verin");
      return;
    }

    if (!comment.trim()) {
      toast.error("Lütfen yorum yazın");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`/api/reviews/${productId}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          rating,
          comment: comment.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Yorum eklenirken hata oluştu");
      }

      toast.success("Yorumunuz başarıyla eklendi!");
      setRating(0);
      setComment("");
      onReviewAdded();
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  if (!session) {
    return (
      <div className="bg-gray-50 p-6 rounded-lg text-center">
        <p className="text-gray-600">Yorum yapmak için giriş yapmalısınız.</p>
      </div>
    );
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
      <h3 className="text-lg font-semibold mb-4">Ürün Yorumu Ekle</h3>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Puanınız
          </label>
          <Rating
            name="rating"
            value={rating}
            onChange={(event, newValue) => {
              setRating(newValue || 0);
            }}
            size="large"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Yorumunuz
          </label>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none"
            rows={4}
            placeholder="Ürün hakkındaki düşüncelerinizi paylaşın..."
            maxLength={500}
          />
          <p className="text-sm text-gray-500 mt-1">
            {comment.length}/500 karakter
          </p>
        </div>

        <Button
          text={loading ? "Gönderiliyor..." : "Yorum Gönder"}
          onClick={() => {}}
          disabled={loading}
          small={false}
        />
      </form>
    </div>
  );
};

export default AddReview;
