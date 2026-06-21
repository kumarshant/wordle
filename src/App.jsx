import { useState , useEffect} from 'react'
import './App.css'
function App() {
  const [word, setWord] = useState("hell0");
  
  return (
    <>
        <h1 className="text-2xl font-bold text-black px-50">Wordle</h1>
        <Row  word={word} />
    </>
  )
}


function Row({word}){
  const [input , setInput]= useState("");
  
  useEffect(()=>{
    const handlekey =(event)=>{
      let key=event.key.toLowerCase();
       if(key=='backspace'){
         
       }
       else if(key.length!=1){
        console.log("non key ")
        console.log(key);
       }
       else {
        console.log("character");
       }
    }
    document.addEventListener("keydown", handlekey);
    return   ()=>{ document.addEventListener("keydown", handlekey);};
  },[]);


   return(
        <div className="bg-black w-60 h-15 max-w-7xl  mx-auto flex flex-row justify-center gap-0.5 content-center rounded-2xl">
  <div className="bg-purple-500 w-10 m-0.5 text-black font-semibold text-xl flex items-center justify-center rounded-xl ">
    {input[0]}
  </div>
  <div className="bg-purple-500 w-10 m-0.5 text-black font-semibold text-xl flex items-center justify-center rounded-xl ">
    {input[1]}
  </div>
  <div className="bg-purple-500 w-10 m-0.5 text-black font-semibold text-xl flex items-center justify-center rounded-xl">
    {input[2]}
  </div>
  <div className="bg-purple-500 w-10 m-0.5 text-black font-semibold text-xl flex items-center justify-center rounded-xl ">
    {input[3]}
  </div>
  <div className="bg-purple-500 w-10 m-0.5 text-black font-semibold text-xl  flex items-center justify-center rounded-xl ">
    {input[4]}
  </div>

</div>
   )
}



export default App
