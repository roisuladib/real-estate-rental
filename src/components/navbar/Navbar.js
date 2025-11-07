import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import logo from "../../images/logo/logo.png";
import { Dropdown, Button } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import "./navbar.css";
import { useWallet } from "../../hooks/useWallet";
import { formatBalance, formatAddress } from "../../utils/ethers";

function NavBar() {
  const { account, balance, symbol, isConnecting, connectWallet, disconnectWallet } = useWallet();

  return (
    <Navbar expand="lg" className="py-3">
      <Container>
        <Navbar.Brand href="#" className="me-lg-5">
          <img className="logo" src={logo} alt="logo" />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav className="me-auto my-2 my-lg-0" navbarScroll>
            <Nav.Link href="#action1">Marketplace</Nav.Link>
            <Nav.Link href="#action2" className="px-lg-3">
              About Us
            </Nav.Link>
            <Nav.Link href="#action3">Developers</Nav.Link>
          </Nav>
        </Navbar.Collapse>
        <div className="d-flex align-items-center order">
          <span className="line d-lg-inline-block d-none"></span>
          <i className="fa-regular fa-heart"></i>

          {/* Wallet Info Section */}
          {account && balance && (
            <div className="d-none d-lg-flex flex-column align-items-center ms-5">
              <small className="gray-90" style={{ fontSize: "0.75rem" }}>
                Balance
              </small>
              <small className="text-white" style={{ fontSize: "0.75rem" }}>
                {formatBalance(balance)} {symbol}
              </small>
            </div>
          )}

          {isConnecting ? (
            <Button variant="primary" disabled style={{ minWidth: 150 }}>
              Connecting...
            </Button>
          ) : account ? (
            <Dropdown align="end">
              <Dropdown.Toggle
                variant="primary"
                id="wallet-dropdown"
                style={{ minWidth: 150 }}
              >
                {formatAddress(account)}
              </Dropdown.Toggle>
              <Dropdown.Menu>
                <Dropdown.Item
                  as="button"
                  onClick={disconnectWallet}
                  className="text-danger"
                >
                  Disconnect
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          ) : (
            <Button
              variant="primary"
              onClick={connectWallet}
              style={{ minWidth: 150 }}
            >
              Connect Wallet
            </Button>
          )}
        </div>
      </Container>
    </Navbar>
  );
}

export default NavBar;
