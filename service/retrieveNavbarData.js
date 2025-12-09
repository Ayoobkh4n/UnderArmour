import data from '../data.json';

const getDesktopNav = () => {
    const { images, navMenu } = data.navbar;
    return { images, navMenu };
};

const getMobileNav = () => {
    const { images, navMenu, mobileExtras, drawerLinks } = data.navbar;
    return { images, navMenu, mobileExtras, drawerLinks };
};

export { getDesktopNav, getMobileNav };