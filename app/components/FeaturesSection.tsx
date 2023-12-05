import FeatureCard from "./FeatureCard";
import { FaHandsClapping, FaComputer, FaPeopleGroup, FaWaveSquare, FaLightbulb } from 'react-icons/fa6';
import { PiVirtualReality } from 'react-icons/pi'

export default function Features() {
  return (
    <div className="   dark:bg-opacity-10 dark:bg-black dark:text-white p-12 flex flex-col items-center justify-center mx-auto">
      <h1 className="text-5xl mb-4">We are interdisciplinary </h1>
      <h2 className="text-xl mb-12">Our research includes a variety of topics</h2>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-12">
        <FeatureCard 
          hoverColor="#004074" // color code equivalent of bg-yellow-400
          icon={ <span className="text-3xl"><FaComputer/></span>}
          title="Accessible interaction design"
        />
        <FeatureCard 
          hoverColor="#004074" // color code equivalent of bg-yellow-400
          icon={<span className="text-3xl"><PiVirtualReality/></span>}
          title="Extended reality"
        />
        <FeatureCard 
          hoverColor="#004074" // color code equivalent of bg-yellow-400
          icon={<span className="text-3xl"><FaWaveSquare/></span>}
          title="Sonic interaction design"
        />
        <FeatureCard 
          hoverColor="#004074" // color code equivalent of bg-yellow-400
          icon={<span className="text-3xl"><FaHandsClapping/></span>}
          title="Haptic interfaces"
        />
        <FeatureCard 
          hoverColor="#004074" // color code equivalent of bg-yellow-400
          icon={<span className="text-3xl"><FaPeopleGroup/></span>}
          title="Participatory design"
        />
        <FeatureCard 
          hoverColor="#004074" // color code equivalent of bg-yellow-400
          icon={<span className="text-3xl"><FaLightbulb/></span>}
          title="Multisensory interactions"
        />

        {/* Add other cards similarly */}
      </div>
    </div>
  );
}
