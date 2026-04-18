export type Token = {
    type : string
    value : string
    line : number
    column : number
    
}
export type Tokentype = "Keyword" | "Identifier" | "Operator" | "Number" | "Delimiter" | "String"


// ----------------------asttype----------------

export type ASTNode = 
| Identifier
| Literal 
| BinaryExpression 
| AssignmentExpression 
| VariableDeclaration 
| PrintStatement;

export interface BaseNode {
    type : string;
    loc ?: SourceLocation
} 

export interface SourceLocation {
    start : {line : number; column : number};
}

export interface Identifier extends BaseNode {
    type : "Identifier";
    name : string
}

export interface Literal extends BaseNode {
    type : "Literal"
    valType : "Number" | "String"
    value : string | number | boolean
    
}

export interface BinaryExpression extends BaseNode {
    type : "BinaryExpression"
    operator : "*" | "/" | "+" | "-"
    left : ASTNode
    right : ASTNode
}

export interface AssignmentExpression extends BaseNode {
    type : "AssignmentExpression"
    operator : "="
    left : Identifier
    right : ASTNode
}

export interface VariableDeclaration extends BaseNode {
    type : "VariableDeclaration";
    kind : "let"
    declarations : VariableDeclerator
}

export interface VariableDeclerator extends BaseNode {
    type : "VariableDeclarator";
    id : Identifier;
    init : ASTNode | null
}

export interface PrintStatement extends BaseNode {
    type : "PrintStatement"
    expression : ASTNode
}

//-------------assmebler------------

export type Operation = "Push" | "Store" | "Add" | "Div" | "Mul" | "Sub" | "Print" |"Load"


export type OprParameter = {op : Operation , value : string | number | boolean | null}


