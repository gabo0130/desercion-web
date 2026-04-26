import styles from "./RiskDistributionCard.module.css";

type RiskDistributionItem = {
  label: string;
  count: number;
  tone: "danger" | "warning" | "success";
};

type RiskDistributionCardProps = {
  title: string;
  subtitle?: string;
  items: RiskDistributionItem[];
};

export function RiskDistributionCard({ title, subtitle, items }: RiskDistributionCardProps) {
  const total = items.reduce((accumulator, item) => accumulator + item.count, 0);

  return (
    <article className={styles.card}>
      <h3 className={styles.title}>{title}</h3>
      {subtitle ? <p className={styles.subtitle}>{subtitle}</p> : null}

      <div className={styles.list}>
        {items.map((item) => {
          const percentage = total > 0 ? Math.round((item.count / total) * 100) : 0;
          const fillClassName =
            item.tone === "danger"
              ? styles.fillDanger
              : item.tone === "warning"
              ? styles.fillWarning
              : styles.fillSuccess;

          return (
            <div key={item.label} className={styles.row}>
              <div className={styles.rowTop}>
                <span className={styles.label}>{item.label}</span>
                <span className={styles.value}>
                  {item.count} ({percentage}%)
                </span>
              </div>
              <div className={styles.track}>
                <div className={`${styles.fill} ${fillClassName}`} style={{ width: `${percentage}%` }} />
              </div>
            </div>
          );
        })}
      </div>
    </article>
  );
}
