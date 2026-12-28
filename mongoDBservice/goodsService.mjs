import DataModule from "../module/index.mjs";
import returnSearchInfo from "../util/returnSearchInfo.mjs";

const goodsList = async searchCondition => {
    // const goodListShows = await DataModule.goodListShow.find()
    return await returnSearchInfo(searchCondition, DataModule.goodListShow)
};

export {goodsList};
