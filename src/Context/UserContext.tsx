import { createContext, useState, type ReactNode, type FC } from "react";
import type { User, UserContextState } from "../Types/User";

interface ProviderProps {
    children: ReactNode;
}

const emptyUser: User = {
    userId: 0,
    firstName: "",
    lastName: "",
    email: "",
    address: "",
    phoneNumber: "",
};

// Crear contexto para el estado del usuario
export const Context = createContext<UserContextState | null>(null);

export const UserProvider: FC<ProviderProps> = ({ children }) => {
    // Estado de usuarios
    const [users, setUsers] = useState<User[]>([]);
    // Estado de inicio de sesion
    const [logged, setLogged] = useState<boolean>(false);
    // Estado de la pestana actual
    const [currentTab, setCurrentTab] = useState<string>("1");
    // Estado del modal
    const [modal, setModal] = useState<boolean>(false);
    // Estado del usuario actual
    const [currentUser, setCurrentUser] = useState<User>(emptyUser);

    // Agregar un usuario nuevo (ya creado en el backend) a la lista local
    const addUser = (user: User) => {
        setUsers([...users, user]);
    };

    // Actualizar un usuario existente en la lista local
    const updateUser = (id: number, user: User) => {
        setUsers(users.map((u) => (u.userId === id ? user : u)));
    };

    // Eliminar un usuario
    const removeUser = (id: number) => {
        setUsers(users.filter((user: User) => user.userId !== id));
    };

    // Actualizar la pestana de la cuenta
    const updateAccountTab = () => {
        if (currentTab === "1") {
            setCurrentTab("2");
        } else {
            setCurrentTab("1");
        }
    };

    // Iniciar sesion del usuario
    const loginUser = (user: User) => {
        setLogged(true);
        setCurrentUser(user);
    };

    // Actualizar el usuario actual
    const updateCurrentUser = (user: User) => {
        setCurrentUser(user);
    };

    // Cerrar sesion del usuario
    const logoutUser = () => {
        setLogged(false);
        setCurrentUser(emptyUser);
        localStorage.removeItem("curUserI");
        localStorage.removeItem("curUserL");
    };

    // Mostrar u ocultar el modal
    const displayModal = (b: boolean) => {
        setModal(b);
    };

    return (
        <Context.Provider
            value={{
                users,
                addUser,
                updateUser,
                removeUser,
                currentTab,
                updateAccountTab,
                logged,
                loginUser,
                logoutUser,
                currentUser,
                updateCurrentUser,
                displayModal,
                modal,
            }}
        >
            {children}
        </Context.Provider>
    );
};
