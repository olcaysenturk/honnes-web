import React from "react";
import Layout from "../components/Layout";
import { Container, Col, Row } from "reactstrap";
import BackgroundTitle from "./About/BackgroundTitle";
import Head from "next/head";

const certificateIcon = "/static/cdn/images/certificate/logo-item.png";

const certificates = {
  tr: [
    {
      href: "/static/cdn/images/certificate/2024/tr/HONNES-SAGLIK-ISO-9001-TR.pdf",
      image: "/static/cdn/images/certificate/2024/tr/ISO-9001-2015-TR.jpg",
      title: "HONNES SAĞLIK ISO-9001",
    },
    {
      href: "/static/cdn/images/certificate/2024/tr/HONNES-SAGLIK-ISO-13485-TR.pdf",
      image: "/static/cdn/images/certificate/2024/tr/ISO-13485-2016-TR.jpg",
      title: "HONNES SAĞLIK ISO-13485",
    },
    {
      href: "/static/cdn/images/certificate/2024/tr/HONNES-SAGLIK-ISO-14001-TR.pdf",
      image: "/static/cdn/images/certificate/2024/tr/ISO-14001-2015-TR.jpg?v=1",
      title: "HONNES SAĞLIK ISO-14001",
    },
    {
      href: "/static/cdn/images/certificate/2024/tr/HONNES-SAGLIK-ISO-45001-TR.pdf",
      image: "/static/cdn/images/certificate/2024/tr/ISO-45001-2015-TR.jpg",
      title: "HONNES SAĞLIK ISO-45001",
    },
    {
      href: "/static/cdn/images/certificate/2024/tr/HONNES-SAKARYA-ISO-13485-TR.pdf",
      image: certificateIcon,
      title: "HONNES SAKARYA ISO-13485",
    },
    {
      href: "/static/cdn/images/certificate/2024/tr/HONNES-SAKARYA-ISO-14001-TR.pdf",
      image: certificateIcon,
      title: "HONNES SAKARYA ISO-14001",
    },
    {
      href: "/static/cdn/images/certificate/2024/tr/HONNES-SAKARYA-ISO-45001-TR.pdf",
      image: certificateIcon,
      title: "HONNES SAKARYA ISO-45001",
    },
    {
      href: "/static/cdn/images/certificate/2024/tr/ISO-IEC-27001-2013-TR.pdf",
      image: "/static/cdn/images/certificate/2024/tr/ISO-IEC-27001-2013-TR.jpg",
      title: "ISO-IEC-27001 2013",
    },
    {
      href: "/static/cdn/images/certificate/2024/tr/CE-Belgesi-2024.pdf",
      image: "/static/cdn/images/certificate/2024/tr/CE-Belgesi-2024.png",
      title: "CE 2024",
    },
    {
      href: "/static/cdn/images/certificate/2024/tr/vegan-sertifikasi-sayfa-1.pdf",
      image: certificateIcon,
      title: "VEGAN SERTİFİKASI",
    },
    {
      href: "/static/cdn/images/certificate/2024/tr/vegan-testi.PDF",
      image: certificateIcon,
      title: "VEGAN TESTİ",
    },
    {
      href: "/static/cdn/images/certificate/2024/tr/31302108-IFS-HPC2-2023-09-08-TR.pdf",
      image: "/static/cdn/images/certificate/2024/tr/31302108-IFS-HPC2-2023-09-08-TR.png",
      title: "31302108-IFS-HPC2",
    },
    {
      href: "/static/cdn/images/certificate/2024/tr/31302108-KGMP-2023-08-09-TR.pdf",
      image: "/static/cdn/images/certificate/2024/tr/31302108-KGMP-2023-08-09-TR.png",
      title: "31302108-KGMP",
    },
    {
      href: "/static/cdn/images/certificate/2024/tr/31302108-QM15-TR-2023-09-04.pdf",
      image: "/static/cdn/images/certificate/2024/tr/31302108-QM15-TR-2023-09-04.png",
      title: "31302108-QM15",
    },
  ],
  en: [
    {
      href: "/static/cdn/images/certificate/2024/en/HONNES-SAGLIK-ISO-9001-EN.pdf",
      image: "/static/cdn/images/certificate/2024/en/ISO-9001-2015-EN.jpg",
      title: "HONNES SAĞLIK ISO-9001",
    },
    {
      href: "/static/cdn/images/certificate/2024/en/HONNES-SAGLIK-ISO-13485-EN.pdf",
      image: "/static/cdn/images/certificate/2024/en/ISO-13485-2016-EN.jpg",
      title: "HONNES SAĞLIK ISO-13485",
    },
    {
      href: "/static/cdn/images/certificate/2024/en/HONNES-SAGLIK-ISO-14001-EN.pdf",
      image: "/static/cdn/images/certificate/2024/en/ISO-14001-2015-EN.jpg",
      title: "HONNES SAĞLIK ISO-14001",
    },
    {
      href: "/static/cdn/images/certificate/2024/en/HONNES-SAGLIK-ISO-45001-EN.pdf",
      image: "/static/cdn/images/certificate/2024/en/ISO-45001-2018-EN.jpg",
      title: "HONNES SAĞLIK ISO-45001",
    },
    {
      href: "/static/cdn/images/certificate/2024/en/HONNES-SAKARYA-ISO-13485-EN.pdf",
      image: certificateIcon,
      title: "HONNES SAKARYA ISO-13485",
    },
    {
      href: "/static/cdn/images/certificate/2024/en/HONNES-SAKARYA-ISO-14001-EN.pdf",
      image: certificateIcon,
      title: "HONNES SAKARYA ISO-14001",
    },
    {
      href: "/static/cdn/images/certificate/2024/en/HONNES-SAKARYA-ISO-45001-EN.pdf",
      image: certificateIcon,
      title: "HONNES SAKARYA ISO-45001",
    },
    {
      href: "/static/cdn/images/certificate/2024/en/CE-Certificate-2024-EN.pdf",
      image: "/static/cdn/images/certificate/2024/en/CE-Certificate-2024-EN.jpg",
      title: "CE-Certificate 2024",
    },
    {
      href: "/static/cdn/images/certificate/2024/en/ISO-27001-EN-12.2025-Kiwa.pdf",
      image: "/static/cdn/images/certificate/2024/en/ISO-27001-EN-12.2025-Kiwa.jpg",
      title: "ISO-27001 2025 Kiwa",
    },
    {
      href: "/static/cdn/images/certificate/2024/en/honnes-cmla-12-21.pdf",
      image: certificateIcon,
      title: "HONNES CMLA",
    },
    {
      href: "/static/cdn/images/certificate/2024/en/31302108-IFS-HPC2-2023-09-08-EN.pdf",
      image: "/static/cdn/images/certificate/2024/en/31302108-IFS-HPC2-2023-09-08-EN.png",
      title: "31302108 IFS HPC2",
    },
    {
      href: "/static/cdn/images/certificate/2024/en/31302108-KGMP-2023-08-09-EN.pdf",
      image: "/static/cdn/images/certificate/2024/en/31302108-KGMP-2023-08-09-EN.png",
      title: "31302108 KGMP",
    },
    {
      href: "/static/cdn/images/certificate/2024/en/31302108-QM15-EN-2023-09-04.pdf",
      image: "/static/cdn/images/certificate/2024/en/31302108-QM15-EN-2023-09-04.png",
      title: "31302108 QM15",
    },
  ],
};

function CertificateItem({ certificate }) {
  return (
    <Col className={"cer-item"} lg={"3"} md={"3"} sm={"6"} xs={"6"}>
      <div className={"item"}>
        <a href={certificate.href} target={"_blank"} rel={"noreferrer"}>
          <img src={certificate.image} alt={certificate.title} />
          <h2>{certificate.title}</h2>
        </a>
      </div>
    </Col>
  );
}

function qualityTide({ contextLanguage }) {
  const language = contextLanguage === "tr" ? "tr" : "en";

  return (
    <div>
      <Head>
        <title>Honnes - {language === "tr" ? "Belgelerimiz" : "Certificates"}</title>
      </Head>
      <Layout>
        <section>
          <BackgroundTitle
            Title={language === "tr" ? "BELGELERİMİZ" : "CERTIFICATES"}
            Background={"/static/cdn/images/belgeler.jpg"}
          ></BackgroundTitle>
        </section>

        <Container>
          <Row className="flex">
            {certificates[language].map((certificate) => (
              <CertificateItem key={certificate.href} certificate={certificate} />
            ))}
          </Row>
        </Container>
      </Layout>
    </div>
  );
}

qualityTide.getInitialProps = async (context) => {
  const contextLanguage = context.locale;
  return { contextLanguage };
};

export default qualityTide;
