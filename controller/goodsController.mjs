import * as goodsService from "../mongoDBservice/goodsService.mjs";

const goodsList = async (req, res) => {
    console.log(req.body)
    const searchCondition = {...req.body}
    const result = await goodsService.goodsList(searchCondition)
    res.status(200).json({code: 0, data: result});
}

export {goodsList};
