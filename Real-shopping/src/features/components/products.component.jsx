import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Button from '@mui/material/Button';
import Input from '@mui/material/Input';
import { CustomTitle } from "../components/CustomButtomComponent";
import { useState } from "react";

function Product() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <>
      <CustomTitle className="CustomTitle">WELCOME TO AZIZ SHOP</CustomTitle><br></br>
    <h2>START ORDERING</h2><br></br>

    
    <div className="divpro">
        <Input className="inputpro">
        </Input>
        <Button className="buttonpro">    🔍
        </Button>
        </div><br></br><br></br>
    <Card className="divcar">
        <CardContent>
        <img src="https://cdn.ae1stcry.com/brainbees/images/products/280x338/b0240ae8a57a9a.webp"alt="Bag"/>
        <h1 className="h1cc">BAG</h1>
        </CardContent>
    </Card>

    </>
  )
}

export default Product
