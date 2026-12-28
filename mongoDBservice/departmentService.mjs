import DataModule from "../module/index.mjs";
import returnSearchInfo from "../util/returnSearchInfo.mjs";

const departmentList = async searchCondition => {
    //查询数据
    return await returnSearchInfo(searchCondition, DataModule.departmentListShow)
};

export {departmentList};
