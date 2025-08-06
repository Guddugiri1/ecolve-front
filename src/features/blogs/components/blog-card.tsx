import Image, { StaticImageData } from "next/image";
import Link from "next/link";

interface BlogCardProps {
  date: string;
  title: string;
  excerpt: string;
  image: StaticImageData;
}

// Reusable BlogCard Component
const BlogCard: React.FC<BlogCardProps> = ({ date, title, excerpt, image }) => {
  return (
    <Link href={`/blogs/${title}`} className="group">
      <div className="bg-white shadow-md rounded-lg overflow-hidden max-w-sm">
        <Image
          src={image}
          alt={title}
          className="w-full h-48 object-cover"
        />
        <div className="p-4">
          <p className="text-sm text-primary mb-2">{date}</p>
          <h3 className="text-lg font-semibold text-teal-800 mb-2">{title}</h3>
          <p className="text-gray-600 text-sm mb-4">{excerpt}</p>
          <button className="bg-accent cursor-pointer text-white px-4 py-2 rounded-md hover:bg-primary">
            READ MORE
          </button>
        </div>
      </div>
    </Link>
  );
};

export default BlogCard;