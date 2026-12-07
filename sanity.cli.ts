import 'dotenv/config';
import {defineCliConfig} from 'sanity/cli';

export default defineCliConfig({
  api: {
    projectId: process.env.PUBLIC_SANITY_PROJECT_ID || 'missing-project-id',
    dataset: process.env.PUBLIC_SANITY_DATASET || 'production',
  },
  deployment: {
    appId: 'o6vb16c64uad5059ff2mk9dj',
  },
});
