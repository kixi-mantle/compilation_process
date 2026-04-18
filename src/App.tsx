
import './App.css'
import { BrowserRouter ,Routes , Route } from 'react-router-dom'
import { Interface } from './Components/interface'
import { useState, useTransition } from 'react'
import { TokenTab } from './Components/TokenTab'
import type { ASTNode, OprParameter, Token } from './utils/define'
import { Opcode } from './Components/Opcode'
import { TokenMap } from './CompilationCode/tokenizer'
import { Parser } from './CompilationCode/syntax2'
import { Assembler } from './CompilationCode/assembler'
import { TabLoader } from './utils/Tabloader'

function App() {
  const [code , setCode] = useState("")
  const [tokens , setTokens] = useState<Token[]>([])
  const [tokenReady , setTokenReady] = useState(false)
  const [astReady , setAstReady] = useState(false)
  const [asts , setAsts] = useState<ASTNode[]>([])
  const [opCodeReady , setOpCodeReady] = useState(false)
  const [opcodes , setOpcodes] = useState<OprParameter[]>([])
  const controller = new AbortController()
  const [iscleaning , startTransition] = useTransition()
  const signal = controller.signal;

  function onRunCode(){
    if(signal.aborted){
      return
    }
    const newTokenMap = new TokenMap(code)
    setTokenReady(true)
    newTokenMap.tokenize()
    setTokens(newTokenMap.tokens)
    setAstReady(true)
    const newParser = new Parser(newTokenMap.tokens)
    newParser.parse()
    setAsts(newParser.ast)
    setOpCodeReady(true)
    const newAssembler = new Assembler(newParser.ast)
    newAssembler.assemble()
    setOpcodes(newAssembler.code)
    
  }

  function SetupNew(){

    startTransition(()=>
    {

      setTokenReady(false)
      setAstReady(false)
      setOpCodeReady(false)
     
      setAsts([])
      setOpcodes([])
      setTokens([])
       setCode("")
    })

  }
  
  
  return (
    <div className=' min-h-screen '>

       <div>
        <button className={`p-4 bg-blue-400 text-white font-bold absolute top-3 left-1/2 -translate-x-1/2 cursor-pointer ${tokenReady ? '' : 'hidden'}`} disabled={code.trim().length == 0} onClick={()=>{controller.abort();SetupNew()}}>
          New Code
        </button>
      </div>

      <BrowserRouter>
    <Routes>
      
    <Route path='/' element={
      <div className={`h-fit mt-[4rem] w-full flex items-center justify-center flex-wrap gap-4 p-4 ${iscleaning ? 'pointer-events-none opacity-50' : ''}`}>
        
      <Interface code={code} onChange={(val)=>setCode(val)}/>
      {
        tokenReady && (
           tokens.length == 0 ? (
            <TabLoader/>
           ) : (
            <TokenTab data={tokens} />
           )
        )
      }

      {
        astReady && (
           asts.length == 0 ? (
            <TabLoader/>
           ) : (
            <TokenTab data={asts} />
           )
        )
      }
      {
         opCodeReady && (
           opcodes.length == 0 ? (
            <TabLoader/>
           ) : (
            <Opcode data={opcodes} />
           )
        )
      }
     

      <div>
        <button className={`p-4 bg-blue-400 text-white font-bold absolute bottom-3 left-1/2 -translate-x-1/2 cursor-pointer ${tokenReady ? 'hidden' : ''}`} disabled={code.trim().length == 0} onClick={()=>onRunCode()}>
          Run Code
        </button>
      </div>

</div>} ></Route>
      
    </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
