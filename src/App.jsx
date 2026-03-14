import Counter from './counter';
import './App.css'
import Batsman from './batsman';

function App() {

function handleClick(){
  alert('I am clicked')
}

const handleClick3 = () => {
  alert('clicked 3')
}

  return (
    <>
          <h1>Get started</h1>
          <Batsman></Batsman>

        <Counter></Counter>



          <button onClick={handleClick}>Click me</button>
          <button onClick={function handleClick2(){
            alert('clicked 2')
          }}>Click me 2</button>
          <button onClick={handleClick3}>Click me 3</button>
         
    </>
  )
}

export default App
