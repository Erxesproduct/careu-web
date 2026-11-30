import { CreditCard, ExternalLink } from "lucide-react";
import { MESSENGER_URL } from "./catalog";

export function PaymentInfo() {
  return (
    <section className="checkout-info" aria-labelledby="payment-info-title">
      <div className="checkout-info-title">
        <CreditCard size={17} />
        <h3 id="payment-info-title">Төлбөр</h3>
        <span>Лавлан тохирох</span>
      </div>
      <p>
        Энэ танилцуулгаар төлбөр авахгүй. Бодит захиалгын төлбөрийн нөхцөлийг
        Care U-тэй баталгаажуулаарай.
      </p>
      <div className="payment-method-row">
        <span className="qpay-mark">
          Q<span>Pay</span>
        </span>
        <span>Онлайн төлбөр идэвхжээгүй</span>
      </div>
      <a
        className="text-link"
        href={MESSENGER_URL}
        target="_blank"
        rel="noreferrer"
      >
        Төлбөрийн нөхцөл лавлах <ExternalLink size={12} />
      </a>
    </section>
  );
}
