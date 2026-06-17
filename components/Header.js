import React, { Component } from "react";
import { Container, Media } from "reactstrap";
import HamburgerMenu from "react-hamburger-menu";
import Link from 'next/link'
import menuItemEn from "../pages/locales/header-en.json";
import menuItemTr from "../pages/locales/header-tr.json";


export default class Header extends Component {
  constructor(props) {
    super(props);
    this.state = {
      language: 'tr'
    };
  }


  handleClick() {
    this.setState({
      open: !this.state.open,
    });
  }

  componentDidMount() {

    if (window.location.href.indexOf("en") > -1) {
      this.setState({
        language: "en"
      });
    }
    this.setState({ open: false });
    
  }


  render() {
  const pageLanguage = this.state.language;
    return (
      <div>
        <div className="Header">
          <Container>
            <div className="header-wrapper">
              <div className={"logo"}>
                <a href={`/${pageLanguage}`}>
                  <Media
                    object
                    src={pageLanguage === 'en' ? "/static/cdn/images/logo-en.png" : "/static/cdn/images/logo-tr.png"}
                    width={160}
                    alt="Logo"
                  />
                </a>
              </div>
              <div className={"main-menu-box"}>
                <ul className={"main-menu"}>
                  <li className="item">
                    <a href={`/${pageLanguage}`}>{pageLanguage === 'en' ? menuItemEn.homepage : menuItemTr.homepage}</a>
                  </li>
                  <li className="item sub no-bg">
                  {pageLanguage === 'en' ? menuItemEn.corporate : menuItemTr.corporate} <span className="menu-plus"></span>
                    <div className={"sub-menu"}>
                      <div className={"sub-menu-item-box"}>
                        <div className={"sub-menu-item"}>
                          <a href={`/${pageLanguage}/about-us`}>{pageLanguage === 'en' ? menuItemEn.about : menuItemTr.about}</a>
                        </div>
                        <div className={"sub-menu-item"}>
                          <a href={`/${pageLanguage}/certificates`}>{pageLanguage === 'en' ? menuItemEn.certificates : menuItemTr.certificates}</a>
                        </div>
                        <div className={"sub-menu-item"}>
                          <a href={`/${pageLanguage}/news-and-videos`}>{pageLanguage === 'en' ? menuItemEn.newsAndVideos : menuItemTr.newsAndVideos}</a>
                        </div>
                      </div>
                    </div>
                  </li>
                  <li className="item">
                    <a href={`/${pageLanguage}/brands`}>{pageLanguage === 'en' ? menuItemEn.brands : menuItemTr.brands}</a>
                  </li>
                  <li className="item">
                    <a href={`/${pageLanguage}/products`}>{pageLanguage === 'en' ? menuItemEn.products : menuItemTr.products}</a>
                  </li>
                  <li className="item">
                    <a href={`/${pageLanguage}/career`}>{pageLanguage === 'en' ? menuItemEn.careers : menuItemTr.careers}</a>
                  </li>
                  <li className="item">
                    <a href={`/${pageLanguage}/in-the-world-honnes`}>{pageLanguage === 'en' ? menuItemEn.worldsHonnes : menuItemTr.worldsHonnes}</a>
                  </li>
                  <li className="item">
                    <a href={`/${pageLanguage}/contact`}>{pageLanguage === 'en' ? menuItemEn.contact : menuItemTr.contact}</a>
                  </li>
                  <li className="item language">
                    <a href={`/tr`} className={pageLanguage === 'tr' ? 'active' : 'passive'}>TR </a>/
                    <a href={`/en`} className={pageLanguage === 'en' ? 'active' : 'passive'}> EN</a>
                  </li>
                  <li className="item find-area">
                    <span className={"find-ico"}>Arama</span>
                    <div className={"sub-menu item animate__animated"}>
                      <div className={"sub-menu-item-box"}>
                        <Container>
                          <input
                            type={"text"}
                            placeholder={"Arama yapacağınız kelimeyi yazınız"}
                          />
                          <span className={"find-ico"}></span>
                          <span className={"find-close"}>X</span>
                        </Container>
                      </div>
                    </div>
                  </li>
                  
                </ul>
              </div>
            <HamburgerMenu
              className={"hamburger-menu"}
              isOpen={this.state.open}
              menuClicked={this.handleClick.bind(this)}
              width={30}
              height={20}
              strokeWidth={2}
              rotate={0}
              color="black"
              borderRadius={0}
              animationDuration={0.8}
            />
            </div>
          </Container>
        </div>
      </div>
    );
  }
}
