import { ReactNode, MouseEventHandler } from "react";
import { Button as ChakraButton } from "@chakra-ui/react";

export interface ButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary" | "link";
  size?: "small" | "middle" | "large" | "xlarge";
  disabled?: boolean;
  loading?: boolean;
  icon?: ReactNode;
  iconPlacement?: "start" | "end";
  htmlType?: "button" | "submit" | "reset";
  round?: boolean;
  onClick?: MouseEventHandler<HTMLElement>;
}

const variantMap: Record<
  NonNullable<ButtonProps["variant"]>,
  "solid" | "outline" | "plain"
> = {
  primary: "solid",
  secondary: "outline",
  link: "plain",
};

const sizeMap: Record<
  NonNullable<ButtonProps["size"]>,
  "sm" | "md" | "lg" | "xlarge"
> = {
  small: "sm",
  middle: "md",
  large: "lg",
  xlarge: "xlarge",
};

export function Button({
  children,
  variant = "primary",
  size = "middle",
  disabled,
  loading,
  htmlType = "button",
  icon,
  iconPlacement = "start",
  round,
  onClick,
}: ButtonProps) {
  return (
    <ChakraButton
      colorPalette="primary"
      variant={variantMap[variant]}
      size={sizeMap[size]}
      shape={round ? "round" : "default"}
      disabled={disabled}
      loading={loading}
      type={htmlType}
      onClick={onClick}
    >
      {iconPlacement === "start" && icon}
      {children}
      {iconPlacement === "end" && icon}
    </ChakraButton>
  );
}
