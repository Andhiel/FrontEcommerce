import { useState, type FC } from "react";
import styled from "styled-components";
import { api } from "../../Services/api";

const Overlay = styled.div`
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 10;
`;

const Box = styled.div`
    background-color: ${(props) => props.theme.body};
    color: ${(props) => props.theme.text};
    border-radius: 5px;
    padding: 25px;
    width: 320px;
    box-shadow: 0 0 20px 5px rgba(0, 0, 0, 0.3);
`;

const Title = styled.h3`
    margin-top: 0;
`;

const Input = styled.input`
    width: 95%;
    font-size: 18px;
    padding: 5px;
    padding-inline: 8px;
    margin-bottom: 15px;
    color: ${(props) => props.theme.text};
    outline: 1px solid ${(props) => props.theme.border};
    background: transparent;
    border: none;
`;

const ButtonRow = styled.div`
    display: flex;
    gap: 10px;
`;

const Button = styled.button`
    flex: 1;
    border: none;
    background-color: #047d40;
    color: white;
    padding: 12px;
    cursor: pointer;
`;

const CancelButton = styled(Button)`
    background-color: gray;
`;

const ErrorMessage = styled.p`
    color: #d32f2f;
    font-weight: bold;
`;

interface UpdateModalProps {
    userId: number;
    isOpen: boolean;
    toggle: () => void;
}

const UpdateModal: FC<UpdateModalProps> = ({ userId, isOpen, toggle }) => {
    const [password, setPassword] = useState<string>("");
    const [error, setError] = useState<string>("");

    if (!isOpen) {
        return null;
    }

    const handleUpdatePassword = async () => {
        try {
            await api.put(`/users/${userId}`, { password });
            setPassword("");
            setError("");
            toggle();
        } catch {
            setError("No se pudo actualizar la contraseña");
        }
    };

    return (
        <Overlay onClick={toggle}>
            <Box onClick={(e) => e.stopPropagation()}>
                <Title>Cambiar contraseña</Title>
                <Input
                    type="password"
                    placeholder="Nueva contraseña"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                {error && <ErrorMessage>{error}</ErrorMessage>}
                <ButtonRow>
                    <CancelButton onClick={toggle}>Cancelar</CancelButton>
                    <Button onClick={handleUpdatePassword}>Guardar</Button>
                </ButtonRow>
            </Box>
        </Overlay>
    );
};

export default UpdateModal;
