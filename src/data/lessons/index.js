import web from './web.js'
import code from './code.js'
import data from './data.js'
import ai from './ai.js'
import life from './life.js'
import llm from './llm.js'
import threat from './threat.js'
import tools from './tools.js'
import jobs from './jobs.js'

export const LESSONS = { ...web, ...code, ...data, ...ai, ...life, ...llm, ...threat, ...tools, ...jobs }
// which courses can run their examples inside the browser
export const RUNS = { 'html-css': 'html', javascript: 'js', python: 'python', sql: 'sql', dsa: 'python', stats: 'python' }
