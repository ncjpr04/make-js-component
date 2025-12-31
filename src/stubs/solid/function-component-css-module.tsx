import { Component } from "solid-js";
import styles from "./ComponentName.module.css";

interface ComponentNameProps { }

const ComponentName: Component<ComponentNameProps> = (props) => {
    return <div class={styles.ComponentName}>Hello ComponentName</div>;
};

export default ComponentName;
