"use client";

import { useState, useEffect } from 'react';
import WebSwiper from './components/WebSwiper';
import AppSwiper from './components/AppSwiper';
import ModelSwiper from './components/ModelsSwiper';
import PhotoSwiper from './components/PhotoEdit';
import VideoSwiper from './components/VideoSwiper';

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
          }
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll('.reveal').forEach((el) => obs.observe(el));

    return () => obs.disconnect();
  }, []);

   const [width, setWidth] = useState(0);

  useEffect(() => {
    const updateWidth = () => {
      setWidth(window.innerWidth);
    };

    updateWidth();

    window.addEventListener("resize", updateWidth);

    return () => {
      window.removeEventListener("resize", updateWidth);
    };
  }, []);

  return (
    <>
      <header>
        <div className="wrap nav">
          <div className="logo">
            <div className="mark">
              <span>BSV</span>
            </div>
            <div className='logo-type'>
              BSV Group<small>Bigdel, Seven Art, Vela</small>
            </div>
          </div>
          <nav className={`nav-links ${menuOpen ? 'mobile-open' : ''}`}>
            <a href="#home" onClick={() => setMenuOpen(false)}>خانه</a>
            <a href="#about" onClick={() => setMenuOpen(false)}>درباره ما</a>
            <a href="#intro" onClick={() => setMenuOpen(false)}>شرکت</a>
            <a href="#folio" onClick={() => setMenuOpen(false)}>نمونه‌کارها</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>تماس</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>شروع پروژه</a>
          </nav>
          { width >= 660 ? (<a href="#contact" className="btn">
            شروع پروژه
          </a>) : (null) }
          <div className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="wrap">
          <span className="eyebrow">استودیوی دیجیتال BSV</span>
          <h1 className="reveal">
            از قاب تا کد،<br />
            برندت رو <em>کامل</em> می‌سازیم
          </h1>
          <p className="lead reveal">
            تیمی یکپارچه از فیلم‌بردار، عکاس، طراح، برنامه‌نویس و متخصص رشد
            دیجیتال؛ همه‌چیزی که یک برند برای دیده‌شدن نیاز داره، زیر یک سقف.
          </p>
          <div className="hero-cta reveal">
            <a href="#folio" className="btn">
              مشاهده نمونه‌کارها
            </a>
            <a href="#contact" className="btn btn-outline">
              درخواست مشاوره رایگان
            </a>
          </div>
          <div className="stat-row reveal">
            <div>
              <div className="stat-num">۱۲۰+</div>
              <div className="stat-label">پروژه تحویل‌شده</div>
            </div>
            <div>
              <div className="stat-num">۴۰+</div>
              <div className="stat-label">برند همکار</div>
            </div>
            <div>
              <div className="stat-num">۹</div>
              <div className="stat-label">حوزه تخصصی</div>
            </div>
            <div>
              <div className="stat-num">۲۴/۷</div>
              <div className="stat-label">پشتیبانی پروژه</div>
            </div>
          </div>
        </div>
      </section>

      <div className="sprocket"></div>

      <section className="about" id="about">
        <div className="wrap about-grid">
          <div className="reveal">
            <span className="eyebrow">درباره ما</span>
            <h2>یک تیم، همه‌ی زبان‌های برندسازی</h2>
            <p>
              BSV Group از دل نیاز برندهایی متولد شد که خسته‌ی هماهنگ‌کردن چند
              فریلنسر و چند آژانس جدا برای یک پروژه بودن. ما تولید محتوای بصری،
              توسعه محصولات دیجیتال و رشد آنلاین رو در یک فرآیند واحد کنار هم
              می‌چینیم؛ بدون افت کیفیت و بدون از دست‌رفتن هویت بصری برند در مسیر.
            </p>
            <p>
              نتیجه؟ پروژه‌هایی که از روز اول یک زبان بصری و استراتژی مشترک
              دارن.
            </p>
          </div>
          <div className="pillars reveal">
            <div className="pillar">
              <div className="num mono">۰۱</div>
              <div>
                <h4>خلاقیت بصری</h4>
                <p>فیلم، عکس و طراحی با نگاه سینمایی و هویت‌محور</p>
              </div>
            </div>
            <div className="pillar">
              <div className="num mono">۰۲</div>
              <div>
                <h4>مهندسی محصول</h4>
                <p>وب، اپلیکیشن و زیرساخت‌های مقیاس‌پذیر</p>
              </div>
            </div>
            <div className="pillar">
              <div className="num mono">۰۳</div>
              <div>
                <h4>رشد داده‌محور</h4>
                <p>سئو، هوش مصنوعی و کمپین‌های مبتنی بر عدد و تحلیل</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="intro" id="intro">
        <div className="wrap">
          <div className="sec-head reveal">
            <span className="eyebrow">معرفی شرکت</span>
            <h2>BSV چطور کار می‌کند</h2>
            <p>
              فرآیندی شفاف، تیمی ثابت برای هر پروژه و تحویل مرحله‌به‌مرحله؛
              بدون سورپرایز در مسیر کار.
            </p>
          </div>
          <div className="intro-cards reveal">
            <div className="intro-card">
              <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                <circle cx="12" cy="8" r="3.4" />
                <path d="M5 21c0-4 3-6.5 7-6.5s7 2.5 7 6.5" />
              </svg>
              <h4>تیم متخصص</h4>
              <p>هر پروژه یک مدیر پروژه ثابت و متخصص‌های همون حوزه رو داره، نه فریلنسرهای پراکنده.</p>
            </div>
            <div className="intro-card">
              <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                <rect x="4" y="4" width="16" height="16" rx="1" />
                <path d="M4 10h16M10 4v16" />
              </svg>
              <h4>فرآیند شفاف</h4>
              <p>در هر مرحله می‌دونی پروژه دقیقاً کجاست؛ گزارش و بروزرسانی منظم.</p>
            </div>
            <div className="intro-card">
              <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                <path d="M12 3v6l4 2" />
                <circle cx="12" cy="12" r="9" />
              </svg>
              <h4>تحویل به‌موقع</h4>
              <p>زمان‌بندی واقعی، نه وعده؛ تقویم پروژه از روز اول مشخص می‌شه.</p>
            </div>
            <div className="intro-card">
              <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                <path d="M12 21c4-3 7-6.5 7-11a7 7 0 10-14 0c0 4.5 3 8 7 11z" />
                <circle cx="12" cy="10" r="2.3" />
              </svg>
              <h4>پشتیبانی مستمر</h4>
              <p>کار ما با تحویل پروژه تموم نمی‌شه؛ پشتیبانی و بهینه‌سازی ادامه‌دار داریم.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="folio-index" id="folio">
        <div className="wrap">
          <div className="sec-head reveal">
            <span className="eyebrow">نمونه‌کارها</span>
            <h2>۹ حوزه تخصصی، یک تیم</h2>
            <p>روی هرکدوم بزن تا نمونه‌کار و جزئیات همون بخش رو ببینی.</p>
          </div>
          <div className="chip-grid reveal">
            <a className="chip" href="#s-video"><span className="cname">ویدیو ادیت</span><span className="cnum mono">۰۱</span></a>
            <a className="chip" href="#s-photoedit"><span className="cname">عکس ادیت</span><span className="cnum mono">۰۲</span></a>
            <a className="chip" href="#s-filming"><span className="cname">فیلم‌برداری</span><span className="cnum mono">۰۳</span></a>
            <a className="chip" href="#s-photography"><span className="cname">عکاسی</span><span className="cnum mono">۰۴</span></a>
            <a className="chip" href="#s-web"><span className="cname">برنامه‌نویسی وب</span><span className="cnum mono">۰۵</span></a>
            <a className="chip" href="#s-app"><span className="cname">برنامه‌نویسی اپ موبایل</span><span className="cnum mono">۰۶</span></a>
            <a className="chip" href="#s-ai"><span className="cname">هوش مصنوعی</span><span className="cnum mono">۰۷</span></a>
            <a className="chip" href="#s-seo"><span className="cname">سئو</span><span className="cnum mono">۰۸</span></a>
            <a className="chip" href="#s-marketing"><span className="cname">مارکتینگ</span><span className="cnum mono">۰۹</span></a>
          </div>
        </div>
      </section>

      <div className="sprocket dense"></div>

      {/* 01 VIDEO EDITING */}
      <section className="service" id="s-video">
        <div className="wrap reveal">
          <div>
            <div className="s-tag"><span className="frame mono">REEL ۰۱ / ۰۹</span><span className="cat">Video Editing</span></div>
            <h3>ویدیو ادیت</h3>
            <p className="desc">تدوین سینمایی برای تیزر، محتوای شبکه‌های اجتماعی و مستند برند؛ با ریتم، رنگ و صدایی که هویت برند رو منتقل می‌کنه.</p>
            <ul className="feat-list">
              <li><span className="chk">✓</span> رنگ‌بندی و کالر گریدینگ حرفه‌ای</li>
              <li><span className="chk">✓</span> موشن گرافیک و زیرنویس اختصاصی</li>
              <li><span className="chk">✓</span> خروجی بهینه برای اینستاگرام، یوتیوب و تلویزیون</li>
            </ul>
          </div>
          <div className="visual v-video"><span className="badge mono">TIMELINE — 00:24</span></div>
        </div>
        <VideoSwiper/>
      </section>

      {/* 02 PHOTO EDITING */}
      <section className="service alt reverse" id="s-photoedit">
        <div className="wrap reveal">
          <div>
            <div className="s-tag"><span className="frame mono">REEL ۰۲ / ۰۹</span><span className="cat">Photo Editing</span></div>
            <h3>عکس ادیت</h3>
            <p className="desc">رتوش و ادیت حرفه‌ای برای عکاسی محصول، پرتره و کمپین؛ تصاویری تمیز و آماده انتشار در هر پلتفرم.</p>
            <ul className="feat-list">
              <li><span className="chk">✓</span> رتوش پوست و محصول بدون افت طبیعی‌بودن تصویر</li>
              <li><span className="chk">✓</span> ادیت دسته‌جمعی برای کاتالوگ فروشگاهی</li>
              <li><span className="chk">✓</span> تنظیم رنگ هماهنگ با هویت بصری برند</li>
            </ul>
          </div>
          <div className="visual v-photo"><span className="badge mono">BEFORE / AFTER</span></div>
        </div>
        <PhotoSwiper/>
      </section>

      {/* 03 FILMING */}
      <section className="service" id="s-filming">
        <div className="wrap reveal">
          <div>
            <div className="s-tag"><span className="frame mono">REEL ۰۳ / ۰۹</span><span className="cat">Filming</span></div>
            <h3>فیلم‌برداری</h3>
            <p className="desc">تولید ویدیویی از مفهوم تا اجرا؛ فیلم‌برداری تبلیغاتی، مستند و محتوای شبکه‌های اجتماعی با تجهیزات حرفه‌ای.</p>
            <ul className="feat-list">
              <li><span className="chk">✓</span> کارگردانی و فیلم‌نامه اختصاصی</li>
              <li><span className="chk">✓</span> تجهیزات سینمایی و نورپردازی استودیویی</li>
              <li><span className="chk">✓</span> فیلم‌برداری در لوکیشن یا استودیو</li>
            </ul>
          </div>
          <div className="visual v-film"><span className="badge mono">ON SET</span></div>
        </div>
      </section>

      {/* 04 PHOTOGRAPHY */}
      <section className="service alt reverse" id="s-photography">
        <div className="wrap reveal">
          <div>
            <div className="s-tag"><span className="frame mono">REEL ۰۴ / ۰۹</span><span className="cat">Photography</span></div>
            <h3>عکاسی</h3>
            <p className="desc">عکاسی صنعتی، محصول و فضای کسب‌وکار با نورپردازی و ترکیب‌بندی حرفه‌ای برای کاتالوگ، وب‌سایت و کمپین.</p>
            <ul className="feat-list">
              <li><span className="chk">✓</span> عکاسی محصول در استودیو با پس‌زمینه سفارشی</li>
              <li><span className="chk">✓</span> عکاسی فضا و محیط کسب‌وکار</li>
              <li><span className="chk">✓</span> تحویل فایل خام و ادیت‌شده</li>
            </ul>
          </div>
          <div className="visual v-cam"><span className="badge mono">ƒ/2.8 · ISO 100</span></div>
        </div>
      </section>

      {/* 05 WEB DEV */}
      <section className="service" id="s-web">
        <div className="wrap reveal">
          <div>
            <div className="s-tag"><span className="frame mono">REEL ۰۵ / ۰۹</span><span className="cat">Web Development</span></div>
            <h3>برنامه‌نویسی وب</h3>
            <p className="desc">طراحی و توسعه وب‌سایت و فروشگاه اینترنتی با فرانت‌اند مدرن و بک‌اند مقیاس‌پذیر؛ سریع، امن و آماده رشد.</p>
            <ul className="feat-list">
              <li><span className="chk">✓</span> طراحی رابط کاربری اختصاصی و ریسپانسیو</li>
              <li><span className="chk">✓</span> فروشگاه اینترنتی با درگاه پرداخت داخلی</li>
              <li><span className="chk">✓</span> بهینه‌سازی سرعت و امنیت</li>
            </ul>
          </div>
          <div className="visual v-web"><span className="badge mono">&lt;/&gt; index.tsx</span></div>
        </div>
        <WebSwiper/>
      </section>

      {/* 06 APP DEV */}
      <section className="service alt reverse" id="s-app">
        <div className="wrap reveal">
          <div>
            <div className="s-tag"><span className="frame mono">REEL ۰۶ / ۰۹</span><span className="cat">Mobile App</span></div>
            <h3>برنامه‌نویسی اپ موبایل</h3>
            <p className="desc">طراحی و توسعه اپلیکیشن iOS و اندروید؛ از UX تا انتشار در استور، با تمرکز روی تجربه کاربری روان.</p>
            <ul className="feat-list">
              <li><span className="chk">✓</span> توسعه با فناوری‌های چندسکویی برای سرعت بالاتر</li>
              <li><span className="chk">✓</span> طراحی UI/UX اختصاصی</li>
              <li><span className="chk">✓</span> انتشار و پشتیبانی در App Store و Google Play</li>
            </ul>
          </div>
          <div className="visual v-app"><span className="badge mono">iOS · ANDROID</span></div>
        </div>
        <AppSwiper/>
      </section>

      {/* 07 AI */}
      <section className="service" id="s-ai">
        <div className="wrap reveal">
          <div>
            <div className="s-tag"><span className="frame mono">REEL ۰۷ / ۰۹</span><span className="cat">Artificial Intelligence</span></div>
            <h3>هوش مصنوعی</h3>
            <p className="desc">پیاده‌سازی راهکارهای هوش مصنوعی برای اتوماسیون کسب‌وکار، چت‌بات هوشمند و ابزارهای تولید محتوا و تصویر.</p>
            <ul className="feat-list">
              <li><span className="chk">✓</span> چت‌بات و دستیار هوشمند مشتری</li>
              {/* <li><span className="chk">✓</span> اتوماسیون فرآیندهای داخلی با AI</li> */}
              <li><span className="chk">✓</span> ابزارهای اختصاصی تولید تصویر و متن</li>
            </ul>
          </div>
          <div className="visual v-ai"><span className="badge mono">MODEL: ACTIVE</span></div>
        </div>
        <ModelSwiper/>
      </section>

      {/* 08 SEO */}
      <section className="service alt reverse" id="s-seo">
        <div className="wrap reveal">
          <div>
            <div className="s-tag"><span className="frame mono">REEL ۰۸ / ۰۹</span><span className="cat">SEO</span></div>
            <h3>سئو</h3>
            <p className="desc">بهینه‌سازی فنی و محتوایی برای رتبه بهتر در گوگل؛ استراتژی سئو مبتنی بر داده و رقابت واقعی بازار.</p>
            <ul className="feat-list">
              <li><span className="chk">✓</span> ممیزی فنی و رفع خطاهای سئو</li>
              <li><span className="chk">✓</span> تولید محتوای سئوشده و کلمات کلیدی هدفمند</li>
              <li><span className="chk">✓</span> گزارش رتبه و ترافیک ماهانه</li>
            </ul>
          </div>
          <div className="visual v-seo"><span className="badge mono">RANK ↑</span></div>
        </div>
      </section>

      {/* 09 MARKETING */}
      <section className="service" id="s-marketing" style={{ borderBottom: 'none' }}>
        <div className="wrap reveal">
          <div>
            <div className="s-tag"><span className="frame mono">REEL ۰۹ / ۰۹</span><span className="cat">Marketing</span></div>
            <h3>مارکتینگ</h3>
            <p className="desc">استراتژی و اجرای کمپین‌های تبلیغاتی در شبکه‌های اجتماعی و گوگل؛ رشد قابل‌اندازه‌گیری برای برند شما.</p>
            <ul className="feat-list">
              <li><span className="chk">✓</span> مدیریت و تولید محتوای شبکه‌های اجتماعی</li>
              <li><span className="chk">✓</span> کمپین تبلیغات کلیکی و هدفمند</li>
              <li><span className="chk">✓</span> تحلیل داده و بهینه‌سازی مستمر کمپین</li>
            </ul>
          </div>
          <div className="visual v-mkt"><span className="badge mono">ROAS 4.2x</span></div>
        </div>
      </section>

      <section className="why">
        <div className="wrap">
          <div className="sec-head reveal">
            <span className="eyebrow">چرا BSV؟</span>
            <h2>چیزی که ما رو متفاوت می‌کنه</h2>
          </div>
          <div className="why-grid reveal">
            <div className="why-card"><div className="n mono">۰۱</div><h4>یکپارچگی کامل</h4><p>از فیلم‌برداری تا کد و رشد؛ همه زیر یک استراتژی واحد.</p></div>
            <div className="why-card"><div className="n mono">۰۲</div><h4>سرعت اجرا</h4><p>تیم داخلی یعنی هماهنگی سریع‌تر و بدون واسطه.</p></div>
            <div className="why-card"><div className="n mono">۰۳</div><h4>تصمیم داده‌محور</h4><p>هر تصمیم خلاقانه با یک عدد یا تحلیل پشتیبانی می‌شه.</p></div>
            <div className="why-card"><div className="n mono">۰۴</div><h4>رابطه بلندمدت</h4><p>بیشتر مشتری‌های ما بعد از پروژه اول، همکاری مستمر دارن.</p></div>
          </div>
        </div>
      </section>

      <section className="process">
        <div className="wrap">
          <div className="sec-head reveal">
            <span className="eyebrow">فرآیند کار</span>
            <h2>مسیر یک پروژه در BSV</h2>
          </div>
          <div className="proc-row reveal">
            <div className="proc-step"><div className="proc-dot mono">۰۱</div><h4>کشف و استراتژی</h4><p>شناخت برند، مخاطب و هدف پروژه</p></div>
            <div className="proc-step"><div className="proc-dot mono">۰۲</div><h4>طراحی و تولید</h4><p>اجرای خلاقانه و فنی مطابق استراتژی</p></div>
            <div className="proc-step"><div className="proc-dot mono">۰۳</div><h4>بازبینی و تحویل</h4><p>بازخورد، اصلاح و تحویل نهایی</p></div>
            <div className="proc-step"><div className="proc-dot mono">۰۴</div><h4>رشد و پشتیبانی</h4><p>بهینه‌سازی مستمر پس از تحویل</p></div>
          </div>
        </div>
      </section>

      <section className="cta-banner" id="contact">
        <div className="wrap">
          <h2 className="reveal">پروژه بعدی‌ت رو با ما شروع کن</h2>
          <p className="reveal">همین حالا یک مشاوره رایگان بگیر و ببین BSV چطور می‌تونه برند تو رو کامل کنه.</p>
          <a href="#" className="btn reveal">درخواست مشاوره رایگان</a>
        </div>
      </section>

      <footer>
        <div className="wrap">
          <div className="foot-grid">
            <div className="foot-about">
              <div className="logo"><div className="mark"><span>B</span></div><div>BSV Group<small>Digital Studio</small></div></div>
              <p>استودیوی دیجیتال یکپارچه؛ از تولید محتوای بصری تا توسعه محصول و رشد آنلاین.</p>
              <div className="foot-social">
                <a href="#">IG</a><a href="#">TG</a><a href="#">IN</a>
              </div>
            </div>
            <div className="foot-col">
              <h5>لینک‌ها</h5>
              <ul>
                <li><a href="#home">خانه</a></li>
                <li><a href="#about">درباره ما</a></li>
                <li><a href="#intro">شرکت</a></li>
                <li><a href="#folio">نمونه‌کارها</a></li>
              </ul>
            </div>
            <div className="foot-col">
              <h5>خدمات</h5>
              <ul>
                <li><a href="#s-video">ویدیو ادیت</a></li>
                <li><a href="#s-web">برنامه‌نویسی وب</a></li>
                <li><a href="#s-ai">هوش مصنوعی</a></li>
                <li><a href="#s-marketing">مارکتینگ</a></li>
              </ul>
            </div>
            <div className="foot-col">
              <h5>تماس</h5>
              <ul>
                <li>info@bsvgroup.studio</li>
                <li>۰۲۱-۹۱۰۰۰۰۰۰</li>
                <li>اردبیل, ایران</li>
              </ul>
            </div>
          </div>
          <div className="foot-bottom">
            <span>© ۱۴۰۵ BSV Group. تمامی حقوق محفوظ است.</span>
            <span className="mono">DESIGNED &amp; BUILT FROM BSV ( Bigdels, Seven Art, Vela ) Group</span>
          </div>
        </div>
      </footer>
    </>
  );
}