import type { Post, PostConnection } from "@/types/api";

/**
 * Cliente GraphQL mínimo del blog. Lo usan el servidor de Astro (contra el
 * gateway interno) y la isla del blog (ruta relativa: nginx → gateway).
 */
export const POSTS_QUERY = /* GraphQL */ `
  query Posts($first: Int, $after: String, $tag: String) {
    posts(first: $first, after: $after, tag: $tag) {
      edges {
        cursor
        node {
          id
          slug
          title
          excerpt
          coverUrl
          tags
          publishedAt
          readingMinutes
        }
      }
      pageInfo {
        hasNextPage
        endCursor
      }
    }
  }
`;

export const POST_QUERY = /* GraphQL */ `
  query Post($slug: String!) {
    post(slug: $slug) {
      id
      slug
      title
      excerpt
      content
      coverUrl
      tags
      publishedAt
      readingMinutes
    }
  }
`;

export interface PostsVars {
  first: number;
  after: string | null;
  tag: string | null;
}

const TIMEOUT_MS = 8000;

async function gqlRequest<T>(
  endpoint: string,
  query: string,
  variables: Record<string, unknown>,
): Promise<T> {
  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ query, variables }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`GraphQL HTTP ${res.status}`);

  const body = (await res.json()) as { data?: T; errors?: { message: string }[] };
  if (!body.data) throw new Error(body.errors?.[0]?.message ?? "GraphQL sin datos");
  return body.data;
}

export async function fetchPosts(endpoint: string, vars: PostsVars): Promise<PostConnection> {
  const data = await gqlRequest<{ posts: PostConnection }>(endpoint, POSTS_QUERY, { ...vars });
  return data.posts;
}

export async function fetchPost(endpoint: string, slug: string): Promise<Post | null> {
  const data = await gqlRequest<{ post: Post | null }>(endpoint, POST_QUERY, { slug });
  return data.post;
}
