import env from 'dotenv'
// require('dotenv').config()
import envvar from 'env-var'

env.config()
// const { get } = require('env-var')

export const envs = {
    PORT: envvar.get('PORT').required().asPortNumber(),
    PUBLIC_PATH: envvar.get('PUBLIC_PATH').default('public').asString()
}

// module.exports = {
//     envs
// }
