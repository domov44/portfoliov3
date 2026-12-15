import React from "react";
import styles from "./Text.module.css";

type TextProps = React.HTMLAttributes<HTMLParagraphElement> & {
  variant?: string;
  textalign?: React.CSSProperties['textAlign'];
  maxwidth?: string;
  fontfamily?: string;
};

const Text = ({
  variant = "default",
  textalign = "left",
  className,
  id,
  onClick,
  children,
  maxwidth,
  fontfamily,
  ...restProps
}: TextProps) => {
  const combinedClassName = `${styles.text} ${styles[variant]} ${className || ""}`;

  const inlineStyles = {
    textAlign: textalign,
    maxWidth: maxwidth,
    fontFamily: fontfamily,
  };

  return (
    <p
      className={combinedClassName}
      style={inlineStyles}
      id={id}
      onClick={onClick}
      {...restProps}
    >
      {children}
    </p>
  );
};

export default Text;
