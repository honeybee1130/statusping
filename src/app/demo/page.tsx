import StatusPage from "@/components/StatusPage";
import { mockEndpoints } from "@/lib/mock-data";

export default function DemoPage() {
  return <StatusPage name="Acme Corp Status" endpoints={mockEndpoints} />;
}
