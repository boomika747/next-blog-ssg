import { GetStaticPaths, GetStaticProps } from "next";
import Link from "next/link";
type Post = {
  slug: string;
  title: string;
  content: string;
  coverImage: string;
};

type Props = {
  post: Post;
  posts: Post[];
};

export default function PostPage({ post, posts }: Props) {
  const currentIndex = posts.findIndex((p) => p.slug === post.slug);

  const prevPost = posts[currentIndex - 1];
  const nextPost = posts[currentIndex + 1];

  return (
    <div className="postContainer">
      <h1 className="postTitle">{post.title}</h1>

      <img
        src={post.coverImage}
        alt={post.title}
        className="postImage"
      />

      <p className="postContent">{post.content}</p>

      <div className="postNav">
        {prevPost && (
          <Link href={`/blog/${prevPost.slug}`} className="navButton">
            ← Previous
          </Link>
        )}

        {nextPost && (
          <Link href={`/blog/${nextPost.slug}`} className="navButton">
            Next →
          </Link>
        )}
      </div>
    </div>
  );
}

const postsData: Post[] = [
  {
    slug: "post-1",
    title: "Understanding Static Generation",
    content:
      "Static Generation allows you to create pages at build time for better performance.",
    coverImage:
      "https://images.unsplash.com/photo-1492724441997-5dc865305da7",
  },
  {
    slug: "post-2",
    title: "Optimizing Images in Next.js",
    content:
      "Next.js Image component automatically optimizes images.",
    coverImage:
      "https://images.unsplash.com/photo-1518779578993-ec3579fee39f",
  },
];

export const getStaticPaths: GetStaticPaths = async () => {
  return {
    paths: postsData.map((post) => ({
      params: { slug: post.slug },
    })),
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps<Props> = async ({ params }) => {
  const post = postsData.find((p) => p.slug === params?.slug);

  if (!post) {
    return { notFound: true };
  }

  return {
    props: {
      post,
      posts: postsData,
    },
  };
};