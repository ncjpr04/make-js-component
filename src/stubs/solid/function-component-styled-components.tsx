import { Component } from "solid-js";
import { styled } from "solid-styled-components";

interface ComponentNameProps { }

const Title = styled.div`
	font-size: x-large;
	font-weight: bold;
`;

const ComponentName: Component<ComponentNameProps> = (props) => {
    return <Title>Hello ComponentName</Title>;
};

export default ComponentName;
