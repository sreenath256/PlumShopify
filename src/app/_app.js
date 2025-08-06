import { ShopifyProvider } from '@shopify/hydrogen-react'

function MyApp({ Component, pageProps }) {
  return (
    <ShopifyProvider
      storeDomain="plumstoriesweb.myshopify.com"
      storefrontToken="a83de30de86080eaa54bc9de58bbfc06"
      storefrontApiVersion="2023-07"
    >
      <Component {...pageProps} />
    </ShopifyProvider>
  )
}

export default MyApp
