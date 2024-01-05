import FeatureCard from "./FeatureCard";
import { FaHandsClapping, FaComputer, FaPeopleGroup, FaWaveSquare, FaLightbulb } from 'react-icons/fa6';
import { PiVirtualReality } from 'react-icons/pi'

export default function Features() {
  return (
    <div className=" bg-opacity-30 bg-indigo-200 dark:bg-opacity-0  dark:text-white p-12 flex flex-col items-center justify-center mx-auto">
      <h1 className="text-5xl mb-4">We are interdisciplinary </h1>
      <h2 className="text-xl mb-12">Our research includes a variety of topics</h2>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-12">
        <FeatureCard 
          hoverColor="#004074" // color code equivalent of bg-yellow-400
          icon={ <span className="text-3xl"><FaComputer/></span>}
          title="Accessible interaction design"
          id="accessible-interaction-design"
        />
        <FeatureCard 
          hoverColor="#004074" // color code equivalent of bg-yellow-400
          icon={<span className="text-3xl"><PiVirtualReality/></span>}
          title="Extended reality"
          id="extended-reality"
        />
        <FeatureCard 
          hoverColor="#004074" // color code equivalent of bg-yellow-400
          icon={<span className="text-3xl"><FaWaveSquare/></span>}
          title="Sonic interaction design"
          id="sonic-interaction-design"
        />
        <FeatureCard 
          hoverColor="#004074" // color code equivalent of bg-yellow-400
          icon={<span className="text-3xl"><FaHandsClapping/></span>}
          title="Haptic interfaces"
          id="haptic-interfaces"
        />
        <FeatureCard 
          hoverColor="#004074" // color code equivalent of bg-yellow-400
          icon={<span className="text-3xl"><FaPeopleGroup/></span>}
          title="Participatory design"
          id="participatory-design"
        />
        <FeatureCard 
          hoverColor="#004074" // color code equivalent of bg-yellow-400
          icon={<span className="text-3xl"><FaLightbulb/></span>}
          title="Multisensory interactions"
          id="multisensory-interactions"
        />

        {/* Add other cards similarly */}
      </div>
    </div>
  );
}
