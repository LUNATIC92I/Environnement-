import { EditorialPage, pageMetadata } from "@/components/site/PageView";

export const revalidate = 60;

type Props = { params: Promise<{ section: string; slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { section, slug } = await params;
  return pageMetadata(section, slug);
}

export default async function Page({ params }: Props) {
  const { section, slug } = await params;
  return <EditorialPage section={section} slug={slug} />;
}
