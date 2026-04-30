interface ButtonProps {
  type?: "button" | "submit";
  children?: React.ReactNode;
  label?: string;
  variant?: "primary" | "outline";
  loading?: boolean;
  className?: string;
  onClick?: () => void;
}

export const Button: React.FC<ButtonProps> = ({
  type = "button",
  children,
  label,
  variant = "primary",
  loading = false,
  className,
  onClick,
}) => {
  const baseStyle =
    "rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-70";

  const variantStyle =
    variant === "primary"
      ? "bg-green-700 text-white hover:bg-green-600"
      : "border border-green-700 text-green-700 hover:bg-green-100";

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={loading}
      className={`${baseStyle} ${variantStyle} ${className ?? ""}`}
    >
      {loading ? "Loading..." : (children ?? label)}
    </button>
  );
};

export default Button;