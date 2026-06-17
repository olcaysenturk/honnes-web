import React, { Component } from "react";
import { Container, Col, Media } from "reactstrap";
import menuItemEn from "../pages/locales/header-en.json";
import menuItemTr from "../pages/locales/header-tr.json";
import popUp from "../components/PopUp"

export default class Footer extends Component {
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
      <>
      <footer>
        <Container>
            <div className={"item-box"}>

           
          <Col xs={"12"} sm={"12"} md={"12"} lg={"3"}>
            <div className={"logo"}>
              <Media
                    object
                    src={pageLanguage === 'en' ? "/static/cdn/images/logo-en.png" : "/static/cdn/images/logo-tr.png"}
                    width={160}
                    alt="Logo"
                  />
            </div>
          </Col>
          <Col xs={"12"} sm={"12"} md={"12"} lg={"2"}>
            <ul className={"footer-menu"}>
              <li className="item">
                <a href="/">{pageLanguage === 'en' ? menuItemEn.homepage : menuItemTr.homepage}</a>
              </li>
              <li className="item">
                <a href={`/${pageLanguage}/hakkimizda`}>{pageLanguage === 'en' ? menuItemEn.corporate : menuItemTr.corporate}</a>
              </li>
              <li className="item">
                <a href={`/${pageLanguage}/markalar`}>{pageLanguage === 'en' ? menuItemEn.brands : menuItemTr.brands}</a>
              </li>
              <li className="item">
                <a href={`/${pageLanguage}/kariyer`}>{pageLanguage === 'en' ? menuItemEn.careers : menuItemTr.careers}</a>
              </li>
              <li className="item">
                <a href={`/${pageLanguage}/iletisim`}>{pageLanguage === 'en' ? menuItemEn.contact : menuItemTr.contact}</a>
              </li>
            </ul>
          </Col>
          

          <Col className={"adress"} xs={"12"} sm={"12"} md={"12"} lg={"4"}>
          Aydınlı - KOSB, Melek Aras Blv. No:37<br/>
          34953 Tuzla / İstanbul<br/>
          </Col>
          <Col className={"footerSocial"} xs={"12"} sm={"12"} md={"12"} lg={"3"}>
            <a className={"numberMail"} href={"tel:02626588960"}>0 262 658 89 60 </a>
            <a className={"numberMail"} href={"tel:02626588040"}>0 262 658 80 40</a>
            <a className={"numberMail"} href={"mailto:info@honnes.com"}>info@honnes.com</a>
            <ul>
                <li>
                    <a href={"https://www.facebook.com/Honnessaglik-263248774083229/"} className={"fb"}>&nbsp;</a>
                </li>
                <li>
                    <a href={"https://twitter.com/honnessaglik"} className={"tw"}>&nbsp;</a>
                </li>
                <li>
                    <a href={"https://www.instagram.com/honnessaglik/"} className={"ins"}>&nbsp;</a>
                </li>
            </ul>
          </Col>
          </div>
        </Container>
      </footer>
      </>
    );
  }
}
