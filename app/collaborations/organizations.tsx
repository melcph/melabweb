// organizations.ts

export type Organization = {
    name: string;
    url: string;
    iconSrc: string;
    iconAlt: string;
};

export const academic: Organization[] = [
    {
        name: "Nordic SMC",
        url: "https://nordicsmc.create.aau.dk/",
        iconSrc: "/images/collaborations/nordicsmc.png",
        iconAlt: "Nordic SMC Collaboration",
    },
    {
        name: "The Royal Danish Academy of Music",
        url: "https://dkdm.dk/en/",
        iconSrc: "/images/collaborations/rdam.jpg",
        iconAlt: "Det Kongelige Danske Musikkonservatorium Collaboration",
    },
    {
        name: "SMC Network",
        url: "https://smcnetwork.org/",
        iconSrc: "/images/collaborations/smcnetwork.png",
        iconAlt: "SMC Network Collaboration",
    },
];

export const industrial: Organization[] = [
    {
        name: "Microsoft Research",
        url: "https://www.microsoft.com/en-us/research/",
        iconSrc: "/images/collaborations/msresearch.jpg",
        iconAlt: "Microsoft Research Collaboration",
    },
    {
        name: "GN Group",
        url: "https://www.gn.com/",
        iconSrc: "/images/collaborations/gn.jpg",
        iconAlt: "GN Group Collaboration",
    },
    {
        name: "Heka VR",
        url: "https://www.hekavr.com/",
        iconSrc: "/images/collaborations/hekavr.png",
        iconAlt: "Heka VR Collaboration",
    },
];

export const publicSector: Organization[] = [
    {
        name: "Region H",
        url: "https://www.regionh.dk/",
        iconSrc: "/images/collaborations/RegionH.png",
        iconAlt: "The Capital Region of Denmark Collaboration",
    },
    {
        name: "National Museum of Denmark",
        url: "https://en.natmus.dk/",
        iconSrc: "/images/collaborations/natmus.jpg",
        iconAlt: "National Museum of Denmark Collaboration",
    },
];

export const supporters: Organization[] = [
    {
        name: "Augustinus Fonden",
        url: "https://augustinusfonden.dk/",
        iconSrc: "/images/collaborations/supporters/AugustinusFonden.png",
        iconAlt: "Augustinus Fonden",
    },
    {
        name: "Erasmus+",
        url: "https://erasmus-plus.ec.europa.eu/",
        iconSrc: "/images/collaborations/supporters/Erasmus.png",
        iconAlt: "Erasmus+",
    },
    {
        name: "GN Foundation",
        url: "https://gnfoundation.dk/",
        iconSrc: "/images/collaborations/supporters/GNFoundation.jpg",
        iconAlt: "GN Foundation",
    },
    {
        name: "Innovation Fund Denmark",
        url: "https://gnfoundation.dk/",
        iconSrc: "/images/collaborations/supporters/InnovationFundDenmark.png",
        iconAlt: "Innovation Fund Denmark",
    },
    {
        name: "Marie Curie Actions",
        url: "https://marie-sklodowska-curie-actions.ec.europa.eu/",
        iconSrc: "/images/collaborations/supporters/MarieCurieActions.jpg",
        iconAlt: "Marie Curie Actions",
    },
    {
        name: "NordForsk",
        url: "https://www.nordforsk.org/",
        iconSrc: "/images/collaborations/supporters/NordForsk.jpg",
        iconAlt: "NordForsk",
    },
    {
        name: "Velux Foundations",
        url: "https://veluxfoundations.dk/en",
        iconSrc: "/images/collaborations/supporters/VeluxFoundations.png",
        iconAlt: "Velux Foundations",
    },
    {
        name: "Velux Stiftung",
        url: "https://veluxstiftung.ch/",
        iconSrc: "/images/collaborations/supporters/VeluxStiftung.png",
        iconAlt: "Velux Stiftung",
    },
];

export const sections = [
    { title: "Academic Institutions", organizations: academic },
    { title: "Industrial Partners", organizations: industrial },
    { title: "Public Sector", organizations: publicSector },
    { title: "With the support of", organizations: supporters },
];
