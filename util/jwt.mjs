import jwt from 'jsonwebtoken';
import {promisify} from 'util';
import {uuid} from "../config/config.mjs";

const verify = promisify(jwt.verify);
const tojwt = promisify(jwt.sign)

// jwt.sign(
//   { userId: '123', username: 'admin' },   // payload  要放进 token 里的数据，通常是一个对象：
//             能放什么：/用户 id、用户名、角色/少量非敏感信息
//             绝对不能放：密码/手机号、身份证等敏感信息/大量数据

//   'my-secret-key',                        // 密钥  用来签名的密钥，是一个字符串（或私钥文件内容）。
                                    // 必须保密，泄露了别人就能伪造 token

//   { expiresIn: '7d' })                     // 选项 过期时间
// algorithm	签名算法	'HS256'（默认）、'RS256'
// issuer	签发者	'my-app'     等其他配置


const verifyToken = async (res,req,next) => {
    //此处的req.headers.authorization是 客户端发来的请求中 携带的请求头中的属性
    // console.log('AAAAAAAAA' + req.headers.authorization);
    const authHeader = req.headers.authorization;
    // console.log("authHeader:",authHeader);
    const token = authHeader ? authHeader.split("bearer ")[1] : null
    // const token = authHeader && authHeader.split(' ')[1];
    console.log(token);
    if (!token) {
        res.status(401).send("No token provided");
    }
    try {
        //会返回解密后的信息，即下方createToken时创建的用户信息和时间戳
        // verify 没有查数据库，它是从 token 自己身上解出来的,token中自带信息
        req.userInfo = await verify(token, uuid)
        // console.log("userInfo:",req.userInfo)
        next()         //会继续执行userController.list函数

    } catch (err) {
        console.log(err)
        res.status(402).json({error: "无效token"});
    }
}

//通过findone函数查询筛选出的用户信息  在userController中使用
const createToken = async userinfo => {
    return await tojwt(
        {userinfo},
        uuid,    //自己保存的密匙
        {
            expiresIn: 60 * 60 * 24 * 30         //一个月后验证过期。
        })
}

//导出到  userController.mjs中  user.mjs文件中
export {createToken, verifyToken,verify}
// //555是自己决定的 私钥         此处会给目标对象(第一个参数)注册一个token
// const token = jwt.sign({foo: 'hello'}, '555')
// console.log(token);
// //eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJmb28iOiJoZWxsbyIsImlhdCI6MTc3NTczMDMwMn0
// // .O9IAlxZETgdPAhFWDLE4FudGTLwD74rfwTL9DULgx20
// const jwts = jwt.verify(token, "555");     //(传入的token，需要验证的真实token)
// //process.env 是 Node.js 中用于访问 当前进程所有环境变量 的对象。
// // JWT_SECRET 是一个 自定义的变量名，用来存储 JWT（JSON Web Token）的 签名密钥。
// console.log(jwts);
// //{ foo: 'hello', iat: 1775732284 }    iat: 1775732284   为时间戳