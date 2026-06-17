import PropTypes from 'prop-types';
import Header from "./Header";
import Footer from "./Footer";
import Script from "./Script";
import Head from "next/head";

function Layout({ children, language }) {
  return (
    <div>
      <Head>
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
        <meta name="description" content="Honnes Sağlık ve Endüstriyel Ürünler"/>
        <meta name="keywords" content="Bgood,Alpheta,Banduff,Clivex"/>
        <link rel="shortcut icon" href="/static/favicon.ico" />
        <meta name="facebook-domain-verification" content="9dal9yvnrn8oc1r0bbjnpaudi73m27" />
      </Head>
      <Header language={language} />
      <main language={language}>{children}</main>
      <Footer language={language} />
      <Script />
    </div>
  );
}

Header.propTypes = {
  language: PropTypes.string
};

export default Layout;
