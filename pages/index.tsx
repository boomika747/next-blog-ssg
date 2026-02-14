import Head from "next/head";
import Link from "next/link";
import { GetStaticProps } from "next";
import { getAllPosts, Post } from "../lib/posts";

type Props = {
  posts: Post[];
};

export default function Home({ posts }: Props) {
  return (
    <>
      <Head>
        <title>My Blog</title>
        <meta name="description" content="High performance SEO blog built with Next.js" />
        <meta property="og:title" content="My Blog" />
        <meta property="og:description" content="High performance SEO blog built with Next.js" />
        <meta name="twitter:card" content="summary_large_image" />
      </Head>

      <main>
        <h1>Homepage</h1>

        <div data-testid="post-list">
          {posts.map((post) => (
            <div
  key={post.slug}
  className="post-card"
  data-testid={`post-card-${post.slug}`}
>
              <h2>{post.title}</h2>

              <Link href={`/blog/${post.slug}`} legacyBehavior>
                <a
  className="button"
  data-testid={`read-more-${post.slug}`}
>
  Read More
</a>
              </Link>
            </div>
          ))}
        </div>
      </main>
    </>
  );
}

export const getStaticProps: GetStaticProps<Props> = async () => {
  return {
    props: {
      posts: getAllPosts(),
    },
  };
};