const filterEvenNumbers=(numbers: number[]): number[] => {
    return numbers.filter(n=>n%2===0);
}


const reverseString=(typescript:string):string=>{
    const len=typescript.length;
    let r='';
    for(let i=len-1; i>=0; i--){
        r+=typescript[i];
    }
    return r;
}

type StringOrNumber = string | number;

const checkType=(value: StringOrNumber): string=>{
    if(typeof value === 'string'){
        return ('string');}
    return ('number');
}

const getProperty=<T,K extends keyof T>(user:T,key:K):T[K]=>{
    return user[key];
}

interface Book{
    title: string;
    author: string;
    publishedYear: number;
    isRead: boolean;
}

const toggleReadStatus=(book:Book):Book=>{
    return {...book,isRead:!book.isRead};
}

class Person{
    name: string;
    age: number
    constructor(name:string,age:number){
        this.name=name;
        this.age=age;
    }
}
class Student extends Person{
    grade: number;
    constructor(name:string,age:number,grade:number){
        super(name,age);
        this.grade=grade;
    }   
getDetails(): string{
    return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
}}

const getIntersection=(arr1: number[], arr2: number[]): number[]=>{
    return arr1.filter(n=>arr2.includes(n));
}