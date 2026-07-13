import { useState, type FC } from "react";
import styled from "styled-components";
import LoginForm from "../Forms/LoginForm";
import RegisterForm from "../Forms/RegisterForm";

const Container = styled.div`
    display: flex;
    justify-content: center;
    color: ${(props) => props.theme.text};
`;

const Wrapper = styled.div`
    height: fit-content;
    width: 400px;
    margin-top: 50px;
    padding: 5px;
    border-radius: 5px;
    background-color: ${(props) => props.theme.body};
    box-shadow: 0 0 10px 3px rgba(0, 0, 0, 0.2);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
`;

const Tabs = styled.div`
    display: flex;
    justify-content: center;
    width: 100%;
    border-radius: 10px;
    color: ${(props) => props.theme.text};
`;

const TabButton = styled.button<{ active: boolean }>`
    border: none;
    flex: 1;
    padding: 15px;
    font-size: 18px;
    font-weight: ${(props) => (props.active ? "bold" : "normal")};
    cursor: pointer;
    background-color: ${(props) => (props.active ? props.theme.body : props.theme.background)};
    color: ${(props) => props.theme.text};
`;

const NewTabs: FC = () => {
    const [tab, setTab] = useState<"login" | "register">("login");

    return (
        <Container>
            <Wrapper>
                <Tabs>
                    <TabButton active={tab === "login"} onClick={() => setTab("login")}>
                        Iniciar sesion
                    </TabButton>
                    <TabButton active={tab === "register"} onClick={() => setTab("register")}>
                        Registrarme
                    </TabButton>
                </Tabs>
                {tab === "login" ? <LoginForm /> : <RegisterForm />}
            </Wrapper>
        </Container>
    );
};

export default NewTabs;
