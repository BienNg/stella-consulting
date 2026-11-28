"use client";

import { useState, type FormEvent } from "react";
import { form } from "@/content/site";
import { Check } from "./Icons";
import { Open } from "./ui";

type Values = {
  name: string;
  service: string;
  revenue: string;
  staff: string;
  email: string;
  phone: string;
  time: string;
  consentRequired: boolean;
  consentMarketing: boolean;
};

const EMPTY: Values = {
  name: "",
  service: "",
  revenue: "",
  staff: "",
  email: "",
  phone: "",
  time: "",
  consentRequired: false, // must start unticked
  consentMarketing: false, // must start unticked
};

const MSG = {
  required: "Vui lòng điền mục này.",
  choose: "Vui lòng chọn một mục.",
  email: "Email chưa đúng định dạng.",
  phone: "Số điện thoại chưa đúng định dạng.",
  consent: "Bạn cần đồng ý để chúng tôi có thể liên hệ.",
};

function validate(v: Values) {
  const e: Partial<Record<keyof Values, string>> = {};
  if (!v.name.trim()) e.name = MSG.required;
  if (!v.service.trim()) e.service = MSG.required;
  if (!v.revenue) e.revenue = MSG.choose;
  if (!v.staff) e.staff = MSG.choose;
  if (!v.email.trim()) e.email = MSG.required;
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = MSG.email;
  if (!v.phone.trim()) e.phone = MSG.required;
  else if (!/^[+0-9 ().-]{8,}$/.test(v.phone.trim())) e.phone = MSG.phone;
  if (!v.time) e.time = MSG.choose;
  if (!v.consentRequired) e.consentRequired = MSG.consent;
  return e;
}

/**
 * Local preview: this form does NOT send or store anything.
 * No fetch, no server action, no storage. Supabase gets wired in later, after the legal items are settled.
 */
export function ConsultForm() {
  const [v, setV] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string>>>({});
  const [sent, setSent] = useState(false);

  const set = <K extends keyof Values>(k: K, val: Values[K]) => {
    setV((p) => ({ ...p, [k]: val }));
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const found = validate(v);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    setSent(true); // nothing leaves the browser
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (sent) {
    return (
      <div className="thanks" role="status">
        <div className="thanks__icon">
          <Check size={30} />
        </div>
        <h2 className="h3">
          {form.thanks} <Open>{form.thanksOpen}</Open>
        </h2>
      </div>
    );
  }

  const chips = (key: "revenue" | "staff" | "time", legend: string, options: string[]) => (
    <fieldset className={errors[key] ? "field field--invalid" : "field"} aria-describedby={errors[key] ? `e-${key}` : undefined}>
      <legend>{legend}</legend>
      <div className="chips">
        {options.map((o, i) => (
          <label className="chip" key={o}>
            <input
              id={i === 0 ? `f-${key}` : undefined}
              type="radio"
              name={key}
              value={o}
              checked={v[key] === o}
              onChange={() => set(key, o)}
            />
            <span>{o}</span>
          </label>
        ))}
      </div>
      {errors[key] && (
        <span className="error" id={`e-${key}`}>
          {errors[key]}
        </span>
      )}
    </fieldset>
  );

  const text = (key: "name" | "service" | "email" | "phone", label: string, type = "text", autoComplete?: string, placeholder?: string) => (
    <div className={errors[key] ? "field field--invalid" : "field"}>
      <label htmlFor={`f-${key}`}>{label}</label>
      <input
        id={`f-${key}`}
        type={type}
        value={v[key]}
        autoComplete={autoComplete}
        placeholder={placeholder}
        inputMode={type === "tel" ? "tel" : undefined}
        aria-invalid={!!errors[key]}
        aria-describedby={errors[key] ? `e-${key}` : undefined}
        onChange={(e) => set(key, e.target.value)}
      />
      {errors[key] && (
        <span className="error" id={`e-${key}`}>
          {errors[key]}
        </span>
      )}
    </div>
  );

  return (
    <form noValidate onSubmit={onSubmit}>
      {text("name", "1. Họ và tên", "text", "name")}
      {text("service", "2. Dịch vụ bạn cung cấp", "text", undefined, "ví dụ: dạy ngoại ngữ, coaching nghề nghiệp")}
      {chips("revenue", "3. Doanh thu thuần hiện tại mỗi tháng", form.revenue)}
      {chips("staff", "4. Số nhân viên", form.staff)}
      {text("email", "5. Email", "email", "email")}
      {text("phone", "6. Số điện thoại/Zalo", "tel", "tel")}
      {chips("time", "7. Thời gian tiện liên hệ", form.times)}

      <div className={errors.consentRequired ? "field field--invalid" : "field"}>
        <label className="consent">
          <input
            id="f-consentRequired"
            type="checkbox"
            checked={v.consentRequired}
            onChange={(e) => set("consentRequired", e.target.checked)}
            aria-describedby={errors.consentRequired ? "e-consentRequired" : undefined}
          />
          <span>
            {form.consentRequired} <Open>link to the privacy policy</Open>
          </span>
        </label>
        {errors.consentRequired && (
          <span className="error" id="e-consentRequired">
            {errors.consentRequired}
          </span>
        )}
        <label className="consent">
          <input type="checkbox" checked={v.consentMarketing} onChange={(e) => set("consentMarketing", e.target.checked)} />
          <span>{form.consentMarketing}</span>
        </label>
      </div>

      <button type="submit" className="cta submit">
        <span>{form.submit}</span>
        <span className="cta__icon" aria-hidden>
          <Check size={20} />
        </span>
      </button>

      <p className="form-note">
        Bản xem thử nội bộ: biểu mẫu này chưa gửi và chưa lưu bất kỳ dữ liệu nào.
      </p>
    </form>
  );
}
