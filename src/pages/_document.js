// pages/_document.js
import React from "react"
import Document, { Html, Head, Main, NextScript } from "next/document"

class MyDocument extends Document {
  render() {
    return (
      <Html>
        <Head>
          <link rel="icon" type="image/png" href="/weaventra-favicon.png?v=2" />
          <link rel="shortcut icon" type="image/x-icon" href="/favicon.ico?v=2" />
          <link rel="apple-touch-icon" href="/weaventra-favicon.png?v=2" />
        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    )
  }
}

export default MyDocument
