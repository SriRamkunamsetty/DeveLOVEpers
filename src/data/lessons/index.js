import web from './web.js'
import code from './code.js'
import data from './data.js'
import ai from './ai.js'
import life from './life.js'
import llm from './llm.js'
import threat from './threat.js'
import tools from './tools.js'
import review from './review.js'
import jobs from './jobs.js'
import kotlin from './kotlin.js'
import flutter from './flutter.js'
import awsCloud from './aws-cloud.js'
import gcpCloud from './gcp-cloud.js'
import azureCloud from './azure-cloud.js'

export const LESSONS = { ...web, ...code, ...data, ...ai, ...life, ...llm, ...threat, ...tools, ...review, ...jobs, ...kotlin, ...flutter, ...awsCloud, ...gcpCloud, ...azureCloud }
// which courses can run their examples inside the browser
export const RUNS = { 'html-css': 'html', javascript: 'js', python: 'python', sql: 'sql', dsa: 'python', stats: 'python' }
