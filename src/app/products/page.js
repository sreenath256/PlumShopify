// app/page.js or app/products/page.js

import { shopifyFetch } from "../../lib/shopify";
import Link from 'next/link';



export default async function HomePage() {
  const query = `{
    products(first: 10) {
      edges {
        node {
          id
          title
          handle
            images(first: 1) {
              edges {
                node {
                  url
                  altText
                }
              }
            }
            variants(first: 1) {
              edges {
                node {
                  price {
                    amount
                  }
                }
              }
            }
        }
      }
    }
  }`;

  const data = await shopifyFetch(query);
  const products = data?.products?.edges ?? [];
  console.log("Fetched products:", products);

  return (
    <div>
      <h1>Products</h1>

      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map(({ node: product }) => {
          const handle = product.handle; // Shopify uses 'handle' as the slug

          return (
            <li key={product.id}>
              <Link href={`/products/${handle}`}>
                <div className="cursor-pointer bg-white border rounded-lg p-4 shadow-md hover:shadow-lg transition-shadow duration-300">
                  <img
                    src={product.images?.edges[0]?.node?.url}
                    alt={product.images?.edges[0]?.node?.altText || product.title}
                    className="w-full h-60 object-cover rounded-md mb-3"
                  />
                  <h2 className="text-lg font-semibold text-gray-800 truncate">{product.title}</h2>
                  <p className="text-indigo-600 font-bold mt-1">
                    ₹{product.variants?.edges[0]?.node?.price?.amount || '0.00'}
                  </p>
                 
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
