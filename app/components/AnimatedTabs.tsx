"use client";

import { motion } from 'framer-motion';
import React, { useState } from 'react';

export type Tab = {
    id: string;
    label: string;
};

type AnimatedTabsProps = {
    tabs: Tab[];
    activeTab: Tab;
    onTabChange: (newActiveTab: Tab) => void;
};

const AnimatedTabs: React.FC<AnimatedTabsProps> = ( {tabs, activeTab, onTabChange }) => { 

  /*
    const [activeTab, setActiveTab] = useState(tabs[0]);

    const handleTabChange = (newTab: Tab) => {
        setActiveTab(newTab);
        onTabChange?.(newTab);
    }
    */

    return (
        <div className='flex overflow-x-auto p-4 bg-black bg-opacity-10 rounded-lg'>
        <div className="flex space-x-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab)}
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