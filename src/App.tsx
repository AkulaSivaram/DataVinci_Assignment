import Navbar from "./components/Navbar";
import ResponsiveLayout from "./components/ResponsiveLayout";
import CheckboxTree from "./components/CheckboxTree";

function App() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <Navbar />
      <ResponsiveLayout />
      <section className="py-12 px-6">
        <h2 className="text-2xl font-bold mb-4">Nested Checkbox Component</h2>
        <CheckboxTree />
      </section>
    </div>
  );
}

export default App;
