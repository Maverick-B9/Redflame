import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import type { Swiper as SwiperInstance } from 'swiper';
import 'swiper/css';
import Icon from './Icon';

export interface SlideItem {
  image: string;
  href: string;
  alt: string;
}

interface SlideshowProps {
  slides: SlideItem[];
  autoplay?: boolean;
  duration?: number;
  visibleAt: 'desktop' | 'mobile';
}

export default function Slideshow({
  slides,
  autoplay = false,
  duration = 4,
  visibleAt,
}: SlideshowProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const swiperRef = useRef<SwiperInstance | null>(null);

  if (!slides.length) return null;

  return (
    <section
      className={`rf-slideshow ${visibleAt === 'desktop' ? 'home-desktop-slider' : 'home-mobile-slider'}`}
      aria-label={visibleAt === 'desktop' ? 'Featured banners' : 'Featured mobile banners'}
    >
      <Swiper
        modules={[Autoplay, Navigation, Pagination]}
        loop={slides.length > 1}
        autoplay={
          autoplay && slides.length > 1
            ? { delay: duration * 1000, disableOnInteraction: false, pauseOnMouseEnter: true }
            : false
        }
        onSwiper={(s) => {
          swiperRef.current = s;
        }}
        onSlideChange={(s) => setActiveIdx(s.realIndex)}
      >
        {slides.map((slide, idx) => (
          <SwiperSlide key={slide.image + idx}>
            <Link to={slide.href} className="rf-slideshow__link">
              <img
                src={slide.image}
                alt={slide.alt}
                loading={idx === 0 ? 'eager' : 'lazy'}
                fetchPriority={idx === 0 ? 'high' : undefined}
                className="rf-slideshow__img"
              />
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>

      {slides.length > 1 && (
        <div className="slideshow__controls">
          <button
            type="button"
            className="slideshow__btn"
            aria-label="Previous slide"
            onClick={() => swiperRef.current?.slidePrev()}
          >
            <Icon name="caret-left" size={14} />
          </button>
          <span className="slideshow__counter">
            {activeIdx + 1}/{slides.length}
          </span>
          <button
            type="button"
            className="slideshow__btn"
            aria-label="Next slide"
            onClick={() => swiperRef.current?.slideNext()}
          >
            <Icon name="caret-right" size={14} />
          </button>
        </div>
      )}
    </section>
  );
}
