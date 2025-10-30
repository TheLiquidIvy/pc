import { Fragment } from "react";

interface AlternatingTextProps {
  text: string;
  className?: string;
}

export function AlternatingText({ text, className = "" }: AlternatingTextProps) {
  const words = text.split(" ");
  
  return (
    <span className={className}>
      {words.map((word, index) => (
        <Fragment key={index}>
          <span className={index % 2 === 0 ? "text-primary" : "text-accent"}>
            {word}
          </span>
          {index < words.length - 1 && " "}
        </Fragment>
      ))}
    </span>
  );
}
