import {fileURLToPath} from 'node:url';
export default { agentRules:false, devIndicators:false, outputFileTracingRoot:fileURLToPath(new URL('.',import.meta.url)) };
