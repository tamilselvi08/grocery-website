import React from 'react';
import Slider from 'react-slick';
import Apple from '../Images/apple.jpeg';
import Banana from '../Images/banana.jpeg';
import Orange from'../Images/orange.png';
import Grapes from'../Images/grapes.jpg';
import Avocado from '../Images/avocado.jpg';
import Mango from '../Images/mango.jpg';

const CardSlider = () => {
  const cards = [
    { title: 'APPLE' , Image:Apple, text: 'Price:Rs.20', Quantity: '250_g',
                
            },
        
    { title: 'BANANA',Image:Banana,text: 'Price:Rs.50', Quantity: '500_g',},
    { title: 'ORANGE', Image:Orange,text: 'Price:Rs.70', Quantity: '250_g',},
    { title: 'GRAPES', Image:Grapes,text:'Price:Rs.100', Quantity: '1_Kg',},
    { title: 'AVOCADO', Image:Avocado, text:'Price:Rs.150', Quantity: '500_g'},
    { title: 'MANGO',Image:Mango,text: 'Price:Rs.50', Quantity: '500_g',},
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

export default CardSlider;