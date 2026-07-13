import { useContext, useState, type FC } from "react";
import styled from "styled-components";
import { api } from "../../Services/api";
import { Context } from "../../Context/UserContext";
import type { User, UserContextState } from "../../Types/User";
import UpdateModal from "../UpdateModal/UpdateModal";

const Container = styled.div`
    display: flex;
    justify-content: center;
    padding: 30px;
`;

const Form = styled.form`
    display: flex;
    flex-direction: column;
    padding-inline: 25px;
    padding-bottom: 10px;
    width: 100%;
    max-width: 500px;
`;

const InputWrapper = styled.div`
    width: 100%;
    margin: 5px;
    text-align: center;
`;

const Label = styled.label`
    font-weight: bold;
    font-size: 18px;
    margin-block: 10px;
    text-align: left;
    display: block;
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

const ButtonWrapper = styled.div`
    width: 100%;
    text-align: center;
`;

const Button = styled.button`
    width: 100%;
    border: none;
    background-color: #047d40;
    color: white;
    padding: 15px;
    font-size: 18px;
    cursor: pointer;
`;

const PasswordButton = styled.button`
    width: 100%;
    border: none;
    background: transparent;
    text-decoration: underline;
    color: ${(props) => props.theme.text};
    padding: 10px;
    font-size: 16px;
    cursor: pointer;
`;

const SuccessMessage = styled.p`
    color: #047d40;
    font-weight: bold;
    text-align: center;
`;

const AccountDetails: FC = () => {
    const { currentUser, updateCurrentUser } = useContext(Context) as UserContextState;

    const [firstName, setFirstName] = useState<string>(currentUser.firstName);
    const [lastName, setLastName] = useState<string>(currentUser.lastName);
    const [email, setEmail] = useState<string>(currentUser.email);
    const [address, setAddress] = useState<string>(currentUser.address);
    const [phoneNumber, setPhoneNumber] = useState<string>(currentUser.phoneNumber);
    const [success, setSuccess] = useState<boolean>(false);
    const [passwordModalOpen, setPasswordModalOpen] = useState<boolean>(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const { data } = await api.put<User>(`/users/${currentUser.userId}`, {
                firstName,
                lastName,
                email,
                address,
                phoneNumber,
            });
            updateCurrentUser(data);
            setSuccess(true);
        } catch (error) {
            console.error("No se pudo actualizar el usuario", error);
        }
    };

    return (
        <Container>
            <Form onSubmit={handleSubmit}>
                <InputWrapper>
                    <Label>Nombres</Label>
                    <Input value={firstName} onChange={(e) => setFirstName(e.target.value)} />
                </InputWrapper>
                <InputWrapper>
                    <Label>Apellidos</Label>
                    <Input value={lastName} onChange={(e) => setLastName(e.target.value)} />
                </InputWrapper>
                <InputWrapper>
                    <Label>Correo electronico</Label>
                    <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                </InputWrapper>
                <InputWrapper>
                    <Label>Direccion</Label>
                    <Input value={address} onChange={(e) => setAddress(e.target.value)} />
                </InputWrapper>
                <InputWrapper>
                    <Label>Telefono</Label>
                    <Input value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} />
                </InputWrapper>
                {success && <SuccessMessage>Datos actualizados correctamente</SuccessMessage>}
                <ButtonWrapper>
                    <Button type="submit">Guardar cambios</Button>
                    <PasswordButton type="button" onClick={() => setPasswordModalOpen(true)}>
                        Cambiar contraseña
                    </PasswordButton>
                </ButtonWrapper>
            </Form>
            <UpdateModal
                userId={currentUser.userId}
                isOpen={passwordModalOpen}
                toggle={() => setPasswordModalOpen(!passwordModalOpen)}
            />
        </Container>
    );
};

export default AccountDetails;
