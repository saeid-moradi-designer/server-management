type ServiceLayoutProps = {
  title: string;
  description: string;
  children?: React.ReactNode;
};

export default function ServiceLayout({
  title,
  description,
  children,
}: ServiceLayoutProps) {
  return (
    <main className="min-h-screen bg-amber-50 p-8">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-2 text-3xl font-bold text-gray-800">{title}</h1>

        <p className="mb-8 text-gray-600">{description}</p>

        <section className="rounded-xl border bg-white p-6 shadow-sm">
          {children}
        </section>
      </div>
    </main>
  );
}
