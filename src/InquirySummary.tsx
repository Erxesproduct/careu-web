import { useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { buildInquiry, type CartItem } from "./commerce";

export function InquirySummary({
  cart,
  area,
}: {
  cart: readonly CartItem[];
  area: string;
}) {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
  const textarea = useRef<HTMLTextAreaElement>(null);
  const summary = buildInquiry(cart, area);

  async function copy() {
    setError("");
    setCopied(false);
    try {
      if (!navigator.clipboard) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(summary);
      setCopied(true);
    } catch {
      textarea.current?.focus();
      textarea.current?.select();
      setError(
        "Автоматаар хуулж чадсангүй. Дээрх бичвэрийг сонгон хуулж, зурвастаа оруулаарай.",
      );
    }
  }

  return (
    <section className="inquiry-summary" aria-labelledby="inquiry-title">
      <h3 id="inquiry-title">Сонголтоо зурвасаар лавлах</h3>
      <p>
        Сонголтын мэдээллээ хуулж, Messenger зурвастаа оруулаарай. Зурвас
        автоматаар илгээгдэхгүй.
      </p>
      <label className="sr-only" htmlFor="inquiry-summary">
        Сонголтын лавлагааны бичвэр
      </label>
      <textarea
        id="inquiry-summary"
        ref={textarea}
        readOnly
        value={summary}
        onFocus={() => setCopied(false)}
      />
      <button className="copy-inquiry" onClick={() => void copy()}>
        {copied ? <Check size={15} /> : <Copy size={15} />}
        {copied
          ? "Хууллаа — зурвастаа оруулаарай"
          : "Сонголтын мэдээлэл хуулах"}
      </button>
      <span className="copy-status" role="status">
        {error}
      </span>
    </section>
  );
}
