import type { Metadata } from "next";
import Link from "next/link";
import { Container, PageHeader, ContactBand } from "@/components/ui";
import PostList from "@/components/PostList";
import { getPosts } from "@/data/posts";
import { PHOTOS } from "@/data/photos";

export const metadata: Metadata = {
  title: "News & Updates",
  description: "Company news and updates from TSK Services Limited, Tema, Ghana.",
};

export default function NewsPage() {
  return (
    <>
      <PageHeader
        title="News & updates"
        intro="What's happening at TSK."
        crumbs={[{ label: "News" }]}
        image={PHOTOS.lomePort.src}
        imageAlt={PHOTOS.lomePort.alt}
        credit={PHOTOS.lomePort.credit}
      />
      <section className="py-20 lg:py-24">
        <Container>
          <PostList
            posts={getPosts("news")}
            base="/news"
            empty={
              <>
                No news yet. In the meantime, read our{" "}
                <Link href="/insights" className="text-navy font-medium underline underline-offset-4">
                  insights
                </Link>
                .
              </>
            }
          />
        </Container>
      </section>
      <ContactBand />
    </>
  );
}
