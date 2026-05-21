import { OrgaShell } from "@/components/layout/orga-shell";

export default function OrgaLayout({ children }: { children: React.ReactNode }) {
  return <OrgaShell>{children}</OrgaShell>;
}
