import { useState, useContext, type FC } from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import { api } from "../../../Services/api";
import { Context } from "../../../Context/UserContext";
import type { User, UserContextState } from "../../../Types/User";

const Container = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 20px;
`;

const Label = styled.label`
    font-weight: bold;
    margin: 10px;
    text-align: left;
`;

const Input = styled.input`
    font-size: 20px;
    width: 95%;
    padding: 5px;
    padding-inline: 8px;
    margin-bottom: 15px;
    color: ${(props) => props.theme.text};
    outline: 1px solid ${(props) => props.theme.border};
    border: none;
    background: transparent;
`;

const LoginButton = styled.button`
    border: none;
    background: #047d40;
    padding: 15px;
    font-size: 20px;
    color: white;
    cursor: pointer;
    width: 100%;
    &:hover {
        box-shadow: inset 0 0 10px 10px rgba(0, 0, 0, 0.3);
    }
`;

const ErrorMessage = styled.p`
    color: #d32f2f;
    font-weight: bold;
`;

const LoginForm: FC = () => {
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [error, setError] = useState<boolean>(false);

    const { loginUser } = useContext(Context) as UserContextState;

    const navigate = useNavigate();

    const handleLogin = async () => {
        const login = {
            email,
            password,
        };

        try {
            const res = await api.post<User>("/users/login", login);
            const user = res.data;

            if (user) {
                localStorage.setItem("curUserI", String(user.userId));
                loginUser(user);
                localStorage.setItem("curUserL", "true");
                navigate("/shop");
                setError(false);
            } else {
                setError(true);
            }
        } catch {
            setError(true);
        }
    };

    return (
        <Container>
            <Label>Correo electronico</Label>
            <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="correo@ejemplo.com"
            />
            <Label>Contraseña</Label>
            <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="********"
            />
            {error && <ErrorMessage>Correo o contraseña incorrectos</ErrorMessage>}
            <LoginButton onClick={handleLogin}>Iniciar sesion</LoginButton>
        </Container>
    );
};

export default LoginForm;
