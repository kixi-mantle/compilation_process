import type React from "react";
import {  useEffect, useState } from "react";

export function Interface( props : {code : string , onChange : (val : string)=>void}) : React.ReactElement {

    const { code , onChange} = props

   
    const [idx, setIdx] = useState<string>('1\n');
    const [cache_line, setCache_line] = useState<number>(1)
    
    
    const handleLineChange = (ev : React.ChangeEvent<HTMLTextAreaElement>) => {
       const line_count = ev.target.value.split('\n').length
       if(cache_line != line_count){
            setCache_line(line_count)
           let string = ""
           for(let i = 1 ; i <= line_count ; i++){
            string += `${i}\n`
           }
           setIdx(string)
       }
    }

   useEffect(() => {
 
  if(code == ""){

      (async () => {
       
          
          setIdx("1\n");
          setCache_line(1)
        
      })();
  }
}, [code]);
    
    
    return(
        <div className="tabs flex-[0_1_450px] grid grid-cols-[2.5em_1fr] text-lg">
           
            <textarea  name="sn" id="sn" className="w-full h-full overflow-hidden  text-center resize-none focus:outline-none  border-r-2 border-[var(--divider)] p-2 " value={idx}  readOnly></textarea>
            <textarea name="code" id="code" className="h-full w-full  overflow-x-auto whitespace-nowrap resize-none focus:outline-none p-2 eitor" value={code} onChange={(ev)=> {onChange(ev.target.value);handleLineChange(ev);}} placeholder="please write your code here..."></textarea>
            </div>
       
    )
} 