
import { AssignmentExpression, ASTNode, BinaryExpression, Identifier, Literal, PrintStatement, VariableDeclaration } from "./syntax2"


type variable = { type: valueType ; value: number | null | string }
  
export type valueType = "Number" | "boolean" | "String" | ""
export type Operation = "Push" | "Store" | "Add" | "Div" | "Mul" | "Sub" | "Print" |"Load"
export const OprMap = {
    "+" : "Add",
    "-" : "Sub",
    "*" : "MUl",
    "/" : "Div",
}

export type BinExpComp = BinaryExpression | Literal | Identifier


export type OprParameter = {op : Operation , value : string | number | boolean | null}

export class Assembler{
    public astarr : ASTNode[]
    private index = 0
    private variables : Record<string , variable> = {}
    public code : OprParameter[] = []

    constructor(arr : ASTNode[]){
        this.astarr = arr
    }
 
    assemble() {
        while(!this.isAtEnd()){
            const statement = this.getSt() as ASTNode
            this.parseNode(statement)


        }
    }

    parseNode(node : ASTNode){
        if(node.type == "VariableDeclaration") this.parseDecl(node)
        else if(node.type == "AssignmentExpression") this.parseAsgn(node)
        else if(node.type == "PrintStatement")  this.parsePrintStatement(node)
        else throw new Error("unrecognozed syntax")
    }
     

    parseDecl(node : VariableDeclaration){
       
        const identifier = node.declarations.id
        const value = node.declarations.init
        if(this.variableExist(identifier.name)){
            throw new Error("Variable already initialized")

        }
        this.variables[identifier.name] = {type : "" , value : null}
        if(value.type == 'BinaryExpression' || value.type ==  "Literal") {
            this.parseBinExpr(value)
            
            this.code.push({op :"Store",value : `&${identifier.name}`})
            
        }else{
            
           throw new Error("only literals or BinaryExpression can be assigned")
        }
            
        
       
    }

    parseAsgn(node : AssignmentExpression) {
        if(!this.variableExist(node.left.name)){
            throw new Error(" the variable doesn't exist")
        }
        this.parseBinExpr(node.right as BinaryExpression | Literal)
       
            this.code.push({op : "Store" , value : `&${node.left.name}`})
       

    } 

    parsePrintStatement(node : PrintStatement) {

        
        if(node.expression.type === "Identifier") {
            this.code.push({op : "Print" , value : `&${node.expression.name}`}) // if it is a name of an identifier then is start with &
        }else if(node.expression.type == "BinaryExpression"){
            this.code.push({op: "Print" , value : null}) // if value has to be popped from the stack then leave it null
        }else if(node.expression.type == "Literal"){
            this.code.push({op: "Print" , value : node.expression.value}) // if it is just a literal then print it as it is
        }else {
            throw new Error("unrecognozed parameter for the log")
        }

    }

    parseBinExpr(node : BinExpComp) : string {

        
       
        
         if(node.type == "BinaryExpression"){
            
          this.parseBinExpr(node.left as BinExpComp)
          this.parseBinExpr(node.right as Literal  | BinaryExpression)
            if(node.operator in OprMap){
                this.code.push({op : OprMap[node.operator] as Operation, value : null })
            }else {
                throw new Error("operator not recognized")
            }
         }else if(node.type == "Literal"){
           this.code.push({op : "Push" , value : node.value})   
           return 
        }else if(node.type == "Identifier"){
            this.code.push({op : "Load" , value : `&${node.name}`})   
            return
        } else{
            throw new Error("Invalid expression")
        }
       
    }

   

    private getSt() : ASTNode | null {
        if(!this.isAtEnd()){
            const temp = this.astarr[this.index];
            this.index++
            return temp
        }
        return null
    }
    private isAtEnd(): boolean {
        return this.index >= this.astarr.length;
    }

    private variableExist(x : string){
        return x in this.variables
    }

   
}