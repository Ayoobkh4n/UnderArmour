import data from '../data.json';

const getFooterData = () => {
    const { images, links, payment, list, aboutList, social, copyright } = data.footer;
    return { images, links, payment, list, aboutList, social, copyright };
};

export { getFooterData }