import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';
import { ANNOUNCEMENTS } from '../data';

export default function AnnouncementBar() {
  if (!ANNOUNCEMENTS.length) return null;

  return (
    <div className="rf-announcement" role="region" aria-label="Announcements">
      <Swiper
        modules={[Autoplay]}
        loop={ANNOUNCEMENTS.length > 1}
        autoplay={ANNOUNCEMENTS.length > 1 ? { delay: 3000, disableOnInteraction: false } : false}
        slidesPerView={1}
        className="rf-announcement__swiper"
      >
        {ANNOUNCEMENTS.map((msg, idx) => (
          <SwiperSlide key={idx}>
            <p className="rf-announcement__text">{msg}</p>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
