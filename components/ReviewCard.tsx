import { Star } from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "./ui/avatar";

type ReviewCardProps = {
  name: string;
  review: string;
  rating: number; // 1–5
};

export default function ReviewCard({ name, review, rating }: ReviewCardProps) {
  return (
    <div className="w-full h-full rounded-2xl border p-6 shadow-sm bg-white">
      {/* Stars */}
      <div className="flex mb-3">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-5 h-5 ${
              i < rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
            }`}
          />
        ))}
      </div>

      {/* Review text */}
      <p className="text-gray-700 text-sm mb-4">{review}</p>

      {/* Reviewer */}
      <div className="flex items-center gap-2">
        <Avatar>
          <AvatarImage src="https://github.com/shadcn.png" />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
        <p className="font-semibold text-gray-900">{name}</p>
      </div>
    </div>
  );
}
