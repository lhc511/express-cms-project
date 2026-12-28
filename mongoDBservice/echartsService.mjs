import DataModule from "../module/index.mjs";

const echartsSale = async () => {
    return await DataModule.singleGoodSale.find()
};
const echartsCount = async () => {
    return await DataModule.singleGoodCount.find()
};
const echartsFavor = async () => {
    return await DataModule.singleGoodFavor.find()
};
const echartsAddressSale = async () => {
    return await DataModule.differentCityCountData.find()
};

export {echartsSale, echartsCount, echartsFavor, echartsAddressSale};
