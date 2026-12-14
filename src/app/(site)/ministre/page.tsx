import { SectionPage, pageMetadata } from "@/components/site/PageView";

export const revalidate = 60;
export const generateMetadata = () => pageMetadata("ministre", "index");

export default function Page() {
  return <SectionPage section="ministre" />;
}
