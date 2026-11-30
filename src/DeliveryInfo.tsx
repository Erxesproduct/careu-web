import { Truck } from "lucide-react";

export const deliveryAreas = [
  "Баянгол",
  "Баянзүрх",
  "Сүхбаатар",
  "Сонгинохайрхан",
  "Хан-Уул",
  "Чингэлтэй",
  "Багануур",
  "Багахангай",
  "Налайх",
  "Орон нутаг / бусад",
] as const;

export function DeliveryInfo({
  area,
  onAreaChange,
}: {
  area: string;
  onAreaChange: (area: string) => void;
}) {
  return (
    <section className="checkout-info" aria-labelledby="delivery-info-title">
      <div className="checkout-info-title">
        <Truck size={17} />
        <h3 id="delivery-info-title">Хүргэлт</h3>
        <span>Нөхцөл лавлах</span>
      </div>
      <label className="delivery-label" htmlFor="delivery-area">
        Хүргүүлэхийг хүссэн дүүрэг, бүс
      </label>
      <select
        id="delivery-area"
        className="delivery-select"
        value={area}
        onChange={(event) => onAreaChange(event.target.value)}
      >
        <option value="">Зөвлөхтэй тохирох</option>
        {deliveryAreas.map((value) => (
          <option key={value} value={value}>
            {value}
          </option>
        ))}
      </select>
      <p>
        Бүсийн сонголт нь хүргэлт баталгаажуулахгүй. Боломж, хугацаа, төлбөрөө
        зөвлөхтэй тохироорой. Хүргэлтийн төлбөр жишээ дүнд ороогүй.
      </p>
      <ol className="inquiry-steps" aria-label="Захиалга лавлах дараалал">
        <li>Сонгох</li>
        <li>Лавлах</li>
        <li>Зөвлөхтэй баталгаажуулах</li>
      </ol>
    </section>
  );
}
