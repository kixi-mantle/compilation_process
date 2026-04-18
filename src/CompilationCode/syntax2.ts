import { variableDeclators } from "./data";
import { Token } from "./tokenizer";
import { valueType } from "./assembler";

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

//--------------parser-------------------



export class Parser {
    private tokens: Token[];
    private index = 0;
    public ast: ASTNode[] = [];

    constructor(tokens: Token[]) {
        this.tokens = tokens;
    }

    parse(): ASTNode[] {
        while (!this.isAtEnd()) {
            const statement = this.parseStatement();
            if (statement) {
                this.ast.push(statement);
            }
        }
        return this.ast;
    }

    private parseStatement(): ASTNode | null {
        const token = this.peek();
        if (!token) return null;
        
        if (token.type === "Keyword") {
            if (token.value === "log") {
                return this.parsePrintStatement();
            }
        }
            if (variableDeclators.has(token.value)) {
                return this.parseVariableDeclaration();
            }
        
        if (token.type === "Identifier") {
            return this.parseExpressionStatement();
        }

        // skip unknown tokens
        
        this.advance();
        return null;
    }

    private parseVariableDeclaration(): VariableDeclaration {
        const kind = this.expect("Keyword", "let").value as "let";
        const id = this.parseIdentifier();
        
        let init: ASTNode | null = null;
        if (this.match("Operator", "=") || this.match("operator", "=")) {
            this.advance();
            init = this.parseExpression();
        }
        
        
        
        return {
            type: "VariableDeclaration", 
            kind,
            declarations: { 
                type: "VariableDeclarator",
                id,
                init,
            }
        };
    }

    private parsePrintStatement(): PrintStatement {
        this.advance(); // consume 'log'
      
        this.expect("Delimiter", "(", "Expected '(' after log");
        const expression = this.parseExpression();
        this.expect("Delimiter", ")", "Expected ')' after expression");
        
        return {
            type: "PrintStatement",
            expression
        };
    }

    private parseExpressionStatement(): ASTNode {
        const expression = this.parseExpression();
       
        return expression;
    }

    private parseExpression(): ASTNode {
        return this.parseAssignment();
    }

    private parseAssignment(): ASTNode {
        const left = this.parseAddition();
        
        if (this.match("Operator", "=") || this.match("operator", "=")) {
            this.advance();
            const right = this.parseAssignment();
            
            if (left.type !== "Identifier") {
                throw this.error("Left side of assignment must be an identifier");
            }
            
            return {
                type: "AssignmentExpression",
                operator: "=",
                left,
                right
            };
        }
        
        return left;
    }

    private parseAddition(): ASTNode {
        let node = this.parseMultiplication();
        
        while (this.match("Operator", "+") || this.match("Operator", "-") ||
               this.match("operator", "+") || this.match("operator", "-")) {
            const operator = this.advance().value as "+" | "-";
            const right = this.parseMultiplication();
            
            node = {
                type: "BinaryExpression",
                operator,
                left: node,
                right
            };
        }
        return node;
    }

    private parseMultiplication(): ASTNode {
        let node = this.parsePrimary();
        
        while (this.match("Operator", "*") || this.match("Operator", "/") ||
               this.match("operator", "*") || this.match("operator", "/")) {
            const operator = this.advance().value as "*" | "/";
            const right = this.parsePrimary();
            
            node = {
                type: "BinaryExpression",
                operator,
                left: node,
                right
            };
        }
        return node;
    }

    private parsePrimary(): ASTNode {
        const token = this.peek();
        
        if (!token) {
            throw this.error("Unexpected end of input");
        }
        
        switch (token.type) {
            case "Identifier":
                return this.parseIdentifier();
            case "Number":
                return this.parseNumber();
            case "String":
                return this.parseString();
            case "Delimiter":
                if (token.value === "(") {
                    this.advance(); // consume '('
                    const expr = this.parseExpression();
                    this.expect("Delimiter", ")", "Expected ')' after expression");
                    return expr;
                }
                break;
        }
        
        throw this.error(`Unexpected token: ${token.type} '${token.value}'`);
    }

    private parseIdentifier(): Identifier {
        const token = this.expect("Identifier");
        return {
            type: "Identifier",
            name: token.value
        };
    }

    private parseNumber(): Literal {
        const token = this.expect("Number");
        return {
            type: "Literal",
            valType : "Number",
            value: parseFloat(token.value)
        };
    }

    private parseString(): Literal {
        const token = this.expect("String");
        return {
            type: "Literal",
            valType : "String",
            value: token.value
        };
    }

    //----------------------- helper methods ---------------------
    
    private peek(): Token | null {
        return this.index < this.tokens.length ? this.tokens[this.index] : null;
    }

    private advance(): Token {
        if (this.isAtEnd()) {
            throw this.error("Unexpected end of input");
        }
        return this.tokens[this.index++];
    }

    private match(type: string, value?: string): boolean {
        const token = this.peek();
        if (!token) return false;
        if (value !== undefined) {
            return token.type === type && token.value === value;
        }
        return token.type === type;
    }

    private expect(type: string, value?: string, message?: string): Token {
        const token = this.peek();
        if (!token) {
            throw this.error(message || `Expected ${value || type}, but reached end of input`);
        }
        if (value !== undefined) {
            if (token.type !== type || token.value !== value) {
                throw this.error(message || `Expected ${value} (${type}), got ${token.value} (${token.type})`);
            }
        } else if (token.type !== type) {
            throw this.error(message || `Expected ${type}, got ${token.type}`);
        }
        return this.advance();
    }

    private isAtEnd(): boolean {
        return this.index >= this.tokens.length;
    }

    private error(message: string): Error {
        const token = this.peek();
        const location = token 
            ? ` at line ${token.line}, column ${token.column}`
            : " at end of input";
        return new Error(`ParseError: ${message}${location}`);
    }
}