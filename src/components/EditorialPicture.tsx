import type { EditorialAsset } from "@/data/media";
import styles from "./EditorialPicture.module.css";

interface EditorialPictureProps {
  asset: EditorialAsset;
  sizesDesktop: string;
  sizesMobile?: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
  showDisclosure?: boolean;
}

export function EditorialPicture({
  asset,
  sizesDesktop,
  sizesMobile = "100vw",
  priority = false,
  className = "",
  imgClassName = "",
  showDisclosure = false,
}: EditorialPictureProps) {
  return (
    <figure className={`${styles.figure} ${className}`}>
      <picture className={styles.picture}>
        <source
          media="(max-width: 767px)"
          srcSet={asset.mobile.srcSet}
          sizes={sizesMobile}
          width={asset.mobile.width}
          height={asset.mobile.height}
        />
        <img
          src={asset.desktop.src}
          srcSet={asset.desktop.srcSet}
          sizes={sizesDesktop}
          width={asset.desktop.width}
          height={asset.desktop.height}
          alt={asset.alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={priority ? "high" : "auto"}
          className={`${styles.image} ${imgClassName}`}
        />
      </picture>
      {showDisclosure && (
        <figcaption className={styles.disclosure}>{asset.disclosure}</figcaption>
      )}
    </figure>
  );
}
