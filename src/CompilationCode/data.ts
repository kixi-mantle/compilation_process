
export const keywordMap : Record<string , string> = {
    "if" : "IfStatement",
    "let" : "VariableDecleration"
}
export const Expressions  = ["BinaryExpression", "Number" , "BooleanExpression","Identifier"] as const
export const ExpressionsSet  = new Set(["BinaryExpression", "Number" , "BooleanExpression","Identifier"]) 
export const variableDeclators  = new Set(["let"])
export const  conditionals = new Set(["if"])
export const booleanOpr = new Set(['==', '===', '!=', '!==', '<', '>', '<=', '>='])
export const binaryOpr = new Set(['+', '-', '*', '/'])

export const AssignmentExpression = "="
