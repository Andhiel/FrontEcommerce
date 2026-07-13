import { useContext, useEffect, useState, type FC } from "react";
import styled from "styled-components";
import { api } from "../../Services/api";
import { Context } from "../../Context/UserContext";
import type { User, UserContextState } from "../../Types/User";
import ProfileNavigation from "../ProfileNavigation/ProfileNavigation";
import AccountDetails from "../AccountDetails/AccountDetails";
import PastOrders from "../PastOrders/PastOrders";

const Container = styled.div`
    min-height: calc(100vh - 100px);
    background-color: ${(props) => props.theme.background};
    color: ${(props) => props.theme.text};
`;

const ReceiptWrapper = styled.div`
    margin-top: 10px;
    background-color: ${(props) => props.theme.background};
    height: fit-content;
    box-shadow: 0 0 10px 2px rgba(0, 0, 0, 0.2);
`;

const UserProfile: FC = () => {
    const { currentTab, updateCurrentUser } = useContext(Context) as UserContextState;

    const id: number = Number(localStorage.getItem("curUserI"));
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        api.get<User>(`/users/${id}`).then((res) => {
            const userData = res.data;
            if (userData) {
                updateCurrentUser(userData);
                setLoading(false);
            }
        });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [id]);

    if (loading) {
        return <Container>Cargando perfil...</Container>;
    }

    return (
        <Container>
            <ProfileNavigation />
            <ReceiptWrapper>{currentTab === "1" ? <AccountDetails /> : <PastOrders />}</ReceiptWrapper>
        </Container>
    );
};

export default UserProfile;
