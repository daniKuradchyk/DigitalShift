import Link from "next/link";
import { SERVICES } from "@/content/home";
import { PRICES, priceRange, weeksRange } from "@/content/prices";
import type { ServiceSlug } from "@/content/services";

/** Los cuatro servicios, con su precio y su primera entrega. */
export default function PricesTable() {
  return (
    <table className="xp-prices">
      <thead className="sr-only">
        <tr>
          <th scope="col">Servicio</th>
          <th scope="col">Precio</th>
          <th scope="col">Primera entrega</th>
        </tr>
      </thead>
      <tbody>
        {SERVICES.map((s) => {
          const slug = s.href.split("/").pop() as ServiceSlug;
          return (
            <tr key={slug}>
              <th scope="row">
                <Link href={s.href} className="xp-d">
                  {s.title}
                </Link>
                <span>{PRICES[slug].scope}</span>
              </th>
              <td>{priceRange(slug)}</td>
              <td>{weeksRange(slug)}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
