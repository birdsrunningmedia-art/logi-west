"use client";

import Image from "next/image";

type CommentCardProps = {
  name: string;
  comment: string;
  avatar?: string;
  role?: string;
};

export default function CommentCard({
  name,
  comment,
  avatar,
  role,
}: CommentCardProps) {
  return (
    <div
      className="bg-white rounded-xl p-6 shadow-sm border
                 w-full border-brand-blue border-opacity-10 mx-auto"
    >
      {/* Top */}
      <div className="flex items-center gap-3 mb-4">
        <div className="relative w-10 h-10 rounded-full overflow-hidden bg-gray-200">
          {avatar ? (
            <Image
              src={avatar}
              alt={name}
              fill
              className="object-cover"
            />
          ) : (
            <div className="flex items-center justify-center w-full h-full text-sm font-semibold text-gray-600">
              {name.charAt(0)}
            </div>
          )}
        </div>

        <div>
          <p className="text-sm font-semibold text-gray-900">{name}</p>
          {role && (
            <p className="text-xs text-gray-500">{role}</p>
          )}
        </div>
      </div>

      {/* Comment */}
      <p className="text-sm text-gray-700 leading-relaxed">
        “{comment}”
      </p>
    </div>
  );
}