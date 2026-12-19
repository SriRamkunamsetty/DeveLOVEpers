// Central artwork registry for all 46 built-in courses, 7 Home direction panels, and 21 job role cards.
// Uses static ES imports so Vite inlines every asset cleanly (including vite-plugin-singlefile builds).

// Existing SVG covers
import kotlinAndroid from '../assets/kotlin-android.svg'
import flutter from '../assets/flutter.svg'
import awsCloud from '../assets/cloud-aws-cover.svg'
import gcpCloud from '../assets/cloud-gcp-cover.svg'
import azureCloud from '../assets/cloud-azure-cover.svg'

// AI-generated WebP course covers (780x300)
import htmlCss from '../assets/covers/html-css.webp'
import javascript from '../assets/covers/javascript.webp'
import react from '../assets/covers/react.webp'
import node from '../assets/covers/node.webp'
import aiBasics from '../assets/covers/ai-basics.webp'
import ml from '../assets/covers/ml.webp'
import genai from '../assets/covers/genai.webp'
import agents from '../assets/covers/agents.webp'
import claudeCode from '../assets/covers/claude-code.webp'
import deepLearning from '../assets/covers/deep-learning.webp'
import mlops from '../assets/covers/mlops.webp'
import llmSecurity from '../assets/covers/llm-security.webp'
import soc from '../assets/covers/soc.webp'

// Bespoke vector course covers (720x240)
import cti from '../assets/covers/cti.svg'
import secureCodeReview from '../assets/covers/secure-code-review.svg'
import netBasics from '../assets/covers/net-basics.svg'
import security from '../assets/covers/security.svg'
import sql from '../assets/covers/sql.svg'
import pythonData from '../assets/covers/python-data.svg'
import stats from '../assets/covers/stats.svg'
import dataviz from '../assets/covers/dataviz.svg'
import excel from '../assets/covers/excel.svg'
import powerbi from '../assets/covers/powerbi.svg'
import warehouse from '../assets/covers/warehouse.svg'
import etl from '../assets/covers/etl.svg'
import bigdata from '../assets/covers/bigdata.svg'
import systemDesign from '../assets/covers/system-design.svg'
import testing from '../assets/covers/testing.svg'
import mobile from '../assets/covers/mobile.svg'
import terminal from '../assets/covers/terminal.svg'
import cProg from '../assets/covers/c-prog.svg'
import python from '../assets/covers/python.svg'
import java from '../assets/covers/java.svg'
import dsa from '../assets/covers/dsa.svg'
import git from '../assets/covers/git.svg'
import aws from '../assets/covers/aws.svg'
import devops from '../assets/covers/devops.svg'
import uiux from '../assets/covers/uiux.svg'
import hackathon from '../assets/covers/hackathon.svg'
import openSource from '../assets/covers/open-source.svg'
import interview from '../assets/covers/interview.svg'

// Home "Choose your direction" decorative panel SVGs
import panelWeb from '../assets/panels/web.svg'
import panelAi from '../assets/panels/ai.svg'
import panelSecurity from '../assets/panels/security.svg'
import panelData from '../assets/panels/data.svg'
import panelProgramming from '../assets/panels/programming.svg'
import panelCloud from '../assets/panels/cloud.svg'
import panelCareer from '../assets/panels/career.svg'

export const COURSE_ART = {
  'html-css': htmlCss,
  javascript,
  react,
  node,
  'ai-basics': aiBasics,
  ml,
  genai,
  agents,
  'claude-code': claudeCode,
  'deep-learning': deepLearning,
  mlops,
  'llm-security': llmSecurity,
  cti,
  'secure-code-review': secureCodeReview,
  'net-basics': netBasics,
  soc,
  sql,
  'python-data': pythonData,
  stats,
  dataviz,
  excel,
  powerbi,
  warehouse,
  etl,
  bigdata,
  'system-design': systemDesign,
  testing,
  mobile,
  'kotlin-android': kotlinAndroid,
  flutter,
  terminal,
  'c-prog': cProg,
  python,
  java,
  dsa,
  git,
  aws,
  'aws-cloud': awsCloud,
  'gcp-cloud': gcpCloud,
  'azure-cloud': azureCloud,
  devops,
  security,
  uiux,
  hackathon,
  'open-source': openSource,
  interview,
}

export const PANEL_ART = {
  Web: panelWeb,
  AI: panelAi,
  Security: panelSecurity,
  Data: panelData,
  Programming: panelProgramming,
  Cloud: panelCloud,
  Career: panelCareer,
}

// Each of the 21 job roles maps 1:1 to a unique course cover illustration.
export const ROLE_ART = {
  'full-stack-developer': react,
  'frontend-developer': htmlCss,
  'backend-developer': node,
  'software-engineer': dsa,
  'mobile-app-developer': mobile,
  'android-developer': kotlinAndroid,
  'flutter-developer': flutter,
  'qa-engineer': testing,
  'data-analyst': dataviz,
  'data-engineer': etl,
  'data-scientist': pythonData,
  'ai-engineer': genai,
  'ml-engineer': ml,
  'cybersecurity-engineer': security,
  'soc-analyst': soc,
  'ai-security-engineer': llmSecurity,
  'cloud-engineer': awsCloud,
  'google-cloud-engineer': gcpCloud,
  'azure-cloud-engineer': azureCloud,
  'devops-engineer': devops,
  'ui-ux-designer': uiux,
}
