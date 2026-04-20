import { dashboardTokens } from "../../dashboard-tokens";

type IconProps = {
  active?: boolean;
};

export function IconDashboard({ active = false }: IconProps) {
  const stroke = active ? dashboardTokens.colorAccent : dashboardTokens.colorText;

  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <rect x="1.5" y="1.5" width="4" height="4.5" rx="1" stroke={stroke} />
      <rect x="1.5" y="8" width="4" height="4.5" rx="1" stroke={stroke} />
      <rect x="8.5" y="6.5" width="4" height="6" rx="1" stroke={stroke} />
      <rect x="8.5" y="1.5" width="4" height="3" rx="1" stroke={stroke} />
    </svg>
  );
}

export function IconUsers({ active = false }: IconProps) {
  const stroke = active ? dashboardTokens.colorAccent : dashboardTokens.colorText;

  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <circle cx="7" cy="4.5" r="2.5" stroke={stroke} />
      <path d="M3 12.25V11.5C3 10.4 4.8 9.5 7 9.5C9.2 9.5 11 10.4 11 11.5V12.25" stroke={stroke} />
    </svg>
  );
}

export function IconUserDetail({ active = false }: IconProps) {
  const stroke = active ? dashboardTokens.colorAccent : dashboardTokens.colorText;

  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <circle cx="7" cy="4.5" r="2.5" stroke={stroke} />
      <path
        d="M2.5 12V11C2.5 10.172 2.836 9.377 3.437 8.793C4.038 8.21 4.854 7.875 5.706 7.875H7"
        stroke={stroke}
      />
    </svg>
  );
}

export function IconCourses({ active = false }: IconProps) {
  const stroke = active ? dashboardTokens.colorAccent : dashboardTokens.colorText;

  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <path d="M12.25 5.5L7 3.75L1.75 5.5L7 7.25L12.25 5.5ZM12.25 5.5V7.75" stroke={stroke} />
      <path
        d="M4.25 6.33V8.875C4.25 9.206 4.52 9.525 5.017 9.757C5.515 9.989 6.243 10.125 7 10.125C7.757 10.125 8.485 9.989 8.983 9.757C9.481 9.525 9.75 9.206 9.75 8.875V6.33"
        stroke={stroke}
      />
    </svg>
  );
}

export function IconCredentials({ active = false }: IconProps) {
  const stroke = active ? dashboardTokens.colorAccent : dashboardTokens.colorText;

  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <rect x="1.5" y="3" width="5" height="8" rx="1.5" stroke={stroke} />
      <rect x="7.5" y="3" width="5" height="3" rx="1.5" stroke={stroke} />
      <rect x="7.5" y="7.5" width="5" height="3" rx="1.5" stroke={stroke} />
    </svg>
  );
}
