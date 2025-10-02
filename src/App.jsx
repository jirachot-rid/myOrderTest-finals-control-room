import './App.css'

const images = [
  "https://i.showdown.space/e01/cats/1.jpeg",
  "https://i.showdown.space/e01/cats/2.jpeg",
  "https://i.showdown.space/e01/cats/3.jpeg",
  "https://i.showdown.space/e01/cats/4.jpeg",
  "https://i.showdown.space/e01/cats/5.jpeg",
  "https://i.showdown.space/e01/cats/6.jpeg",
  "https://i.showdown.space/e01/cats/7.jpeg",
  "https://i.showdown.space/e01/cats/8.jpeg",
  "https://i.showdown.space/e01/cats/9.jpeg",
]

function App() {
  const rows = [];
  for (let i = 0; i < images.length; i += 3) {
    rows.push(images.slice(i, i + 3));
  }

  return (
    <div className="min-h-screen bg-black text-cyan-300 text-3xl flex items-center justify-center">
      <div className="flex flex-col gap-1 rotate-45">
        {rows.map((row, rowIndex) => (
          <div key={rowIndex} className="flex gap-1">
            {row.map((src, colIndex) => {
              const number = rowIndex * 3 + colIndex + 1;
              return (
                <div key={colIndex} className="bg-gray-500 w-28 h-28 relative overflow-hidden">
                  <img
                    src={src}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 max-w-none w-40 -rotate-45 grayscale"
                  />
                  <div className="absolute inset-0 bg-pink-300 mix-blend-multiply"></div>
                  <div className="absolute inset-0 [box-shadow:inset_0_0_16px_#000]"></div>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-45 pt-16 [text-shadow:0_0_4px]">
                    {number.toString().padStart(3, '0')}
                  </div>
                </div>
              )
            })}
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
