import { useState } from "react";
import { Outlet } from "react-router";

import {
  Locale,
  NRTProvider
} from "@thenoughtyfox/noughty-tours-web-sdk/react";

import { client } from "./noughty/client";
import { useNRTNavigation } from "./noughty/navigation";

// Rendered by the router (see index.tsx), so router hooks such as
// useNavigate and useBlocker inside useNRTNavigation have a router to use.
export default function Layout() {
  const navigation = useNRTNavigation();
  const [locale, setLocale] = useState<Locale>(
    () => (localStorage.getItem("locale") as Locale | null) ?? "de"
  );

  const changeLocale = (next: Locale) => {
    localStorage.setItem("locale", next);
    setLocale(next);
  };

  return (
    <NRTProvider
      client={client}
      navigation={navigation}
      locale={locale}
      messages={{
        en: { "dashboard.projects": "Our Tours" }
      }}
      onLocaleChange={changeLocale}
      documentTitle={title => `${title} · Acme`}
    >
      <Outlet />
    </NRTProvider>
  );
}
