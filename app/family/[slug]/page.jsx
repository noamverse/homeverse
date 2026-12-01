import { notFound } from "next/navigation";
import { features } from "@/content/features";
import FamilyPage from "@/components/family-page";

export function generateStaticParams() {
  return features
    .filter((f) => f.published === true)
    .map((f) => ({ slug: f.slug }));
}


export function generateMetadata({ params }) {
  const feature = features.find(
    (f) => f.slug === params.slug && f.published === true
  );

  if (!feature) return { title: "Family" };

  const description =
    feature.excerpt ?? `${feature.name} — HOME Family`;

  const image = feature.heroImage || "/og-default.png";
  const pageUrl = `/family/${feature.slug}`;

  return {
    title: feature.name,
    description,
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      type: "website",
      url: pageUrl,
      siteName: "HOME",
      title: feature.name,
      description,
      images: [
        {
          url: image,
          alt: feature.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: feature.name,
      description,
      images: [image],
    },
  };
}


export default function Page({ params }) {
  const feature = features.find(
    (f) => f.slug === params.slug && f.published === true
  );
  if (!feature) notFound();

  return <FamilyPage initialOpenSlug={params.slug} />;
}
