export interface User {
    userId: number;
    firstName: string;
    lastName: string;
    email: string;
    address: string;
    phoneNumber: string;
}

export interface RegisterData {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    address: string;
    phoneNumber: string;
}

export interface UserContextState {
    users: User[];
    logged: boolean;
    currentUser: User;
    modal: boolean;
    updateCurrentUser: (user: User) => void;
    loginUser: (user: User) => void;
    logoutUser: () => void;
    currentTab: string;
    addUser: (user: User) => void;
    updateUser: (id: number, user: User) => void;
    removeUser: (id: number) => void;
    updateAccountTab: () => void;
    displayModal: (b: boolean) => void;
}
