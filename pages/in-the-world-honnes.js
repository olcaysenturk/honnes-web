import React from "react";
import { Container, Row } from "reactstrap";
import BackgroundTitle from "./About/BackgroundTitle";
import Layout from "../components/Layout";
import Head from "next/head";

function Selling({ contextLanguage }) {
  return (
    <div>
      <Head>
        <title>Honnes - {contextLanguage === 'tr' ? 'Dünyada Honnes' : 'In The World'}</title>
      </Head>

      <Layout>
        <section style={{display: "none"}}>
          <BackgroundTitle
            Title={"DÜNYADA HONNES"}
            Background={"/static/cdn/images/brands-1.jpg"}
          ></BackgroundTitle>
        </section>
        <section className={"worldInHonnes career-box"}>
          <Container>
          <div id={"worldInHonnesMaps"}></div>

          </Container>
          <div className={"form-area"}>
            <form action="https://formspree.io/f/mzbkongw" method="post">
              <Container>
                <div className={"form-box"}>
                  <h2 className={"title"}>{contextLanguage === "tr" ? 'BİZE ULAŞIN' : 'CONTACT US'}</h2>

                  <div className={"form-item-box"}>
                    <div className={"form-item"}>
                      <input
                        type={"text"}
                        name={contextLanguage === "tr" ? "Adınız" : 'Name'}
                        placeholder={ contextLanguage === "tr" ? "Adınız" : 'Name'}
                        required
                        title={contextLanguage === "tr" ? "Lütfen işaretli yerleri doldurunuz" : 'Please fill in the marked fields'}
                        name={"user_name"}
                      />
                    </div>
                    <div className={"form-item"}>
                      <input
                        type={"text"}
                        name={contextLanguage === "tr" ? "Soyadınız" : 'Surname'}
                        placeholder={contextLanguage === "tr" ? "Soyadınız" : 'Surname'}
                        required
                        title={contextLanguage === "tr" ? "Lütfen işaretli yerleri doldurunuz" : 'Please fill in the marked fields'}
                        name={"user_surname"}
                      />
                    </div>
                    <div className={"form-item"}>
                      <input
                        type={"text"}
                        name={contextLanguage === "tr" ? "E-Mail Adresiniz" : 'E-Mail'}
                        placeholder={contextLanguage === "tr" ? "E-Mail Adresiniz" : 'E-Mail'}
                        required
                        title={contextLanguage === "tr" ? "Lütfen işaretli yerleri doldurunuz" : 'Please fill in the marked fields'}
                        name={"user_email"}
                      />
                    </div>
                  </div>
                  <div className={"form-item-box"}>
                    <div className={"form-item"}>
                      <textarea
                        placeholder={contextLanguage === "tr" ? "Açıklama" : 'Comment'}
                        name={contextLanguage === "tr" ? "Açıklama" : 'Comment'}
                        required
                        title={contextLanguage === "tr" ? "Lütfen işaretli yerleri doldurunuz" : 'Please fill in the marked fields'}
                        name={"message"}
                      ></textarea>
                    </div>
                    <div className={"form-item"}>
                      <input
                        className={`uploadInput ${contextLanguage} `}
                        name={"upload_CV"}
                        type={"file"}
                        placeholder={contextLanguage === "tr" ? "Özgeçmişiniz" : 'Your Resume'}
                        required
                        title={contextLanguage === "tr" ? "Lütfen işaretli yerleri doldurunuz" : 'Please fill in the marked fields'}
                      />
                    </div>
                  </div>
                </div>
                <br /><br />
              </Container>
              <div className={"button-area"}>
                <div className={"form-box"}>
                  <input type="submit" value={contextLanguage === "tr" ? 'Gönder' : 'Send'} className={"button"}></input>
                </div>
              </div>
            </form>
          </div>
        </section>
      </Layout>
    </div>
  );
}

Selling.getInitialProps = async (context) => {
  const contextLanguage = context.locale;
  return { contextLanguage };
};


export default Selling;
