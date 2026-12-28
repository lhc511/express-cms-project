import * as departmentService from "../mongoDBservice/departmentService.mjs";

const departmentList = async (req, res) => {
    try {
        const searchCondition = {...req.body}
        //查询数据
        const result = await departmentService.departmentList(searchCondition)
        res.status(200).json({code: 0, data: result});
    } catch (err) {
        console.log(err);
        res.status(500).json({error: err});
    }
}

export {departmentList};
