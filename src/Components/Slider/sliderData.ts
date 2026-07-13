export type Slide = {
    id: number;
    title: string;
    description: string;
    bg: string;
};

export const sliderItems: Slide[] = [
    {
        id: 1,
        title: "Computadoras",
        description: "Consigue las mejores computadoras en oferta",
        bg: "#e35d6a",
    },
    {
        id: 2,
        title: "Perifericos",
        description: "Mouse, teclados y monitores para tu setup ideal",
        bg: "#2874a6",
    },
    {
        id: 3,
        title: "Componentes",
        description: "Arma tu PC con las mejores piezas del mercado",
        bg: "#1e8449",
    },
];
