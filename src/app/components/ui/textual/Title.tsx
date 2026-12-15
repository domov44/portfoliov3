import React, { forwardRef } from "react";
import styles from "./Title.module.css";

type TitleProps = React.PropsWithChildren<{
  data_cy?: string;
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  className?: string;
  onClick?: React.MouseEventHandler<HTMLHeadingElement>;
}>;

const Title = forwardRef<HTMLHeadingElement, TitleProps>(({
  data_cy,
  level = 1,
  className = "",
  onClick,
  children,
}, ref) => {
  const HeadingTag = (`h${level}` as 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6');

  const dynamicClasses = [
    styles.title,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <HeadingTag
      className={dynamicClasses}
      data-cy={data_cy}
      ref={ref}
      onClick={onClick}
    >
      {children}
    </HeadingTag>
  );
});

export default Title;
