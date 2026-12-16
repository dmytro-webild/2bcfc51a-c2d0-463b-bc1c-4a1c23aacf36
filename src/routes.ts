export interface Route {
  path: string;
  label: string;
  pageFile: string;
}

export const routes: Route[] = [
  { path: '/', label: 'Home', pageFile: 'HomePage' },
  { path: '/about-us', label: 'About Us', pageFile: 'AboutPage' },
  { path: '/raw-materials', label: 'Raw Materials', pageFile: 'RawMaterialsPage' },
  { path: '/products', label: 'Products', pageFile: 'ProductsPage' },
  { path: '/brands-and-partners', label: 'Brands & Partners', pageFile: 'BrandsAndPartnersPage' },
  { path: '/industries', label: 'Industries', pageFile: 'IndustriesPage' },
  { path: '/industries/footwear-manufacturing', label: 'Footwear Manufacturing', pageFile: 'FootwearManufacturingPage' },
  { path: '/industries/rubber-manufacturing', label: 'Rubber Manufacturing', pageFile: 'RubberManufacturingPage' },
  { path: '/industries/industrial-manufacturing', label: 'Industrial Manufacturing', pageFile: 'IndustrialManufacturingPage' },
  { path: '/applications', label: 'Applications', pageFile: 'ApplicationsPage' },
  { path: '/contact-us', label: 'Contact Us', pageFile: 'ContactPage' },
  { path: '/blog', label: 'Blog', pageFile: 'BlogPage' },
  { path: '/blog/:slug', label: 'Blog Post', pageFile: 'BlogPostPage' },
];
