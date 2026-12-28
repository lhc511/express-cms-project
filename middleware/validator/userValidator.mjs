import {body, param} from "express-validator";
import validator from "./errorBack.mjs";
import User from "../../module/index.mjs"
//对于 export default，导入时的名称完全由你决定，你可以写任何合法的变量名：


//validator是从其他文件导入的函数
const register = validator([
    //body就是postman或者前端传来的数据
    //validator将整个数组包起来
    // withMessage("用户名不能为空")    自定义错误信息修改下方err输出中的message信息  isLength({min: 3}用户名长度不小于三
    // bail()方法:若验证通过则代码继续进行，不通过则停止执行

    body("name").notEmpty().withMessage("111").bail().isLength({min: 3}).withMessage("用户名长度不能小于3").bail(),   //验证username是否为空
    body('password')
        .notEmpty().withMessage('密码不能为空').bail()
        .isLength({min: 5, max: 12}).withMessage("长度不得小于5").bail(),

    body('phone')
        .custom(async val => {
            if (val){
                //从目标模型中找到   phone 为 传入的val值。
                const phoneValidate = await User.UserModule.findOne({phone: val})//查找需要时间。
                if (phoneValidate) {
                    // findOne 查到了这个手机号 → phoneValidate 有值
                    // 于是 return Promise.reject('手机号已被注册')
                    // custom 的 async 函数返回了一个 rejected 的 Promise
                    // express-validator 内部 await 这个 Promise 时会抛出 reason（相当于异常冒泡），它捕获后把 '手机号已被注册' 记作校验错误
                    // 因为链尾有 .bail()，这条校验失败后就不再执行后面的校验器
                    return Promise.reject('手机号已被注册')
              }
            }
        }).bail(),
])

const login = validator([
    body("name").notEmpty().withMessage("111").bail().isLength({min: 3}).withMessage("用户名长度不能小于3"),   //验证username是否为空
    body('password')
        .notEmpty().withMessage('密码不能为空').bail()
])

// 新增:校验 URL 参数 id
const getUserInfo = validator([
  param('id').notEmpty().withMessage('id 不能为空').isInt().withMessage('id 必须是数字')
])
console.log('getUserInfo:', getUserInfo)
//注意，当bail验证失败后就不会继续执行后续的代码，而是直接返回错误，只有成功后通过调用next函数才会执行后续的
// 逻辑功能   在导入的validator函数中将验证规则传入并执行，在执行(通过验证)过后 调用next()函数才能执行中间件。

export {register, login,getUserInfo}
//当所有验证通过前往userController中的login属性