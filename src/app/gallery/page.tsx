export default function Gallery() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14">
      <h1 className="text-3xl font-bold text-green-900">Gallery</h1>
      <p className="mt-2 text-gray-600">Replace these with real approved photos.</p>
      <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="aspect-video bg-gray-100 rounded" />
        <div className="aspect-video bg-gray-100 rounded" />
        <div className="aspect-video bg-gray-100 rounded" />
        <div className="aspect-video bg-gray-100 rounded" />
      </div>
    </div>
  );
}
