import { ReceiptText } from "lucide-react";

export function ReceiptInfo() {
  return (
    <section className="checkout-info" aria-labelledby="receipt-info-title">
      <div className="checkout-info-title">
        <ReceiptText size={17} />
        <h3 id="receipt-info-title">eBarimt</h3>
        <span>Зөвлөхөөс лавлах</span>
      </div>
      <p>
        Бодит захиалгын баримтын нөхцөлийг төлбөр хийхээс өмнө лавлаарай. Энэ
        танилцуулгын сагс нь захиалга, төлбөр эсвэл татварын баримт үүсгэхгүй.
      </p>
    </section>
  );
}
