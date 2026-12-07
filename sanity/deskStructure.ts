import type {StructureResolver} from 'sanity/structure';
import {TagIcon} from '@sanity/icons/Tag';
import {CaseIcon as BriefcaseIcon} from '@sanity/icons/Case';
import {BulbOutlineIcon} from '@sanity/icons/BulbOutline';
import {DocumentIcon} from '@sanity/icons/Document';

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Vantage content')
    .items([
      S.listItem()
        .title('Pages')
        .child(
          S.list()
            .title('Pages')
            .items([
              S.listItem()
                .title('About page')
                .icon(DocumentIcon)
                .child(S.document().schemaType('aboutPage').documentId('aboutPage').title('About page')),
              S.listItem()
                .title('Home page')
                .icon(DocumentIcon)
                .child(S.document().schemaType('homePage').documentId('homePage').title('Home page')),
              S.listItem()
                .title('Pricing page')
                .icon(DocumentIcon)
                .child(S.document().schemaType('pricingPage').documentId('pricingPage').title('Pricing page')),
              S.listItem()
                .title('Services page')
                .icon(DocumentIcon)
                .child(S.document().schemaType('servicesPage').documentId('servicesPage').title('Services page')),
              S.listItem()
                .title('Industries page')
                .icon(DocumentIcon)
                .child(S.document().schemaType('industriesPage').documentId('industriesPage').title('Industries page')),
              S.listItem()
                .title('Solutions page')
                .icon(DocumentIcon)
                .child(S.document().schemaType('solutionsPage').documentId('solutionsPage').title('Solutions page')),
              S.documentTypeListItem('sitePageMetadata').title('Other page previews').icon(DocumentIcon),
              S.documentTypeListItem('industry').title('Industries'),
              S.documentTypeListItem('solution').title('Solutions'),
              S.documentTypeListItem('service').title('Services'),
            ]),
        ),
      S.listItem()
        .title('Projects')
        .icon(BriefcaseIcon)
        .child(S.documentTypeList('project').title('Projects & case studies')),
      S.listItem()
        .title('Insights')
        .icon(BulbOutlineIcon)
        .child(
          S.list()
            .title('Insights')
            .items([
              S.documentTypeListItem('insight').title('Articles'),
              S.documentTypeListItem('insightCategory').title('Categories').icon(TagIcon),
            ]),
        ),
    ]);
