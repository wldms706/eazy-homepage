// Cal stores this account and its Korean event slug in decomposed Unicode.
// Keep the exact published paths; NFC-looking equivalents return 404.
const CAL_ACCOUNT = '정지은-jje-0w1hqe'.normalize('NFD');
export const SETUP_CAL_LINK = `${CAL_ACCOUNT}/60min`;
export const FIT_CAL_LINK = `${CAL_ACCOUNT}/${'fit-컨설팅'.normalize('NFD')}`;
