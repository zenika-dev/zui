import { ReactNode } from "react";
import { Alert as ChakraAlert, CloseButton, Flex } from "@chakra-ui/react";
import { Info, CheckCircle2, TriangleAlert, XCircle } from "lucide-react";

export interface AlertProps {
  title: ReactNode;
  type?: "info" | "success" | "warning" | "error" | "general";
  description?: ReactNode;
  customIcon?: ReactNode;
  showIcon?: boolean;
  closable?: boolean;
  onClose?: () => void;
  banner?: boolean;
  action?: ReactNode;
}

const statusMap: Record<
  NonNullable<AlertProps["type"]>,
  "info" | "success" | "warning" | "error" | "general"
> = {
  info: "info",
  success: "success",
  warning: "warning",
  error: "error",
  general: "general",
};

const iconMap: Record<NonNullable<AlertProps["type"]>, ReactNode> = {
  info: <Info />,
  success: <CheckCircle2 />,
  warning: <TriangleAlert />,
  error: <XCircle />,
  general: undefined,
};

export function Alert({
  title,
  type,
  description,
  customIcon,
  showIcon = true,
  closable,
  onClose,
  banner,
  action,
}: AlertProps) {
  const status = type ? statusMap[type] : "info";
  const alertIcon = customIcon ?? (type ? iconMap[type] : undefined);

  return (
    <ChakraAlert.Root status={status} variant="subtle" banner={banner}>
      {showIcon && (
        <ChakraAlert.Indicator>{alertIcon}</ChakraAlert.Indicator>
      )}
      <ChakraAlert.Content>
        <ChakraAlert.Title>{title}</ChakraAlert.Title>
        {description && (
          <ChakraAlert.Description>{description}</ChakraAlert.Description>
        )}
      </ChakraAlert.Content>
      {action && <Flex align="center">{action}</Flex>}
      {closable && (
        <CloseButton
          size="sm"
          aria-label="close"
          onClick={onClose}
          pos="relative"
        />
      )}
    </ChakraAlert.Root>
  );
}
