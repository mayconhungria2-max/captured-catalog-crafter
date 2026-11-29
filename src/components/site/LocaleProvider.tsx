import type { ReactNode } from "react";
export function LocaleProvider({children}:{children:ReactNode}) {return children;}
export function useLocale() {return {prefs:{country:"ES",lang:"es-ES",currency:"EUR"},lang:"es-ES"};}
