import * as roleService from "../mongoDBservice/roleService.mjs";

const getMenu = async (req, res) => {
    // console.log("getMenu执行了一次");
    const id = Number(req.params.id);
    if (id === 1) {
        //一定要加await，等查询之后在用
        const menuSupperManager = await roleService.getMenu()
        res.status(200).send(menuSupperManager[0]);
    }
}

const roleList = async (req, res) => {
    try {
        const searchCondition = {...req.body}
        //查询数据
        const result = await roleService.roleList(searchCondition)
        res.status(200).json({code: 0, data: result});
    } catch (err) {
        console.log(err);
        res.status(500).json({error: err});
    }
}
const changeOneRoleData = async (req, res) => {
    await roleService.commonModifyData(req)
    res.status(200).json({});
}
const createOneRoleData = async (req, res) => {
    await roleService.AddRoleData(req.body)
    res.status(200).json({});
}
const deleteRoleData = async (req, res) => {
    await roleService.commonDeleteData(req.params.id)
    res.status(200).json({});
}

export {
    getMenu,
    roleList,
    changeOneRoleData,
    createOneRoleData,
    deleteRoleData,
};
