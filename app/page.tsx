import BookingForm from "./BookingForm";
import TestimonialsCarousel from "./TestimonialsCarousel";

export default function Home() {
  return (
    <>
  <header className="site-header">
    <nav className="nav" aria-label="主导航">
      <a className="brand" href="#top" aria-label="沐汪宠物洗护店首页">
        <span className="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 24 24"><circle cx="11" cy="4" r="2"/><circle cx="18" cy="8" r="2"/><circle cx="5" cy="8" r="2"/><path d="M7 16c0-3 2-6 5-6s5 3 5 6c0 2-1.5 4-5 4s-5-2-5-4z"/></svg>
        </span>
        沐汪宠物洗护
      </a>
      <div className="nav-links">
        <a href="#services">洗护服务</a>
        <a href="#prices">套餐价格</a>
        <a href="#environment">门店环境</a>
        <a href="#booking">预约到店</a>
      </div>
      <a className="btn" href="#booking">
        <span aria-hidden="true">预约</span>
      </a>
    </nav>
  </header>

  <main id="top">
    <section className="hero">
      <div className="hero-inner">
        <div className="hero-copy">
          <p className="eyebrow">安心洗护 · 轻美容 · 皮毛护理</p>
          <h1>让毛孩子干净、舒服、好看地回家</h1>
          <p>一宠一消毒，温和洗护用品，透明可见护理流程。适合犬猫日常清洁、换季护理、精修造型和敏感肌呵护。</p>
          <div className="hero-actions">
            <a className="btn" href="#booking">立即预约</a>
            <a className="btn secondary" href="#prices">查看套餐</a>
          </div>
        </div>

        <aside className="booking-panel" aria-label="今日可约信息">
          <h2>今日可约时段</h2>
          <ul className="booking-list">
            <li>
              <span className="icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 2v4M16 2v4M3 10h18"/><rect x="3" y="4" width="18" height="18" rx="2"/></svg></span>
              <span>10:00、10:30、11:30、13:00、14:00、15:30、17:30、19:00 可预约</span>
            </li>
            <li>
              <span className="icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7z"/><circle cx="12" cy="9" r="2.5"/></svg></span>
              <span>上海市普陀区宜川路街道陕西北路 1620 号</span>
            </li>
            <li>
              <span className="icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.11 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.89.32 1.76.59 2.6a2 2 0 0 1-.45 2.11L8 9.68a16 16 0 0 0 6.32 6.32l1.25-1.25a2 2 0 0 1 2.11-.45c.84.27 1.71.47 2.6.59A2 2 0 0 1 22 16.92z"/></svg></span>
              <span>电话：021-8888 6688</span>
            </li>
          </ul>
        </aside>
      </div>
    </section>

    <section className="section white" id="services">
      <div className="section-inner">
        <div className="section-head">
          <h2 className="section-title">常用洗护服务</h2>
          <p className="section-text">从基础清洁到精修造型，按宠物体型、毛量和皮肤状态定制护理步骤。</p>
        </div>
        <div className="services">
          <article className="service-card">
            <div className="service-image">
              <img src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=900&q=80" alt="店员给宠物狗做清洁护理" />
            </div>
            <div className="service-body">
              <h3>基础香波洗护</h3>
              <p>洗澡、吹干、梳毛、耳道清洁、指甲修剪和脚底毛整理。</p>
            </div>
          </article>
          <article className="service-card">
            <div className="service-image">
              <img src="https://images.unsplash.com/photo-1601758124510-52d02ddb7cbd?auto=format&fit=crop&w=900&q=80" alt="宠物美容造型完成后的狗" />
            </div>
            <div className="service-body">
              <h3>精修美容造型</h3>
              <p>根据品种和脸型修剪轮廓，适合泰迪、比熊、雪纳瑞和长毛猫。</p>
            </div>
          </article>
          <article className="service-card">
            <div className="service-image">
              <img src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=900&q=80" alt="两只干净活泼的宠物狗" />
            </div>
            <div className="service-body">
              <h3>皮毛深层护理</h3>
              <p>针对换毛期、毛结、干燥和敏感肤质，补水柔顺并减少静电。</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section className="section" id="prices">
      <div className="section-inner">
        <div className="section-head">
          <h2 className="section-title">套餐价格</h2>
          <p className="section-text">价格按小型犬基础体型展示，大型犬、长毛猫和严重毛结会在到店评估后确认。</p>
        </div>
        <div className="price-grid">
          <article className="price-card">
            <span className="tag">日常清洁</span>
            <h3>清爽洗护</h3>
            <div className="price">¥88 <span>起</span></div>
            <ul className="check-list">
              <li>温和香波清洗</li>
              <li>耳道与指甲护理</li>
              <li>脚底毛、腹底毛整理</li>
            </ul>
            <a className="btn secondary" href="#booking">预约清洁</a>
          </article>
          <article className="price-card featured">
            <span className="tag">热门选择</span>
            <h3>洗护美容</h3>
            <div className="price">¥168 <span>起</span></div>
            <ul className="check-list">
              <li>全套基础洗护</li>
              <li>脸部与身体轮廓修剪</li>
              <li>香氛护理与蓬松吹造</li>
            </ul>
            <a className="btn secondary" href="#booking">预约美容</a>
          </article>
          <article className="price-card">
            <span className="tag">换季养护</span>
            <h3>皮毛护理</h3>
            <div className="price">¥228 <span>起</span></div>
            <ul className="check-list">
              <li>毛结梳理与废毛处理</li>
              <li>皮肤状态观察记录</li>
              <li>补水柔顺护理膜</li>
            </ul>
            <a className="btn secondary" href="#booking">预约护理</a>
          </article>
        </div>
      </div>
    </section>

    <section className="section white">
      <div className="section-inner">
        <div className="features">
          <article className="feature">
            <span className="icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></svg></span>
            <h3>一宠一消毒</h3>
            <p>浴缸、工具、毛巾分区处理，降低交叉感染风险。</p>
          </article>
          <article className="feature">
            <span className="icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></span>
            <h3>透明可见</h3>
            <p>开放护理区，家长可在休息区看到洗护进度。</p>
          </article>
          <article className="feature">
            <span className="icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4.5 9.5C3 11 3 13.5 4.5 15L12 22l7.5-7c1.5-1.5 1.5-4 0-5.5S15.5 8 14 9.5L12 11.5l-2-2c-1.5-1.5-4-1.5-5.5 0z"/></svg></span>
            <h3>温和安抚</h3>
            <p>不催单、不强拉，给胆小宠物留出适应时间。</p>
          </article>
          <article className="feature">
            <span className="icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M21 15a4 4 0 0 1-4 4H7l-4 4V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z"/></svg></span>
            <h3>护理反馈</h3>
            <p>洗护后说明耳朵、皮肤、牙齿和毛结情况。</p>
          </article>
        </div>
      </div>
    </section>

    <TestimonialsCarousel />

    <section className="section" id="environment">
      <div className="section-inner">
        <div className="section-head">
          <h2 className="section-title">干净明亮的护理空间</h2>
          <p className="section-text">分区洗护、独立吹水、等候休息，让宠物和家长都更放松。</p>
        </div>
        <div className="gallery-band">
          <div className="gallery-main">
            <img src="/images/pet-salon-reception.png" alt="高端宠物洗护店接待与用品展示区" />
          </div>
          <div className="gallery-stack">
            <div>
              <img src="/images/pet-salon-wash-area.png" alt="高端宠物洗护店专业洗护区" />
            </div>
            <div>
              <img src="/images/pet-salon-grooming-rest.png" alt="高端宠物洗护店美容烘干与休息区" />
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="section white" id="booking">
      <div className="section-inner contact">
        <div className="contact-copy">
          <h2>预约到店前，先告诉我们宠物情况</h2>
          <p>提交后门店会在营业时间内回电确认具体时段、体型价格和注意事项。营业时间：周一至周日 10:00-20:00。</p>
          <a className="btn" href="tel:02188886688">拨打电话</a>
          <div className="contact-details">
            <div className="detail">
              <span className="icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7z"/><circle cx="12" cy="9" r="2.5"/></svg></span>
              <span>上海市普陀区宜川路街道陕西北路 1620 号</span>
            </div>
            <div className="detail">
              <span className="icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 4h16v16H4z"/><path d="m22 6-10 7L2 6"/></svg></span>
              <span>hello@muwang-pet.com</span>
            </div>
          </div>
          <div className="store-map" aria-label="沐汪宠物洗护店门店位置与到店信息">
            <div className="store-map-head">
              <div>
                <span className="map-kicker">门店位置</span>
                <h3>陕西北路 1620 号</h3>
              </div>
              <span className="store-status">营业中 · 20:00 打烊</span>
            </div>
            <figure className="location-map">
              <img src="/images/shop-location-map.png" alt="可爱清爽宠物店风格地图，使用爪印定位标记沐汪宠物洗护店" />
              <figcaption className="map-pin">
                <span className="icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7z"/><circle cx="12" cy="9" r="2.5"/></svg></span>
                <span>沐汪宠物洗护</span>
              </figcaption>
            </figure>
            <div className="map-actions" aria-label="门店快捷操作">
              <a className="map-action" href="https://uri.amap.com/search?keyword=上海市普陀区宜川路街道陕西北路1620号" target="_blank" rel="noreferrer">
                <span className="icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3 11 22 2l-8 19-3-8-8-2z"/></svg></span>
                高德导航
              </a>
              <a className="map-action" href="tel:02188886688">
                <span className="icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.11 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.89.32 1.76.59 2.6a2 2 0 0 1-.45 2.11L8 9.68a16 16 0 0 0 6.32 6.32l1.25-1.25a2 2 0 0 1 2.11-.45c.84.27 1.71.47 2.6.59A2 2 0 0 1 22 16.92z"/></svg></span>
                电话确认
              </a>
            </div>
            <dl className="arrival-tips">
              <div>
                <dt>停车</dt>
                <dd>门口临停 15 分钟，附近商场停车场步行约 3 分钟</dd>
              </div>
              <div>
                <dt>到店</dt>
                <dd>建议预约时间前 10 分钟到店，便于完成毛发和皮肤评估</dd>
              </div>
            </dl>
          </div>
        </div>
        <BookingForm />
      </div>
    </section>
  </main>

  <footer className="site-footer">
    © 2026 沐汪宠物洗护店 · 让每一次洗护都更安心
  </footer>

    </>
  );
}
