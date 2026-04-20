import { SidebarLabel, UserAvatar } from "../../atoms";

type SidebarUserProfileProps = {
  name: string;
  role: string;
  avatarSrc?: string;
};

export function SidebarUserProfile({ name, role, avatarSrc }: SidebarUserProfileProps) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "12px 15px 0",
      }}
    >
      <UserAvatar src={avatarSrc} alt={name} />
      <div style={{ overflow: "hidden" }}>
        <SidebarLabel color="#FFFFFF" weight={600} size={13}>
          {name}
        </SidebarLabel>
        <div style={{ marginTop: 1 }}>
          <SidebarLabel color="rgba(255,255,255,0.65)" size={11}>
            {role}
          </SidebarLabel>
        </div>
      </div>
    </div>
  );
}
