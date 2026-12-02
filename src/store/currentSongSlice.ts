import { TrackItem } from "@/types/TrackItem";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type currentSongState = {
    song: TrackItem | null
};

const initialState: currentSongState = {
    song: null
};

const currentSongSlice = createSlice({
    name: "currentSong",
    initialState,
    reducers: {
        setCurrentSong(state, action: PayloadAction<TrackItem | null>) {
            state.song = action.payload;
        }
    }
});

export default currentSongSlice;
export const { setCurrentSong } = currentSongSlice.actions;