import { useState, useEffect } from 'react';
import './App.css';

interface Imagenes {
  id: number;
  author: string;
  download_url: string;
  url : string;
}

function App() {
  const [datos, setDatos] = useState<Array<Imagenes>>([]);

  const obtenerDatos = async () => {
    try {
      const resultado = await fetch(
        'https://picsum.photos/v2/list?page=2&limit=25'
      ).then((res) => res.json());
      setDatos(resultado); 
    } catch (error) {
      console.log('Existe un error al obtener datos', error);
    }
  };

  useEffect(() => {
    obtenerDatos();
  }, []);

  return (
    <div>
      <h1>Galeria de Imagenes</h1>
      {datos.map((item) => (
        <div key={item.id}>
          <img
            src={item.download_url}
            alt={`Autor: ${item.author}`}
            style={{
              width: '100%',
              height: '350px',
            }}
          />
          <h1 style={{ marginTop: '8px', fontSize: '0.9em' }}>
            Autor {item.author}
          </h1>
        </div>
      ))}
    </div>
  );
}

export default App;
