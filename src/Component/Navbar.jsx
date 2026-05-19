import { useState } from "react";
import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";
import Form from "react-bootstrap/Form";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import { Link } from "react-router-dom";

function NavScrollExample({search, setSearch}) {

  return (
    <Navbar expand="lg" className="custom-navbar fixed-top ">
      <Container fluid>
        <Navbar.Brand href="#">
          <img
            className="logo"
            src="https://etulab.univ-amu.fr/uploads/-/system/group/avatar/13315/logo.png"
            alt="Logo"
          />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav
            className="me-auto  my-lg-0"
            style={{ maxHeight: "120px" }}
            navbarScroll
          >
            <Nav.Link href="#action1">Home</Nav.Link>

            <NavDropdown title=" All Categories" id="navbarScrollingDropdown">
              <NavDropdown.Item href="#Furniture">Beauty</NavDropdown.Item>
              <NavDropdown.Item href="#action3.1">Fragrances</NavDropdown.Item>
              <NavDropdown.Item href="#action3.2">Furniture</NavDropdown.Item>

              <NavDropdown.Divider />
              <NavDropdown.Item href="#action4">
                Coming Soon...
              </NavDropdown.Item>
            </NavDropdown>

            <Form className="Search">
              <Form.Control
                type="text"
                name="search"
                value={search}
                onChange={(e)=>setSearch(e.target.value)}
                placeholder=" Search Product"
                className="rounded-pill"
              />
            </Form>
          </Nav>
        </Navbar.Collapse>
      </Container>
      <Nav.Link className="cart"  as={Link} to="/view-cart">
        🛒Cart
      </Nav.Link>
      <Nav.Link className="cart" href="#">
        ❤️Wishlist
      </Nav.Link>
      <Nav.Link className="cart" href="#">
        👤Login
      </Nav.Link>
    </Navbar>
  );
}

export default NavScrollExample;