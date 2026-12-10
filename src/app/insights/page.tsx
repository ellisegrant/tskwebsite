import type { Metadata } from "next";
import { Container, PageHeader, ContactBand } from "@/components/ui";
import PostList from "@/components/PostList";
import { getPosts } from "@/data/posts";
import { PHOTOS } from "@/data/photos";

export const metadata: Metadata = {
  title: "Insights",
  description: "Practical guides on marine supply, shipping and cargo inspection from TSK Services Limited.",
};

export default function InsightsPage() {
  return (
    <>
      <PageHeader
        title="Insights"
        intro="Practical guides on supply, shipping and inspection."
        crumbs={[{ label: "Insights" }]}
        image={PHOTOS.takoradiHarbourAerial.src}
        imageAlt={PHOTOS.takoradiHarbourAerial.alt}
        credit={PHOTOS.takoradiHarbourAerial.credit}
      />
      <section className="py-20 lg:py-24">
        <Container>
          <PostList posts={getPosts("insights")} base="/insights" empty="No insights yet." />
        </Container>
      </section>
      <ContactBand />
    </>
  );
}
