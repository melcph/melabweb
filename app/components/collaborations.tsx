const organizations = [
  {
    name: "Nordic SMC",
    url: "https://nordicsmc.create.aau.dk/",
    iconSrc:
      "nordicsmc.png",
    iconAlt: "Nordic SMC collaboration",
  },
  {
    // Microsoft Research
    name: "Microsoft Research",
    url: "https://www.microsoft.com/en-us/research/",
    iconSrc: "msresearch.jpg",
    iconAlt: "Microsoft Research collaboration",
  },
  {
    name: "Copenhagen Hearing and Balance Centrem, Rigshospitalet",
    url: "https://www.rigshospitalet.dk/afdelinger-og-klinikker/hovedorto/oere-naese-halskirurgi/enheder-og-laboratorier/Sider/center-for-hoerelse-og-balance.aspx",
    iconSrc: "/chbc.jpg",
    iconAlt:
      "Copenhagen Hearing and Balance Centrem, Rigshospitalet Collaboration",
  },
  {
    // name: "Det Kongelig Danske Musikkonservatorium",
    name: "The Royal Danish Academy of Music",
    url: "https://dkdm.dk/en/",
    iconSrc: "/rdam.jpg",
    iconAlt: "Det Kongelig Danske Musikkonservatorium Collaboration",
  },
];

const Collaborations = () => {
  return (
    <>
    <div className="p-4 mt-24 mx-auto w-full md:w-1/2 border-t border-gray-700 dark:border-white">
    <h2 className="text-left text-lg font-semibold leading-8 text-gray-900 dark:text-white">
        We have collaborated with
    </h2>
      <div className="pb-24 mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto mt-10 mb-10 grid max-w-lg grid-cols-4 items-center gap-x-8 gap-y-10 sm:max-w-xl sm:grid-cols-6 sm:gap-x-10 lg:mx-0 lg:max-w-none lg:grid-cols-4">
            {organizations.map((org, index) => (
                <a className="col-span-2 max-h-12 w-full object-contain lg:col-span-1"
                    href={org.url}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                <img className=" shadow-lg dark:shadow-sm dark:shadow-white rounded-lg border border-transparent hover:transform hover:-translate-y-1 transition duration-300"
                src={org.iconSrc}
                alt={org.iconAlt}
                width={158*0.75}
                height={48*0.75}
            />
            </a>
            ))}
        
          
        </div>
      </div>
    </div>
    </>
  );
};

export default Collaborations;
