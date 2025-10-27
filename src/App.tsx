import { useEffect, useState } from 'react'
import { Footer } from './components/footer'
import { Header } from './components/header'
import * as Input from './components/input'

function App() {
  const [todos, setTodo] = useState<string[]>([])

  useEffect(() => {
    // Aqui carregaria alguma coisa que venha do backend
  }, [])

  // function handleCreateNewTodo() {

  // }

  const isTodoListEmpty = todos.length === 0

  return (
    <div>

      <Header onCreateNewTodo={() => {}} />

        <Input.Root>
          <Input.Label htmlFor='name' id='name' />

          <Input.FormField />

          <Input.Icon>
            <span />
          </Input.Icon>

          <Input.ErrorMessage message='Digite o seu nome corretamente !' />
        </Input.Root>

      <main>
        <h2>Advantages</h2>

        <section>
          <div>
            <h3>Blazing fast</h3>
            <p>This to-do list app is insanely fast</p>
          </div>

          <div>
            <h3>No CSS</h3>
            <p>Clean and flat design with no CSS</p>
          </div>
        </section>

        <ul>
          {todos.map(todo => <li key={todo}>{todo}</li>)}
        </ul>

        {isTodoListEmpty && (
          <p>Nenhum Todo cadastrado.</p>
        )}
      </main>

      <Footer />

    </div>
  )
}

export default App
