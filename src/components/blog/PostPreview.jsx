import Link from "next/link";
import Image from "next/image";

export default function PostPreview({ post }) {
  return (
    <div className="border rounded-lg overflow-hidden">
      <Image src={post.image} alt={post.title} width={300} height={200} className="w-full" />
      <div className="p-4">
        <h3 className="text-lg font-bold">{post.title}</h3>
        <p className="text-gray-600">{post.excerpt}</p>
        <Link href={`/blog/${post.slug}`} className="text-blue-500 hover:underline mt-4 inline-block">
          Read More
        </Link>
      </div>
    </div>
  );
}
