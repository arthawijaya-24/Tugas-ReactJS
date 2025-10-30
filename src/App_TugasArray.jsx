import Gambar1 from './assets/img/gambar1.jpg';
import Gambar2 from './assets/img/gambar2.jpg';
import Gambar3 from './assets/img/gambar3.jpg';
import Gambar4 from './assets/img/gambar4.jpg';
import Gambar5 from './assets/img/gambar5.jpg';
import Gambar6 from './assets/img/gambar6.jpg';

function Gambar() {
  const image = [
    { name: 'Alucard', img: Gambar1 },
    { name: 'Gatotkaca', img: Gambar2 },
    { name: 'yi shun shin', img: Gambar3 },
    { name: 'Valir', img: Gambar4 },
    { name: 'Alpha', img: Gambar5 },
    { name: 'Lucas', img: Gambar6 },
  ];

  return (
    <div className="bg-dark">
      <div className="container py-4">
        <h1 className="text-center text-light mb-4">HERO MOBILE LEGEND</h1>
        <div className="row justify-content-center">
          {image.map((item, index) => (
            <div
              key={index}
              className="col-md-4 col-sm-6 mb-4 d-flex flex-column align-items-center"
            >
              <img
                src={item.img}
                alt={item.name}
                className="img-fluid rounded shadow-lg border border-4 border-white"
                style={{
                  maxWidth: '300px',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                }}
                onMouseOver={(e) => {
                  e.target.style.transform = 'scale(1.05)';
                  e.target.style.boxShadow = '0 12px 24px rgba(255, 255, 255, 0.4)';
                }}
                onMouseOut={(e) => {
                  e.target.style.transform = 'scale(1)';
                  e.target.style.boxShadow = '0 8px 16px rgba(255, 255, 255, 0.2)';
                }}
              />
              <h5 className="mt-2 fw-bold text-light text-center">{item.name}</h5>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Gambar;
