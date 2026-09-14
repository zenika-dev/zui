import React from "react";
import { ChakraProvider } from "@chakra-ui/react";
import { system } from "./system";

interface ZuiProviderProps {
  children: React.ReactNode;
}

export function ZuiProvider({ children }: ZuiProviderProps) {
  return <ChakraProvider value={system}>{children}</ChakraProvider>;
}
