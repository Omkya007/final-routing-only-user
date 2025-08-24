
export interface Ireg{
    email:string,
    password:string,
    userrole:'admin'|'buyer'|'superAdmin'
}


export interface Ilogin{
    email:string,
    password:string,
}