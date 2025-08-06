// app/products/[handle]/page.js
import { redirect } from 'next/navigation';

export default function ProductPage({ params }) {
  const { handle } = params;
  
  // Redirect to your Shopify store's default product page
  redirect(`https://plumstoriesweb.myshopify.com/products/${handle}`);
  
}