import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import PostArticle, { PostArticleSkeleton } from "@/components/PostArticle";
import { getPost, getPosts } from "@/data/posts";

type Params = PageProps<"/news/[slug]">["params"];

export function generateStaticParams() {
  const params = getPosts("news").map((p) => ({ slug: p.slug }));
  // The build needs at least one entry; while every post is a draft,
  // a placeholder slug is built and shows the "not found" page.
  return params.length > 0 ? params : [{ slug: "coming-soon" }];
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost("news", slug);
  return post ? { title: post.title, description: post.excerpt } : {};
}

async function Article({ params }: { params: Params }) {
  const { slug } = await params;
  const post = getPost("news", slug);
  if (!post) notFound();
  const more = getPosts("news").filter((p) => p.slug !== slug).slice(0, 2);
  return <PostArticle post={post} more={more} />;
}

export default function Page(props: PageProps<"/news/[slug]">) {
  return (
    <Suspense fallback={<PostArticleSkeleton />}>
      <Article params={props.params} />
    </Suspense>
  );
}
