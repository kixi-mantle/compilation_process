import { TokenMap } from "./tokenizer";
import { ASTNode, BinaryExpression, Parser } from "./syntax2";
import { Assembler } from "./assembler";

const code = `
let x = 10
x = x + 2
log(x)
`;


let newToken = new TokenMap(code)
let tokens = newToken.tokenize()
for(let token of newToken.tokens){
    console.log("\n")
  console.log(token)
}

let newParser = new Parser(tokens)
newParser.parse()
for(let syn of newParser.ast){
  console.log("\n")
  if(syn.type == "BinaryExpression"){
    
    
    if(syn.type == "BinaryExpression"){
      
      printExp(syn)
       
    }

  }else {
    console.log(syn)
  }
  
}

function printExp(exp : ASTNode){
  if(exp.type == "BinaryExpression"){
    
    
      if(exp.left.type == "BinaryExpression"){
        printExp(exp.left)
      }else if(exp.left.type == 'Literal'){
        console.log(`${exp.left.value}\t`)
        return
      }else if(exp.left.type == 'Identifier'){
        console.log(`${exp.left.name}\t`)
        return
      }
      console.log(exp.operator)
      if(exp.right.type == "BinaryExpression"){
        printExp(exp.right)
      }else if(exp.right.type == 'Literal'){
        console.log(`${exp.right.value}\t`)
        return
      }else if(exp.right.type == 'Identifier'){
        console.log(`${exp.right.name}\t`)
        return
      }

    
  }
}

let assembler = new Assembler(newParser.ast)
assembler.assemble()
for(let code of assembler.code){
  console.log('\n')
  console.log(code)
}