export async function fetchShows(page=1){
    const response = await fetch(`https://api.tvmaze.com/shows?page=${page}`);
    if (!response.ok) {
        throw new Error('Network response was not ok');
    }
    return await response.json()
}

export async function fetchShowById(id:number){
    const response = await fetch(`https://api.tvmaze.com/shows/${id}?embed=cast`);
    if (!response.ok) {
        throw new Error('Network response was not ok');
    }
    return await response.json()
}
export async function fetchCastsFromShowById(id:number){
    const response = await fetch(`https://api.tvmaze.com/shows/${id}/cast`);
    if (!response.ok) {
        throw new Error('Network response was not ok');
    }
    const data = await response.json()
    return data.map((cast:any)=>({
        ...cast,
        id:cast.person.id
    }));
}