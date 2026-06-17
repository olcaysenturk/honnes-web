import App from 'next/app'
import '../assets/scss/core.scss';

function MyApp({ Component, pageProps }) {
    return <Component {...pageProps} />
  }

export default MyApp