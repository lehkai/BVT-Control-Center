import { HelperShell } from "@/components/layout/helper-shell";

export default function HelperLayout({ children }: { children: React.ReactNode }) {
  return <HelperShell>{children}</HelperShell>;
}
