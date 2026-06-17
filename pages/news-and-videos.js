import React, { Component } from "react";
import Layout from "../components/Layout";
import { Container, Col } from "reactstrap";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import BackgroundTitle from "./About/BackgroundTitle";
import news from "../assets/js/news.json";
import Head from "next/head";

function setStorage(item,lang) {
  console.log(item)
  localStorage.setItem("news", JSON.stringify(item));
  window.location.href = `/${lang}/news-detail?${item.url}`;
}
function NewsOur({ItemDetail, contextLanguage}) {
  return (
    <div>
    <Head>
      <title>Honnes - {contextLanguage === 'en' ? 'News and Videos' : 'Haberler Videolar'}</title>
    </Head>
    <Layout>
      <section>
        <BackgroundTitle
          Title={contextLanguage === 'en' ? 'NEWS AND VIDEOS' : 'HABERLER VİDEOLAR'}
          Background={"/static/cdn/images/haberler.jpg"}
        ></BackgroundTitle>
      </section>

      <Container>
        <Tabs className={"uncontrolled-tab-example"}>
          <TabList>
            <Tab>
              <span>{contextLanguage === 'en' ? 'NEWS' : 'HABERLER'}</span>
            </Tab>
            <Tab>
              <span>{contextLanguage === 'en' ? 'VIDEOS' : 'VİDEOLAR'}</span>
            </Tab>
          </TabList>

          <TabPanel>
            <section className={"newsVideo-section"}>
              <div className={"newsVideo-box"}>{
              ItemDetail.map((item, index) => (
                <Col
                  className={"newsVideo-item"}
                  key={item.id}
                  lg={"4"}
                  md={"4"}
                  sm={"12"}
                  xs={"12"}
                  onClick={(e) => {
                    setStorage(item, contextLanguage);
                  }}
                >
                  <div className={"item"}>
                    <img src={`${item.logo}`} alt={""} />
                    <h2>{contextLanguage === 'en' ? item.titleEn : item.title}</h2>
                  </div>
                </Col>
              ))
              
              }</div>
            </section>
          </TabPanel>
          <TabPanel>
            <section className={"newsVideo-section"}>
              <div className={"newsVideo-box"}>
                <Col
                  className={"newsVideo-item"}
                  lg={"4"}
                  md={"4"}
                  sm={"12"}
                  xs={"12"}
                >
                  <div className={"item lb-area"}>
                    <img
                      src={"/static/cdn/images/video-1.png"}
                      alt={" "}
                      data-video={"https://www.youtube.com/embed/6pPzwInLZzQ"}
                    />
                    <h2>{contextLanguage === 'en' ? 'Honnes Promotional Film' : 'Honnes Tanıtım Filmi'}</h2>
                  </div>
                </Col>

                <Col
                  className={"newsVideo-item"}
                  lg={"4"}
                  md={"4"}
                  sm={"12"}
                  xs={"12"}
                >
                  <div className={"item lb-area"}>
                    <img
                      src={"/static/cdn/images/video-2.png"}
                      alt={" "}
                      data-video={"https://www.youtube.com/embed/cLDCHV0-su4"}
                    />
                    <h2>{contextLanguage === 'en' ? 'B-good Surgical Mask' : 'B-good Cerrahi Maske'}</h2>
                  </div>
                </Col>

                <Col
                  className={"newsVideo-item"}
                  lg={"4"}
                  md={"4"}
                  sm={"12"}
                  xs={"12"}
                >
                  <div className={"item lb-area"}>
                    <img
                      src={"/static/cdn/images/video-3.png"}
                      alt={" "}
                      data-video={"https://www.youtube.com/embed/Lu1olsrNqn4"}
                    />
                    <h2>{contextLanguage === 'en' ? 'B-good Hand and Disinfecting' : 'B-good El ve Cilt Dezenfektanı'}</h2>
                  </div>
                </Col>

                <Col
                  className={"newsVideo-item"}
                  lg={"4"}
                  md={"4"}
                  sm={"12"}
                  xs={"12"}
                >
                  <div className={"item lb-area"}>
                    <img
                      src={"/static/cdn/images/video-4.png"}
                      alt={" "}
                      data-video={"https://www.youtube.com/embed/NThxdmE4tVs"}
                    />
                    <h2>{contextLanguage === 'en' ? 'B-good Hydro Effect Moisturizing Hand Cream' : 'B-good Hydro Effect Nemlendirici El Bakım Kremi'}</h2>
                  </div>
                </Col>
                
                 </div>
            </section>
          </TabPanel>
        </Tabs>
      </Container>
      <div className={"lb-bg"}></div>
      <div className={"lb-box"}>
        <img src="" alt="" />
        <iframe width="620" height="350" src={""} title={" "}></iframe>
        <i className={"close"}>X</i>
      </div>
    </Layout>
    </div>
  );
}


NewsOur.getInitialProps = async (context) => {
  const contextLanguage = context.locale;
  const data = await fetch(`http://localhost:3000/static/cdn/brands.json`);
  const dataEl = await data.json();

  let ItemDetail = [];

  if (!data) {
    return {
      notFound: true,
    };
  } else {
    dataEl.news.map(function (item) {
      ItemDetail.push(item);
    });
  }
  
  return { ItemDetail, contextLanguage };
};
export default NewsOur;