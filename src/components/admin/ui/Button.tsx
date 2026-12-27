import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { AdminIcon, type AdminIconName } from "@/components/icons/AdminIcon";

type ButtonVariant = "primary" | "secondary" | "danger";

interface SharedButtonProps {
  /** Required, so neither a text-only nor an icon-only button can be built with this. */
  icon: AdminIconName;
  label: string;
  variant?: ButtonVariant;
  /** Arrow-right on the right is the only allowed exception; everything else puts the icon on the left. */
  iconPosition?: "left" | "right";
}

type ActionButtonProps = SharedButtonProps & {
  href?: undefined;
  loading?: boolean;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">;

type ActionLinkProps = SharedButtonProps & {
  href: string;
  scroll?: boolean;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "children" | "href">;

type ButtonProps = ActionButtonProps | ActionLinkProps;

function ButtonContent({ icon, label, loading, iconPosition }: SharedButtonProps & { loading?: boolean }) {
  const iconNode: ReactNode = (
    <span className="admin-btn-icon" aria-hidden="true">
      {loading ? <span className="admin-btn-spinner" /> : <AdminIcon name={icon} />}
    </span>
  );
  return (
    <>
      {iconPosition !== "right" && iconNode}
      <span>{label}</span>
      {iconPosition === "right" && iconNode}
    </>
  );
}

function NativeButton({ icon, label, variant = "primary", iconPosition, loading, disabled, type = "button", ...rest }: ActionButtonProps) {
  return (
    <button type={type} className={`admin-btn admin-btn--${variant}`} disabled={disabled || loading} aria-busy={loading || undefined} {...rest}>
      <ButtonContent icon={icon} label={label} loading={loading} iconPosition={iconPosition} />
    </button>
  );
}

function LinkButton({ icon, label, variant = "primary", iconPosition, href, scroll, ...rest }: ActionLinkProps) {
  return (
    <Link href={href} scroll={scroll} className={`admin-btn admin-btn--${variant}`} {...rest}>
      <ButtonContent icon={icon} label={label} iconPosition={iconPosition} />
    </Link>
  );
}

/** The only admin action control: an icon plus a text label, as a button or a link. */
export function Button(props: ButtonProps) {
  return "href" in props && props.href !== undefined ? <LinkButton {...props} /> : <NativeButton {...props} />;
}
