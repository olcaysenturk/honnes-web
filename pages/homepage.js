import { useRouter } from 'next/router'
import Layout from "../components/Layout";
import HomeSlider from "./HomePage/HomeSlider";
import WhyOur from "./HomePage/WhyOur";
import HomeEn from "./locales/homepage-en.json";
import HomeTr from "./locales/homepage-tr.json";
import SwiperCore, {
  Autoplay,
  Navigation,
  Pagination,
  Scrollbar,
  A11y,
} from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import Head from "next/head";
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
            <HomeSlider></HomeSlider>
          </section>
          <section className={"whyour"}>
            <WhyOur locales={languageDataPage}></WhyOur>
          </section>
          <section className={"brands animate__animated"}>
            <Container>
              <div className={"title"}>
                <span>{languageDataPage.brands}</span>
              </div>
              <div className={"slide"}>
                {ItemDetail.map((item) => (
                  <Col className="item" sm={"6"} xs={"12"} key={item.id}>
                    <a href={item.url} target={item.url !== '#' && '_blank'}>
                      <div className={"img-box"}>
                        <img
                          src={item.path}
                          className="sliderimg"
                          alt={item.name}
                        />
                      </div>
                    </a>
                  </Col>
                ))}
              </div>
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
    </div>
  );
}

IndexPage.getInitialProps = async (context) => {
  const contextLanguage = context.locale;
  const languageSlug = contextLanguage === 'tr' ? 'tr' : 'en';
  const data = await fetch(`http://localhost:3000/static/cdn/brands.json`);
  const dataEl = await data.json();

  const dataText = await fetch(`http://localhost:3000/static/cdn/locales/homepage-${languageSlug}.json`);
  const languageDataPage = await dataText.json();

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