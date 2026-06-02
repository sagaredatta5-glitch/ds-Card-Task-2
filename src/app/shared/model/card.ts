
export interface Icard{
     id: string;
    title: string;
    content: string;
}

export interface Ires<T>{
    msg:string;
    data:T;
}