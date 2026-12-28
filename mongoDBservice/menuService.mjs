import DataModule from "../module/index.mjs";

const menuList = async () => {
    const deliverList = []
    const menuSupperManager = await DataModule.SupperMenuModule.find()
    // console.log(menuSupperManager[0].data)
    for (const menu of menuSupperManager[0].data) {
        deliverList.push(menu)
    }
    return deliverList
};

export {menuList};
