"use client";

import { motion } from 'framer-motion';
import React, { useState } from 'react';

export type Tab = {
    id: string;
    label: string;
};

type AnimatedTabsProps = {
    onTabChange?: (newActiveTab: Tab) => void;
};

// 1. accessible interaction design
// 2. extended reality
// 3. sonic interaction design
// 4. haptic interfaces
// 5. participatory design
// 6. multisensory interactions
const tabs: Tab[] = [
    { id: 'all', label: 'All' },
    { id: 'accessible-interaction-design', label: 'Accessible Interaction Design' },
    { id: 'extended-reality', label: 'Extended Reality' },
    { id: 'sonic-interaction-design', label: 'Sonic Interaction Design' },
    { id: 'haptic-interfaces', label: 'Haptic Interfaces' },
    { id: 'participatory-design', label: 'Participatory Design' },
    { id: 'multisensory-interactions', label: 'Multisensory Interactions' },
];

const AnimatedTabs: React.FC<AnimatedTabsProps> = ( {onTabChange }) => { 

    const [activeTab, setActiveTab] = useState(tabs[0]);

    const handleTabChange = (newTab: Tab) => {
        setActiveTab(newTab);
        onTabChange?.(newTab);
    }

    return (
        <div className='flex overflow-x-auto p-4 bg-black bg-opacity-10 rounded-lg'>
        <div className="flex space-x-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => handleTabChange(tab)}
              className={`${
                activeTab.id === tab.id ? "" : "hover:text-black/50 dark:hover:text-white/60"
              } relative rounded-full px-3 py-1.5 text-sm font-medium  outline-gray-400 transition focus-visible:outline-2`}
              style={{
                WebkitTapHighlightColor: "transparent",
              }}
            >
              {activeTab.id === tab.id && (
                <motion.span
                  layoutId="bubble"
                  className="absolute inset-0 z-10 bg-white mix-blend-difference"
                  style={{ borderRadius: 9999 }}
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              {tab.label}
            </button>
          ))}
        </div>
        </div>
      );

};

export default AnimatedTabs;