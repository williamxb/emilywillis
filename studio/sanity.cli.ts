import { defineCliConfig } from 'sanity/cli'
import { dataset, projectId } from './project'

export default defineCliConfig({
  api: { projectId, dataset },
  deployment: { appId: 'vp7whimn6jbowuz2n460tuqz', autoUpdates: true },
})
