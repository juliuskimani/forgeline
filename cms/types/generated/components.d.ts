import type { Schema, Struct } from '@strapi/strapi';

export interface ProductBomItem extends Struct.ComponentSchema {
  collectionName: 'components_product_bom_items';
  info: {
    displayName: 'BOM Item';
    icon: 'list';
  };
  attributes: {
    material: Schema.Attribute.String;
    part: Schema.Attribute.String & Schema.Attribute.Required;
    partNumber: Schema.Attribute.String;
    quantity: Schema.Attribute.Integer &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          min: 1;
        },
        number
      >;
  };
}

export interface ProductFile extends Struct.ComponentSchema {
  collectionName: 'components_product_files';
  info: {
    displayName: 'Product File';
    icon: 'file';
  };
  attributes: {
    description: Schema.Attribute.Text;
    file: Schema.Attribute.Media<'files'> & Schema.Attribute.Required;
    fileName: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ProductIncludedDocument extends Struct.ComponentSchema {
  collectionName: 'components_product_included_documents';
  info: {
    displayName: 'Included Document';
    icon: 'file-text';
  };
  attributes: {
    description: Schema.Attribute.Text;
    name: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ProductManufacturingProcess extends Struct.ComponentSchema {
  collectionName: 'components_product_manufacturing_processes';
  info: {
    displayName: 'Manufacturing Process';
    icon: 'cog';
  };
  attributes: {
    description: Schema.Attribute.Text;
    name: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ProductTechnicalSpecification extends Struct.ComponentSchema {
  collectionName: 'components_product_technical_specifications';
  info: {
    displayName: 'Technical Specification';
    icon: 'bulletList';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    value: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ProductView extends Struct.ComponentSchema {
  collectionName: 'components_product_views';
  info: {
    displayName: 'Product View';
    icon: 'image';
  };
  attributes: {
    image: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    kind: Schema.Attribute.Enumeration<['render', 'drawing']> &
      Schema.Attribute.Required;
    label: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface RepeatableComponentPackageFeature
  extends Struct.ComponentSchema {
  collectionName: 'components_repeatable_component_package_features';
  info: {
    displayName: 'Process_Step';
  };
  attributes: {
    description: Schema.Attribute.Text;
    stepNumber: Schema.Attribute.Integer;
    title: Schema.Attribute.String;
  };
}

export interface RepeatableComponentPackagefeature
  extends Struct.ComponentSchema {
  collectionName: 'components_repeatable_component_packagefeatures';
  info: {
    displayName: 'packagefeature';
  };
  attributes: {
    description: Schema.Attribute.String;
    stepNumber: Schema.Attribute.Integer;
    title: Schema.Attribute.String;
  };
}

export interface RepeatableComponentSellingPoints
  extends Struct.ComponentSchema {
  collectionName: 'components_repeatable_component_selling_points';
  info: {
    displayName: 'sellingPoints';
  };
  attributes: {
    description: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface RepeatableComponentShowcase extends Struct.ComponentSchema {
  collectionName: 'components_repeatable_component_showcases';
  info: {
    displayName: 'showcase';
  };
  attributes: {
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    label: Schema.Attribute.String;
  };
}

export interface SharedMedia extends Struct.ComponentSchema {
  collectionName: 'components_shared_media';
  info: {
    displayName: 'Media';
    icon: 'file-video';
  };
  attributes: {
    file: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
  };
}

export interface SharedQuote extends Struct.ComponentSchema {
  collectionName: 'components_shared_quotes';
  info: {
    displayName: 'Quote';
    icon: 'indent';
  };
  attributes: {
    body: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface SharedRichText extends Struct.ComponentSchema {
  collectionName: 'components_shared_rich_texts';
  info: {
    description: '';
    displayName: 'Rich text';
    icon: 'align-justify';
  };
  attributes: {
    body: Schema.Attribute.RichText;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    description: '';
    displayName: 'Seo';
    icon: 'allergies';
    name: 'Seo';
  };
  attributes: {
    metaDescription: Schema.Attribute.Text & Schema.Attribute.Required;
    metaTitle: Schema.Attribute.String & Schema.Attribute.Required;
    shareImage: Schema.Attribute.Media<'images'>;
  };
}

export interface SharedSlider extends Struct.ComponentSchema {
  collectionName: 'components_shared_sliders';
  info: {
    description: '';
    displayName: 'Slider';
    icon: 'address-book';
  };
  attributes: {
    files: Schema.Attribute.Media<'images', true>;
  };
}

declare module '@strapi/strapi' {
  export namespace Public {
    export interface ComponentSchemas {
      'product.bom-item': ProductBomItem;
      'product.file': ProductFile;
      'product.included-document': ProductIncludedDocument;
      'product.manufacturing-process': ProductManufacturingProcess;
      'product.technical-specification': ProductTechnicalSpecification;
      'product.view': ProductView;
      'repeatable-component.package-feature': RepeatableComponentPackageFeature;
      'repeatable-component.packagefeature': RepeatableComponentPackagefeature;
      'repeatable-component.selling-points': RepeatableComponentSellingPoints;
      'repeatable-component.showcase': RepeatableComponentShowcase;
      'shared.media': SharedMedia;
      'shared.quote': SharedQuote;
      'shared.rich-text': SharedRichText;
      'shared.seo': SharedSeo;
      'shared.slider': SharedSlider;
    }
  }
}
