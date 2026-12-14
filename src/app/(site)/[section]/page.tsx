import { SectionPage, pageMetadata } from "@/components/site/PageView";

export const revalidate = 60;

type Props = { params: Promise<{ section: string }> };

export async function generateMetadata({ params }: Props) {
  const { section } = await params;
  return pageMetadata(section, "index");
}

export default async function Page({ params }: Props) {
  const { section } = await params;
  return <SectionPage section={section} />;
}
