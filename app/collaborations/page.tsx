import React from 'react';
import CollaborationCard from './collaborationCard';
import { Navigation } from '../components/nav';
import Footer from '../footer/footer';

const organizations = [
  {
    name: 'Nordic SMC',
    url: 'https://nordicsmc.create.aau.dk/',
    iconSrc: 'nordicsmc.png',
    iconAlt: 'Nordic SMC collaboration',
  },
  {
    name: 'Microsoft Research',
    url: 'https://www.microsoft.com/en-us/research/',
    iconSrc: 'msresearch.jpg',
    iconAlt: 'Microsoft Research collaboration',
  },
  {
    name: 'Copenhagen Hearing and Balance Center, Rigshospitalet',
    url: 'https://www.rigshospitalet.dk/afdelinger-og-klinikker/hovedorto/oere-naese-halskirurgi/enheder-og-laboratorier/Sider/center-for-hoerelse-og-balance.aspx',
    iconSrc: '/chbc.jpg',
    iconAlt: 'Copenhagen Hearing and Balance Center, Rigshospitalet Collaboration',
  },
  {
    name: 'The Royal Danish Academy of Music',
    url: 'https://dkdm.dk/en/',
    iconSrc: '/rdam.jpg',
    iconAlt: 'Det Kongelige Danske Musikkonservatorium Collaboration',
  },
  
];

const Collaborations = () => {
  return (
    <div className=' min-h-screen'>
    <Navigation />
    <div className=" pt-20 p-8 rounded-lg">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-center text-xl font-semibold leading-8 text-gray-900 dark:text-white mb-4 border-b-2">
          We have collaborated with
        </h2>
        <div>
          <div className="flex flex-wrap justify-center">
            {organizations.map((org, index) => (
              <CollaborationCard
                key={index}
                name={org.name}
                url={org.url}
                iconSrc={org.iconSrc}
                iconAlt={org.iconAlt}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
    <Footer />
    </div>
  );
};

export default Collaborations;

