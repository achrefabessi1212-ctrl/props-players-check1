import React from "react";
import { Button, Card } from "react-bootstrap";
import ReactStarsImport from "react-stars";

const ReactStars = ReactStarsImport.default;

const Playercard = ({player}) => {
  return (
    <Card style={{ width: "18rem" }}>
      <Card.Img 
     style={{ height : "250px" , objectFit:"cover"}}
        variant="top"
      src={player.image} 
      />
      <Card.Body>
        <Card.Title>{player.name}</Card.Title>
        <Card.Text>
          {player.team}
        </Card.Text>
        <Card.Text>
         {player.nationality}
        </Card.Text>
        <ReactStars count={5} value={player.rating} size={24} color2={"#ffd700"} edit={false} />
      </Card.Body>
    </Card>
  );
};

//  using defaultProps 
Playercard.defaultProps = {
  player: {
    name: "Unknown Player",
    team: "No Team",
    nationality: "Not Specified",
    jerseyNumber: 0,
    age: 0,
    image:
      "https://variety.com/wp-content/uploads/2025/12/MCDAVFI_H3003.jpg?w=1000&h=667&crop=1",
  },
};

export default Playercard;
