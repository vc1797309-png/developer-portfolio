import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { ArrowDownRight, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import type { PortfolioCopy, Language } from '@/lib/portfolio-copy';
import {
  filterPortfolioItems,
  getPortfolioCategories,
  type PortfolioCategoryId,
  type PortfolioItem,
  type PortfolioItemTypeFilter,
} from '@/lib/portfolio-catalog';

type CaseConceptCarouselProps = {
  items: PortfolioItem[];
  copy: PortfolioCopy['casePortfolio'];
  language: Language;
  onOpenDetails: (item: PortfolioItem) => void;
};

const TYPE_FILTERS: PortfolioItemTypeFilter[] = ['all', 'case', 'concept'];

function getScrollBehavior(): ScrollBehavior {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
}

function getResponsiveSrcSet(cover: string, width: number) {
  const webp = cover.replace(/\.jpe?g$/i, '.webp');
  return `${webp.replace(/\.webp$/i, '-400.webp')} 400w, ${webp.replace(/\.webp$/i, '-768.webp')} 768w, ${webp} ${width}w`;
}

export default function CaseConceptCarousel({
  items,
  copy,
  language,
  onOpenDetails,
}: CaseConceptCarouselProps) {
  const [typeFilter, setTypeFilter] = useState<PortfolioItemTypeFilter>('all');
  const [categoryFilter, setCategoryFilter] = useState<PortfolioCategoryId | 'all'>('all');
  const [cardsPerView, setCardsPerView] = useState(3);
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  const visibleItems = useMemo(
    () => filterPortfolioItems(items, { type: typeFilter, category: categoryFilter }),
    [items, typeFilter, categoryFilter],
  );
  const categories = useMemo(
    () => getPortfolioCategories(items, typeFilter),
    [items, typeFilter],
  );
  const categoryCounts = useMemo(() => {
    const counts = new Map<PortfolioCategoryId, number>();
    for (const item of items) {
      if (typeFilter === 'all' || item.type === typeFilter) {
        counts.set(item.categoryId, (counts.get(item.categoryId) ?? 0) + 1);
      }
    }
    return counts;
  }, [items, typeFilter]);
  const maxIndex = Math.max(0, visibleItems.length - cardsPerView);

  useEffect(() => {
    const updateCardsPerView = () => {
      setCardsPerView(window.innerWidth <= 680 ? 1 : window.innerWidth <= 900 ? 2 : 3);
    };
    updateCardsPerView();
    window.addEventListener('resize', updateCardsPerView);
    return () => window.removeEventListener('resize', updateCardsPerView);
  }, []);

  useEffect(() => {
    setActiveIndex(0);
    trackRef.current?.scrollTo({ left: 0, behavior: 'auto' });
  }, [typeFilter]);

  useEffect(() => {
    setActiveIndex(0);
    trackRef.current?.scrollTo({ left: 0, behavior: getScrollBehavior() });
  }, [categoryFilter]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;
    const updateIndex = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const cards = Array.from(track.querySelectorAll<HTMLElement>('[data-portfolio-slide]'));
        if (!cards.length) {
          setActiveIndex(0);
          return;
        }
        const closestIndex = cards.reduce((best, card, index) => {
          const cardLeft = card.offsetLeft - track.offsetLeft;
          const bestLeft = cards[best].offsetLeft - track.offsetLeft;
          return Math.abs(cardLeft - track.scrollLeft) < Math.abs(bestLeft - track.scrollLeft) ? index : best;
        }, 0);
        setActiveIndex(Math.min(closestIndex, Math.max(0, cards.length - cardsPerView)));
      });
    };
    updateIndex();
    track.addEventListener('scroll', updateIndex, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      track.removeEventListener('scroll', updateIndex);
    };
  }, [visibleItems, cardsPerView]);

  const scrollTo = (index: number) => {
    const track = trackRef.current;
    const cards = track?.querySelectorAll<HTMLElement>('[data-portfolio-slide]');
    const targetIndex = Math.max(0, Math.min(index, maxIndex));
    const target = cards?.[targetIndex];
    if (!track || !target) return;
    const left = target.offsetLeft - track.offsetLeft;
    track.scrollTo({ left, behavior: getScrollBehavior() });
    setActiveIndex(targetIndex);
  };

  const handleCarouselKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      scrollTo(activeIndex + (event.key === 'ArrowRight' ? 1 : -1));
    }
  };

  const countForType = (type: PortfolioItemTypeFilter) => (
    type === 'all' ? items.length : items.filter((item) => item.type === type).length
  );

  return (
    <section
      className="section case-library"
      id="business-concepts"
      aria-labelledby="case-library-heading"
      data-testid="section-case-concept-portfolio"
    >
      <div className="container">
        <div className="section-head reveal">
          <div>
            <p className="section-kicker">{copy.kicker}</p>
            <h2 id="case-library-heading">{copy.title}</h2>
          </div>
          <p className="section-intro">{copy.intro}</p>
        </div>

        <div className="case-library-filters">
          <div className="case-type-filters" role="group" aria-label={copy.filterAria} data-testid="group-portfolio-types">
            {TYPE_FILTERS.map((type) => (
              <button
                key={type}
                className={`case-filter-type${typeFilter === type ? ' is-active' : ''}`}
                type="button"
                aria-pressed={typeFilter === type}
                onClick={() => {
                  setTypeFilter(type);
                  setCategoryFilter('all');
                }}
                data-testid={`filter-portfolio-type-${type}`}
              >
                <span>{copy.typeLabels[type]}</span>
                <span className="case-filter-count">{countForType(type)}</span>
              </button>
            ))}
          </div>

          <div className="case-category-scroll">
            <div className="case-category-filters" role="group" aria-label={copy.categoryFilterAria} data-testid="group-portfolio-categories">
              <button
                className={`case-filter-category${categoryFilter === 'all' ? ' is-active' : ''}`}
                type="button"
                aria-pressed={categoryFilter === 'all'}
                onClick={() => setCategoryFilter('all')}
                data-testid="filter-portfolio-category-all"
              >
                {copy.allCategories}
              </button>
              {categories.map((category) => {
                return (
                  <button
                    key={category}
                    className={`case-filter-category${categoryFilter === category ? ' is-active' : ''}`}
                    type="button"
                    aria-pressed={categoryFilter === category}
                    onClick={() => setCategoryFilter(category)}
                    data-testid={`filter-portfolio-category-${category}`}
                  >
                    {copy.categories[category]}
                    <span className="case-filter-count">{categoryCounts.get(category) ?? 0}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {visibleItems.length > 0 ? (
          <>
            <div className="case-carousel-shell">
              <button
                className="case-carousel-arrow case-carousel-arrow-previous"
                type="button"
                aria-label={copy.previous}
                disabled={activeIndex <= 0}
                onClick={() => scrollTo(activeIndex - 1)}
                data-testid="button-portfolio-previous"
              >
                <ChevronLeft size={20} aria-hidden="true" />
              </button>

              <div
                className="case-carousel-track"
                ref={trackRef}
                role="region"
                aria-roledescription={language === 'ru' ? 'карусель' : 'carousel'}
                aria-label={copy.title}
                tabIndex={0}
                onKeyDown={handleCarouselKeyDown}
                data-testid="region-portfolio-carousel"
              >
                {visibleItems.map((item, index) => (
                  <article
                    className="case-portfolio-card"
                    key={item.id}
                    role="group"
                    aria-roledescription={language === 'ru' ? 'слайд' : 'slide'}
                    aria-label={copy.slideLabel(index + 1, visibleItems.length)}
                    data-portfolio-slide
                    data-testid={`card-portfolio-${item.id}`}
                    onClick={(event) => {
                      if ((event.target as HTMLElement).closest('a, button')) return;
                      onOpenDetails(item);
                    }}
                  >
                    <picture className="case-portfolio-cover">
                      <source
                        type="image/webp"
                        srcSet={getResponsiveSrcSet(item.cover, item.coverWidth)}
                        sizes="(max-width: 680px) calc(100vw - 28px), (max-width: 900px) 50vw, 380px"
                      />
                      <img
                        src={item.cover}
                        alt={item.coverAlt}
                        width={item.coverWidth}
                        height={item.coverHeight}
                        loading={index === 0 ? 'eager' : 'lazy'}
                        decoding="async"
                        fetchPriority={index === 0 ? 'high' : 'auto'}
                      />
                    </picture>

                    <div className="case-portfolio-content">
                      <div className="case-portfolio-meta">
                        <span className={`case-type-badge is-${item.type}`}>{copy.typeLabels[item.type]}</span>
                        <span className="case-category-label">{copy.categories[item.categoryId]}</span>
                      </div>
                      <button className="case-portfolio-title" type="button" onClick={() => onOpenDetails(item)}>
                        <h3>{item.title}</h3>
                      </button>
                      <p className="case-portfolio-summary">{item.summary}</p>

                      {item.stack.length > 0 && (
                        <div className="case-portfolio-stack" aria-label={copy.stack}>
                          {item.stack.slice(0, 3).map((technology) => <span key={technology}>{technology}</span>)}
                          {item.stack.length > 3 && <span className="case-stack-more">+{item.stack.length - 3}</span>}
                        </div>
                      )}

                      <div className="case-portfolio-actions">
                        {item.link && (
                          <a
                            className="button button-secondary case-portfolio-link"
                            href={item.link}
                            target={item.link.includes('.vercel.app') ? '_self' : '_blank'}
                            rel={item.link.includes('.vercel.app') ? undefined : 'noopener noreferrer'}
                            aria-label={`${copy.openSite}: ${item.title}`}
                            data-testid={`link-portfolio-site-${item.id}`}
                          >
                            {copy.openSite} <ArrowUpRight size={14} aria-hidden="true" />
                          </a>
                        )}
                        <button
                          className="button button-primary case-portfolio-details"
                          type="button"
                          onClick={() => onOpenDetails(item)}
                          data-testid={`button-portfolio-details-${item.id}`}
                        >
                          {copy.openDetails} <ArrowUpRight size={14} aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              <button
                className="case-carousel-arrow case-carousel-arrow-next"
                type="button"
                aria-label={copy.next}
                disabled={activeIndex >= maxIndex}
                onClick={() => scrollTo(activeIndex + 1)}
                data-testid="button-portfolio-next"
              >
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            </div>

            <div className="case-carousel-footer">
              <div className="case-carousel-dots" role="group" aria-label={copy.next}>
                {Array.from({ length: maxIndex + 1 }, (_, index) => (
                  <button
                    key={index}
                    className={`case-carousel-dot${activeIndex === index ? ' is-active' : ''}`}
                    type="button"
                    aria-label={copy.slideLabel(index + 1, visibleItems.length)}
                    aria-current={activeIndex === index ? 'true' : undefined}
                    onClick={() => scrollTo(index)}
                    data-testid={`button-portfolio-dot-${index + 1}`}
                  />
                ))}
              </div>
              <p className="case-carousel-position" aria-live="polite" data-testid="text-portfolio-position">
                {copy.position(
                  visibleItems.length ? activeIndex + 1 : 0,
                  Math.min(activeIndex + cardsPerView, visibleItems.length),
                  visibleItems.length,
                )}
              </p>
            </div>
          </>
        ) : (
          <p className="case-library-empty" role="status">{copy.emptyMessage}</p>
        )}

        <div className="case-library-cta">
          <a className="button button-primary" href="#contact" data-testid="link-portfolio-cta">
            {copy.sectionCta} <ArrowDownRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
