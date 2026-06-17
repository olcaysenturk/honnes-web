import React, { Component } from "react";
import Layout from "../components/Layout";
import { Container } from "reactstrap";
import BackgroundTitle from "./About/BackgroundTitle";
import Head from "next/head";
import aboutUsTr from "./locales/about-us-tr.json";
import aboutUsEn from "./locales/about-us-en.json";

export default class Hakkimizda extends Component {
  constructor(props) {
    super(props);
    this.state = {language: 'tr'};
  }

  componentDidMount() {

    if (window.location.href.indexOf("en") > -1) {
      this.setState({
        language: "en"
      });
    }
    
  }
  
  render() {
    const pageLanguage = this.state.language;
    return (
      <div>
        <Head>
          <title>Honnes - {pageLanguage === "tr" ? 'Hakkımızda' : 'About Us'}</title>
        </Head>

        <Layout>
          <div>
            <section>
              <BackgroundTitle
                Title={
                  pageLanguage === "tr" ? aboutUsTr.titleBg : aboutUsEn.titleBg
                }
                Background={"/static/cdn/images/hakkimizda.jpg"}
              ></BackgroundTitle>
            </section>
            <section className={"about-us-text"}>
              <Container>
                <h2>
                  {pageLanguage === "tr" ? aboutUsTr.title : aboutUsEn.title}
                </h2>
                
                <div className="text-container" dangerouslySetInnerHTML={{ __html: pageLanguage === "tr" ? aboutUsTr.paragraph : aboutUsEn.paragraph}} />
                <h2>
                KALİTE POLİTİKASI
                </h2>
<div className="text-container">
  <p>
İnsan faktörünü ve sağlığını ön planda tutarak, kalite parametrelerinin ölçülebilir ve kabul edilebilir
seviyeleri doğrultusunda güvenli ürün üretimini ve müşteri beklentilerini prensip olarak sürekli
iyileştirme kapsamında ürünlerimize yansımasını sağlamak,
</p>
<p>
Amacımız, müşterilerimizin ve paydaşlarımızın memnuniyet, güven ve bağlılığını kazanmak, tüm yasal
şartları sağlamak, müşteri isteklerini yerine getirerek farklı ihtiyaç ve beklentilerini karşılamak için
kalitesi mükemmel, üstün markalar geliştirip sunmaktır. Sürekli iyileştirmeler, düzeltici ve önleyici
faaliyetlerle standartlarımızı sürekli yükselterek problem çözme odaklı yönetim anlayışı ile değer
üstüne değer katmaktır. Fayda-maliyet olarak işletme ve insan faktörü konusunda ekip oluşturma
anlayışını güçlendirmek,
</p>
<p>
Ürün güvenliği yönetimi anlayışı doğrultusunda kozmetik sektöründe güvenilir ürünler üreterek
dünyanın her yerinde ulaşım ve dağıtım ağı oluşturarak müşterilerine ulaşmak, yüksek standartlarda
ürün ve markaları sağlamak için Honnes Sağlık içerisindeki tüm çalışanların uymak zorunda olduğu
ilkeleri tanımlamak,
</p>
<p>
Kalite, Çevre, İş Sağlığı ve Güvenliği, Ürün Gereklilikleri, Ürün Güvenliği, GMP ve Reach ile ilgili
mevzuatlara, çevre ve kalite yönetim sistemi şartlarına uygun ortamlarda üretilen, kaliteli, çevre dostu
ve yenilikçi ürünleri sürekli iyileştirme bakış açısı ile müşterilerimize sunmak,
Enerji verimliliği, enerji kullanımı ve enerji tüketimine ilişkin kaynak kullanımını azaltmayı ve doğal
kaynakların verimli kullanılması için gerekli faaliyetleri gerçekleştirmeyi,
Sürdürülebilir gelişime katkı sağlayacak yenilikçi teknoloji ve metotların kullanılması ve geliştirilmesine
olanak ve katkı sağlamayı,
</p>
<p>
Honnes Sağlık, kalite ve ürün güvenliği sistemimizi ulusal ve uluslararası standartlara, çağın
gerekliliklerine, teknolojik gelişmelere ve müşterilerin talep ve beklentilerine uymayı ve sürekliliğini
sağlamayı müşterilerine taahhüt eder.
</p>
</div>
                <div className={"history-area"} style={{ display: "none" }}>
                  <h3>Kilometre Taşları</h3>
                  <div className={"item-box"}>
                    <span className={"elipse"}>1987</span>
                    <span className={"text"}>
                      Çapa Medikal’in temelleri atıldı.
                    </span>
                  </div>
                  <div></div>
                  <div className={"item-box odd"}>
                    <span className={"elipse"}>1992</span>
                    <span className={"text"}>
                      İstanbul /Çapa’da açılan ofisle medikal sarf <br></br>
                      malzemeleri sektörünün geleceğini <br></br>etkileyecek
                      rota çizildi.
                    </span>
                  </div>
                  <div></div>
                  <div className={"item-box"}>
                    <span className={"elipse"}>1995</span>
                    <span className={"text"}>
                      İlk özel hastaneyle çalışılmaya başlandı.
                    </span>
                  </div>
                  <div></div>
                  <div className={"item-box odd"}>
                    <span className={"elipse"}>2002</span>
                    <span className={"text"}>
                      Hizmet verilen A+ özel hastane sayısı 35’ye ulaştı.
                      <br></br>
                      Aynı yıl üniversite hastaneleri ile özel sektördeki
                      <br></br>
                      çeşitli kurumlara da ürün sunulur hale gelindi.
                    </span>
                  </div>
                  <div></div>
                  <div className={"item-box"}>
                    <span className={"elipse"}>2009</span>
                    <span className={"text"}>
                      Sektörün ihtiyaç duyduğu uzman personel<br></br>
                      talebini karşılamak üzere tüm yılı kapsayan<br></br>
                      geniş bir eğitim seferberliği başlatıldı.
                    </span>
                  </div>
                  <div></div>
                  <div className={"item-box odd"}>
                    <span className={"elipse"}>2010</span>
                    <span className={"text"}>
                      Portföydeki ürün sayısı 7000’e ulaştı.
                    </span>
                  </div>
                  <div></div>
                  <div className={"item-box"}>
                    <span className={"elipse"}>2013</span>
                    <span className={"text"}>
                      Nextech markası oluşturularak yerli medikal<br></br>
                      sarf malzemesi üretimine başlandı.
                    </span>
                  </div>
                  <div></div>
                  <div className={"item-box odd"}>
                    <span className={"elipse"}>2014</span>
                    <span className={"text"}>
                      1000 metrekarelik yeni ve modern merkez binası<br></br>
                      devreye alındı. Yine aynı yıl portföyde <br></br> bulunan
                      ürünler 10 bin metrekare kullanım alanlı <br></br> iki
                      depo ile dağıtılmaya başlandı.
                    </span>
                  </div>
                  <div></div>
                  <div className={"item-box"}>
                    <span className={"elipse"}>2015</span>
                    <span className={"text"}>
                      Kocaeli lokasyonunda 3500 m2 ‘lik üretim tesisi kuruldu .
                    </span>
                  </div>
                  <div></div>
                  <div></div>
                  <div className={"item-box odd"}>
                    <span className={"elipse"}>2020</span>
                    <span className={"text"}>
                      7500 m2 ve 10.540 palet kapasiteli yeni <br></br>merkezine
                      taşındı.
                    </span>
                  </div>
                  <div></div>
                </div>
              </Container>
            </section>
          </div>
        </Layout>
      </div>
    );
  }
}
