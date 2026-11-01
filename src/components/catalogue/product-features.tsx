import { getTranslations } from "next-intl/server";
import { getProductFeatures, productFeatureCategories } from "@/data/product-features";
import styles from "./product-detail.module.css";

type Props = { features?: readonly string[] };

export async function ProductFeatures({ features }: Props) {
  if (!features?.length) return null;

  const t = await getTranslations("ProductFeatures");
  const items = getProductFeatures(features);
  const groups = productFeatureCategories
    .map((category) => ({ category, items: items.filter((item) => item.category === category) }))
    .filter((group) => group.items.length > 0);

  return (
    <section className={styles.features} aria-labelledby="product-features-title" aria-describedby="product-features-note">
      <header className={styles.featureHeading}>
        <h2 id="product-features-title">{t("heading")}</h2>
      </header>
      <div className={styles.featureTables}>
        {groups.map(({ category, items: groupedItems }, groupIndex) => (
          <table className={styles.featureTable} key={category}>
            <caption>
              <span className={styles.featureNumber} aria-hidden="true">
                {String(groupIndex + 1).padStart(2, "0")}
              </span>
              <h3>{t(`categories.${category}`)}</h3>
            </caption>
            <colgroup>
              <col className={styles.featureLabelColumn} />
              <col />
            </colgroup>
            <tbody>
              {groupedItems.map(({ messageKey, labelKey }, index) => (
                <tr className={styles.featureRow} key={`${messageKey}-${index}`}>
                  <th scope="row">{t(`labels.${messageKey === "rainCurtain" ? "rainCurtain" : labelKey}`)}</th>
                  <td>{t(`items.${messageKey}`)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ))}
      </div>
      <p id="product-features-note" className={styles.featureNote}>
        <strong>{t("noteLabel")}:</strong>{" "}{t("note")}
      </p>
    </section>
  );
}
