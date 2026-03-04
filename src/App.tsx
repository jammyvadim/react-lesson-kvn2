import './App.css'
import MyComponent from "./components/MyComponent.tsx";

function App() {

  return (
    <>

        {/*буде використовуватися часто:*/}
        <MyComponent text={'hello1'}/>
        {/*text={'hello1'} - це називається ПРОПС*/}

        {/*буде використовуватися рідко:*/}
        {
            MyComponent({text: 'hello2'})
        }
    </>
  )
}

export default App
