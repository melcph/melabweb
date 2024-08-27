// organizations.ts

import { getCollaborationImageUrl } from "@/utils/urlHelpers";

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
        iconSrc: getCollaborationImageUrl("nordicsmc.png"),
        iconAlt: "Nordic SMC Collaboration",
    },
    {
        name: "The Royal Danish Academy of Music",
        url: "https://dkdm.dk/en/",
        iconSrc: getCollaborationImageUrl("rdam.jpg"),
        iconAlt: "Det Kongelige Danske Musikkonservatorium Collaboration",
    },
    {
        name: "SMC Network",
        url: "https://smcnetwork.org/",
        iconSrc: getCollaborationImageUrl("smcnetwork.png"),
        iconAlt: "SMC Network Collaboration",
    },
];

export const industrial: Organization[] = [
    {
        name: "Microsoft Research",
        url: "https://www.microsoft.com/en-us/research/",
        iconSrc: getCollaborationImageUrl("msresearch.jpg"),
        iconAlt: "Microsoft Research Collaboration",
    },
    {
        name: "GN Group",
        url: "https://www.gn.com/",
        iconSrc: getCollaborationImageUrl("gn.jpg"),
        iconAlt: "GN Group Collaboration",
    },
    {
        name: "Heka VR",
        url: "https://www.hekavr.com/",
        iconSrc: getCollaborationImageUrl("hekavr.png"),
        iconAlt: "Heka VR Collaboration",
    },
];

export const publicSector: Organization[] = [
    {
        name: "Region H",
        url: "https://www.regionh.dk/",
        iconSrc: getCollaborationImageUrl("RegionH.png"),
        iconAlt: "The Capital Region of Denmark Collaboration",
    },
    {
        name: "National Museum of Denmark",
        url: "https://en.natmus.dk/",
        iconSrc: getCollaborationImageUrl("natmus.jpg"),
        iconAlt: "National Museum of Denmark Collaboration",
    },
];

export const supporters: Organization[] = [
    {
        name: "Augustinus Fonden",
        url: "https://augustinusfonden.dk/",
        iconSrc: getCollaborationImageUrl("supporters/AugustinusFonden.png"),
        iconAlt: "Augustinus Fonden",
    },
    {
        name: "Erasmus+",
        url: "https://erasmus-plus.ec.europa.eu/",
        iconSrc: getCollaborationImageUrl("supporters/Erasmus.png"),
        iconAlt: "Erasmus+",
    },
    {
        name: "GN Foundation",
        url: "https://gnfoundation.dk/",
        iconSrc: getCollaborationImageUrl("supporters/GNFoundation.jpg"),
        iconAlt: "GN Foundation",
    },
    {
        name: "Innovation Fund Denmark",
        url: "https://gnfoundation.dk/",
        iconSrc: getCollaborationImageUrl("supporters/InnovationFundDenmark.png"),
        iconAlt: "Innovation Fund Denmark",
    },
    {
        name: "Marie Curie Actions",
        url: "https://marie-sklodowska-curie-actions.ec.europa.eu/",
        iconSrc: getCollaborationImageUrl("supporters/MarieCurieActions.jpg"),
        iconAlt: "Marie Curie Actions",
    },
    {
        name: "NordForsk",
        url: "https://www.nordforsk.org/",
        iconSrc: getCollaborationImageUrl("supporters/NordForsk.jpg"),
        iconAlt: "NordForsk",
    },
    {
        name: "Velux Foundations",
        url: "https://veluxfoundations.dk/en",
        iconSrc: getCollaborationImageUrl("supporters/VeluxFoundations.png"),
        iconAlt: "Velux Foundations",
    },
    {
        name: "Velux Stiftung",
        url: "https://veluxstiftung.ch/",
        iconSrc: getCollaborationImageUrl("supporters/VeluxStiftung.png"),
        iconAlt: "Velux Stiftung",
    },
];

export const sections = [
    { title: "Academic Institutions", organizations: academic },
    { title: "Industrial Partners", organizations: industrial },
    { title: "Public Sector", organizations: publicSector },
    { title: "With the support of", organizations: supporters },
];
