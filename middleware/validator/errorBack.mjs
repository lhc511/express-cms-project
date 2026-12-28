import {validationResult} from "express-validator";

//此处是一个箭头函数    validator是参数   参数为userValidator.mjs文件中传入的数组(即验证的规则)
//格式是 validator = [ValidationChain, ValidationChain, ValidationChain]————每个 ValidationChain 就是"一条对某个字段的校验规则"。
//body("name").notEmpty().withMessage(...).bail().isLength(...) 这一串链式调用，
// 返回的是 express-validator 的 ValidationChain 对象。它不是普通函数，而是一个对象，身上有 .run(req) 方法。
export default validator => {
    //上个中间件所有的 验证的结果 都存放在validator数组中
    return async (req, res, next) => {
        /** run(req) 做三件事：
         从 req（body/params/query/...）取出该字段的值,在写验证器规则时就决定了哪些对象里有对应字段
            比如:body("name")就说明body中有name字段
         依次执行链上的校验器（notEmpty、isLength、custom...）
         把结果（通过/失败、错误信息）挂载到 req 对象内部，并且返回一个 Promise
         伪代码，实际库用 Symbol
          req.__validationErrors = []   // 第一次 run 时初始化

          // 每条规则跑完，失败就 push
          req.__validationErrors.push({
            type: 'field',
            value: val,
            msg: '用户名长度不能小于3',
            path: 'name',
            location: 'body',
          })
         validationResult(req)  做的就是读这个属性、包成对象返回**/
        await Promise.all(validator.map((item) => item.run(req)))
        //Promise.all(promiseArray)
        //Promise.all 接收一个 Promise 数组，返回一个新的 Promise。
        //这个新 Promise 的行为：
        //当数组中 所有 Promise 都成功（resolve） 时，新 Promise 也会成功，并且 resolve 的值是一个数组，包含每个 Promise 的结果（这里我们不太关心结果，只关心它们执行完毕）。
        //如果 任何一个 Promise 失败（reject）（例如验证规则内部抛出异常），那么 Promise.all 返回的 Promise 会立即以那个错误原因 reject，并停止等待其他 Promise。

        // 上一行跑完所有规则后，错误信息已经存进 req 内部了（express-validator 用 Symbol 键挂在 req 上，你看不见）。
        // romise reject = 程序出错了（抛异常）
        // 校验不通过 = 业务上的"这个字段不合格"，是正常结果，不是异常
        // express-validator 的设计是：字段校验不通过，run(req) 的 Promise 依然 resolve，只是把"这条不通过"记录到 req 上。所以 Promise.all 根本不会因为"notEmpty 没满足"而 reject。
        const errors = validationResult(req)
        if (!errors.isEmpty()) {//errors.isEmpty()：当有报错时errors会返回内容。.isEmpty()会为false，当为空时返回true
            return res.status(401).json({errors: errors.array()});
        }
        next()
        console.log(errors)  //下面为输出
        // errors: [{  type: 'field',
        //             value: undefined,
        //             msg: 'Invalid value',
        //             path: 'username',
        //             location: 'body'}]}

    }
}