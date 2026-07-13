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

const RegisterButton = styled.button`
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

const RegisterForm: FC = () => {
    const [firstName, setFirstname] = useState<string>("");
    const [lastName, setLastname] = useState<string>("");
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [address, setAddress] = useState<string>("");
    const [phoneNumber, setPhoneNumber] = useState<string>("");
    const [error, setError] = useState<string>("");

    const { loginUser } = useContext(Context) as UserContextState;

    const navigate = useNavigate();

    const handleRegister = async () => {
        const newUser = {
            firstName,
            lastName,
            email,
            password,
            address,
            phoneNumber,
        };

        try {
            const res = await api.post<User>("/users/register", newUser);
            const user = res.data;

            localStorage.setItem("curUserI", String(user.userId));
            loginUser(user);
            localStorage.setItem("curUserL", "true");
            navigate("/shop");
            setError("");
        } catch (e) {
            if (e && typeof e === "object" && "response" in e) {
                const axiosError = e as { response?: { data?: { message?: string } } };
                setError(axiosError.response?.data?.message ?? "No se pudo completar el registro");
            } else {
                setError("No se pudo completar el registro");
            }
        }
    };

    return (
        <Container>
            <Label>Nombres</Label>
            <Input value={firstName} onChange={(e) => setFirstname(e.target.value)} />
            <Label>Apellidos</Label>
            <Input value={lastName} onChange={(e) => setLastname(e.target.value)} />
            <Label>Correo electronico</Label>
            <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <Label>Contraseña</Label>
            <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
            <Label>Direccion</Label>
            <Input value={address} onChange={(e) => setAddress(e.target.value)} />
            <Label>Telefono</Label>
            <Input value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} />
            {error && <ErrorMessage>{error}</ErrorMessage>}
            <RegisterButton onClick={handleRegister}>Registrarme</RegisterButton>
        </Container>
    );
};

export default RegisterForm;
