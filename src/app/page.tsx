import { PAGE } from "@/app/components/ui/home";

export default function Home() {
  return <div dangerouslySetInnerHTML={{ __html: PAGE }} />;
}
