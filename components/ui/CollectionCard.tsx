import Image from "next/image";
import Link from "next/link";
import type { PortfolioCollection } from "@/lib/portfolio";
import styles from "./CollectionCard.module.css";

type CollectionCardProps = {
  collection: PortfolioCollection;
  index: number;
  featured?: boolean;
};

export default function CollectionCard({
  collection,
  index,
  featured = false,
}: CollectionCardProps) {
  const isPublishedWork = collection.id === "published-work";

  return (
    <article
      className={`${styles.card} ${
        featured ? styles.featured : ""
      } ${isPublishedWork ? styles.naturalRatio : ""}`}
    >
      <Link
        href={`/collection/${collection.id}`}
        className={styles.link}
        aria-label={`View ${collection.title}`}
        data-cursor="Open"
      >
        {isPublishedWork ? (
          <div className={styles.publishedDuo}>
            <div className={styles.imageWrap}>
              <Image
                src={collection.cover}
                alt={collection.title}
                width={1200}
                height={1500}
                sizes="(max-width: 700px) 50vw, 35vw"
                className={styles.duoImage}
              />

              <div className={styles.overlay} />

              <span className={styles.number}>
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>

            <div className={styles.imageWrap}>
              <Image
                src="/images/collections/collection-published/kleurachtergrond-krant.jpg"
                alt="Algemeen Dagblad Typisch Nederlands newspaper feature"
                width={1200}
                height={1500}
                sizes="(max-width: 700px) 50vw, 35vw"
                className={styles.duoImage}
              />

              <div className={styles.overlay} />
            </div>
          </div>
        ) : (
          <div className={styles.imageWrap}>
            <Image
              src={collection.cover}
              alt={collection.images[0]?.alt || collection.title}
              fill
              sizes={
                featured
                  ? "100vw"
                  : "(max-width: 900px) 100vw, 70vw"
              }
              className={styles.image}
              style={{
                objectPosition:
                  collection.coverPosition ?? "center",
              }}
            />

            <div className={styles.overlay} />

            <span className={styles.number}>
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>
        )}

        <div className={styles.information}>
          <h3>{collection.title}</h3>

          <div className={styles.details}>
            <p>{collection.subtitle}</p>
          </div>
        </div>
      </Link>
    </article>
  );
}
