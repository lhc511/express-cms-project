import crypto from 'crypto'

/**
 * 计算字符串的 MD5 哈希值
 * @param {string} str - 需要加密的原始字符串
 * @returns {string} - 32 位 MD5 哈希值（小写）
 */
const md5 = (str) => {
    return crypto.createHash('md5').update(str).digest('hex');
};
// 使用 Node.js 内置 crypto 模块，无需额外安装依赖。
// createHash('md5') 创建 MD5 哈希对象。
// update(str) 传入要计算的字符串（如果是密码，通常会加盐，但此处按你的需求直接使用原值）。
// digest('hex') 输出 16 进制格式的哈希字符串（32 位长度）。


export default md5;