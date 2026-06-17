import React from "react";
import { Container } from "reactstrap";
import BackgroundTitle from "./About/BackgroundTitle";
import Layout from "../components/Layout";
import Head from "next/head";

function ContactUs({contextLanguage}) {
  return (
    <div>
      <Head>
        <title>Honnes - {contextLanguage === 'tr' ? 'İletişim' : 'Contact'}</title>
      </Head>

      <Layout>
        <section>
          <BackgroundTitle
            Title={contextLanguage === 'tr' ? 'İLETİŞİM' : 'CONTACT'}
            Background={"/static/cdn/images/contact.jpg"}
          ></BackgroundTitle>
        </section>
        <section className={"contact-box"}>
          <Container>
            <div className={"adress-band"}>
              <div className={"text"}>
                Honnes Sağlık Ve Endüstriyel Ürünleri A.Ş. <br></br>
                <a href={"mailto:info@honnes.com"}>info@honnes.com</a>
              </div>
            </div>
            <div className={"map-box"}>
              <div className={"item-box"}>
                <div className={"map"} id={"maps"}></div>
                <div className={"adress"}>
                  <div className={"title"}> {contextLanguage === 'tr' ? 'HONNES MERKEZ / FABRİKA ADRES' : 'HONNES CENTRAL / FACTORY ADDRESS'}</div>
                  <div className={"item"}>
                    <span className={"ico place"}></span>
                    <span className={"text-item"}>
                      Aydınlı - KOSB, Melek Aras Blv. No:37 <br />
                      34953 Tuzla / İstanbul
                    </span>
                  </div>
                  <div className={"item"}>
                    <span className={"ico phone"}></span>
                    <span className={"text-item"}>0 262 658 89 60 </span>
                  </div>
                  <div className={"item"}>
                    <span className={"ico fax"}></span>
                    <span className={"text-item"}>0 262 658 80 40</span>
                  </div>
                </div>
              </div>

              <div className={"item-box"}>
                <div className={"map"} id={"maps-1"}></div>
                <div className={"adress"}>
                  <div className={"title"}>{contextLanguage === 'tr' ? 'HONNES SAKARYA FABRİKA ADRES' : 'HONNES SAKARYA FACTORY ADDRESS'}</div>
                  <div className={"item"}>
                    <span className={"ico place"}></span>
                    <span className={"text-item"}>
                      Büyükesence Mah. D-100 YanYol Cad. No: 273 / A <br />
                      Erenler / SAKARYA
                    </span>
                  </div>
                 
                </div>
              </div>

              <div className={"item-box"}>
                <div className={"map"} id={"maps-2"}></div>
                <div className={"adress"}>
                  <div className={"title"}>{contextLanguage === 'tr' ? 'HONNES OFİS ADRES' : 'HONNES OFFICE ADDRESS'}</div>
                  <div className={"item"}>
                    <span className={"ico place"}></span>
                    <span className={"text-item"}>
                    Justwork Ofis Kampüs <br />
                    Fatih Sultan Mehmet Mah. Balkan Cad. No:62 (Meydan İstanbul AVM) <br/>
                    Ümraniye / İSTANBUL
                    </span>
                  </div>
                 
                </div>
              </div>
            </div>
          </Container>
        </section>
      </Layout>
    </div>
  );
}

ContactUs.getInitialProps = async (context) => {
  const contextLanguage = context.locale;
  return { contextLanguage };
}

export default ContactUs;
