export default function PageWrapper({ children }: { children: React.ReactNode }) {
  return <div className="relative">{children}</div>;
}
