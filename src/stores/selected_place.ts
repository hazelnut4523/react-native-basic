import { create } from "zustand";
import { Place } from "../types/place";

interface SelectedPlaceStore {
  selectedPlace?: Place;

  setSelectedPlace: (place: Place) => void;
}

export const usePlaceStore = create<SelectedPlaceStore>((set) => ({
  setSelectedPlace: (place: Place) => set({ selectedPlace: place }),
}));
