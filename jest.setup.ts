import "@testing-library/jest-dom";
import React from "react";

jest.mock("sonner", () => ({
  toast: {
    success: jest.fn(),
    error: jest.fn()
  }
}));

jest.mock("framer-motion", () => ({
  motion: {
    tr: ({ children, ...props }: React.HTMLAttributes<HTMLTableRowElement>) => React.createElement("tr", props, children)
  }
}));
