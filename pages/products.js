import React, { Component, useEffect } from "react";
import { Container, Col, Row} from "reactstrap";
import Layout from "../components/Layout";
import BackgroundTitle from "./About/BackgroundTitle";
import PaginationList from "react-pagination-list";
import Head from "next/head";

function setStorage(brand) {
  let productUrl = brand.type;
  localStorage.setItem("brandItemDetail", JSON.stringify(brand));
  // window.location.href = "/urun-detay?" + productUrl;
}

const BrandDetailPage = ({ ItemDetailList, contextLanguage }) => {
  return (
    <div>
      <Head>
        <title>Honnes - {contextLanguage === 'en' ? 'Products' : 'Ürünlermiz'}</title>
      </Head>
      <Layout>
        <section>
          <BackgroundTitle
            Title={contextLanguage === 'en' ? 'PRODUCTS' : 'ÜRÜNLER'}
            Background={"/static/cdn/images/urunler.png"}
          ></BackgroundTitle>
        </section>
        <section className={"brands-box"}>
          <Container>
            <Row className={"flex-row"}>

              <Col lg={"12"} className={"brands-item-box-detail"}>
                <Row>
                  <PaginationList
                    data={ItemDetailList}
                    pageSize={100}
                    renderItem={(item, key) => (
                      <Col
                        className={"animate__animated"}
                        lg={"4"}
                        md={"4"}
                        sm={"6"}
                        xs={"6"}
                        key={key}
                        onClick={(e) => {
                          setStorage(item);
                        }}
                      >
                        <div className={"brands-item"}>
                          <div className={"brands-img"}>
                            <img src={item.imagePath} alt={""} />
                            <span>{contextLanguage === 'tr' ? item.name : item.nameEn}</span>
                          </div>

                         
                        </div>
                        
                      </Col>
                    )}
                  ></PaginationList>
                </Row>
              </Col>
            </Row>
          </Container>
        </section>
      </Layout>
    </div>
  );
};

BrandDetailPage.getInitialProps = async (context) => {
  const contextLanguage = context.locale;
  const data = await fetch(`http://localhost:3000/static/cdn/brands.json`);
  const dataEl = await data.json();

  let ItemDetailList = [];

  if (!data) {
    return {
      notFound: true,
    };
  } else {
    dataEl.products.map(function (item) {
      ItemDetailList.push(item);
    });
  }
  return { ItemDetailList, contextLanguage };
};
export default BrandDetailPage;
