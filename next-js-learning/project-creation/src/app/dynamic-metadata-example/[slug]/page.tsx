import type { Metadata } from "next";
import { notFound } from "next/navigation";

const dummyData = {
  "1": { title: "One" },
  "2": { title: "Two" },
  "3": { title: "Three" },
};

type Props = {
  params: Promise<{ slug: string }>;
};

// Dynamic metadata
export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
    
  const { slug } = await params;

  const data = dummyData[slug as keyof typeof dummyData];

  return {
    title: data?.title ?? "Not Found",
    description: data?.title ?? "Page not found",
  };
}

// Page component
export default async function DynamicMetaDataExample({
  params,
}: Props) {
  const { slug } = await params;

  const data = dummyData[slug as keyof typeof dummyData];

  if (!data) {
    notFound();
  }

  return (
    <div>
      <h1>{data.title}</h1>
    </div>
  );
}