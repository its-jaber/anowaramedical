import { icons, type LucideProps, CircleDot } from "lucide-react";

export default function Icon({ name, ...props }: { name: string } & LucideProps) {
  const LucideIcon = (icons as Record<string, React.ComponentType<LucideProps>>)[name] ?? CircleDot;
  return <LucideIcon {...props} />;
}
