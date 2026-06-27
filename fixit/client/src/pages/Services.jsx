import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, Frown } from 'lucide-react';
import { providersApi } from '../api/index.js';
import { CATEGORY_META } from '../utils/categories.js';
import ServiceCard from '../components/ServiceCard.jsx';
import Loader from '../components/Loader.jsx';

const CATEGORIES = Object.keys(CATEGORY_META);
const PRICE_OPTIONS = [
  { label: 'Any price', value: '' },
  { label: 'Under ₹250', value: '250' },
  { label: 'Under ₹500', value: '500' },
  { label: 'Under ₹1000', value: '1000' },
];
const RATING_OPTIONS = [
  { label: 'Any rating', value: '' },
  { label: '4.5★ & up', value: '4.5' },
  { label: '4.7★ & up', value: '4.7' },
];
const SORTS = [
  { label: 'Top rated', value: 'rating' },
  { label: 'Most reviewed', value: 'reviews' },
  { label: 'Price: low to high', value: 'price_low' },
  { label: 'Price: high to low', value: 'price_high' },
];

export default function Services() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [providers, setProviders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const category = searchParams.get('category') || '';
  const q = searchParams.get('q') || '';
  const maxPrice = searchParams.get('maxPrice') || '';
  const minRating = searchParams.get('minRating') || '';
  const sort = searchParams.get('sort') || 'rating';

  const [qInput, setQInput] = useState(q);
  useEffect(() => { setQInput(q); }, [q]);

  const setParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    setSearchParams(next);
  };

  const params = useMemo(
    () => ({ category, q, maxPrice, minRating, sort }),
    [category, q, maxPrice, minRating, sort]
  );

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    (async () => {
      try {
        const { providers: list } = await providersApi.list(params);
        if (active) setProviders(list);
      } catch (err) {
        if (active) setError(err.message || 'Could not load providers.');
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => { active = false; };
  }, [params]);

  return (
    <div className="container section--tight" style={{ paddingTop: 32, paddingBottom: 64 }}>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ marginBottom: 6 }}>Browse services</h1>
        <p className="muted">
          {category ? `${category} professionals` : 'Verified professionals'} ready to help around your home.
        </p>
      </div>

      <div className="layout-sidebar">
        <aside className="filters">
          <div className="card card-pad">
            <div className="row" style={{ marginBottom: 18, gap: 8 }}>
              <SlidersHorizontal size={18} color="var(--teal-600)" />
              <strong>Filters</strong>
            </div>

            <form className="filter-group" onSubmit={(e) => { e.preventDefault(); setParam('q', qInput); }}>
              <h4>Search</h4>
              <div className="row" style={{ gap: 6 }}>
                <input
                  className="input"
                  placeholder="Name or keyword"
                  value={qInput}
                  onChange={(e) => setQInput(e.target.value)}
                />
                <button className="btn btn-primary btn-sm" type="submit" aria-label="Search"><Search size={16} /></button>
              </div>
            </form>

            <div className="filter-group">
              <h4>Category</h4>
              <div className="chip-row">
                <button className={`chip ${!category ? 'active' : ''}`} onClick={() => setParam('category', '')}>All</button>
                {CATEGORIES.map((c) => (
                  <button
                    key={c}
                    className={`chip ${category === c ? 'active' : ''}`}
                    onClick={() => setParam('category', category === c ? '' : c)}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div className="filter-group">
              <h4>Max price</h4>
              <div className="chip-row">
                {PRICE_OPTIONS.map((o) => (
                  <button
                    key={o.value}
                    className={`chip ${maxPrice === o.value ? 'active' : ''}`}
                    onClick={() => setParam('maxPrice', o.value)}
                  >
                    {o.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="filter-group">
              <h4>Rating</h4>
              <div className="chip-row">
                {RATING_OPTIONS.map((o) => (
                  <button
                    key={o.value}
                    className={`chip ${minRating === o.value ? 'active' : ''}`}
                    onClick={() => setParam('minRating', o.value)}
                  >
                    {o.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </aside>

        <section>
          <div className="spread" style={{ marginBottom: 18 }}>
            <span className="muted" style={{ fontSize: '0.9rem' }}>
              {loading ? 'Loading…' : `${providers.length} professional${providers.length === 1 ? '' : 's'} found`}
            </span>
            <select className="select" style={{ width: 'auto' }} value={sort} onChange={(e) => setParam('sort', e.target.value)}>
              {SORTS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
            </select>
          </div>

          {loading ? (
            <Loader />
          ) : error ? (
            <div className="alert alert--error">{error}</div>
          ) : providers.length === 0 ? (
            <div className="empty">
              <div className="empty-icon"><Frown size={26} /></div>
              <h3>No matches found</h3>
              <p>Try clearing some filters or searching a different category.</p>
            </div>
          ) : (
            <div className="grid grid-2">
              {providers.map((p) => <ServiceCard key={p.id} provider={p} />)}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
