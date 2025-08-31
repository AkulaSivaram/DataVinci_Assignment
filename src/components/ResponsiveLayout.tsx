export default function ResponsiveLayout() {
  return (
    <main className="pt-20">
      
      <section className="bg-blue-50 py-16 px-6 text-center">
        <h2 className="text-4xl md:text-6xl font-bold text-gray-800">
          Welcome to DataVinci
        </h2>
        <p className="mt-4 text-gray-600 text-lg md:text-xl max-w-2xl mx-auto">
          Building responsive, scalable, and accessible React solutions.
        </p>
        <button className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700">
          Get Started
        </button>
      </section>

      
      <section className="max-w-7xl mx-auto py-12 px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white shadow rounded-2xl p-6 text-center">
          <h3 className="text-xl font-semibold">Feature 1</h3>
          <p className="mt-2 text-gray-600">Responsive Layout with Tailwind</p>
        </div>
        <div className="bg-white shadow rounded-2xl p-6 text-center">
          <h3 className="text-xl font-semibold">Feature 2</h3>
          <p className="mt-2 text-gray-600">Reusable React Components</p>
        </div>
        <div className="bg-white shadow rounded-2xl p-6 text-center">
          <h3 className="text-xl font-semibold">Feature 3</h3>
          <p className="mt-2 text-gray-600">Scalable Design Patterns</p>
        </div>
      </section>
    </main>
  );
}
