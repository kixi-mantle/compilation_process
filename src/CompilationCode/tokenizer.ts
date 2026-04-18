

const ALPHABET = new Set(
  'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'
)
const DIGITS = new Set('0123456789')

export const tokenTypes = [ "Keyword" , "Identifier" , "Operator" , "Number" ,  "Delimiter" , "String"] as const
export type Tokentype = typeof tokenTypes[number]

export type Token = {
    type : Tokentype
    value : string
    line : number
    column : number
    
}



export class TokenMap {

  private code: string;
  public tokens: Token[] = [];
  private current: string = '';
  private line: number = 1;
  private column: number = 1;
  private position: number = 0;
  
  // Token categories
  private keywords = new Set(['let', 'const', 'var', 'if', 'else', 'while', 'for', 'return', 'log']);
  private operators = new Set(['+', '-', '*', '/', '=', '==', '===', '!=', '!==', '<', '>', '<=', '>=']);
  private delimiters = new Set([';', '(', ')', '{', '}']);
  private DQUOTE = "\""
  private QUOTTE = "'"
  private offset = 0
  
  constructor(code: string) {
    this.code = code;
  }

  nextline(){
    this.offset = this.position
    this.line++
    this.position++
  }

  getColoumn(a ?: number){
    return (a ? a : this.position) - this.offset 
  }

    public tokenize(){
    while (this.position < this.code.length) {
      const char = this.code[this.position];
      
      if (char === ' ' || char === '\t') {
        // Skip whitespace
        this.column++;
        this.position++;
        continue;
      }
      
      if (char === '\n') {
        // New line
        this.nextline()
        continue;
      }
      
     
      
      if (char === '"' || char === "'") {
        this.readString(char);
        continue;
      }
      
      if (DIGITS.has(char)) {
        this.readNumber();
        continue;
      }
      
      if (ALPHABET.has(char) || char === '_' || char === '$') {
        this.readIdentifier();
        continue;
      }
      
      if (this.operators.has(char)) {
        this.readOperator();
        continue;
      }
      
      if (this.delimiters.has(char)) {
        this.tokens.push({
          type: 'Delimiter',
          value: char,
          line: this.line,
          column: this.getColoumn()
        });
        
        this.position++;
        continue;
      }
      
      // Handle unknown character
      // this.tokens.push({
      //   type: 'UNKNOWN',
      //   value: char,
      //   line: this.line,
      //   column: this.getColoumn()
      // });
      throw new Error("token not recognozed")
      this.position++;
    }
    
   
  }

  readString(a : string){
    const quote = a
    const startcol = this.position
    this.position++
    
   

    let word = ""
    
    while(this.position < this.code.length ){
        
        
        const char = this.code[this.position]

        if(char === quote){
           
          this.tokens.push({type: 'String',
            value: word,
            line: this.line,
            column: this.getColoumn(startcol)})
            this.position++
            return
        }else if(char === "\n"){
            // can't change line before terminating with quote
        } else {
            word += char
            this.position++
        }
    }

    }

    readNumber(){
        const startcol = this.position
        let number = ""
        
        while(this.position < this.code.length) {
          
        const char = this.code[this.position]
        if(!DIGITS.has(char)){
            // error
          break
        }
         number +=  char
         this.position++ 
         
        }
        this.tokens.push({type: 'Number',
      value: number,
      line: this.line,
      column: this.getColoumn(startcol)})
      
    }

    readIdentifier(){
    
    let word = ""
    const startcol = this.position
    while(this.position < this.code.length){
      const char = this.code[this.position]

      if(ALPHABET.has(char) || DIGITS.has(char) || char === '_' || char === '@'){

        word += char
        this.position++
       
      }else{
        break;
      }
    }
    

    const type = this.keywords.has(word) ? "Keyword" : "Identifier"
    

    this.tokens.push({type: type as ("Keyword" | "Identifier"),
      value: word,
      line: this.line,
      column: this.getColoumn(startcol)})
      
    }

    readOperator(){
     const startcol = this.position
      let pos = this.position
      let operator = ""
      for(pos ; pos < this.position + 3 && pos < this.code.length; pos++ ){
        if(this.operators.has(operator + this.code[pos])){
          operator += this.code[pos]
         
        }else{
         
          break
        }
      }
      this.tokens.push({type : "Operator" , value : operator, line : this.line, column : this.getColoumn(startcol)})
      this.position = pos
    }
    
    
}

