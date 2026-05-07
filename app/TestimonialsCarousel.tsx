"use client";

import { useEffect, useState } from "react";

const testimonials = [
  {
    name: "王女士",
    pet: "比熊 多多",
    quote:
      "之前多多洗澡很紧张，这次美容师一直温柔安抚，洗完毛很蓬松，耳朵和脚底也清理得很细。",
    service: "洗护美容",
  },
  {
    name: "陈先生",
    pet: "英短 蓝蓝",
    quote:
      "猫咪胆子小，店员没有催促，先让它适应环境。回家后状态很好，毛也顺滑了很多。",
    service: "皮毛护理",
  },
  {
    name: "刘小姐",
    pet: "柴犬 小七",
    quote:
      "换毛季掉毛严重，做完深层护理后家里明显少了很多浮毛，还给了后续梳毛建议。",
    service: "换季养护",
  },
  {
    name: "赵先生",
    pet: "金毛 Lucky",
    quote:
      "大型犬洗护很考验耐心，整个过程透明可见，吹干很彻底，身上味道也清爽自然。",
    service: "基础洗护",
  },
  {
    name: "周女士",
    pet: "泰迪 奶茶",
    quote:
      "造型修得很干净，脸型圆润但不夸张，拍照特别上镜。预约和到店确认也很顺畅。",
    service: "精修造型",
  },
];

export default function TestimonialsCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % testimonials.length);
    }, 4200);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="section testimonials-section" id="testimonials">
      <div className="section-inner testimonials-inner">
        <div className="section-head">
          <div>
            <h2 className="section-title">客户评价</h2>
          </div>
          <p className="section-text">
            来自真实到店家长的反馈，覆盖日常洗护、造型修剪和敏感宠物护理体验。
          </p>
        </div>

        <div className="testimonial-carousel" aria-roledescription="carousel">
          <div
            className="testimonial-track"
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          >
            {testimonials.map((testimonial) => (
              <article className="testimonial-slide" key={testimonial.name}>
                <div className="testimonial-card">
                  <span className="testimonial-service">{testimonial.service}</span>
                  <p className="testimonial-quote">“{testimonial.quote}”</p>
                  <div className="testimonial-author">
                    <strong>{testimonial.name}</strong>
                    <span>{testimonial.pet}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="testimonial-controls" aria-label="客户评价轮播控制">
          {testimonials.map((testimonial, index) => (
            <button
              className={index === activeIndex ? "active" : ""}
              type="button"
              key={testimonial.name}
              onClick={() => setActiveIndex(index)}
              aria-label={`查看${testimonial.name}的评价`}
              aria-current={index === activeIndex}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
