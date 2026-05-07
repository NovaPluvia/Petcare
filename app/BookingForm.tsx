"use client";

import type { FormEvent } from "react";

function getDefaultArrivalTime(): string {
  const tomorrowMorning = new Date();
  tomorrowMorning.setDate(tomorrowMorning.getDate() + 1);
  tomorrowMorning.setHours(9, 30, 0, 0);

  const year = tomorrowMorning.getFullYear();
  const month = String(tomorrowMorning.getMonth() + 1).padStart(2, "0");
  const day = String(tomorrowMorning.getDate()).padStart(2, "0");
  const hours = String(tomorrowMorning.getHours()).padStart(2, "0");
  const minutes = String(tomorrowMorning.getMinutes()).padStart(2, "0");

  return `${year}-${month}-${day}T${hours}:${minutes}`;
}

export default function BookingForm() {
  const defaultArrivalTime = getDefaultArrivalTime();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    alert("预约信息已提交，我们会尽快与您确认。");
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="name">您的称呼</label>
        <input id="name" name="name" type="text" placeholder="例如：王女士" required />
      </div>
      <div className="field">
        <label htmlFor="phone">联系电话</label>
        <input id="phone" name="phone" type="tel" placeholder="请输入手机号" required />
      </div>
      <div className="field">
        <label htmlFor="pet">宠物类型</label>
        <select id="pet" name="pet">
          <option>小型犬</option>
          <option>中大型犬</option>
          <option>猫咪</option>
          <option>其他宠物</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="service">想预约的服务</label>
        <select id="service" name="service">
          <option>清爽洗护</option>
          <option>洗护美容</option>
          <option>皮毛护理</option>
          <option>到店评估</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="arrivalTime">预计到店时间</label>
        <input
          id="arrivalTime"
          name="arrivalTime"
          type="datetime-local"
          defaultValue={defaultArrivalTime}
          required
        />
      </div>
      <div className="field">
        <label htmlFor="message">补充说明</label>
        <textarea
          id="message"
          name="message"
          placeholder="例如：毛结较多、皮肤敏感、胆子比较小"
        />
      </div>
      <button className="btn" type="submit">
        提交预约
      </button>
    </form>
  );
}
