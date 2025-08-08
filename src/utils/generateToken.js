const jwt = require("jsonwebtoken");

async function generateJWT(payload) {
  let token = jwt.sign(payload, process.env.JWT_SECREST, {expiresIn});
  return token;
}
async function verifyJWT(token) {
  try {
    let data = await jwt.verify(token, "jwtsecrretkey");
    return data;
  } catch (error) {
    return false;
  }
}
async function decodeJWT(token) {
  try {
    const decoded = jwt.decode(token, "jwtsecrretkey");
    return decoded;
  } catch (error) {
    return false;
  }
}
module.exports = { generateJWT, verifyJWT, decodeJWT };
