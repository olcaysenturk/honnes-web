import React, { Component } from "react";
import Layout from "../components/Layout";
import { Container, Col, Row } from "reactstrap";
import BackgroundTitle from "./About/BackgroundTitle";
import Head from "next/head";


function qualityTide({contextLanguage}) {
 
    return (
      <div>
      <Head>
        <title>Honnes - {contextLanguage === 'tr' ? 'Belgelerimiz' : 'Certificates'}</title>
      </Head>
      <Layout>
        <section>
          <BackgroundTitle
            Title={contextLanguage === 'tr' ? 'BELGELERİMİZ' : 'CERTIFICATES'}
            Background={"/static/cdn/images/belgeler.jpg"}
          ></BackgroundTitle>
        </section>

        <Container>
          <Row className="flex">
            {contextLanguage === 'tr' ? (
              <>
                <Col
                  className={"cer-item"}
                  lg={"3"}
                  md={"3"}
                  sm={"6"}
                  xs={"6"}
                >
                  <div className={"item"}>
                  <a href={"/static/cdn/images/certificate/2024/tr/ISO-9001-2015-TR.pdf"} target={"_blank"}>
                    <img src={"/static/cdn/images/certificate/2024/tr/ISO-9001-2015-TR.jpg"} alt={""} />
                    <h2>ISO-9001 2015</h2>
                    </a>
                  </div>
                </Col>
                <Col
                  className={"cer-item"}
                  lg={"3"}
                  md={"3"}
                  sm={"6"}
                  xs={"6"}
                >
                  <div className={"item"}>
                  <a href={"/static/cdn/images/certificate/2024/tr/ISO-13485-2016-TR.pdf"} target={"_blank"}>
                    <img src={"/static/cdn/images/certificate/2024/tr/ISO-13485-2016-TR.jpg"} alt={""} />
                    <h2>ISO-13485 2016</h2>
                    </a>
                  </div>
                </Col>

                <Col
                  className={"cer-item"}
                  lg={"3"}
                  md={"3"}
                  sm={"6"}
                  xs={"6"}
                >
                  <div className={"item"}>
                  <a href={"/static/cdn/images/certificate/2024/tr/ISO-14001-2015-TR.pdf"} target={"_blank"}>
                    <img src={"/static/cdn/images/certificate/2024/tr/ISO-14001-2015-TR.jpg?v=1"} alt={""} />
                    <h2>ISO-14001 2015</h2>
                    </a>
                  </div>
                </Col>
                <Col
                  className={"cer-item"}
                  lg={"3"}
                  md={"3"}
                  sm={"6"}
                  xs={"6"}
                >
                  <div className={"item"}>
                  <a href={"/static/cdn/images/certificate/2024/tr/ISO-45001-2015-TR.pdf"} target={"_blank"}>
                    <img src={"/static/cdn/images/certificate/2024/tr/ISO-45001-2015-TR.jpg"} alt={""} />
                    <h2>ISO-45001 2015</h2>
                    </a>
                  </div>
                </Col>
                <Col
                  className={"cer-item"}
                  lg={"3"}
                  md={"3"}
                  sm={"6"}
                  xs={"6"}
                >
                  <div className={"item"}>
                  <a href={"/static/cdn/images/certificate/2024/tr/ISO-IEC-27001-2013-TR.pdf"} target={"_blank"}>
                    <img src={"/static/cdn/images/certificate/2024/tr/ISO-IEC-27001-2013-TR.jpg"} alt={""} />
                    <h2>ISO-IEC-27001 2013</h2>
                    </a>
                  </div>
                </Col>
                <Col
                  className={"cer-item"}
                  lg={"3"}
                  md={"3"}
                  sm={"6"}
                  xs={"6"}
                >
                  <div className={"item"}>
                  <a href={"/static/cdn/images/certificate/2024/tr/CE-Belgesi-2024.pdf"} target={"_blank"}>
                    <img src={"/static/cdn/images/certificate/2024/tr/CE-Belgesi-2024.png"} alt={""} />
                    <h2>CE 2024</h2>
                    </a>
                  </div>
                </Col>

                <Col
                  className={"cer-item"}
                  lg={"3"}
                  md={"3"}
                  sm={"6"}
                  xs={"6"}
                >
                  <div className={"item"}>
                  <a href={"/static/cdn/images/certificate/2024/tr/vegan-sertifikasi-sayfa-1.pdf"} target={"_blank"}>
                    <img src={"/static/cdn/images/certificate/logo-item.png"} alt={""} />
                    <h2>VEGAN SERTİFİKASI</h2>
                    </a>
                  </div>
                </Col>

                <Col
                  className={"cer-item"}
                  lg={"3"}
                  md={"3"}
                  sm={"6"}
                  xs={"6"}
                >
                  <div className={"item"}>
                  <a href={"/static/cdn/images/certificate/2024/tr/vegan-testi.pdf"} target={"_blank"}>
                    <img src={"/static/cdn/images/certificate/logo-item.png"} alt={""} />
                    <h2>VEGAN TESTİ</h2>
                    </a>
                  </div>
                </Col>

                <Col
                  className={"cer-item"}
                  lg={"3"}
                  md={"3"}
                  sm={"6"}
                  xs={"6"}
                >
                  <div className={"item"}>
                  <a href={"/static/cdn/images/certificate/2024/tr/31302108-IFS-HPC2-2023-09-08-TR.pdf"} target={"_blank"}>
                    <img src={"/static/cdn/images/certificate/2024/tr/31302108-IFS-HPC2-2023-09-08-TR.png"} alt={""} />
                    <h2>31302108-IFS-HPC2</h2>
                    </a>
                  </div>
                </Col>

                <Col
                  className={"cer-item"}
                  lg={"3"}
                  md={"3"}
                  sm={"6"}
                  xs={"6"}
                >
                  <div className={"item"}>
                  <a href={"/static/cdn/images/certificate/2024/tr/31302108-KGMP-2023-08-09-TR.pdf"} target={"_blank"}>
                    <img src={"/static/cdn/images/certificate/2024/tr/31302108-KGMP-2023-08-09-TR.png"} alt={""} />
                    <h2>31302108-KGMP</h2>
                    </a>
                  </div>
                </Col>

                <Col
                  className={"cer-item"}
                  lg={"3"}
                  md={"3"}
                  sm={"6"}
                  xs={"6"}
                >
                  <div className={"item"}>
                  <a href={"/static/cdn/images/certificate/2024/tr/31302108-QM15-TR-2023-09-04.pdf"} target={"_blank"}>
                    <img src={"/static/cdn/images/certificate/2024/tr/31302108-QM15-TR-2023-09-04.png"} alt={""} />
                    <h2>31302108-QM15</h2>
                    </a>
                  </div>
                </Col>
              
              </>
            ) : (
              <>
                <Col
                  className={"cer-item"}
                  lg={"3"}
                  md={"3"}
                  sm={"6"}
                  xs={"6"}
                >
                  <div className={"item"}>
                  <a href={"/static/cdn/images/certificate/2024/en/ISO-9001-2015-EN.pdf"} target={"_blank"}>
                    <img src={"/static/cdn/images/certificate/2024/en/ISO-9001-2015-EN.jpg"} alt={""} />
                    <h2>ISO-9001 2015</h2>
                    </a>
                  </div>
                </Col>
                <Col
                  className={"cer-item"}
                  lg={"3"}
                  md={"3"}
                  sm={"6"}
                  xs={"6"}
                >
                  <div className={"item"}>
                  <a href={"/static/cdn/images/certificate/2024/en/ISO-13485-2016-EN.pdf"} target={"_blank"}>
                    <img src={"/static/cdn/images/certificate/2024/en/ISO-13485-2016-EN.jpg"} alt={""} />
                    <h2>ISO-13485 2016</h2>
                    </a>
                  </div>
                </Col>

                <Col
                  className={"cer-item"}
                  lg={"3"}
                  md={"3"}
                  sm={"6"}
                  xs={"6"}
                >
                  <div className={"item"}>
                  <a href={"/static/cdn/images/certificate/2024/en/ISO-14001-2015-EN.pdf"} target={"_blank"}>
                    <img src={"/static/cdn/images/certificate/2024/en/ISO-14001-2015-EN.jpg"} alt={""} />
                    <h2>ISO-14001 2015</h2>
                    </a>
                  </div>
                </Col>
                <Col
                  className={"cer-item"}
                  lg={"3"}
                  md={"3"}
                  sm={"6"}
                  xs={"6"}
                >
                  <div className={"item"}>
                  <a href={"/static/cdn/images/certificate/2024/en/ISO-45001-2018-EN.pdf"} target={"_blank"}>
                    <img src={"/static/cdn/images/certificate/2024/en/ISO-45001-2018-EN.jpg"} alt={""} />
                    <h2>ISO-45001 2018</h2>
                    </a>
                  </div>
                </Col>
                <Col
                  className={"cer-item"}
                  lg={"3"}
                  md={"3"}
                  sm={"6"}
                  xs={"6"}
                >
                  <div className={"item"}>
                  <a href={"/static/cdn/images/certificate/2024/en/CE-Certificate-2024-EN.pdf"} target={"_blank"}>
                    <img src={"/static/cdn/images/certificate/2024/en/CE-Certificate-2024-EN.jpg"} alt={""} />
                    <h2>CE-Certificate 2024</h2>
                    </a>
                  </div>
                </Col>
                <Col
                  className={"cer-item"}
                  lg={"3"}
                  md={"3"}
                  sm={"6"}
                  xs={"6"}
                >
                  <div className={"item"}>
                  <a href={"/static/cdn/images/certificate/2024/en/ISO-27001-EN-12.2025-Kiwa.pdf"} target={"_blank"}>
                    <img src={"/static/cdn/images/certificate/2024/en/ISO-27001-EN-12.2025-Kiwa.jpg"} alt={""} />
                    <h2>ISO-27001 2025 Kiwa</h2>
                    </a>
                  </div>
                </Col>

                <Col
                  className={"cer-item"}
                  lg={"3"}
                  md={"3"}
                  sm={"6"}
                  xs={"6"}
                >
                  <div className={"item"}>
                  <a href={"/static/cdn/images/certificate/2024/en/honnes-cmla-12-21.pdf"} target={"_blank"}>
                    <img src={"/static/cdn/images/certificate/logo-item.png"} alt={""} />
                    <h2>HONNES CMLA</h2>
                    </a>
                  </div>
                </Col>

                <Col
                  className={"cer-item"}
                  lg={"3"}
                  md={"3"}
                  sm={"6"}
                  xs={"6"}
                >
                  <div className={"item"}>
                  <a href={"/static/cdn/images/certificate/2024/en/31302108-IFS-HPC2-2023-09-08-EN.pdf"} target={"_blank"}>
                    <img src={"/static/cdn/images/certificate/2024/en/31302108-IFS-HPC2-2023-09-08-EN.png"} alt={""} />
                    <h2>31302108 IFS HPC2</h2>
                    </a>
                  </div>
                </Col>

                <Col
                  className={"cer-item"}
                  lg={"3"}
                  md={"3"}
                  sm={"6"}
                  xs={"6"}
                >
                  <div className={"item"}>
                  <a href={"/static/cdn/images/certificate/2024/en/31302108-KGMP-2023-08-09-EN.pdf"} target={"_blank"}>
                    <img src={"/static/cdn/images/certificate/2024/en/31302108-KGMP-2023-08-09-EN.png"} alt={""} />
                    <h2>31302108 KGMP</h2>
                    </a>
                  </div>
                </Col>

                <Col
                  className={"cer-item"}
                  lg={"3"}
                  md={"3"}
                  sm={"6"}
                  xs={"6"}
                >
                  <div className={"item"}>
                  <a href={"/static/cdn/images/certificate/2024/en/31302108-QM15-EN-2023-09-04.pdf"} target={"_blank"}>
                    <img src={"/static/cdn/images/certificate/2024/en/31302108-QM15-EN-2023-09-04.png"} alt={""} />
                    <h2>31302108 QM15</h2>
                    </a>
                  </div>
                </Col>
              
              </>
            )}


</Row>
        </Container>
      </Layout>
      </div>
    );
}

qualityTide.getInitialProps = async (context) => {
  const contextLanguage = context.locale;
  return { contextLanguage };
}


export default qualityTide