import { ReactNode } from "react";
import { Checkbox as ChakraCheckbox } from "@chakra-ui/react";

export interface CheckboxProps {
  children?: ReactNode;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  indeterminate?: boolean;
}

export function Checkbox({
  children,
  checked,
  defaultChecked,
  onChange,
  disabled,
  indeterminate,
}: CheckboxProps) {
  return (
    <ChakraCheckbox.Root
      colorPalette="primary"
      checked={indeterminate ? "indeterminate" : checked}
      defaultChecked={defaultChecked}
      onCheckedChange={
        onChange ? (details) => onChange(details.checked === true) : undefined
      }
      disabled={disabled}
    >
      <ChakraCheckbox.HiddenInput />
      <ChakraCheckbox.Control />
      {children && <ChakraCheckbox.Label>{children}</ChakraCheckbox.Label>}
    </ChakraCheckbox.Root>
  );
}
