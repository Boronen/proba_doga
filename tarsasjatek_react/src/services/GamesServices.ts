import type { GamesType } from "../types/GamesType";
export const API_URL = "http://127.0.0.1:8000/api/games";
export async function getGames(): Promise<GamesType[]>{
    return fetch(API_URL).then((response)=>{
        if(!response.ok){
            throw new Error("Failed to fetch games");
        }
        return response.json() as Promise<GamesType[]>
    }
    );
}