import {defineConfig} from 'sanity';
import {structureTool} from 'sanity/structure';
import {schemaTypes} from './sanity/schemas';
import {structure} from './sanity/deskStructure';

export default defineConfig({
  name: 'vantage',
  title: 'Vantage Studio',
  projectId: 'f79xyvxj',
  dataset: 'production',
  plugins: [structureTool({structure})],
  schema: {types: schemaTypes},
});
