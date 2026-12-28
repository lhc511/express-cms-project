import * as echartsService from "../mongoDBservice/echartsService.mjs";

const echartsSale = async (req, res) => {
    const list = await echartsService.echartsSale()
    res.send({code: 0, data: list});
}
const echartsCount = async (req, res) => {
    const list = await echartsService.echartsCount()
    res.send({code: 0, data: list});
}
const echartsFavor = async (req, res) => {
    const list = await echartsService.echartsFavor()
    // console.log('echartsSale:',list)
    res.send({code: 0, data: list});
}
const echartsAddressSale = async (req, res) => {
    const list = await echartsService.echartsAddressSale()
    console.log('echartsSale:',list)
    res.send({code: 0, data: list});
}
const echartsTop10 = async (req, res) => {
    res.send('echartsTop10')
}

export {echartsSale, echartsCount, echartsFavor, echartsAddressSale, echartsTop10};
