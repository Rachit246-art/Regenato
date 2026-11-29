import { Link, NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  CATEGORY_CONFIG,
  SUBCATEGORY_META,
  getProductsBySubcategory,
} from '../../data/products';
import { getAsset } from '../../utils/assets';
import './Products.css';

export default function CategoryPage({ mode, categoryKey, subcategoryKey }) {
  const isHub = mode === 'hub';
  const hubKey = isHub ? categoryKey : SUBCATEGORY_META[subcategoryKey]?.parent;
  const hubConfig = CATEGORY_CONFIG[hubKey];
  const subMeta = SUBCATEGORY_META[subcategoryKey];

  const pageTitle = isHub ? hubConfig.title : subMeta.title;
  const sidebarItems = hubConfig ? hubConfig.sidebar : [];
  const bannerMap = {
    'crimping-press': 'images/banners/Crimping-press.webp',
    'cross-section': 'images/banners/Cross-Section.webp',
    'pull-testers': 'images/banners/Pull-Tester.webp',
    applicators: 'images/banners/Applicators.webp',
  };
  const bannerImg = bannerMap[hubKey] || 'images/banners/Applicators.webp';

  const cards = isHub
    ? hubConfig.items.map((item) => ({
        key: item.path,
        title: item.title,
        subtitle: item.subtitle,
        image: item.image,
        path: item.path,
      }))
    : getProductsBySubcategory(subcategoryKey).map((p) => ({
        key: p.slug,
        title: p.name,
        subtitle: subMeta.title,
        image: p.image,
        path: `/${p.slug}/`,
      }));

  const breadcrumbs = isHub
    ? hubConfig.breadcrumbs
    : [
        { label: 'Home', path: '/' },
        { label: 'Products', path: '/products/' },
        ...(hubKey !== subcategoryKey
          ? [{ label: subMeta.parentLabel, path: `/${hubKey}/` }]
          : []),
        { label: subMeta.title },
      ];

  return (
    <div className="category-page">
      <div
        className="page-banner"
        style={{ backgroundImage: `url(${getAsset(bannerImg)})` }}
      >
        <div className="container page-banner__inner">
          <h1 className="page-banner__title">{pageTitle}</h1>
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            {breadcrumbs.map((b, i) => (
              <span key={b.label} className="breadcrumbs__item">
                {i > 0 && <span className="breadcrumbs__sep"> / </span>}
                {b.path ? <Link to={b.path}>{b.label}</Link> : <span>{b.label}</span>}
              </span>
            ))}
          </nav>
        </div>
      </div>

      <section className="category-content">
        <div className={`container category-layout ${sidebarItems.length ? 'category-layout--with-sidebar' : ''}`}>
          <div className="category-grid">
            {cards.map((card, idx) => (
              <motion.article
                key={card.key}
                className="product-grid-card"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.05, 0.3) }}
              >
                <Link to={card.path} className="product-grid-card__img-wrap">
                  <img src={getAsset(card.image)} alt={card.title} />
                </Link>
                <div className="product-grid-card__body">
                  <h3>
                    <Link to={card.path}>{card.title}</Link>
                  </h3>
                  <span className="product-grid-card__sub">{card.subtitle}</span>
                </div>
              </motion.article>
            ))}
          </div>

          {sidebarItems.length > 0 && (
            <aside className="category-sidebar" aria-label="Product Categories">
              <h4 className="category-sidebar__title">Categories</h4>
              <ul className="category-sidebar__list">
                {sidebarItems.map((item) => (
                  <li key={item.path}>
                    <NavLink
                      to={item.path}
                      end
                      className={({ isActive }) =>
                        `category-sidebar__link ${isActive ? 'category-sidebar__link--active' : ''}`
                      }
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </aside>
          )}
        </div>
      </section>
    </div>
  );
}

