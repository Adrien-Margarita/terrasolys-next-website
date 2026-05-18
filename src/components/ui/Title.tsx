import React from "react";

export type TitleProps = {
  as: React.ElementType;
  elements: {
    text: React.ReactNode;
    colored?: boolean;
  }[];
  variant?: "light" | "dark";
} & React.DetailedHTMLProps<React.HTMLAttributes<HTMLHeadingElement>, HTMLHeadingElement>;

export default function Title({
  as: Tag,
  elements,
  variant = "light",
  ...rest
}: TitleProps) {
  return (
    <Tag {...rest}>
      {elements.map((element, index) => (
        <span
          key={index}
          className={`${element.colored ? "text-primary" : (
            variant === "light" ? "text-white" : "text-secondary"
          )}`}
        >
          {element.text}
        </span>
      ))}
    </Tag>
  );
}
