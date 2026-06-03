import {createContext} from "react";
import type {ShmitterContextValue, StatsType} from "./types";

export const ShmitterContext = createContext<ShmitterContextValue>({
    user: {
        name: 'User',
        avatar: 'url',
    },
    stats: {
        followers: 0,
        following: 0,
    },
    changeAvatar: (url: string | null) => console.log('Avatar changed', url),
    changeName: (name: string | null) => console.log(name),
    changeStats: (statsType: StatsType, sum: number) => console.log(statsType, sum)

});