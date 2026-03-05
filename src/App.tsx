function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-4xl font-bold mb-4">
        Full Stack Developer
      </h1>

      <p className="text-lg mb-10">
        I build scalable web applications and SaaS platforms.
      </p>

      <h2 className="text-2xl font-semibold mb-4">
        Projects
      </h2>

      <div className="space-y-4">

        <div className="p-4 bg-white rounded shadow">
          <h3 className="font-bold">Document Generator</h3>
          <p>Laravel based dynamic document generation system.</p>
        </div>

        <div className="p-4 bg-white rounded shadow">
          <h3 className="font-bold">Passport Photo Editor</h3>
          <p>Smart cropping and template placement tool.</p>
        </div>

      </div>

    </div>
  )
}

export default App