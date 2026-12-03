import Link from "next/link";
import { UI_STYLES } from "@/constants";

type ButtonProps = {
  text: string;
  variant?:
    | "primary"
    | "danger"
    | "auth"
    | "landing"
    | "completed"
    | "incomplete"
    | "delete";
  type?: "button" | "submit" | "reset";
  href?: string;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
};

export default function Button({
  text,
  variant = "primary",
  type = "button",
  href,
  onClick,
  disabled = false,
  className = "",
}: ButtonProps) {
  const buttonStyles = {
    primary: UI_STYLES.primaryButton,
    danger: UI_STYLES.dangerButton,
    auth: UI_STYLES.authButton,
    landing: UI_STYLES.landingButton,
    completed: `${UI_STYLES.taskButton} ${UI_STYLES.completedButton}`,
    incomplete: `${UI_STYLES.taskButton} ${UI_STYLES.incompleteButton}`,
    delete: UI_STYLES.deleteButton,
  };

  const finalClassName =
    `${buttonStyles[variant]} ${className}`.trim();

  if (href) {
    return (
      <Link href={href} className={finalClassName}>
        {text}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={finalClassName}
    >
      {text}
    </button>
  );
}
