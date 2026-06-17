import React from "react";
import { Container, Row } from "reactstrap";
import BackgroundTitle from "./About/BackgroundTitle";
import Layout from "../components/Layout";
import Head from "next/head";
import emailjs from 'emailjs-com';
import careerLanguage from "./locales/career.json";


function Career({contextLanguage}) {
  function sendEmail(e) {
    e.preventDefault();

    emailjs.sendForm('service_9vgvaw1', 'template_01zcx7e', e.target, 'user_XuqYokOpvr1ZbBE9CfJHy')
      .then((result) => {
          document.getElementById("careerForm").reset();
          alert("Başvurunuz gönderildi")
      }, (error) => {
          console.log(error.text);
      });
  }

  return (
    <div>
      <Head>
        <title>Honnes - {contextLanguage === 'en' ? 'Career' : 'Kariyer'}</title>
      </Head>

      <Layout>
        <section>
          <BackgroundTitle
            Title={contextLanguage === 'en' ? 'CAREER' : "KARİYER"}
            Background={"/static/cdn/images/career.jpg"}
          ></BackgroundTitle>
        </section>
        <section className={"career-box"}>
          <div className={"career-video newsVideo-item"}>
            <Container>
              <h2 className={"col-lg-12 col-centered"}>
                {contextLanguage === 'en' ? 'CAREER OPPORTUNITIES' : 'KARİYER OLANAKLARI'}{" "}
                <span>{contextLanguage === 'en' ? 'Discover your potential through our experience.' : 'Potansiyelini tecrübemizle açığa çıkar'}</span>
              </h2>
              <Row>
                <div className={"item lb-area col-lg-3 col-md-6 col-sm-12"}>
                  <div className={"img-box"}>
                    <img
                      src={"/static/cdn/ayse-songuc.png"}
                      alt={" "}
                      data-video={
                        "https://www.youtube.com/embed/BDJaPWO6-Bw?autoplay=1"
                      }
                    />
                    <span className={"play-ico"}></span>
                  </div>

                  <h3>
                    AYŞE BÖRÇE SONGUÇ <br />
                    <b>{contextLanguage === 'en' ? 'EXPORT MANAGER' : 'İHRACAT YÖNETİCİSİ'}</b>
                  </h3>
                </div>
                <div className={"item lb-area col-lg-3 col-md-6 col-sm-12"}>
                  <div className={"img-box"}>
                    <img
                      src={"/static/cdn/berkay-gedik.png"}
                      alt={" "}
                      data-video={
                        "https://www.youtube.com/embed/69k9z8vl4Iw?autoplay=1"
                      }
                    />
                    <span className={"play-ico"}></span>
                  </div>
                  <h3>
                    BERKAY GEDİK <br />
                    <b>{contextLanguage === 'en' ? 'GRAPHIC DESIGNER' : 'GRAFİK TASARIMCI'}</b>
                  </h3>
                </div>
                <div className={"item lb-area col-lg-3 col-md-6 col-sm-12"}>
                  <div className={"img-box"}>
                    <img
                      src={"/static/cdn/secil-akyil.png"}
                      alt={" "}
                      data-video={
                        "https://www.youtube.com/embed/EVUMD7O5byw?autoplay=1"
                      }
                    />
                    <span className={"play-ico"}></span>
                  </div>
                  <h3>
                    SEÇİL AKYIL <br />
                    <b>{contextLanguage === 'en' ? 'QUALITY ASSURANCE MANAGER' : 'KALİTE VE GÜVENCE SİSTEMLERİ YÖNETİCİSİ'}</b>
                  </h3>
                </div>
                <div className={"item lb-area col-lg-3 col-md-6 col-sm-12"}>
                  <div className={"img-box"}>
                    <img
                      src={"/static/cdn/ozgur-kurt.png"}
                      alt={" "}
                      data-video={
                        "https://www.youtube.com/embed/KihDolzlbcc?autoplay=1"
                      }
                    />
                    <span className={"play-ico"}></span>
                  </div>
                  <h3>
                    ÖZGÜR KURT <br />
                    <b>{contextLanguage === 'en' ? 'PRODUCTION ENGINEERING' : 'ÜRETİM YÖNETİCİSİ'}</b>
                  </h3>
                </div>
              </Row>
            </Container>
          </div>
          <Container>
            <h2 className={"col-lg-12 col-centered"}>
              {contextLanguage === 'en' ? 'LIFE AT HONNES' : `HONNES'DE YAŞAM`}
              <span dangerouslySetInnerHTML={{ __html: contextLanguage === "tr" ? careerLanguage.titleTr : careerLanguage.titleEn}}>
              </span>
            </h2>

            <div className={"slide"}>
              <div className={"item col-lg-4 col-md-12 col-sm-12"}>
                <div className={"img-box"}>
                  <img src={"/static/cdn/images/c-1.jpg"} alt={""} />
                </div>
                <div className={"text-box"}>
                  <div className={"title"}>ZEYNEP AKYILDIZ</div>
                  <div className={"title-bottom"}>{contextLanguage === "tr" ? careerLanguage.worker1TitleTr : careerLanguage.worker1TitleEn}</div>
                  <div className={"text"} dangerouslySetInnerHTML={{ __html: contextLanguage === "tr" ? careerLanguage.worker1paragraphTr : careerLanguage.worker1paragraphEn}}>
                  </div>
                </div>
              </div>
              <div className={"item col-lg-4 col-md-12 col-sm-12"}>
                <div className={"img-box"}>
                  <img src={"/static/cdn/images/c-2.jpg"} alt={""} />
                </div>
                <div className={"text-box"}>
                  <div className={"title"}>HATİCE ÇAKMAK</div>
                  <div className={"title-bottom"}>{contextLanguage === "tr" ? careerLanguage.worker2TitleTr : careerLanguage.worker2TitleEn}</div>
                  <div className={"text"} dangerouslySetInnerHTML={{ __html: contextLanguage === "tr" ? careerLanguage.worker2paragraphTr : careerLanguage.worker2paragraphEn}}>
                  </div>
                </div>
              </div>
              <div className={"item col-lg-4 col-md-12 col-sm-12"}>
                <div className={"img-box"}>
                  <img src={"/static/cdn/images/c-3.jpg"} alt={""} />
                </div>
                <div className={"text-box"}>
                  <div className={"title"}>BURHAN HACALOĞLU</div>
                  <div className={"title-bottom"}>{contextLanguage === "tr" ? careerLanguage.worker3TitleTr : careerLanguage.worker3TitleEn}</div>
                  <div className={"text"} dangerouslySetInnerHTML={{ __html: contextLanguage === "tr" ? careerLanguage.worker3paragraphTr : careerLanguage.worker3paragraphEn}}>
                  </div>
                </div>
              </div>
            </div>
          </Container>
          <div className={"form-area"}>
            <form id={"careerForm"} onSubmit={sendEmail} >
              
              <Container>
                <div className={"form-box"}>
                  <h2 className={"title"}>{contextLanguage === "tr" ? 'BAŞVURU FORMU' : 'APPLICATION FORM'}</h2>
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
                <br />
                <br />
              </Container>
              <div className={"button-area"}>
                <div className={"form-box"}>
                  <input
                    type="submit"
                    value={contextLanguage === "tr" ? "Gönder" : "Send"}
                    className={"button"}
                  ></input>
                </div>
              </div>
            </form>
          </div>
        </section>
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

Career.getInitialProps = async (context) => {
  const contextLanguage = context.locale;
  return { contextLanguage };
};

export default Career;
