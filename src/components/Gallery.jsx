import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BsArrowRight } from 'react-icons/bs';
import { CONTACTS } from '../data';

gsap.registerPlugin(ScrollTrigger);

// Пути к фотографиям
const PHOTOS = [
  { id: 1, src: '/images/p1.webp', alt: 'Портрет клиента 1' },
  { id: 2, src: '/images/p2.webp', alt: 'Портрет клиента 2' },
  { id: 3, src: '/images/p3.webp', alt: 'Портрет клиента 3' },
  { id: 4, src: '/images/p4.webp', alt: 'Портрет клиента 4' },
  { id: 5, src: '/images/p5.webp', alt: 'Портрет клиента 5' },
  { id: 6, src: '/images/p6.webp', alt: 'Портрет клиента 6' },
];

export default function Gallery({ index = 3 }) {
  const container = useRef();

  useGSAP(() => {
    gsap.from('.gallery-left > *', {
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: container.current,
        start: 'top 80%',
      },
    });

    gsap.from('.gallery-card', {
      opacity: 0,
      duration: 0.8,
      stagger: 0.08,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.gallery-grid',
        start: 'top 85%',
      },
    });

    gsap.from('.gallery-btn', {
      opacity: 0,
      duration: 0.7,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.gallery-grid',
        start: 'bottom 90%',
      },
    });
  }, { scope: container });

  return (
    <section
      id="gallery"
      ref={container}
      className='relative pb-[143px] -mb-[110px] max-sm:-mb-[100px] w-full bg-cover bg-no-repeat bg-[url("/images/bg3.webp")] max-lg:bg-bottom rounded-t-[4rem] overflow-hidden'
    >
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-10 sm:py-24 lg:py-28">

        {/* Верхняя плашка */}
        <div className="flex items-center justify-between gap-4 p-4 sm:p-5 rounded-[2rem] border border-white/60 bg-white/40 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1)] backdrop-blur-xl">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF5C1A] shrink-0" />
            <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] sm:tracking-[0.24em] text-black/60">
              0{index} / Примеры фото
            </span>
          </div>
          <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] sm:tracking-[0.24em] text-black/60">
            наши клиенты
          </span>
        </div>

        {/* Заголовок + короткий текст */}
        <div className="gallery-left mt-8 sm:mt-10">
          <h2 className="font-display text-[clamp(2.2rem,10vw,2.9rem)] sm:text-[clamp(3.2rem,6vw,4.5rem)] font-bold uppercase leading-[0.92] tracking-[-0.03em] text-black">
            ПРИМЕРЫ<br />
            <span className="text-[#FF5C1A] whitespace-nowrap">НАШИХ ФОТО</span>
          </h2>

          <p className="mt-4 sm:mt-5 text-[14px] sm:text-[18px] font-medium leading-relaxed text-black/75">
            Мы работаем с разными возрастами и типажами — результат всегда естественный и профессиональный.
          </p>
        </div>

        {/* Большой коллаж во всю ширину */}
        <div className="gallery-grid mt-8 sm:mt-10 grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 lg:gap-5">
          {PHOTOS.map((photo) => (
            <div
              key={photo.id}
              className="gallery-card aspect-[3/4] overflow-hidden rounded-2xl sm:rounded-[1.75rem] bg-white border border-black/5 shadow-[0_15px_40px_-15px_rgba(0,0,0,0.08)] transition-transform duration-300 hover:-translate-y-1"
            >
              {photo.src ? (
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-white/80 flex items-center justify-center text-black/20 text-xs font-medium">
                  Фото {photo.id}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Кнопка снизу справа */}
        <div className="gallery-btn mt-8 sm:mt-20 flex justify-end">
          <a
            href={CONTACTS?.bookingUrl || '#'}
            target="_blank"
            rel="noreferrer"
            className="relative flex w-full sm:w-[350px] items-center justify-center rounded-full bg-[#FF5C1A] px-6 py-3.5 sm:py-4 text-[13px] sm:text-[14px] font-bold uppercase tracking-[0.18em] text-white transition hover:bg-[#E04D13] shadow-[0_15px_30px_-10px_rgba(255,92,26,0.45)]"
          >
            ЗАПИСАТЬСЯ
            <BsArrowRight className="absolute right-5 sm:right-6 top-1/2 -translate-y-1/2 text-lg sm:text-xl" />
          </a>
        </div>

      </div>
    </section>
  );
}