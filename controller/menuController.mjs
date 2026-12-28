import * as menuService from "../mongoDBservice/menuService.mjs";

const menuList = async (req, res) => {
    const deliverList = await menuService.menuList()
    res.json({data: {list: deliverList}});
}

export {menuList};
