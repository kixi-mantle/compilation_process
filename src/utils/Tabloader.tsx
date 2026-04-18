export function TabLoader() {
  const bars = 8; // Fixed number of bars
  
  return (
    <div className="relative w-full h-[80vh] bg-[var(--bg-primary)] rounded-lg overflow-hidden">
      {/* Moving shimmer line */}
      <div className="absolute inset-0 shimmer-line"></div>
      
      <div className="p-4 h-full">
        {Array.from({ length: bars }).map((_, i) => (
          <div key={i} className="mb-4">
            <div className="flex items-center gap-3 p-4 bg-linear-to-r from-transparent via-[var(--border)/10] to-transparent border border-[var(--border)/30] rounded-lg">
              {/* Shadow circle */}
              <div className="w-8 h-8 rounded-full bg-[var(--border)] opacity-20"></div>
              
              {/* Variable width bar */}
              <div className="h-3 bg-[var(--border)] rounded opacity-20 flex-1 max-w-[200px]"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}