const STORAGE_KEY = "app_state"

export const loadFromLocalStorage = () => {
  try {
    const serialized = localStorage.getItem(STORAGE_KEY)
    if (serialized === null) {
      return undefined
    }
    return JSON.parse(serialized)
  } catch (error) {
    console.error("Failed to load state from localStorage:", error)
    return undefined
  }
}

export const saveToLocalStorage = (state) => {
  try {
    const serialized = JSON.stringify(state)
    localStorage.setItem(STORAGE_KEY, serialized)
  } catch (error) {
    console.error("Failed to save state to localStorage:", error)
  }
}
