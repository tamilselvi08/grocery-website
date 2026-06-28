import React from 'react';
import Slider from 'react-slick';
import Strawberry from '../Images/Strawberry Swirl.jpg';
import Mint from '../Images/Mint Choco Chip Blast.jpeg';
import Mango from '../Images/Mango Tango.jpeg';
import Cookies from '../Images/Cookies & Cream Crunch.jpg';
import Vanilla from '../Images/Vanilla Bean Classic.jpg';
import Chocolate from '../Images/chocolate.jpeg';

const CardSlider1 = () => {
  const cards = [
    { title:' STRAWBERRY SWIRL' , Image: Strawberry, text: 'Price:Rs.55', Quantity: '1 Scoop(100_g)',
                
            },
        
    { title: 'MINT CHOCO CHIP BLAST',Image:Mint,text: 'Price:Rs.50', Quantity:  '1 Scoop(100_g)',},
    { title: 'MANGO TANGO', Image:Mango,text: 'Price:Rs.65', Quantity: '1 Scoop(100_g)',},
    { title: 'COOKIES &CREAM CRUNCH', Image:Cookies,text:'Price:Rs.70', Quantity:  '1 Scoop(100_g)',},
    { title: 'VANILLA BEAN CLASSIC', Image:Vanilla, text:'Price:Rs.50', Quantity:  '1 Scoop(100_g)'},
    { title: 'CHOCOLATE FUDGE DELIGHT',Image:Chocolate,text: 'Price:Rs.60', Quantity:  '1 Scoop(100_g)',},
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,    
    slidesToScroll: 1,  
    arrows: false,      
    autoplay: false,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1
        }
      },
      {
        breakpoint: 992,
        settings: {
  slidesToShow: 2
        }
      }
    ]
  };

  return (
    
    <div className="container mt-5" style={{backgroundColor:'#FF937E'}}>
      <Slider {...settings}>
        {cards.map((card, index) => (
          <div key={index} className="p-2">
            <div className="card h-100">
              <div className="card-body text-center">
                <img src={card.Image} alt={card.title} 
                  className="mb-3"
                  style={{  width: "60%",         // ✅ Full width of card
                                        maxHeight: "150px",    // ✅ Keeps height clean
                                        objectFit: "cover",    // ✅ Maintains aspect ratio
                                        borderRadius: "8px"  }}
                />
                <h4 className="card-title">{card.title}</h4>
                <h4 className="card-text">{card.text}</h4>
                <h4 className="card-Quantity">Quantity:{card.Quantity}</h4>
                
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default CardSlider1;