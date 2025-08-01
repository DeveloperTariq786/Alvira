import { create } from 'zustand';

const useHomeStore = create((set) => ({
  heroSlides: [],
  categories: [],
  summerCollection: null,
  loading: true,
  error: null,
}));

export default useHomeStore;
