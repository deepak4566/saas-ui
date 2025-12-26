export const useTranslations = () => (key: string) => key;
export const getTranslations = async () => (key: string) => key;
export const getLocale = async () => "en";
export const setRequestLocale = () => {};
export const getMessagesForLocale = async () => ({});
export type Locale = "en";
export const routing = {
    locales: ["en"],
    defaultLocale: "en",
};
export const LocaleLink = "a";
export const localeRedirect = (args?: any) => {};
export const createNavigation = () => ({
    Link: "a",
    redirect: () => {},
    usePathname: () => "",
    useRouter: () => ({ push: () => {}, replace: () => {} }),
});
