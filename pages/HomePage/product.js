import React, { Component } from "react";
import { Container, Col, Row } from "reactstrap";

function HomeProduct() {
  return (
    <div>
      <Container>
        <div className={"title"}>
          <span>ÜRÜNLER</span>
        </div>
        <Row>
            <Col className={"item"} lg={2} md={4} sm={6} xs={6}>
              <img src={"/static/cdn/images/flag/1.png"} />
              <h3>ALMANYA</h3>
            </Col>
           
        </Row>
      </Container>
    </div>
  );
}

export default HomeProduct;
