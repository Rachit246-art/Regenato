import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Link } from 'react-router-dom';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import FloatingActions from './components/FloatingActions/FloatingActions';
import HomePage from './pages/Home/HomePage';
import AboutPage from './pages/About/AboutPage';
import ContactPage from './pages/Contact/ContactPage';
import FaqsPage from './pages/Faqs/FaqsPage';
import EventsPage from './pages/Events/EventsPage';
import EventDetailPage from './pages/Events/EventDetailPage';
import ProductsPage from './pages/Products/ProductsPage';
import CategoryPage from './pages/Products/CategoryPage';
import ProductDetailPage from './pages/ProductDetails/ProductDetailPage';
import { ALL_PRODUCTS } from './data/products';
import eventsList from './data/events.json';

function ScrollHandler() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace('#', ''));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

function NotFoundPage() {
  return (
    <div className="container" style={{ padding: '90px 20px', textAlign: 'center' }}>
      <h2>Page Not Found</h2>
      <p style={{ marginBottom: '24px' }}>
        The page you are looking for could not be found.
      </p>
      <Link to="/" className="btn-pill-red">
        Back to Home
      </Link>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollHandler />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about-us" element={<AboutPage />} />
          <Route path="/about-us/" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/contact/" element={<ContactPage />} />
          <Route path="/faqs" element={<FaqsPage />} />
          <Route path="/faqs/" element={<FaqsPage />} />
          <Route path="/media" element={<EventsPage />} />
          <Route path="/media/" element={<EventsPage />} />

          {/* Event Gallery Pages */}
          {eventsList.map((ev) => (
            <Route
              key={ev.slug}
              path={`/${ev.slug}/*`}
              element={<EventDetailPage slug={ev.slug} />}
            />
          ))}

          {/* Products Overview */}
          <Route path="/products/*" element={<ProductsPage />} />

          {/* Main Category Hubs */}
          <Route
            path="/applicators"
            element={<CategoryPage mode="hub" categoryKey="applicators" />}
          />
          <Route
            path="/applicators/"
            element={<CategoryPage mode="hub" categoryKey="applicators" />}
          />
          <Route
            path="/crimping-press/*"
            element={<CategoryPage mode="hub" categoryKey="crimping-press" />}
          />
          <Route
            path="/pull-testers/*"
            element={<CategoryPage mode="hub" categoryKey="pull-testers" />}
          />

          {/* Subcategory Pages */}
          <Route
            path="/applicators/dial-type/*"
            element={<CategoryPage mode="sub" subcategoryKey="dial-type" />}
          />
          <Route
            path="/normal-chain-terminals/*"
            element={<CategoryPage mode="sub" subcategoryKey="dial-type" />}
          />
          <Route
            path="/normal-chain-terminals-2/*"
            element={<CategoryPage mode="sub" subcategoryKey="dial-type" />}
          />
          <Route
            path="/spiral-dial-type/*"
            element={<CategoryPage mode="sub" subcategoryKey="spiral-dial-type" />}
          />
          <Route
            path="/mechanical/*"
            element={<CategoryPage mode="sub" subcategoryKey="em-type" />}
          />
          <Route
            path="/pneumatic/*"
            element={<CategoryPage mode="sub" subcategoryKey="silver-series" />}
          />
          <Route
            path="/loose-terminals/*"
            element={<CategoryPage mode="sub" subcategoryKey="loose-terminals" />}
          />
          <Route
            path="/special-terminal/*"
            element={<CategoryPage mode="sub" subcategoryKey="special-terminal" />}
          />
          <Route
            path="/extra-large-chain-terminals/*"
            element={<CategoryPage mode="sub" subcategoryKey="extra-large-chain-terminals" />}
          />
          <Route
            path="/digital-crimping-press/*"
            element={<CategoryPage mode="sub" subcategoryKey="digital-crimping-press" />}
          />
          <Route
            path="/servo-crimping-press/*"
            element={<CategoryPage mode="sub" subcategoryKey="servo-crimping-press" />}
          />
          <Route
            path="/smart-crimping-press/*"
            element={<CategoryPage mode="sub" subcategoryKey="smart-crimping-press" />}
          />
          <Route
            path="/cross-section/*"
            element={<CategoryPage mode="sub" subcategoryKey="cross-section" />}
          />
          <Route
            path="/50kg/*"
            element={<CategoryPage mode="sub" subcategoryKey="50kg" />}
          />
          <Route
            path="/100kg/*"
            element={<CategoryPage mode="sub" subcategoryKey="100kg" />}
          />
          <Route
            path="/200kg/*"
            element={<CategoryPage mode="sub" subcategoryKey="200kg" />}
          />
          <Route
            path="/500kg/*"
            element={<CategoryPage mode="sub" subcategoryKey="500kg" />}
          />
          <Route
            path="/1000kg/*"
            element={<CategoryPage mode="sub" subcategoryKey="1000kg" />}
          />

          {/* All 52 Individual Product Detail Pages */}
          {ALL_PRODUCTS.map((p) => (
            <Route
              key={p.slug}
              path={`/${p.slug}/*`}
              element={<ProductDetailPage slug={p.slug} />}
            />
          ))}

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
      <FloatingActions />
    </BrowserRouter>
  );
}

