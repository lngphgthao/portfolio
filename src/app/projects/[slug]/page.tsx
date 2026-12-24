import type { Metadata } from "next";
import { Page } from "@/components/Page";
import { projectViews } from "@/components/pages/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(projectViews).map((slug) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { title, description } = projectViews[(await params).slug];
  return { title, description };
}

export default async function ProjectPage({ params }: Props) {
  const { View } = projectViews[(await params).slug];
  return (
    <Page>
      <View />
    </Page>
  );
}
