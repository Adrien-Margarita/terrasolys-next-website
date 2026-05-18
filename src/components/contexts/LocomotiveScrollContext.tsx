"use client";

import LocomotiveScroll from "locomotive-scroll";
import React from "react";
import { usePathname } from "next/navigation";

export type LocomotiveScrollContextType = {
  locomotive: null | LocomotiveScroll;
};

const LocomotiveScrollContext = React.createContext<LocomotiveScrollContextType>({
  locomotive: null
});

type Props = {
  children: React.ReactNode;
};

export function LocomotiveScrollProvider({
  children
}: Props) {
  const pathname = usePathname();

  const [locomotiveScrollContextValue, setLocomotiveScrollContextValue] = React.useState<LocomotiveScrollContextType>({
    locomotive: null
  });

  React.useEffect(() => {
    setLocomotiveScrollContextValue({
      locomotive: new LocomotiveScroll({
        lenisOptions: {
          duration: 3
        }
      })
    });
  }, []);
  React.useEffect(() => {
    locomotiveScrollContextValue.locomotive?.scrollTo(0, {
      duration: 0.1
    });
  }, [pathname, locomotiveScrollContextValue]);

  return (
    <LocomotiveScrollContext.Provider value={locomotiveScrollContextValue}>
      {children}
    </LocomotiveScrollContext.Provider>
  );
}

export default LocomotiveScrollContext;
