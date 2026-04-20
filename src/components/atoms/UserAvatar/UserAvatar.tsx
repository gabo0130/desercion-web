type UserAvatarProps = {
  src?: string;
  alt?: string;
};

export function UserAvatar({ src, alt = "User" }: UserAvatarProps) {
  return (
    <div
      style={{
        width: 32,
        height: 32,
        borderRadius: 6,
        overflow: "hidden",
        border: "1px solid rgba(0,0,0,0.15)",
        flexShrink: 0,
      }}
    >
      {src ? (
        <img src={src} alt={alt} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      ) : (
        <div
          style={{
            width: "100%",
            height: "100%",
            background: "#C8D0E0",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 13,
            fontWeight: 700,
            color: "#202C4B",
          }}
        >
          {alt[0]?.toUpperCase()}
        </div>
      )}
    </div>
  );
}
