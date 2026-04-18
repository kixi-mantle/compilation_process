import { useRef, useState } from "react";
import { type ASTNode, type Token, type Tokentype } from "../utils/define";



function isToken(data : Token | ASTNode) : data is Token {
     const tokenTypes  = ["Keyword", "Identifier", "Operator", "Number", "Delimiter", "String"];
    return tokenTypes.includes(data.type as Tokentype);
}


export function TokenTab(props: { data: (Token | ASTNode)[] }) {

    

   
    return (
        <div className="tabs flex-[0_1_450px] overflow-y-auto  ">
            {props.data.map((val, index) => (
                <TokenHolder 
                    data={val} 
                    idx={index + 1} 
                    key={index}
                />
            ))}
        </div>
    );
}

function TokenHolder(props: { idx: number, data: ASTNode | Token }) {
    const [isExpanded, setIsExpanded] = useState(false);
    const TokenRef = useRef<HTMLDivElement>(null)
    
    return (
        <div  className="w-full  rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow border-y-2 border-[var(--border)] rounded-b-lg">
            {/* Header - Always visible */}
            <div 
                className="flex justify-between items-center p-4  cursor-pointer"
                onClick={() => setIsExpanded(!isExpanded)}
            >
                <div className="flex items-center gap-3">
                    <div className="bg-[var(--bg-tertiary)] text-white w-8 h-8 rounded-full flex items-center justify-center font-bold border-2 border-[var(--border)]">
                        {props.idx}
                    </div>
                    <div>
                           <div>
                                        <span className="font-bold mr-2">
                            {props.data.type}
                        </span>
                        {
                            isToken(props.data) ? (
                             
                        <span className="">
                            "{props.data.value}"
                        </span>
                            ) : (
                                <div></div>
                            )
                        }
                        </div>
                        
                    </div>
                </div>
                
                <button 
                    className={` text-xl w-8 h-8 flex items-center justify-center rounded transition-transform duration-300 ${
                        isExpanded ? 'rotate-180' : ''
                    }`}
                    onClick={(e) => {
                        e.stopPropagation();
                       if (!isExpanded && TokenRef.current) {
        TokenRef.current.scrollIntoView({
            behavior: 'smooth',
            block: 'center' // or 'center' if you want it centered
        });
    }
                        setIsExpanded(!isExpanded);
                    }}
                >
                    ▼
                </button>
            </div>

            {/* Collapsible Content */}
            <div 
               ref={TokenRef} className={`overflow-hidden transition-all duration-300 ease-in-out bg-[var(--bg-secondary)] ${
                    isExpanded ? 'h-fit opacity-100' : 'max-h-0 opacity-0'
                }`}
            >
                <div className="p-4  ">
                    <div className="space-y-3">
                        {(Object.entries(props.data)).map(([key,val]) => (
                            <div key={key} className="flex items-center">
                                
                                <div>
                                {
                                    typeof val == 'object' && val != null ? (
                                        <KeyObject value={val} name={key}/>
                                    ) : 
                                    (
                                        <div className=" font-medium flex whitespace-nowrap">
                                    <span className="w-16 capitalize">{key}</span>
                                    <p className="font-mono">{`: ${val}`}</p>
                                </div>
                                 
                                    )
                                }
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

function KeyObject(props: { value: object, name: string }) {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <div className="my-2">
            {/* Header - Always visible */}
            <div 
                className="flex justify-between items-center cursor-pointer"
                onClick={() => setIsExpanded(!isExpanded)}
            >
                <div className="flex items-center gap-3">
                    <div className="whitespace-nowrap flex">
                        <span className="font-medium   capitalize">
                            {props.name}
                        </span>
                        <span className="ml-6">
                            {`{ }`}
                        </span>
                    </div>
                </div>
                
                <button 
                    className={`text-md w-4 h-4 flex items-center justify-center rounded transition-transform duration-300 ${
                        isExpanded ? 'rotate-180' : ''
                    }`}
                    onClick={(e) => {
                        e.stopPropagation();
                        setIsExpanded(!isExpanded);
                    }}
                >
                    ▼
                </button>
            </div>

            {/* Collapsible Content */}
            <div 
                className={`ml-3 mt-3 overflow-hidden transition-all duration-300 ease-in-out bg-[var(--bg-secondary)] ${
                    isExpanded ? 'h-fit opacity-100' : 'max-h-0 opacity-0'
                }`}
            >
                <div className="">
                    <div className="ml-6">
                        {(Object.entries(props.value)).map(([key,val]) => (
                            <div key={key} className="flex items-center">
                                
                                <div>
                                {
                                    typeof val == 'object' && val != null ? (
                                        <KeyObject value={val} name={key}/>
                                    ) : 
                                    (
                                        <div className=" font-medium flex whitespace-nowrap">
                                    <span className="w-16 capitalize">{key}</span>
                                    <p className="font-mono">{`: ${val}`}</p>
                                </div>
                                 
                                    )
                                }
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}