import styles from "./UserAvatar.module.css";

type UserAvatarProps = {
  src?: string;
  alt?: string;
};

export function UserAvatar({ src, alt = "User" }: UserAvatarProps) {
  return (
    <div className={styles.avatar}>
      {src ? (
        <img src={src} alt={alt} className={styles.image} />
      ) : (
        <div className={styles.fallback}>
          {alt[0]?.toUpperCase()}
        </div>
      )}
    </div>
  );
}
