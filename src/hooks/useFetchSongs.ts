import getSongsByQuery from "@/services/deezer/searchTracks";
import { TrackItem } from "@/types/TrackItem";
import { useEffect, useRef, useState } from "react";

export type useFetchSongsResult = {
    status: boolean;
    songs: TrackItem[] | null;
}

function useFetchSongs(query: string, deps: any[]): useFetchSongsResult {
    const [songs, setSongs] = useState<TrackItem[] | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const debounceTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        setIsLoading(true);
        clearTimeout(debounceTimeout.current);
        debounceTimeout.current = setTimeout(() => {
          async function fetchSongs() {
            setSongs(await getSongsByQuery(query));
            setIsLoading(false);
          } 
    
          fetchSongs();
        }, 1000);
    }, [...deps]);

    return {
        status: isLoading,
        songs: songs
    }
}

export default useFetchSongs;