import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import PostArticle, { PostArticleSkeleton } from "@/components/PostArticle";
import { getPost, getPosts } from "@/data/posts";

type Params = PageProps<"/insights/[slug]">["params"];

export function generateStaticParams() {
  const params = getPosts("insights").map((p) => ({ slug: p.slug }));
  // The build needs at least one entry; while every post is a draft,
  // a placeholder slug is built and shows the "not found" page.
  return params.length > 0 ? params : [{ slug: "coming-soon" }];
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost("insights", slug);
  return post ? { title: post.title, description: post.excerpt } : {};
}

async function Article({ params }: { params: Params }) {
  const { slug } = await params;
  const post = getPost("insights", slug);
  if (!post) notFound();
  const more = getPosts("insights").filter((p) => p.slug !== slug).slice(0, 2);
  return <PostArticle post={post} more={more} />;
}

export default function Page(props: PageProps<"/insights/[slug]">) {
  return (
    <Suspense fallback={<PostArticleSkeleton />}>
      <Article params={props.params} />
    </Suspense>
  );
}
