import { GetStaticPaths, GetStaticProps } from "next";
import Link from "next/link";
import { getAllPosts, Post } from "../../../lib/posts";

type Props = {
  posts: Post[];
  currentPage: number;
  totalPages: number;
};

const POSTS_PER_PAGE = 10;

export default function PaginatedBlog({
  posts,
  currentPage,
  totalPages,
}: Props) {
  return (
    <main>
      <h1>Blog - Page {currentPage}</h1>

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

      {totalPages > 1 && (
        <div className="pagination" data-testid="pagination">
          {currentPage > 1 && (
            <Link
              href={currentPage === 2 ? "/blog" : `/blog/page/${currentPage - 1}`}
              legacyBehavior
            >
              <a data-testid="pagination-prev">Previous</a>
            </Link>
          )}

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <Link
              key={page}
              href={page === 1 ? "/blog" : `/blog/page/${page}`}
              legacyBehavior
            >
              <a
  data-testid={`pagination-page-${page}`}
  style={{ margin: "0 8px" }}
>
  {page}
</a>
            </Link>
          ))}

          {currentPage < totalPages && (
            <Link
              href={`/blog/page/${currentPage + 1}`}
              legacyBehavior
            >
              <a data-testid="pagination-next">Next</a>
            </Link>
          )}
        </div>
      )}
    </main>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  const posts = getAllPosts();
  const totalPages = Math.ceil(posts.length / POSTS_PER_PAGE);

  const paths = Array.from({ length: totalPages }, (_, i) => ({
    params: { page: (i + 1).toString() },
  })).slice(1); // exclude page 1

  return {
    paths,
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps<Props> = async ({ params }) => {
  const allPosts = getAllPosts();
  const totalPages = Math.ceil(allPosts.length / POSTS_PER_PAGE);
  const currentPage = parseInt(params!.page as string);

  const start = (currentPage - 1) * POSTS_PER_PAGE;
  const end = start + POSTS_PER_PAGE;

  return {
    props: {
      posts: allPosts.slice(start, end),
      currentPage,
      totalPages,
    },
  };
};