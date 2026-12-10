import styles from "./Container.module.css";

interface ContainerProps {
  children: React.ReactNode;
  containerStyle: "container" | "container-fluid";
}

export default function Container({
  children,
  containerStyle,
}: ContainerProps) {
  return (
    <div className={styles[containerStyle]}>
      <div>{children}</div>
    </div>
  );
}
