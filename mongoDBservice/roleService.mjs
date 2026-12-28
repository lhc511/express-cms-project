import DataModule from "../module/index.mjs";
import returnSearchInfo from "../util/returnSearchInfo.mjs";

const getMenu = async () => {
    return await DataModule.SupperMenuModule.find()
}

const roleList = async searchCondition => {
    return await returnSearchInfo(searchCondition, DataModule.roleListShow)
}

const AddRoleData = async sourceObj => {
    const newData = {...sourceObj}
    const menuList = newData.menuList


    // 拿到数据库里的整棵菜单树
    const menuDoc = (await DataModule.SupperMenuModule.find().lean())[0]
    const allMenus = menuDoc.data   // 第一层菜单数组

    const filterMenuTree = (menus, selectedIds) => {
        return menus.map((menu) => {
            // 递归筛 children
            // filterMenuTree(menu.children, selectedIds)会返回一个存放 目标节点对象 的数组
            const filteredChildren = menu.children?.length
                ? filterMenuTree(menu.children, selectedIds)//会返回一个包含所有选中子节点的数组2
                : []

            // 如果 selectedIds 中包含菜单中的id
            const isSelfSelected = selectedIds.includes(menu.id)
            //有无被选中的菜单
            const hasSelectedChild = filteredChildren.length > 0

            // 自己命中 或 孩子里有命中 → 保留
            if (isSelfSelected || hasSelectedChild) {
                return {
                    ...menu,
                    //对menu对象中的children进行重写覆盖。
                    children: filteredChildren.length > 0 ? filteredChildren : null,
                }
            }
            //没有找到 返回null进入数组
            return null
        }).filter(Boolean)   // 去掉 null
    }

    const targetMenu = filterMenuTree(allMenus, menuList)
    console.dir(targetMenu, {depth: null})
    //找到最后一条数据
    const lastData = await DataModule.roleListShow.findOne().sort({'id': -1})
    const lastId = lastData.id ? lastData.id + 1 : 1
    const Obj = {
        ...newData,
        id: lastId,
        menulist: targetMenu
    }
    await DataModule.roleListShow.create(Obj)
}

const commonAddData = async sourceObj => {
    const newData = {...sourceObj}
    // console.log(sourceObj)
    const menu = await DataModule.UserModule.find()
    // console.log(menu)
    //找到最后一条数据
    const lastData = await DataModule.roleListShow.findOne().sort({'id': -1})
    const lastId = lastData.id ? lastData.id + 1 : 1
    const Obj = {
        ...newData,
        id: lastId
    }
    await DataModule.roleListShow.create(Obj)
}
const commonModifyData = async req => {
    const {menuList, ...newData} = {...req.body}
    console.log(newData)
    newData.updatedAt = new Date();
    const allMenus = (await DataModule.SupperMenuModule.find().lean())[0].data

    const _filterMenuTree = (menus, selectedIds) => {
        return menus.map((menu) => {
            const filteredChildren = menu.children?.length ?
                _filterMenuTree(menu.children, selectedIds) : []
            const isSelfSelected = selectedIds.includes(menu.id)
            const hasSelectedChild = filteredChildren.length > 0
            if (isSelfSelected || hasSelectedChild) {
                return {
                    ...menu,
                    // >0表示 嵌套层，另外一个表示叶子节点
                    children: filteredChildren.length > 0 ? filteredChildren : null,
                }
            }
            return null
        })
            .filter(Boolean)   // ④ 去掉 null
    }
    const menulist = _filterMenuTree(allMenus, menuList)
    console.log(menulist)
    // console.dir(menulist,{depth: null})
    const Id = req.params.id;
    await DataModule.roleListShow.updateOne({id: Id}, {
        $set: {
            ...newData,
            menulist: menulist,
        }
    })
}

const commonDeleteData = async id => {
    await DataModule.roleListShow.deleteOne({id: id})
}

export {getMenu, roleList, AddRoleData, commonAddData, commonModifyData, commonDeleteData};
