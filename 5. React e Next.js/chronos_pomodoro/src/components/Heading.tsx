import styles from "./Heading.module.css";

type HeadingProps = {
  children: HTMLButtonElement | string;
};

export default function Heading({ children }: HeadingProps) {
  return <h1 className={styles.heading}>{children}</h1>;
}
