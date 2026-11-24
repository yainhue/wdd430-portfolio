export default function Loading() {
  return (
    <main className="container mx-auto px-4 py-12">
      <section className="text-center py-12">
        <div className="h-10 w-64 mx-auto rounded bg-gray-300 animate-pulse mb-4" />
        <div className="h-5 w-96 max-w-full mx-auto rounded bg-gray-300 animate-pulse" />
      </section>

      <div className="flex flex-wrap gap-4 justify-center">
        <div className="w-80 h-64 rounded-lg bg-gray-300 animate-pulse" />
        <div className="w-80 h-64 rounded-lg bg-gray-300 animate-pulse" />
        <div className="w-80 h-64 rounded-lg bg-gray-300 animate-pulse" />

        <div className="w-75 h-112.5 rounded-lg bg-gray-300 animate-pulse" />
      </div>
    </main>
  );
}