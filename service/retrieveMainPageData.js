import data from '../data.json';

const getMainPageData = () => {
    const { hero: { heroRedirect, heroPoster, heroVideo, mobileHeroPoster, mobileHeroVideo }, callout } = data.mainPage;
    return { heroRedirect, heroPoster, heroVideo, mobileHeroPoster, mobileHeroVideo, callout };
};

export { getMainPageData }