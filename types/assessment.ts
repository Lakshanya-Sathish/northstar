import { ReactNode } from "react";

export interface Option {
  id: string;
  title: string;
  description: string;
  icon: ReactNode;
}

export interface Question {
  id: number;
  category: string;
  question: string;
  description: string;
  type: "single-choice" | "multi-choice";
  options: Option[];
}