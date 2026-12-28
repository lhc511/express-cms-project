// 中间件定义:Express 对中间件的定义非常直接：
// 中间件就是一个函数，它接收 req、res 和 next 三个参数，并且通过 app.use() 或 app.METHOD()（如 app.get、app.post）注册到 Express 应用中。

// 在express框架中，app.get('/',fun(req,res,next),fun1(req,res)) 中的fun()就是中间件
//     当访问路由/时会 通过next参数函数的方式 依次调用响应get请求方法中的  函数 ，方fun执行中效用next函数时，会接续执行fun1，此时fun1中没有调用next函数，就会结束

// next()不是普通函数，而是 Express 提供的流程控制函数。调用它表示“当前中间件完成前置任务，请继续执行下一个中间件”

// 中间件执行流程:会在next处直接执行下一个中间件（执行next函数之前的代码）
// 【1】中间件1 开始
// 【2】中间件2 开始
// 【3】最终路由处理中
// 【4】中间件2 结束
// 【5】中间件1 结束（这行会在所有后续中间件之后才执行）

// next() 后的代码	会在后面所有中间件都执行完（或者某个中间件直接结束响应）之后，再以洋葱模型的顺序反向执行

const express = require('express');
const {login} = require("./controller/userController.mjs");
const app = express();

app.use(express.json())

// 中间件1          use会在所有的请求方式中执行，但是执行到顺序跟在 文件中代码的位置有关，next函数的规则在请求方式和use方法之适用
app.use((req, res, next) => {
    console.log('【1】中间件1 开始');
    next();  // 调用下一个中间件
    console.log('【5】中间件1 结束（这行会在所有后续中间件之后才执行）');
});

//当请求方式不同的时候只会执行一个请求方式中的逻辑，此处post请求执行后就不会执行get方法的请求了
// app.post当在这里用post请求那么下面的app.use就不会执行
// app.post('/l', login, (req, res, next) => {
//     next()        //但是当调用了next方法就会执行下面的use方法了
// })

// 中间件2
app.use((req, res, next) => {
    console.log('【2】中间件2 开始');
    next();
    console.log('【4】中间件2 结束');
});

// 中间件3（最终路由）
app.get('/', (req, res) => {
    console.log('【3】最终路由处理中');
    res.send('Hello World');
});

app.post('/1', (req, res) => {
    console.log(req.body);
    res.send(req.body || {msg: "空"});

});

// app.listen(3000, () => console.log('Server running on port 3000'));