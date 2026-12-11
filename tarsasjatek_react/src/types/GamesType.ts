export interface GamesType{
    id:number,
    category:string,
    name:string,
    duration_minutes:number,
    available:boolean
}export type NewGame = Omit<GamesType, "id">;
