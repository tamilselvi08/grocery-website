import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import Popcorn from '../Images/popcorn.jpeg';
import Donuts from'../Images/donuts.jpeg';
import Cookies from'../Images/cookies.jpeg';
import Driedfruits from'../Images/dried fruits.jpeg';
import Cupcakes from'../Images/cupcakes.jpeg';
import Chips from'../Images/chips.jpeg';


function CardSection1() {
    const cards = [
        {
            title: 'POPCORN', text: 'Price:Rs.35', Quantity: '1_Pack',
            Image: Popcorn
        },
        {
            title: 'DONUTS', text: 'Price:Rs.120', Quantity: 'Box-of_4',
            Image: Donuts
        },
        {
            title: 'COOKIES', text: 'Price:Rs.45', Quantity: '1_Pack',
            Image: Cookies
        },
        {
            title: 'DRIED FRUITS', text: 'Price:Rs.180', Quantity: '1_Pack',
            Image: Driedfruits
        },
        {
            title:'CUPCAKES',text: 'Price:Rs.160', Quantity: 'Box_of_6',
            Image: Cupcakes
        },
        {
            title: 'POTATO CHIPS', text: 'Price:Rs.30', Quantity: ' 1_Pack',
            Image: Chips
        },

    ];
    return (
        <div className="container mt-4">
            <div className="row">
                {cards.map((card, index) => (
                    <div key={index} className="col-lg-4 col-md-6 col-12 mb-4">
                        <div className="card h-100 mx-auto" style={{ backgroundColor: "#FF937E", maxWidth: "300px" }}>

                            <div className="card-body text-center">
                                <img
                                    src={card.Image}
                                    alt={card.title}
                                    className="mx-auto d-block mb-3" // ✅ Centers image horizontally
                                    style={{
                                        width: "70%",         // ✅ Full width of card
                                        maxHeight: "200px",    // ✅ Keeps height clean
                                        objectFit: "cover",    // ✅ Maintains aspect ratio
                                        borderRadius: "8px"    // ✅ Optional rounded corners
                                    }}
                                />
                                <h4 className="card-title">{card.title}</h4>.
                                <h4 className="card-text">Quantity: {card.Quantity}</h4>

                                <h4 className="card-text">{card.text}</h4>

                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
export default CardSection1;