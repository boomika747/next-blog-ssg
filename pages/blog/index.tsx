import Link from "next/link";
import { GetStaticProps } from "next";
type Post = {
  slug: string;
  title: string;
  excerpt: string;
  coverImage: string;
};

type Props = {
  posts: Post[];
};

export default function Blog({ posts }: Props) {
  return (
    <div className="container">
      <h1 className="pageTitle">Blog</h1>

      {posts.map((post) => (
        <div key={post.slug} className="card">
          <img src={post.coverImage} alt={post.title} />
          <h2>{post.title}</h2>
          <p>{post.excerpt}</p>
          <Link href={`/blog/${post.slug}`} className="button">
            Read More
          </Link>
        </div>
      ))}
    </div>
  );
}

export const getStaticProps: GetStaticProps<Props> = async () => {
  const posts: Post[] = [
    {
      slug: "post-1",
      title: "Understanding Static Generation",
      excerpt: "Learn how Next.js pre-renders pages at build time.",
      coverImage:
        "https://images.unsplash.com/photo-1492724441997-5dc865305da7",
    },
    {
      slug: "post-2",
      title: "Optimizing Images in Next.js",
      excerpt: "Use the Image component for better performance.",
      coverImage:
        "https://images.unsplash.com/photo-1518779578993-ec3579fee39f",
    },
  ];

  return {
    props: { posts },
  };
};