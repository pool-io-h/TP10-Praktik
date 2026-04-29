import React, { useState, useEffect, useRef } from 'react';

const response = {
  page: 1,
  results: [
    {
      userId: 1, id: 1,
      title: "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",
      body: "quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto",
      image: "https://picsum.photos/500",
    },
    {
      userId: 1, id: 2,
      title: "qui est esse",
      body: "est rerum tempore vitae\nsequi sint nihil reprehenderit dolor beatae ea dolores neque\nfugiat blanditiis voluptate porro vel nihil molestiae ut reiciendis\nqui aperiam non debitis possimus qui neque nisi nulla",
      image: "https://picsum.photos/500",
    },
    {
      userId: 1, id: 3,
      title: "ea molestias quasi exercitationem repellat qui ipsa sit aut",
      body: "et iusto sed quo iure\nvoluptatem occaecati omnis eligendi aut ad\nvoluptatem doloribus vel accusantium quis pariatur\nmolestiae porro eius odio et labore et velit aut",
      image: "https://picsum.photos/500",
    }
  ]
};

export default function App() {
  const [count, setCount] = useState(0);
  
  const canvasRef = useRef(null);
  const source1 = "https://static0.srcdn.com/wordpress/wp-content/uploads/2020/02/Breaking-Bad-things-Walter-White-feature.jpg?w=1600&h=900&fit=crop";
  const source2 = "https://static.wikia.nocookie.net/breakingbad/images/b/b4/Walter_2008.png/revision/latest/scale-to-width/360?cb=20200704164147";
  const source3 = "https://media-cldnry.s-nbcnews.com/image/upload/t_fit-1000w,f_avif,q_auto:eco,dpr_2/streams/2013/August/130808/6C8558749-130808-walter-white-tease.jpg";
  const source4 = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZ84H8UlxoyBkCMRdYcV_rh85xunXEJsCJ-Q&s";

  useEffect(() => {
    if (count !== 0 && count % 10 === 0) {
      alert(`Angka ${count} habis dibagi 10!`);
    }
  }, [count]);

  useEffect(() => {
    const canvas = canvasRef.current;
    
    canvas.width = 128;
    canvas.height = 128;

    const ctx = canvas.getContext('2d');

    const img = new Image();
    
    img.src = source1; 

    img.onload = () => {
      ctx.drawImage(img, 0, 0, 128, 128);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const img = new Image();
    
    if (count < 20 ) {
      img.src = source1;
    } else if (count >= 20 && count < 50) {
      img.src = source2;
    } else if (count >= 50 && count < 100) {
      img.src = source3;
    } else {
      img.src = source4;
    }


    img.onload = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, 128, 128);
    };
  }, [count]);

  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      
      <nav className="flex items-center justify-between px-8 py-4 bg-white shadow-md mb-8">
        <div className="text-2xl text-blue-600 font-sans">
          Muhammad Rasya Syahputra
        </div>
        <div className="flex space-x-8 text-gray-600 font-medium">
          <a href="#home" className="hover:text-blue-600 transition-colors">Home</a>
          <a href="#profile" className="hover:text-blue-600 transition-colors">Profile</a>
          <a href="#contact" className="hover:text-blue-600 transition-colors">Contact</a>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-8 space-y-12">
        
        <section className="bg-white p-8 rounded-xl shadow-md text-center max-w-lg mx-auto border border-gray-100">
          <h1 className="text-2xl font-bold text-gray-800 mb-6">
            Walter White Money Simulator
          </h1>
          
          <canvas 
            ref={canvasRef}
            className="w-32 h-32 bg-gray-100 rounded-full mx-auto mb-6 shadow-sm border-2 border-green-500 object-cover"
          >
          </canvas>
          
          <div className="text-5xl font-semibold text-gray-700 mb-8">
            {count}
          </div>
          
          <div className="flex justify-center items-center gap-3 flex-wrap">
            <button onClick={() => setCount(count / 10)} className="bg-blue-400 hover:bg-blue-500 text-white font-medium py-2 px-5 rounded-md shadow-sm transition-all">/10</button>
            <button onClick={() => setCount(count - 1)} className="bg-blue-400 hover:bg-blue-500 text-white font-medium py-2 px-5 rounded-md shadow-sm transition-all">-</button>
            <button onClick={() => setCount(0)} className="bg-blue-400 hover:bg-blue-500 text-white font-medium py-2 px-5 rounded-md shadow-sm transition-all">Reset</button>
            <button onClick={() => setCount(count + 1)} className="bg-blue-400 hover:bg-blue-500 text-white font-medium py-2 px-5 rounded-md shadow-sm transition-all">+</button>
            <button onClick={() => setCount(count * 10)} className="bg-blue-400 hover:bg-blue-500 text-white font-medium py-2 px-5 rounded-md shadow-sm transition-all">x10</button>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">Artikel Pilihan</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {response.results.map((item) => (
              <div key={item.id} className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 flex flex-col hover:-translate-y-1 transition-all duration-300">
                <img src={`${item.image}?random=${item.id}`} alt="cover" className="w-full h-48 object-cover"/>
                <div className="p-5 flex-grow flex flex-col">
                  <h3 className="text-xl font-bold text-gray-800 mb-3 line-clamp-2 capitalize">{item.title}</h3>
                  <p className="text-gray-600 line-clamp-3 text-sm flex-grow">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

      </main>
    </div>
  );
}
