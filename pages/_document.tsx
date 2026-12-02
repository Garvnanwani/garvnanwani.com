import Document, { Head, Html, Main, NextScript } from 'next/document'

class MyDocument extends Document {
  render() {
    return (
      <Html lang="en" suppressHydrationWarning>
        <Head>
          <link href="/favicon.ico" rel="shortcut icon" />
          <meta
            name="theme-color"
            content="#f4f6f9"
            media="(prefers-color-scheme: light)"
          />
          <meta
            name="theme-color"
            content="#0c1220"
            media="(prefers-color-scheme: dark)"
          />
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
