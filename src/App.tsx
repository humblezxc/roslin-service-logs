import DraftForm from "./components/DraftForm.tsx";
import Header from "./components/ui/Header.tsx";

function App() {

  return (
      <div className="min-h-screen w-full bg-gradient-to-br from-gray-50 to-white dark:from-bg-dark dark:to-bg-dark text-bg-dark dark:text-white">
          <div className="container mx-auto px-4 py-8">
              <Header />
              <main>
                  <section className="space-y-4">
                      <DraftForm />
                  </section>
              </main>
          </div>
      </div>
  )
}

export default App
