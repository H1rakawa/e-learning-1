"use client";

import React, {
  type PropsWithChildren,
  useContext,
  useEffect,
  useState,
  createContext,
} from "react";

const langs = ["vi", "en", "ko"];

export interface AppContextType {
  locale: "vi" | "en" | "ko";
  setLocale: (locale: "vi" | "en" | "ko") => void;
}

export const AppContext = createContext<AppContextType>({
  locale: "vi",
  setLocale: () => {},
});
export const useAppContext = () => useContext(AppContext);

export const AppContextProvider: React.FC<PropsWithChildren> = ({
  children,
}) => {
  const [locale, setLocale] = useState<"vi" | "en" | "ko">("vi");

  useEffect(() => {
    const currentLocale = langs.includes(window.location.pathname.split("/")[1])
      ? window.location.pathname.split("/")[1]
      : "vi";

    setLocale(currentLocale as "vi" | "en" | "ko");
  }, []);

  return (
    <AppContext.Provider value={{ locale, setLocale }}>
      {children}
    </AppContext.Provider>
  );
};
