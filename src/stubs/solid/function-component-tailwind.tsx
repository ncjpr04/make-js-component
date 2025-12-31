import { Component } from "solid-js";

interface ComponentNameProps { }

const ComponentName: Component<ComponentNameProps> = (props) => {
    return <div class="text-lg font-bold">Hello ComponentName</div>;
};

export default ComponentName;
