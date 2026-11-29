import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FileDown, ZoomIn, X } from 'lucide-react';
import {
  CATEGORY_CONFIG,
  SUBCATEGORY_META,
  getProductBySlug,
  getRelatedProducts,
} from '../../data/products';
import EnquiryModal from '../../components/EnquiryModal/EnquiryModal';
import { getAsset } from '../../utils/assets';
import '../Products/Products.css';

export default function ProductDetailPage({ slug }) {
  const product = getProductBySlug(slug);
  const [activeTab, setActiveTab] = useState('description');
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    setActiveTab('description');
    setLightboxOpen(false);
  }, [slug]);

  if (!product) {
    return (
      <div className="container" style={{ padding: '80px 20px', textAlign: 'center' }}>
        <h2>Product Not Found</h2>
        <Link to="/products/" className="btn-pill-red">
          Back to Products
        </Link>
      </div>
    );
  }

  const subMeta = SUBCATEGORY_META[product.subcategory];
  const hubConfig = CATEGORY_CONFIG[product.category];
  const related = getRelatedProducts(product, 4);
  const bannerMap = {
    'crimping-press': 'images/banners/Crimping-press.webp',
    'cross-section': 'images/banners/Cross-Section.webp',
    'pull-testers': 'images/banners/Pull-Tester.webp',
    applicators: 'images/banners/Applicators.webp',
  };
  const bannerImg = bannerMap[product.category] || 'images/banners/Applicators.webp';

  const subPath =
    product.subcategory === 'dial-type'
      ? '/applicators/dial-type/'
      : product.subcategory === 'em-type'
      ? '/mechanical/'
      : product.subcategory === 'silver-series'
      ? '/pneumatic/'
      : `/${product.subcategory}/`;

  return (
    <div className="product-detail-page">
      <div
        className="page-banner"
        style={{ backgroundImage: `url(${getAsset(bannerImg)})` }}
      >
        <div className="container page-banner__inner">
          <h1 className="page-banner__title">{product.name}</h1>
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="breadcrumbs__sep">/</span>
            <Link to="/products/">Products</Link>
            <span className="breadcrumbs__sep">/</span>
            {hubConfig && (
              <>
                <Link to={`/${product.category}/`}>{hubConfig.title}</Link>
                <span className="breadcrumbs__sep">/</span>
              </>
            )}
            {subMeta && product.subcategory !== product.category && (
              <>
                <Link to={subPath}>{subMeta.title}</Link>
                <span className="breadcrumbs__sep">/</span>
              </>
            )}
            <span>{product.name}</span>
          </nav>
        </div>
      </div>

      <section className="product-detail-main">
        <div
          className={`container category-layout ${
            hubConfig?.sidebar?.length ? 'category-layout--with-sidebar' : ''
          }`}
        >
          <div className="product-detail-body">
            {/* Top 2-column showcase */}
            <div className="product-hero-grid">
              <div className="product-hero-image">
                <button
                  type="button"
                  className="product-hero-image__btn"
                  aria-label={`Zoom ${product.name} image`}
                  onClick={() => setLightboxOpen(true)}
                >
                  <img src={getAsset(product.image)} alt={product.name} />
                  <span className="product-hero-image__zoom">
                    <ZoomIn size={18} />
                  </span>
                </button>
              </div>

              <div className="product-hero-info">
                <h3 className="product-hero-info__title">{product.subtitle}</h3>
                {product.summary.map((para, i) => (
                  <p key={i} className="product-hero-info__para">
                    {para}
                  </p>
                ))}
                <button
                  type="button"
                  className="btn-pill-red"
                  onClick={() => setEnquiryOpen(true)}
                >
                  Enquire Now
                </button>
              </div>
            </div>

            {/* Tabs: Description | Technical Data | Downloads */}
            <div className="product-tabs">
              <div className="product-tabs__nav" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'description'}
                  className={`product-tabs__btn ${
                    activeTab === 'description' ? 'product-tabs__btn--active' : ''
                  }`}
                  onClick={() => setActiveTab('description')}
                >
                  Description
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'specs'}
                  className={`product-tabs__btn ${
                    activeTab === 'specs' ? 'product-tabs__btn--active' : ''
                  }`}
                  onClick={() => setActiveTab('specs')}
                >
                  Technical Data
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'downloads'}
                  className={`product-tabs__btn ${
                    activeTab === 'downloads' ? 'product-tabs__btn--active' : ''
                  }`}
                  onClick={() => setActiveTab('downloads')}
                >
                  Downloads
                </button>
              </div>

              <div className="product-tabs__panel" role="tabpanel">
                {activeTab === 'description' && (
                  <div className="product-tab-desc">
                    <h4>Description</h4>
                    {product.description.map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                    {product.features && product.features.length > 0 && (
                      <ul className="product-tab-features">
                        {product.features.map((feat, i) => (
                          <li key={i}>{feat}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}

                {activeTab === 'specs' && (
                  <div className="product-tab-specs">
                    <h4>Technical Data</h4>
                    <div className="specs-table-wrap">
                      <table className="specs-table">
                        <tbody>
                          {product.specs.map((row, idx) => (
                            <tr key={idx}>
                              <th>{row[0]}</th>
                              <td>{row[1]}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {activeTab === 'downloads' && (
                  <div className="product-tab-downloads">
                    <h4>Downloads</h4>
                    <div className="downloads-list">
                      <a
                        href="/catalogues/Catalogue_Exhibition2026.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="download-card"
                      >
                        <FileDown size={22} />
                        <div>
                          <strong>Regenato Exhibition Catalogue 2026</strong>
                          <span>PDF Product Catalogue</span>
                        </div>
                      </a>
                      <a
                        href="/catalogues/Catalogue_FINAL-2020-compressed.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="download-card"
                      >
                        <FileDown size={22} />
                        <div>
                          <strong>Complete Regenato Product Catalogue</strong>
                          <span>PDF Technical Specifications</span>
                        </div>
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Related Products */}
            {related.length > 0 && (
              <div className="related-products">
                <h3>Related Products</h3>
                <div className="related-products__grid">
                  {related.map((rel) => (
                    <Link
                      key={rel.slug}
                      to={`/${rel.slug}/`}
                      className="product-grid-card"
                    >
                      <div className="product-grid-card__img-wrap">
                        <img src={getAsset(rel.image)} alt={rel.name} />
                      </div>
                      <div className="product-grid-card__body">
                        <h3>{rel.name}</h3>
                        <span className="product-grid-card__sub">{rel.subtitle}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {hubConfig?.sidebar?.length > 0 && (
            <aside className="category-sidebar" aria-label="Product Categories">
              <h4 className="category-sidebar__title">Categories</h4>
              <ul className="category-sidebar__list">
                {hubConfig.sidebar.map((item) => (
                  <li key={item.path}>
                    <Link to={item.path} className="category-sidebar__link">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
          )}
        </div>
      </section>

      <EnquiryModal
        isOpen={enquiryOpen}
        onClose={() => setEnquiryOpen(false)}
        productName={product.subtitle || product.name}
      />

      {lightboxOpen && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={product.name}
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            className="lightbox-close"
            aria-label="Close image preview"
            onClick={() => setLightboxOpen(false)}
          >
            <X size={24} />
          </button>
          <img
            src={getAsset(product.image)}
            alt={product.name}
            className="lightbox-img"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
