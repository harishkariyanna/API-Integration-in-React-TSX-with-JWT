const KEY = "auth_token";
const ROLE = "auth_role"
export const tokenstore ={
    get (): string|null{
        return localStorage.getItem(KEY);
    },
    set(token:string){
        localStorage.setItem(KEY,token);
    },
    clear(){
        localStorage.removeItem(KEY);
    },
    setRole(role:string|null){
        if (!role){
            localStorage.removeItem(ROLE);
            return;
        }
        localStorage.setItem(ROLE, role);
    },
    getRole():string|null{
        return localStorage.getItem(ROLE);
    },
    clearRole(){
        localStorage.removeItem(ROLE);
    }
}