import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f5efe6",
        color: "#041846",
        fontFamily: "var(--font-inter), system-ui, sans-serif",
      }}
    >
      {children}
    </div>
  );
}
