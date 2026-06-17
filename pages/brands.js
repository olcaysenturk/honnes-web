import React, { Component } from "react";
import { Container, Col, Row } from "reactstrap";
import Layout from "../components/Layout";
import BackgroundTitle from "./About/BackgroundTitle";
import Head from "next/head";

function setStorage(brandItem) {
  localStorage.setItem("brandItem", JSON.stringify(brandItem));
  window.location.href =  brandItem.url !== "#" ? brandItem.url : "";
  window.open(
    `${brandItem.url}`, '_blank'
  );
}

const BrandPage = ({ ItemDetail, language }) => {
  return (
    <div>
      <Head>
        <title>Honnes - {language === "tr" ? "Markalar" : "Brands"}</title>
      </Head>
      <Layout>
        <section>
          <BackgroundTitle
            Title={language === "tr" ? "MARKALAR" : "BRANDS"}
            Background={"/static/cdn/images/urunler.png"}
          ></BackgroundTitle>
        </section>
        <section className={"brands-box"}>
          <Container>
            <p style={{ display: "none" }}>
              HONNES, sağlık sektöründe üretim, lojistik ve satış-pazarlama
              alanlarında 35 yılı aşkın deneyimin verdiği güç ve güven ile
              ülkemizin ve yakın coğrafyasının alanında lider kuruluşu olmak
              üzere, yola çıkmıştır. HONNES ismi HONest (dürüst) ve NESt (yuva)
              kelimelerinden gelmektedir. HONNES olarak temel değerlerimizden
              biri olan bütün paydaşlarımıza dürüst yaklaşım ile onlar için
              güvenilir bir yuva olma felsefemiz kuruluşumuzun adında
              cisimleşmiştir.
              <br />
              <br />
              HONNES Sağlık ve Endüstriyel Ürünleri A.Ş. tıbbi alanda kullanılan
              yapışkanlı sabitleme bantları ve hazır pansuman örtüleri ile
              elastik bandajlar, sargı bezleri, gazlı bezler gibi özellikle akut
              ve kronik yara bakımında ihtiyaç duyulan ürünleri üretmektedir.
            </p>
            <div className={"brands-item-box"}>
              <Row>
                {ItemDetail.map((brand) => (
                  // <Col
                  //   className={"animate__animated item"}
                  //   md={"3"}
                  //   sm={"6"}
                  //   xs={"12"}
                  //   key={brand.id}
                  // >
                  //   <div
                  //     className={"brands-item banner"}
                  //     onClick={(e) => {
                  //       setStorage(brand);
                  //     }}
                  //   >
                  //     <div className={"brand-items"}>
                  //         <div className={"brands-img"}>
                  //           <img src={brand.path} alt={""} />
                  //         </div>
                  //         <div className={"text"}>
                  //           {brand.info}
                  //         </div>
                  //     </div>

                  //   </div>
                  // </Col>

                  <Col
                  md={"6"}
                  sm={"12"}
                  xs={"12"}
                  className={"animate__animated col-half-offset"}
                    key={brand.id}
                  >
                    <div
                      className={"brands-item"}
                    >
                      <a href={language === "tr" ? brand.url : brand.urlEn} target={brand.url !== '#' || brand.urlEn !== '#' && '_blank'}>
                        <div className={"brands-img"}>
                          <img src={brand.path} alt={""} />
                        </div>
                        <h2>{brand.name}</h2>
                        <p>{language === "tr" ? brand.info : brand.infoEn}</p>
                      </a>
                    </div>
                  </Col>
                ))}
              </Row>
            </div>
          </Container>
        </section>
      </Layout>
    </div>
  );
};

BrandPage.getInitialProps = async (context) => {
  const { req, res, link } = context;
  const language = context.locale;
  const data = await fetch(`http://localhost:3000/static/cdn/brands.json`);
  const dataEl = await data.json();

  let ItemDetail = [];

  if (!data) {
    return {
      notFound: true,
    };
  } else {
    dataEl.brands.map(function (item) {
      ItemDetail.push(item);
    });
  }

  return { ItemDetail, language};
};

export default BrandPage;
