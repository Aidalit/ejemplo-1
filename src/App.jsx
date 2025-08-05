import { useState } from "react";
import "./App.css";
import Header from "./components/Header";

function App() {
  const [posts, setPosts] = useState([
    {
      id: 1,
      image: "https://www.miwuki.com/wp-content/uploads/2016/09/perro-persiguiendose-la-cola-830x463.jpg",
      caption: "Hoy perseguí mi propia cola durante 15 minutos. ¡Qué día tan productivo!",
    },
    {
      id: 2,
      image: "https://uvn-brightspot.s3.amazonaws.com/assets/vixes/imj/hogartotal/d/descubre-que-dice-tu-mascota-sobre-tu-personalidad-1.jpg",
      caption: "Encontré una nueva pelota en el parque 🐾 ¡Mi tesoro!",
    },
    {
      id: 3,
      image: "https://tse3.mm.bing.net/th/id/OIP.ct5uPDYa0fsjeZ4abWlvVgAAAA?pid=Api&P=0&h=180",
      caption: "Me escondí debajo del sillón para evitar el baño. Spoiler: no funcionó 😅",
    },
  ]);

  return (
    <>
      <Header />
      <section className="max-w-2xl mx-auto p-4">
        <h1 className="text-3xl font-bold mt-8 text-pink-600 text-center">
          🐾 Max's Pet Profile 🐾
        </h1>
        <p className="mt-2 text-center text-gray-700">
          <strong>Nombre:</strong> Max <br />
          <strong>Edad:</strong> 3 años <br />
          <strong>Raza:</strong> Golden Retriever <br />
          <strong>Hobbies:</strong> Perseguir palomas, cavar hoyos, dormir en el sofá
        </p>

        <p className="mt-4 text-gray-600 text-center italic">
          ¡Hola humanos! Soy Max, un perrito feliz con muchas aventuras que compartir 🐶
        </p>

        <hr className="my-6 border-gray-300" />

        <h2 className="text-2xl font-semibold text-center text-blue-500">📸 Publicaciones Recientes</h2>

        <div className="mt-6 space-y-6">
          {posts.map((post) => (
            <div key={post.id} className="bg-white rounded-lg shadow p-4">
              <img
                src={post.image}
                alt="Mascota publicando"
                className="w-64 h-40 object-cover rounded-md mx-auto"
              />
              <p className="mt-2 text-gray-800 text-center">{post.caption}</p>
            </div>
          ))}
        </div>

        <hr className="my-6 border-gray-300" />

        <h2 className="text-2xl font-semibold text-center text-purple-500">⭐ Historias Destacadas</h2>
        <div className="flex justify-center gap-4 mt-4">
          <div className="flex flex-col items-center">
            <img
              src="https://img.freepik.com/fotos-premium/perro-juega-pelota-hermoso-perro-caminando-corriendo-ia-generativa_1005220-5833.jpg"
              alt="historia 1"
              className="rounded-full w-20 h-20 border-4 border-pink-400"
            />
            <span className="mt-1 text-sm">Mi pelota</span>
          </div>
          <div className="flex flex-col items-center">
            <img
              src="https://thumbs.dreamstime.com/b/perro-atrapando-disco-volador-en-saltar-mascota-jugando-al-aire-libre-un-parque-logro-de-evento-deportivo-254776615.jpg"
              alt="historia 2"
              className="rounded-full w-20 h-20 border-4 border-yellow-400"
            />
            <span className="mt-1 text-sm">El parque</span>
          </div>
          <div className="flex flex-col items-center">
            <img
              src="https://thumbs.dreamstime.com/b/perro-cortado-en-el-sal%C3%B3n-pet-spa-grooming-cierre-de-perros-est%C3%A1-con-tijeras-fondo-rosa-concepto-groomer-168740453.jpg"
              alt="historia 3"
              className="rounded-full w-20 h-20 border-4 border-blue-400"
            />
            <span className="mt-1 text-sm">Día de spa</span>
          </div>
        </div>
      </section>
    </>
  );
}

export default App;