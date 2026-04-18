
import {type OprParameter } from "../utils/define";

export function Opcode({ data }: { data: OprParameter[] }) {
    return (
        <div className="tabs flex-[0_1_450px] overflow-y-auto">
            {data.map((op, index) => (
                <OpCodeHolder 
                    op={op} 
                    idx={index + 1} 
                    key={index}
                />
            ))}
        </div>
    );
}

function OpCodeHolder({ idx, op }: { idx: number, op: OprParameter }) {
    return (
        <div className="w-full rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow border-y-2 border-[var(--border)] rounded-b-lg mb-2">
            {/* Single bar - always visible */}
            <div className="flex justify-between items-center p-4 ">
                <div className="flex items-center gap-3">
                    {/* Index circle - matching TokenTab style */}
                    <div className="bg-[var(--bg-tertiary)] text-white w-8 h-8 rounded-full flex items-center justify-center font-bold border-2 border-[var(--border)]">
                        {idx}
                    </div>
                    
                    {/* Op and Value in one line */}
                    <div className="flex items-center gap-4">
                        {/* Operation */}
                        <span className="font-bold text-lg mr-2">
                            {op.op}
                        </span>
                        
                        {/* Value - only show if not null */}
                        {op.value !== null && (
                            <div className="flex items-center">
                                <span className="text-[var(--text-secondary)] mr-2">:</span>
                                <span className="font-mono text-lg px-3 py-1 rounded bg-[var(--bg-secondary)] border border-[var(--border)]">
                                    {typeof op.value === 'string' && op.value.startsWith('&') 
                                        ? <span className="text-blue-500">{op.value}</span>
                                        : <span className="text-green-500">{op.value}</span>
                                    }
                                </span>
                            </div>
                        )}
                    </div>
                </div>
                
                {/* Optional: You could add a simple indicator if needed */}
                <div className="text-sm text-[var(--text-secondary)]">
                    {op.value === null ? 'No operand' : 'Has operand'}
                </div>
            </div>
        </div>
    );
}