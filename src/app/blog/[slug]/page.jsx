import { posts } from "@/lib/mock-posts";
import Image from "next/image";

export default function BlogPostPage({ params }) {
  const post = posts.find((p) => p.slug === params.slug);

  if (!post) {
    return <div>Post not found</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
      <p className="text-gray-500 mb-8">{post.date}</p>
      <Image src={post.image} alt={post.title} width={800} height={400} className="w-full rounded-lg mb-8" />
      <div className="prose lg:prose-xl">
        <p>{post.excerpt}</p>
      </div>
    </div>
  );
}

