const DOMAIN = "plumstoriesweb.myshopify.com";
const STOREFRONT_ACCESS_TOKEN = "a83de30de86080eaa54bc9de58bbfc06";

export async function shopifyFetch(query, variables = {}) {
  const res = await fetch(`https://${DOMAIN}/api/2023-04/graphql.json`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": STOREFRONT_ACCESS_TOKEN,
    },
    body: JSON.stringify({ query, variables }),
  });

  const json = await res.json();
  if (json.errors) {
    console.error("Shopify API Error:", json.errors);
  }
  return json.data;
}
