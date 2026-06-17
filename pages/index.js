import { useRouter } from 'next/router'
import Head from "next/head";
import Layout from "../components/Layout";
import HomeSlider from "./HomePage/HomeSlider";
import SwiperCore, {
  Autoplay,
  Navigation,
  Pagination,
  Scrollbar,
  A11y,
} from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import { Container, Col, Row } from "reactstrap";

const IndexPage = ({ ItemDetail, ProductDetail, languageDataPage, languageSlug, contextLanguage }) => {
  return (
    <div>
      <Head>
        <title>Honnes - {languageSlug === 'en' ? 'Home Page' : 'Anasayfa'}</title>
      </Head>
      <Layout language={contextLanguage}>
        <div>
          <section className={"homeslider"}>
            <HomeSlider lang={languageSlug}></HomeSlider>
          </section>
          <section className={"whyour"}>
            {/* <WhyOur locales={languageDataPage}></WhyOur> */}
            <Container>
              <div className={"title"}>
                <span>{languageDataPage.whyHonnes[0]?.whyHonnesTitle}</span>
              </div>
              <div className={"item-box"}>
                <Col xs="12" sm="12" md="4" lg="4">
                  <div className={"item animate__animated"}>
                    <div className={"icon"}>
                    {languageDataPage.whyHonnes[0]?.whyhonnesTitle1}
                    </div>
                    <div className={"text"}>
                    {languageDataPage.whyHonnes[0]?.whyHonnesParagraph1}
                    </div>
                  </div>
                </Col>
                <Col xs="12" sm="12" md="4" lg="4">
                  <div className={"item animate__animated"}>
                    <div className={"icon"}>
                    {languageDataPage.whyHonnes[0]?.whyhonnesTitle2}
                    </div>
                    <div className={"text"}>
                    {languageDataPage.whyHonnes[0]?.whyHonnesParagraph2}
                    </div>
                  </div>
                </Col>
                <Col xs="12" sm="12" md="4" lg="4">
                  <div className={"item animate__animated"}>
                    <div className={"icon"}>
                    {languageDataPage.whyHonnes[0]?.whyhonnesTitle3}
                    </div>
                    <div className={"text"}>
                    {languageDataPage.whyHonnes[0]?.whyHonnesParagraph3}
                    </div>
                  </div>
                </Col>
              </div>
            </Container>
          </section>
          <section className={"brands animate__animated"}>
            <Container>
              <div className={"title"}>
                <span>{languageDataPage.brands}</span>
              </div>
              <Swiper
                spaceBetween={30}
                
                slidesPerView={4}
                breakpoints={{
                  768: {
                    slidesPerView: 4,
                  },
                  0: {
                    slidesPerView: 2,
                  },
                }}
                autoplay={{
                  delay: 3000,
                  disableOnInteraction: false,
                }}
              >
                {ItemDetail.map((item,index) => (
                  <SwiperSlide key={index}>
                    <div className='slide'>
                      <div className='item'>
                        <a href={languageSlug === "tr" ? `${item.url}` : `${item.urlEn}`} target={item.url !== '#' && '_blank'}>
                          <div className={"img-box"}>
                            <img
                              src={item.path}
                              className="sliderimg"
                              alt={item.name}
                            />
                          </div>
                        </a>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </Container>
          </section>
          <section className={"home-product"}>
            <Container>
              <div className={"title"}>
              <span>{languageDataPage.products}</span>
              </div>
              <div className="item-box">
                {SwiperCore.use([
                  Autoplay,
                  Navigation,
                  Pagination,
                  Scrollbar,
                  A11y,
                ])}

                <Swiper
                  spaceBetween={30}
                  navigation
                  pagination={{ clickable: true }}
                  scrollbar={{ draggable: true }}
                  autoplay={{
                    delay: 3000,
                    disableOnInteraction: false,
                  }}
                  slidesPerView={4}
                  breakpoints={{
                    768: {
                      slidesPerView: 4,
                    },
                    0: {
                      slidesPerView: 1,
                    },
                  }}
                >
                  {ProductDetail.map((item) => (
                    <SwiperSlide
                      key={item.id}
                      className={"item"}
                      // onClick={(e) => {
                      //   setStorage(item);
                      // }}
                    >
                      <div className={"img-box"}>
                        <img src={item.imagePath} alt={""} />
                      </div>
                      <div className={"text-box"}>
                        <h3>{languageSlug === "tr" ? item.name : item.nameEn }</h3>
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            </Container>
          </section>
        </div>
      </Layout>
      <div className={"lb-bg-home"}></div>
      <div className={"lb-box-home"}>
        <span className={"close"}>x</span>
        {
          languageSlug === "tr" ? (
            <img src={"/static/cdn/images/popup-tr.jpg"} alt="popup" />
          ) : (
            <img src={"/static/cdn/images/popup-en.jpg"} alt="popup" />
          )
        }
      </div>
    </div>
  );
}

IndexPage.getInitialProps = async (context) => {
  const contextLanguage = context.locale;
  const languageSlug = contextLanguage === 'tr' ? 'tr' : 'en';
  const data = await fetch(`http://localhost:3000/static/cdn/brands.json`);
  const dataEl = await data.json();

  const languagePath = await fetch(`http://localhost:3000/static/cdn/locales/homepage-${languageSlug}.json`);
  const languageDataPage = await languagePath.json();

  let ItemDetail = [];
  let ProductDetail = [];

  if (!data) {
    return {
      notFound: true,
    };
  } else {
    dataEl.brands.map(function (item) {
      ItemDetail.push(item);
    });
    dataEl.products.map(function (item) {
      ProductDetail.push(item);
    });
  }

  return { ItemDetail, ProductDetail, languageDataPage, languageSlug, contextLanguage };
};

export default IndexPage;