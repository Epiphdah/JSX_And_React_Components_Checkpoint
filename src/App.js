import { Card, Container } from "react-bootstrap";

import Name from "./components/Name";
import Price from "./components/Price";
import Description from "./components/Description";
import Image from "./components/Image";

function App() {

  const firstName = "Alex";

  return (
    <div className="app">
      <Container className="d-flex justify-content-center align-items-center min-vh-100">

        <div>

          <Card className="product-card">

            <Image />

            <Card.Body>

              <Name />

              <Price />

              <Description />

            </Card.Body>

          </Card>

          <div className="greeting-container">

            <h1 className="greeting">
              Bonjour {firstName ? firstName : "!"}
            </h1>

            {firstName && (
              <img
                src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                alt="profile"
                className="profile-image"
              />
            )}

          </div>

        </div>

      </Container>
    </div>
  );
}

export default App;