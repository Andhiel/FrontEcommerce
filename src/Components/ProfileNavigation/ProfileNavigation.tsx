import { useContext, type FC } from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import { Context } from "../../Context/UserContext";
import type { UserContextState } from "../../Types/User";

const Container = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    background-color: ${(props) => props.theme.altColor};
    padding: 30px 0;
`;

const GreetingName = styled.div`
    padding: 10px;
    display: flex;
    flex-direction: column;
    align-items: center;
`;

const GreetingInitials = styled.p`
    font-size: 3.5em;
    font-weight: bold;
    color: white;
    background-color: rgba(255, 255, 255, 0.2);
    border-radius: 50%;
    width: 90px;
    height: 90px;
    display: flex;
    align-items: center;
    justify-content: center;
`;

const Hi = styled.p`
    font-size: 18px;
    letter-spacing: 2px;
    color: white;
    margin: 5px 0 0 0;
`;

const Name = styled.p`
    font-size: 22px;
    font-weight: bold;
    letter-spacing: 3px;
    color: white;
    margin: 0;
`;

const Tabs = styled.div`
    display: flex;
    width: 350px;
    margin-top: 20px;
`;

const TabButton = styled.button<{ active: boolean }>`
    background-color: ${(props) => (props.active ? props.theme.body : "transparent")};
    color: ${(props) => (props.active ? props.theme.text : "white")};
    display: flex;
    flex: 1;
    padding: 10px;
    margin: 5px;
    border: none;
    text-decoration: none;
    cursor: pointer;
    font-size: 16px;
    box-shadow: 0 0 10px 2px rgba(0, 0, 0, 0.2);
    justify-content: center;
`;

const LogoutButton = styled.button`
    margin-top: 15px;
    background: transparent;
    border: 1px solid white;
    color: white;
    padding: 8px 16px;
    cursor: pointer;
`;

const ProfileNavigation: FC = () => {
    const { currentUser, currentTab, updateAccountTab, logoutUser } = useContext(
        Context
    ) as UserContextState;
    const navigate = useNavigate();

    const initials = `${currentUser.firstName.charAt(0)}${currentUser.lastName.charAt(0)}`.toUpperCase();

    const handleLogout = () => {
        logoutUser();
        navigate("/");
    };

    return (
        <Container>
            <GreetingName>
                <GreetingInitials>{initials}</GreetingInitials>
                <Hi>Hola,</Hi>
                <Name>
                    {currentUser.firstName} {currentUser.lastName}
                </Name>
            </GreetingName>
            <Tabs>
                <TabButton active={currentTab === "1"} onClick={updateAccountTab}>
                    Mis datos
                </TabButton>
                <TabButton active={currentTab === "2"} onClick={updateAccountTab}>
                    Mis pedidos
                </TabButton>
            </Tabs>
            <LogoutButton onClick={handleLogout}>Cerrar sesion</LogoutButton>
        </Container>
    );
};

export default ProfileNavigation;
