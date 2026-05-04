import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductList from './components/ProductList';

export default function App() {
  return (
    <div className="min-h-screen bg-white selection:bg-brand-red selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <ProductList />
      </main>
    </div>
  );
}
