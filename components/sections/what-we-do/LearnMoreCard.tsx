import Image from "next/image";

type LearnMoreCardProps = {
  image: string;
  title: string;
  description: string;
  link: string;
};

export default function LearnMoreCard({
  image,
  title,
  description,
  link,
}: LearnMoreCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden border hover:shadow-md transition">
      <div className="relative w-full h-[180px]">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover"
        />
      </div>

      <div className="p-6 space-y-3">
        <h3 className="font-semibold text-lg text-gray-900">{title}</h3>

        <p className="text-sm text-gray-600">{description}</p>

        <a
          href={link}
          className="text-sm font-medium text-blue-600 hover:underline"
        >
          Learn More →
        </a>
      </div>
    </div>
  );
}
