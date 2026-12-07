import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
}

export default function Card({ children, className = "" }: CardProps) {
  return (
    <div className={`bg-slate-50 p-6 m-3 border border-slate-300 rounded-lg shadow ${className}`}>
      {children}
    </div>
  );
}