// components/shared/ConfigurableTabs.tsx
"use client";
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useState } from 'react';

export type TabItem = {
  label: string;
  value: string;
  content: React.ReactNode;
};

type ConfigurableTabsProps = {
  tabs: TabItem[];
  defaultValue?: string;
  className?: string;
};

const CustomTabs: React.FC<ConfigurableTabsProps> = ({
  tabs,
  defaultValue,
  className
}) => {
  const [activeTab, setActiveTab] = useState(defaultValue || tabs[0].value);

  return (
    <Tabs
      value={activeTab}
      onValueChange={setActiveTab}
      defaultValue={activeTab}
      className={className}
    >
      <TabsList className="bg-accent text-accent-foreground inline-flex h-12 w-fit lg:w-120 items-center justify-center rounded-lg p-1">
        {tabs.map((tab) => (
          <TabsTrigger key={tab.value} value={tab.value} className=' text-[14px] font-semibold'>
            {tab.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {tabs.map((tab) => (
        <TabsContent key={tab.value} value={tab.value}>
          {tab.content}
        </TabsContent>
      ))}
    </Tabs>
  );
};

export default CustomTabs;